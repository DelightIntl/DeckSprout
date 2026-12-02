# Product

<!-- impeccable:product-schema 1 -->

Derived from the user's own briefs in this project's planning conversation (2026-11-27), not
from an inferred interview. On 2026-11-28 the owner adopted the family blueprint
(`docs/12-family-blueprint.md`), and on 2026-11-30 the hobby ecosystem brief
(`docs/13-hobby-ecosystem.md`), which extends it. Both win wherever this file or
`docs/02-product.md` disagree, 13 over 12.
The native app lives in `../DeckSproutApp`.

## Platform

adaptive

Phase 1–4 is a responsive web app (Next.js) used on iPhone, iPad and desktop. Phase 5 adds
native iOS and Android via Expo, reusing `packages/engine`, `packages/tokens` and
`packages/feedback` unchanged. Design every surface for three widths from the start.

## Stack

Turborepo + pnpm. `apps/web` is Next.js (App Router, TypeScript) on Vercel; `apps/mobile` is
Expo later. Supabase (Postgres + Auth + Storage) with Drizzle ORM and RLS as a backstop.
trigger.dev for jobs, Resend for email, Vercel AI SDK for the assistant, Stripe for web billing
and StoreKit/Play Billing later. Card recognition is built in-house as a free cascade (OCR of
the printed collector number, then a pgvector art match), with a paid vendor behind a swappable
adapter as an unused last resort.
Framework-free packages: `engine` (rules), `catalog` (card data), `tokens` (design), `feedback`
(motion + sound + haptics), `scan`, `ai`, `db`, `ui`.

## Users

**Buyer and primary user: the parent**, in two kinds. The *beginner parent* (the main
acquisition audience) has become the finance and logistics department of a hobby they do not
understand and do not play: they want confidence, plain explanations, buying guidance and a way
to join in. The *experienced parent* already plays or collects and wants deck, collection and
trade tools without being taught what a Pokémon card is. Neither wants portfolio value or
grading.

**Secondary user: the child, initially 7–11**, served in four stages: Together (under 6,
adult-led), Explorer (6–8), Collector (9–11, the primary child experience) and Teen (12–16, with
13–16 controlling optional sharing). Stage sets safety, reading level and density; hobby
experience sets depth; interests (collecting, playing, artwork, friends and trading) set what
comes first. Kid Mode is a PIN-gated view inside the parent's family account, never a child
account.

**Not for:** adult solo collectors, pack-opening investors, grading submitters, competitive
grinders. Each is well served elsewhere, and serving them pulls the design toward the
stock-ticker products this one is differentiated against.

## Product Purpose

Walk a family from a shoebox of random cards to a legal deck at a Saturday League, one small
step at a time: scan and sort what they own, teach the game in the four phases The Pokémon
Company itself publishes, answer the questions parents actually ask, and keep the money and the
trades on the parent's side of the app. Success is behavioural: **weekly active parent–child
pairs** — the child did something and the parent saw it, in the same week.

## Positioning

**Growing better collectors, together.** For children: discover, collect, play, learn and choose.
For parents: understand, guide, protect and decide. For families: enjoy the hobby with the cards
you already own. Scanners, trackers and price tools already exist; the differentiator is the
connection between the child's real hobby and the parent's decisions (wishlist × collection ×
family rules × guidance).

Every card app is built for the collector; this one is built for the person paying. The three
bands are the public organising idea — **A Just Cards · B Kitchen Table · C Shop Day** — and the
Sprout Path is the ladder inside them (Stage 0 Sort & Keep, then TPC's own Basic Battle, Stage 1
Battle, Stage 2 Battle, Beyond Stage 2). The defensible move is official curriculum × the
child's actual collection × an engine that knows the rules: a printed guide tells a club leader
to build a 12-card proto-deck, and we can build it from the cards this child already owns.

## Operating Context

Four distinct use scenes, and they decide the breakpoints:

- **iPhone, in the moment** — standing in a shop with a child asking for something, or at a
  school gate. One hand, thirty seconds, bright ambient light. Scan, trade check, fake check,
  budget glance.
- **iPad, at the table** — propped up between a parent and child, both looking at it. Lessons,
  family games, deck building, Kid Mode as a play station. Longer sessions, shared sightlines.
