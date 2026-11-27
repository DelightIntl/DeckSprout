# Technical architecture

Four constraints drive every decision here:

1. **Kid Mode must be enforced on the server.** A child-scoped session that is only a React
   flag is a security bug, not a shortcut.
2. **This webapp becomes an iOS and Play Store app.** Anything that encodes a rule, a token, a
   sound or an animation lives in a framework-free package that Expo imports unchanged.
3. **A second game is coming** (Lorcana). Nothing may hardcode "Pokémon".
4. **The AI assistant is a product surface, not a chatbot bolted on.** It is parent-facing by
   default, tool-calling, and it never has an open text channel to a child.

---

## 1. Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Monorepo | **pnpm workspaces + Turborepo** | Web and Expo share packages. |
| Web | **Next.js (App Router) + TypeScript**, Vercel | Route groups keep marketing and app apart. |
| Native (phase 5) | **Expo (React Native)** → iOS + Play Store | Reuses `engine`, `tokens`, `feedback`, `catalog`, `db` types verbatim. |
| Styling | **Tailwind v4**, tokens as CSS variables generated from one TS source | Same token source emits an RN theme object. |
| Database | **Supabase Postgres** | Plus **Row Level Security** as a backstop (§3). |
| Schema & queries | **Drizzle ORM** | Plain-TS schema and migrations, typed from one place, runs on edge. Used for all app queries. |
| Auth | **Supabase Auth** — email magic link, parent only | No child accounts exist to compromise. |
| Storage | **Supabase Storage**, private buckets + signed URLs | Scan photos. |
| Background jobs | **trigger.dev** | Catalogue sync, digests, scan retries, weekly emails. Durable, retryable, long-running. |
| Email | **Resend** + React Email | Magic links, weekly digest, monthly budget summary. |
| AI | **Vercel AI SDK** (paid) | The Coach, card explainer, question answering, deck help (§6). |
| Billing | **Stripe** (web) → **StoreKit 2** / Play Billing (native) | Two or three sources, one entitlement table. |
| Analytics | **PostHog** | Hard-gated off in Kid Mode (§3). |
| Card recognition | **Our own cascade** (§7): on-device OCR → pgvector art match → candidate picker | Free at runtime. Our problem is far narrower than a general vendor's, and the design already asks rather than guessing. A paid vendor stays available as a last-resort adapter. |

---

## 2. Monorepo layout

```
apps/
  web/                      Next.js: (marketing) · (auth) · (app)/parent · (app)/kid
  mobile/                   Expo: iOS + Android (phase 5)
packages/
  engine/                   ◆ NO framework imports. Pure, unit-tested.
    rules/                    GameRules interface + pokemon.ts, lorcana.ts  ← multi-game seam
    legality.ts               regulation marks · rotation calendar · reprint equivalence
    deck.ts                   deck size · copy limits · evolution-line sanity
    deck-builder.ts           bucket algorithm + proto-deck builder per Sprout Path stage
    trade.ts                  fair-trade scoring · approval triggers
    vault.ts                  threshold → Vault | Trade Binder | Bulk
    budget.ts                 pack spend vs pulled value reconciliation
    fake-check.ts             the 7 checks, weights, confidence band
    explain.ts                card text → reading level, gated by the child's stage
    match.ts                  Even Match: the handicap notch ladder + self-tuning from results
    stage.ts                  Sprout Path: readiness checks, progression, what's missing
  catalog/                  Sync adapters per game · functional-card ↔ print · season calendars
  tokens/                   Design tokens (TS) → CSS vars + RN theme + per-game accent sets
  feedback/                 ◆ Named motion + sound + haptic events, one manifest (§8)
  scan/                     The recognition cascade (§7): image-hash cache · collector-number
                            OCR parse · pgvector art match · candidate ranking · an optional
                            paid-vendor adapter that is a no-op unless configured
  ai/                       ◆ Agent definitions, tools, prompts, guardrails (§6)
  features/                 ◆ Feature registry: one manifest per feature, gates, slot map (§4a)
  db/                       Drizzle schema + migrations + RLS policies
  ui/                       Layout primitives + components, parent and kid variants
docs/  ·  design/
```

**The rule that keeps this honest:** `packages/engine` depends on nothing — not React, not Next,
not the DB, not the network. Plain data in, plain data out. If a rule is hard to put there, it is
tangled with presentation and needs separating first.

---

## 3. Kid Mode: the security model

```
Parent signs in        → Supabase Auth session   (httpOnly, long-lived)
Parent enters Kid Mode → kid_session             (our own signed JWT, httpOnly, 4h, scoped)
                          { account_id, child_id, scope: "kid", stage, exp }
PIN on /kid/leave      → kid_session destroyed, parent session resumes
```

Three independent layers, because one is not enough:

1. **Middleware denies by default.** Any `(app)/kid/*` request without a valid `kid_session`
   redirects to `/parent/kid-mode/enter`. Any `(app)/parent/*` request carrying only a
   `kid_session` redirects to `/kid`.
2. **A single data layer for kid routes.** `requireKid()` returns `{ accountId, childId }` and
   nothing else, and kid routes may only reach the database through `kidDb(childId)` — a thin
   wrapper that injects `child_id` into every query. There is no code path from a kid request to
   another child, the budget, the rules, or billing, because the only available query builder
   cannot express it.
3. **Supabase RLS as the backstop.** Every table carries `account_id`; policies restrict rows to
   the authenticated account via `account_member`. If app code is ever wrong, the database still
   refuses cross-account reads. RLS is defence in depth, not the primary control — the primary
   control is layer 2, because RLS alone cannot express "this child but not their sibling's
   budget".

Plus:

- **The PIN is hashed (Argon2id), verified server-side**, rate-limited to 5 attempts / 15 min per
  account with a 60-second lockout. Never compared on the client.
- **Kid write scope is append-mostly:** create scans, create collection items, move a card
  between the child's own locations, create decks, propose a trade, answer check-ins, record a
  game played. It cannot delete history, override the vault rule, change a rule, or touch
  another child.
- **Anything needing a parent creates a `pending_approval`** and shows a friendly "Ask a
  grown-up" screen. It never fails silently and never merely refuses — the approval request is
  the feature.
- **Analytics is a no-op while a `kid_session` exists.** Enforced inside the single exported
  `track()`; there is no second path to PostHog.
- **The AI assistant has no open input in Kid Mode** (§6).

---

## 4. Multi-game from day one

The seam is narrow and cheap now; retrofitting it means migrating a live collection schema.

```ts
// packages/engine/rules/index.ts
export interface GameRules {
  id: 'pokemon' | 'lorcana';
  deckSize: number;                      // 60
  maxCopiesPerName: number;              // 4
  exemptFromCopyLimit(c: Card): boolean; // basic Energy
  isLegal(print: Print, at: Date): Legality;
  zones: ZoneSpec[];
  deckRoles: RoleSpec[];                 // star · line · helper · trainer · energy
  accentFor(card: Card): string;         // type / ink colour token
}
```

- **Every catalogue and collection table carries `game_id`.** Cards, prints, sets, decks,
  collection items, trades.
- **One sync adapter per game** in `packages/catalog`, same output shape.
- **Tokens carry a per-game accent set** — Pokémon energy types, Lorcana inks — resolved through
  `accentFor()` so no component ever switches on a game name.
- **The Family Game Library tags which games each house game works with.** Most of them (Type
  Clash, Evolution Race, Binder Bingo, Pile Sort Sprint, Trade Fair) work with any TCG, which
  makes the second game cheap on the play side as well as the data side.
- **Child profiles can collect more than one game.** A game switcher sits at the collection
  level, not the account level.

---

## 4a. The feature shell

Features mount and retire; the frame does not. Full rules and the registry are in
`docs/08-feature-plugins.md` — this is the implementation shape.