- **Desktop, at a desk** — the admin and reading session. Collection management, the month's
  budget, the library, settings, wishlist export.
- **Sofa, after bedtime** — phone or laptop, relaxed, longer attention. The digest and the
  reading library.

Also: card data decays on a known schedule (4–6 sets a year, one annual rotation), so anything
stating a fact about the format rebuilds itself from data. Offline matters — shop and car Wi-Fi
is unreliable, and a scan taken with no signal must still be a real local row.

## Capabilities and Constraints

- **Card catalogue:** TCGdex (free, keyless, MIT-licensed data) carrying TCGplayer market
  prices; `PokemonTCG/pokemon-tcg-data` on GitHub as the independent backup. Commercial terms
  for the price data are still unverified.
- **Card art is The Pokémon Company's copyright.** The MIT licence covers data, never artwork.
  Hot-link catalogue images, never mirror them; prefer the child's own scan photo in-product;
  no Pokémon art, logos or trade dress in any paid ad, App Store screenshot or marketing hero.
- **A child is never a user.** Driven by the amended COPPA Rule (in force 2026-04-22): no child
  email, login, password, public profile or chat; neutral age screening; separate consent for
  any third-party disclosure; no child data for advertising or model training.
- **Not the App Store Kids Category** — it forbids purchase prompts, outbound links and
  third-party analytics. Ship under Parenting, with a real parental gate anyway.
- **No single counterfeit test is reliable**, so the fake-card feature is a seven-check
  checklist producing a confidence band with reasons, never a verdict.
- **Recognition costs nothing per scan**, because it is ours: a hash cache, on-device OCR of the
  collector number, and a pgvector match indexed from the catalogue's free images. So "unlimited
  scans" is a fact rather than a bet on a vendor's price. The open question is OCR accuracy on
  foil cards in domestic lighting, which is a testing problem, not a commercial one.

## Brand Commitments

- Name **DeckSprout** — no `Poké`, no `-mon`, no character names; reads as multi-game for the
  Lorcana path.
- Palette pinned by the user (2026-11-27): honey bronze `#f6bd60`, linen `#f7ede2`, cotton rose
  `#f5cac3`, muted teal `#84a59d`, light coral `#f28482`. One palette, two energies: parent
  surfaces restrained, Kid Mode saturated.
- Must carry "Fan-made tool. Not affiliated with The Pokémon Company or Nintendo."
- Pricing (2026-12-02, set by the owner): Free, and **DeckSprout Family at $5.99/month
  or $59.99/year** per family, every child included, no lifetime plan at launch. Below a single
  per-collector tracker (roughly $8/month), so one family subscription is clearly the cheaper
  answer for the household, and priced as a family-hobby companion rather than a collector tool. Child
  safety, parent controls and trading education are never paywalled. Shown on the website's
  /app page only, never in guides. Test $4.99 / $5.99 / $7.99 with real purchases and 60-day
  retention, watching two-child households separately.
- Voice to the parent: plain, calm, specific, never alarmist. To the child: warm, short,
  celebratory, never condescending. No streaks, no guilt, no urgency, ever.

## Evidence on Hand

No users, revenue, testimonials or partnerships. Do not fabricate any. Card names, sets,
collector numbers, HP and prices used in mockups come from live TCGdex data and are real.

## Product Principles

1. The engine decides; the model and the UI explain. Every claim traces to data.
2. A child is never a user, and Kid Mode is enforced on the server, not in React.
3. No prices below 9. From 9, only if the parent switches them on, always with source and date.
   A Vault card is "a keeper", not "$28".
4. Colour encodes data; it never decorates a container.
5. One step at a time. A list of twelve things a parent should do is a list they ignore.
6. Quiet is a valid state. Inventing a task to fill the space is how guidance dies.
7. Build for decay: anything that changes per set rebuilds itself.

## Accessibility & Inclusion

WCAG AA minimum, AAA for body text in Kid Mode. Never colour alone — every state carries an
icon and a word, because the core users are overwhelmingly boys aged 7–11 and roughly 1 in 12
has a colour-vision deficiency. Touch targets 44px parent, 56–72px in Kid Mode by tier. No
typing anywhere in Kid Mode. Card rules text offered at the child's reading stage, with the
original one tap away. Jargon explained inline on first use, because the parent persona does not
know what "regulation mark" or "rotation" means.