```
packages/features
  registry.ts        every Feature manifest, in mount order
  gates.ts           evaluate age | intent | data | stage gates against a snapshot
  slots.ts           ParentSlot / KidSlot unions + per-screen slot order
  snapshot.ts        the one query that feeds gate evaluation
```

**One state snapshot, computed server-side per request and cached per child:**

```ts
interface FamilySnapshot {
  childId: string; age: number; tier: KidTier; stage: 0|1|2|3|4;
  intents: Intent[];                       // from onboarding, editable in settings
  daysActive: number;
  counts: { cards: number; duplicates: number; trades: number;
            spendEntries: number; decks: number; checkins: number };
  maxSetProgress: number;                  // cards in the fullest set
  hasLegal60: boolean;
  birthdayWithinWeeks: number | null;
  showPricesToChild: boolean;              // parent-set, Pro only
  hidden: string[];                        // feature ids the parent dismissed
}
```

**How a screen renders.** No screen imports a feature. It declares its slot order; the shell
resolves which features are mounted and fills them:

```tsx
<Screen>
  {useSlots('parent.home').map(f => <f.Component key={f.id} snapshot={snap} />)}
</Screen>
```

`useSlots` filters the registry by slot, evaluates `unlock` and `retireWhen` against the
snapshot, drops anything in `hidden` or below `minTier`/`minAge`, and sorts by priority. An
unmounted feature renders **nothing** — not a disabled card, not a zero, not a placeholder.
Empty slots collapse out of the layout entirely, which is why day one is a short screen rather
than a sparse one.

**Mount notices.** When a feature's gate flips from false to true, the shell writes a
`feature_mount` row and the parent's home shows one plain line explaining why, with a Hide
control that writes to `hidden`. No celebration, no badge, no tour.

```sql
feature_mount    account_id, child_id NULL, feature_id, reason, mounted_at,
                 acknowledged_at, hidden_at
child_intent     child_id, intent, source('onboarding'|'settings'|'inferred'), set_at
```

**Tier changes are proposed, never automatic.** When a child's age or stage would move them up a
tier, the Coach proposes it and the parent confirms — a child's interface changing shape
overnight is disorienting. The snapshot's `tier` is the parent's stored choice; age and stage
only supply the default and the prompt.

**Testing the gates matters more than testing the screens.** The registry is pure data and
`gates.ts` is a pure function, so the whole progression is unit-testable: given a snapshot,
assert exactly which features mount. Add a golden test per milestone — day 1 age 6, day 1 age
11 with shop intent, month 6 Explorer, month 18 Pro — and a regression in the progression shows
up as a diff rather than as a parent seeing an empty budget chart.


---

## 5. Data model

Supabase Postgres, Drizzle schema. IDs are **ULIDs generated client-side** so the offline queue
can reference rows before they sync.

```sql
-- ── Identity: the parent is the only account holder ─────────────────────────
account            id, email, name, created_at, deleted_at
                   pin_hash, pin_failed_count, pin_locked_until
                   vault_threshold_cents DEFAULT 500
account_member     account_id, user_id, role('owner'|'co_parent')   -- Pod tier; RLS keys on this

player_profile     id, account_id, kind('child'|'parent'), display_name, age_band,
                   birth_year NULL, avatar_key, stage SMALLINT DEFAULT 0,
                   created_at, archived_at
  -- kind='parent' holds a deck and cards but no vault rule, budget, digest or Kid tier,
  -- so the parent can play rather than only supervise (docs/09-assistant.md §4)
  -- No email, username, password or public identifier. birth_year is nullable and
  -- collected only when a tournament division needs it.
stage_event        child_id, from_stage, to_stage, reason, at   -- the Sprout Path history

-- ── Catalogue: dual layer (functional card + exact print), per game ─────────
game               id, name, deck_size, max_copies
functional_card    id, game_id, name, supertype, subtype, stage, evolves_from,
                   hp, types[], rules_text, effect_hash   -- effect_hash → reprint equivalence
print              id, functional_card_id, set_id, collector_number, rarity,
                   variant('normal'|'holo'|'reverse'|'promo'),
                   regulation_mark, image_url, released_at
                   -- image_url is hot-linked, never mirrored
card_set           id, game_id, slug, name, series, symbol_url, released_at, code
price_snapshot     print_id, source, currency, market_cents, low_cents, captured_at
                   -- append-only, daily; latest-per-print via a materialised view

-- ── Season rules as data, never code ────────────────────────────────────────
rotation           game_id, effective_on, legal_marks[], announcement_url
division           game_id, season, name('junior'|'senior'|'masters'), born_on_or_after

-- ── The child's collection ──────────────────────────────────────────────────
collection_item    id, account_id, child_id, game_id, print_id, quantity,
                   location('vault'|'trade_binder'|'bulk'|'deck'),
                   condition, acquired_via('pack'|'single'|'trade'|'gift'|'unknown'),
                   scan_id NULL, acquired_at, note
item_move          item_id, from_location, to_location, from_child, to_child,
                   reason, actor('parent'|'kid'|'auto'), created_at
                   -- this log is what settles the sibling argument

scan               id, account_id, child_id NULL, image_key, image_hash,
                   status('queued'|'identified'|'ambiguous'|'failed'|'manual'),
                   candidates JSONB, chosen_print_id NULL,
                   mode('parent'|'kid'), created_at, resolved_at

-- ── Decks ───────────────────────────────────────────────────────────────────
deck               id, account_id, child_id, game_id, name,
                   kind('proto_12'|'proto_21'|'full_60'), stage,
                   status('draft'|'legal'|'illegal'), last_checked_at, legality JSONB
deck_card          deck_id, print_id, quantity,
                   role('star'|'line'|'helper'|'trainer'|'energy')

-- ── Trades ──────────────────────────────────────────────────────────────────
trade              id, account_id, child_id, counterparty_label, happened_at,
                   verdict('fair'|'uneven'|'lopsided'), delta_cents, reasons JSONB,
                   status('proposed'|'approved'|'rejected'|'completed')
trade_line         trade_id, direction('out'|'in'), print_id, quantity, value_cents
pending_approval   id, account_id, child_id, kind('trade'|'vault_release'|'spend'),
                   payload JSONB, status, created_at, decided_at, decided_by

-- ── Money ───────────────────────────────────────────────────────────────────
budget_period      account_id, child_id NULL, month DATE, planned_cents
spend_entry        id, account_id, child_id NULL, occurred_on, amount_cents,
                   kind('pack'|'box'|'single'|'supplies'|'event'), note,
                   pulled_value_cents NULL

-- ── Wishlist / gifts ────────────────────────────────────────────────────────
wishlist           id, account_id, child_id, name, share_token UNIQUE NULL, share_expires_at
wishlist_item      wishlist_id, print_id, rank, reason

-- ── Play & learning ────────────────────────────────────────────────────────
game_play          id, account_id, child_id, slug, players, minutes, played_at, rating NULL
                   -- the family-games log; proves the screen-free claim in the data
lesson_progress    child_id, stage, step, completed_at

-- ── Assistant ──────────────────────────────────────────────────────────────
chat_thread        id, account_id, created_at
chat_message       id, thread_id, role('assistant'|'parent'|'system'),
                   body TEXT NULL, components JSONB,   -- the rendered component contract
                   evidence JSONB,                     -- tool calls + timestamps behind it
                   coach_step_id NULL, created_at
                   -- append-only; the component IS the citation
kid_question       id, child_id, print_id, question_key, answer_cached_at, asked_at
                   -- tap-to-ask: a card id and a question id, never free text.
                   -- Surfaces in the parent's daily log.

-- ── Play ───────────────────────────────────────────────────────────────────
match              id, account_id, child_id, parent_profile_id, stage,
                   handicap_notch SMALLINT, winner('child'|'parent'), margin,
                   played_at, handicap_shown BOOLEAN
                   -- self-tuning reads the last 3 rows for this pair

-- ── The parent relationship loop ───────────────────────────────────────────
checkin_response   id, child_id, prompt_key, answer JSONB, created_at
digest             id, account_id, child_id, for_date, payload JSONB, emailed_at
coach_step         id, account_id, child_id NULL, kind, title, body, cta JSONB,
                   priority, state('open'|'done'|'dismissed'|'expired'),
                   generated_by('rule'|'agent'), evidence JSONB,
                   created_at, expires_at, resolved_at
                   -- evidence records which rows justified the suggestion, so a parent
                   -- can always see why, and so a bad suggestion is debuggable

-- ── Commerce ────────────────────────────────────────────────────────────────
entitlement        account_id, plan('free'|'binder'|'starter'|'pod'),
                   source('stripe'|'appstore'|'playstore'|'manual'),
                   status, period_end NULL, is_lifetime, external_ref
usage_counter      account_id, period, metric('scan'|'trade_check'|'explain'|'agent'), count

-- ── Phase 4 ─────────────────────────────────────────────────────────────────
pod                id, name, created_by_account
pod_member         pod_id, account_id, joined_at, status
device             id, account_id, label, platform, last_seen_at, push_token NULL
```

**Deliberate choices:**

- **`functional_card` vs `print` is not over-engineering.** Legality and reprint equivalence
  operate on effect identity; pricing, variants and the fake-card reference photo operate on the
  exact print. Collapsing them breaks one or the other.
- **`price_snapshot` is append-only.** A trade's fairness must still make sense a year later, so
  the price on the day is kept. Overwriting prices destroys the trade history's meaning.
- **`item_move`, `trade` and `game_play` are the product**, not audit noise. The parent-facing
  value is the history: first-class, immutable, never cascade-deleted.
- **`coach_step.evidence`** makes the AI's suggestions inspectable. An agent that cannot show its
  reasons is an agent nobody will trust with their child's hobby.
- **`usage_counter` is server-side.** A limit enforced in the UI is not a limit.

---

## 6. The AI assistant

Built on the Vercel AI SDK. It is **agentic in the useful sense** — it calls tools against real
family data and produces concrete next steps — and deliberately **not** a chat window where a
parent types into the void.

### Four surfaces

| Surface | Who | Shape | Model |
| --- | --- | --- | --- |
| **Coach** (`/parent/next`) | Parent | Generates `coach_step` rows on a schedule and after key events. Not a chat. | Larger model, runs in a trigger.dev job |
| **Ask** (`/parent/ask`) | Parent | Open question, answered against the questions library **and** their own data | Streaming, mid-size |
| **Explain** (card text) | Both | Tightly templated: one card + a stage → a reading-level explanation | Small, cached hard |
| **Deck help** | Parent, or kid via taps | Suggests cards for a bucket from what they own | Tool-calling, deterministic engine does the maths |

### Tools the agent may call

Read-only, scoped to one account, each a thin wrapper over `packages/engine` so **the agent
never does arithmetic or rules reasoning itself**:

```
getChild(childId)                  getCollectionSummary(childId, filters)
getStageReadiness(childId)         getMissingForDeck(deckId)
getBudgetMonth(month)              getRecentTrades(childId, n)
getRecentScans(childId, n)         getCheckinAnswers(childId, n)
findProtoDeck(childId, stage)      suggestGames(childId, players, minutes)
getUpcomingLeague(accountId)       priceRange(printId)
```

Writes are a separate, narrow set — `proposeCoachStep`, `draftWishlist` — and **every write is a
proposal a parent confirms.** The agent never spends money, never completes a trade, never
changes a rule, never moves a card, and never emails anyone.

### Guardrails, which are the actual design work

1. **No open text input in Kid Mode, ever.** A child cannot type to a model. The only AI a child
   touches is "snap a card → get an explanation", where the input is a card id and a stage, and
   the output is validated against the card's real printed text before it is shown. This is a
   COPPA posture, a safety posture, and a cost control at once.
2. **Grounded or silent.** Every factual claim must come from a tool result. If the tools return
   nothing useful, the Coach says there is nothing to do this week. A model's recollection of a
   card or a price is never shown to anyone.
3. **The engine decides, the model explains.** Legality, fairness, budget maths, deck legality
   and stage readiness are pure functions. The model's job is to choose what matters now and say
   it warmly in two sentences. It is never the arbiter of a rule.
4. **No child data in training, ever**, and no third-party disclosure of a child's data for
   model improvement — both now require separate consent under the amended COPPA Rule, and the
   answer here is simply no. Set the provider flags to disable retention and log it.
5. **No prices or value framing in anything a child sees.**
6. **Never alarmist, never guilt.** Prompts explicitly forbid streak language, urgency,
   "you haven't…" framing, and any implication the parent is failing.
7. **Caching and budget.** Explanations cache by `(print_id, stage)` — the same Charizard
   explanation is generated once for everybody. Coach runs are scheduled, not per-pageview.
   `usage_counter` tracks agent calls per account so cost is observable per plan before it is a
   surprise.
8. **Every output is reviewable.** `coach_step.evidence` lists the rows behind it and the UI can
   show "why am I seeing this?".

---

## 7. Scan pipeline — a free cascade, cheapest layer first

Recognition is the only part of this product a vendor would charge per use for, and we do not
need one. Our problem is much narrower than a general recognition service's: the photo comes
through **our own** card-shaped capture frame, it is a Pokémon card, and we already hold the
complete catalogue. More importantly, the product is designed to **ask rather than guess**, so a
90%-accurate free pipeline with a good candidate picker beats a 97% paid one — the remaining 10%
costs a child one tap.

```
Kid taps SCAN
  └─ capture (getUserMedia on web / expo-camera on native), card-shaped frame guide
     └─ downscale ~1600px, STRIP EXIF incl. GPS, on the client   ← never skip
        └─ sha256 → image_hash
           │
   LAYER 1 ├─ hash cache hit → return the known print instantly, nothing else runs
           │
   LAYER 2 ├─ OCR the bottom-left strip (we control the frame, so we know where it is)
           │    "029/103" → exact match on print.localId + set.cardCount.official
           │    native: Apple Vision / ML Kit, on-device, free
           │    web:    Tesseract.js (WASM), or the same crop server-side
           │    → single match? identified. done.
           │
   LAYER 3 ├─ pgvector nearest-neighbour on the art-window crop
           │    resolves what OCR missed, and disambiguates reprints sharing a number
           │    → confident single match? identified.
           │
   LAYER 4 ├─ ambiguous → kid picks from 3 big card images
           │    this is the DESIGNED path, not a failure mode
           │
   LAYER 5 ├─ nothing → manual search by name
           │
   LAYER 6 └─ optional: a paid vendor or a vision model, for the few that fail 2–5
                  sends the IMAGE ONLY — no child id, no account id, no filename

   then engine/vault.ts assigns location from price + threshold + duplicates
   then feedback.emit('card.reveal.<rarity>') → the reveal
```

**Why layer 2 carries most of the load.** Every modern card prints its collector number
bottom-left, and TCGdex gives us `localId` plus the set's official count — so the printed
`029/103` *is* a catalogue key. Number plus set size is close to unique, and cropping to the
strip before OCR makes it both fast and accurate. Expect this to resolve the large majority of
current-era cards on its own.

**Building layer 3.** One indexing job: fetch every card's `low.png` (~65KB each, about 1.3GB
transient across 21,000 cards), compute an embedding, store the vector in pgvector — which ships
with Supabase. **We store vectors, never the images**, which is both cheap and consistent with
the IP posture. Re-run per set release from the same sync job (§10).

**Rules:**

- **Never silently guess.** Below the confidence threshold, always ask. A wrong card entering a
  9-year-old's collection is worse than a question.
- **EXIF stripping is on the client, before upload.** Kids photograph cards in their bedrooms.
- **The hash cache plus layers 2–3 are why "unlimited scans" is simply true** rather than a
  promise resting on an unverified vendor price. Scanning costs a hash lookup.
- **Known gaps, and what covers them.** Pre-2003 cards and many promos have no `X/Y` number, so
  the "are my old cards worth anything" case falls to layer 3 or manual search. Glare and holo
  patterns degrade both OCR and embeddings — mitigate in the capture UI with the frame guide, a
  "tilt away from the light" hint, and an easy retake.
- **Web OCR is meaningfully worse than native.** Tesseract.js on a stylised foil card is
  mediocre, so the web app leans harder on layers 3–4 while native gets Vision/ML Kit for free.
  This is a real argument for pulling the native app forward.
- **Layer 6 stays an adapter behind one interface.** It may never be enabled; if it is, it is a
  rounding error rather than a per-scan tax, and the choice can be made later on measured data.


---

## 8. One feedback system for web and iOS

Sounds, sparkles and haptics are specified **now**, in a shared package, so the native app is
identical rather than a re-interpretation.

```ts
// packages/feedback — named events, declared once
export const events = {
  'card.flip':            { motion: 'flipY 320ms spring',       sound: 'flip',    haptic: 'light'  },
  'card.reveal.common':   { motion: 'scaleIn 240ms ease-out',   sound: 'reveal',  haptic: 'light'  },
  'card.reveal.rare':     { motion: 'scaleIn + sheen 420ms',    sound: 'chime',   haptic: 'medium', particles: 'sparkle-12' },
  'card.reveal.ultra':    { motion: 'scaleIn + sheen + bloom',  sound: 'fanfare', haptic: 'success', particles: 'sparkle-28' },
  'vault.lock':           { motion: 'rimDraw 360ms',            sound: 'latch',   haptic: 'medium' },
  'binder.place':         { motion: 'dropIn 200ms',             sound: 'slot',    haptic: 'light'  },
  'trade.verdict.fair':   { motion: 'beamSettle 500ms spring',  sound: 'ding',    haptic: 'success' },
  'trade.verdict.uneven': { motion: 'beamTilt 500ms',           sound: 'thud',    haptic: 'warning' },
  'stage.complete':       { motion: 'badgePop 600ms',           sound: 'levelup', haptic: 'success', particles: 'confetti-24' },
  'pin.key':              { motion: 'none',                     sound: 'tap',     haptic: 'selection' },
} as const;
```

| | Web | Native |
| --- | --- | --- |
| Motion | Web Animations API / CSS, from the same spec strings | Reanimated |
| Sound | `Audio` with a preloaded sprite | `expo-av` |
| Haptics | Vibration API where present, otherwise ignored | `expo-haptics` |
| Particles | Canvas, one small emitter | Skia or Canvas |

Rules: every clip under 300 ms and mixed quiet; **sound on by default in Kid Mode, off in Parent
View**; respect the iOS silent switch; one global mute in settings; `prefers-reduced-motion` (and
the iOS Reduce Motion setting) drops motion and particles while keeping the state change
readable. Sounds are warm and physical — paper, a latch, a soft chime — never arcade coins, and
never a sound that rewards *spending*.

---

## 9. Offline and multi-device (phase 4, designed now)

- **Client-generated ULIDs** for every row a client can create, so a scan taken with no Wi-Fi at
  the card shop is a real local row immediately.
- **An append-only op log** (`{ id, entity, op, payload, client_ts }`) in IndexedDB on web and
  expo-sqlite on native. Sync replays the queue and ignores ops already applied by id —
  **idempotent by construction**, the only reliable property when a tablet reconnects on a shop's
  bad Wi-Fi mid-pack-opening.
- **Conflict policy, stated once:** collection quantities are last-write-wins per field; moves,
  trades, scans and game plays are append-only so they cannot conflict. Choosing append-only for
  exactly the entities that matter is what makes this tractable without CRDTs.
- **Parent phone + child iPad** are two devices on one account: the iPad holds a long-lived
  `kid_session` for one child, the parent's phone a parent session. A Kid Mode write that crosses
  a threshold creates a `pending_approval` and pushes to the parent's device. No pairing flow
  beyond signing in and entering the PIN.

---

## 10. Catalogue sync

A scheduled trigger.dev job, daily, per game:

1. Pull the game's source (TCGdex for Pokémon — free, keyless) → upsert sets, functional cards,
   prints.
2. Compute `effect_hash` (normalised name + attacks + abilities + rules text) → reprint
   equivalence.
3. Append today's `price_snapshot`; refresh the latest-price materialised view.
4. Resolve legality from `rotation` + regulation marks + reprint equivalence — all in
   `packages/engine`, pure and tested.
5. Re-check stored decks; flag cards that are *about to* rotate.
6. For any print new or changed since the last run, fetch its `low.png`, compute the art-window
   embedding, and upsert the pgvector row that layer 3 of the scan cascade searches. Images are
   not retained — only the vector.
7. On-demand revalidate changed `/cards/*` and `/sets/*` pages.
8. Fall back to the `PokemonTCG/pokemon-tcg-data` GitHub JSON when the API is down — it does not
   share the API's failure mode.

Adding a season is a data change: one `rotation` row when a rotation is announced (with a future
date, so cards show "rotating soon" and flip by themselves), one `division` row per season.
**No deploy, ever.**

---

## 11. Privacy and data handling

Driven by the amended COPPA Rule, in force since 2026-04-22.

- **A child is a row, not a user.** Enforced by the schema: no credential columns exist.
- **Neutral age screening** at sign-up — the parent confirms they are the parent and 18+, with no
  pre-filled age and no nudge toward an answer.
- **Written retention policy, implemented as code:** scan images deleted 90 days after a print is
  identified (the `print_id` is kept, the photo is not, unless pinned); raw vendor responses after
  30 days; deleting a child hard-deletes their items, scans, decks, trades, plays and check-ins
  within 7 days.
- **Third-party disclosure is enumerated and minimal.** Scan images reach the recognition vendor
  with no child or account identifier. AI calls carry derived facts, never raw identifiers. The
  privacy policy names every processor.
- **No child data for advertising or model training.** Provider retention flags off.
- **No third-party analytics in Kid Mode**, enforced in code.
- **Export and delete** are self-service, not an email request.
- `/safety` states all of this in plain language — a marketing asset as much as a legal one, and
  the reason a cautious parent trusts us over an anonymous scanner.

---

## 12. Build order

1. **`packages/engine` with tests, before any UI.** Vault assignment, trade fairness, stage
   readiness, proto-deck building, deck legality, budget reconciliation. Pure functions, cheap to
   get right in isolation, expensive to untangle later.
2. **`packages/tokens` + `packages/ui` layout primitives**, then **`packages/features`** with
   the registry, the gates and a golden test per milestone. The fixed skeleton and the slot map
   exist before any screen, so nothing is laid out ad hoc and no feature is built twice.
3. **`packages/catalog` + the sync job**, including the embedding index. Nothing is demonstrable
   without real cards, and layer 3 of the scan cascade needs the vectors in place.
4. **The scan → identify → vault → reveal loop, end to end, on one device.** This is where the
   product is proved or disproved. Before auth polish, before billing, before marketing.
5. **Supabase Auth + PIN + Kid Mode scoping**, with tests asserting a kid session cannot reach
   parent data or a sibling's rows.
6. **Sprout Path + proto-decks from their own collection** — the strongest differentiator.
7. **Budget tracker** (justifies the price), then **digest + check-ins** (justify month two).
8. **`player_profile { kind }`**, then **`engine/match.ts`** — the parent's deck built from the
   child's spares, the Card Trainer, and Even Match. This is the pair most likely to make a
   family play a second time, and neither needs new infrastructure.
9. **The chat surface** with the component contract, replacing the separate Coach card and Ask
   page, once there is enough real state for it to say anything true. Then tap-to-ask in Kid
   Mode, Explorer and up.
9. Marketing site, questions library and free tools — cheapest acquisition the product will ever
   have, and buildable in parallel throughout.
