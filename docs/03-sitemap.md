# Sitemap & information architecture

Two zones in one Next.js app, with different rules:

- **`(marketing)`** — public, static, SEO/AEO-optimised, no account. The acquisition engine.
  Every page ends in a free tool or a game you can play tonight. Never a dead end.
- **`(app)`** — authenticated, dynamic, never indexed. Two modes inside it: Parent View and
  Kid Mode.

The public site is organised by **the three bands** (Just Cards · Kitchen Table · Shop Day), so
a parent lands on the part of the journey they are actually in.

```
decksprout.com
│
├── (marketing) ─ public, indexed
│   ├── /                                  Home — the parent's problem, in their words
│   ├── /start                             "Where are you?" → 4 taps → the right band
│   ├── /how-it-works                      The two modes + the Sprout Path, with real screens
│   ├── /pricing                           Plans + the "this pays for itself" budget maths
│   │
│   ├── /questions                         ◆ Parent questions library (the SEO workhorse)
│   │   └── /questions/[slug]               direct answer in 2 sentences, then the tool
│   │
│   ├── /guides                            Guide index, grouped by band
│   │   └── /guides/[slug]
│   │
│   ├── /learn                             ◆ Learn to play — written for the PARENT
│   │   ├── /learn/five-minutes             the game in 5 min for someone who doesn't care
│   │   ├── /learn/card-anatomy             one annotated card; the most-needed page
│   │   ├── /learn/jargon                   ex · Tera · Supporter · Stadium · rotation…
│   │   ├── /learn/path                     the Sprout Path overview, all 5 stages
│   │   ├── /learn/basic-battle             Stage 1 · 6 cards, no deck
│   │   ├── /learn/stage-1-battle           Stage 2 · 12-card proto-deck
│   │   ├── /learn/stage-2-battle           Stage 3 · ~21-card proto-deck
│   │   ├── /learn/beyond-stage-2           Stage 4 · attack text, Abilities, the full 60
│   │   └── /learn/mistakes                 the 10 rules mistakes families make
│   │
│   ├── /play                              ◆ Family Game Library
│   │   ├── /play/[slug]                    one game: rules, print view, parent coaching line
│   │   └── /play/tonight                   pick a game by who's playing and how long
│   │
│   ├── /league                            What actually happens at a local game shop League
│   │
│   ├── /tools                             Free tool index
│   │   ├── /tools/fake-card-check           ▸ the 7-step checklist, no account
│   │   ├── /tools/is-this-card-legal        ▸ regulation mark / rotation lookup
│   │   ├── /tools/trade-check               ▸ one-off fair-trade scale
│   │   ├── /tools/wishlist-builder          ▸ build + share a 10-card gift list
│   │   ├── /tools/what-does-this-card-do    ▸ plain-English card text, by stage
│   │   └── /tools/deck-check                ▸ paste a list → 60-card legality check
│   │
│   ├── /cards                             Programmatic SEO
│   │   └── /cards/[set]/[number]-[slug]    is it legal · is it real · what's it worth
│   ├── /sets                              "which set is this from" + symbol lookup
│   │   └── /sets/[slug]
│   │
│   ├── /for/[audience]                    /for/parents · /for/grandparents · /for/teachers
│   ├── /safety                            Our privacy stance in plain English
│   ├── /about                             Who built it, where the data comes from
│   ├── /legal/privacy · /legal/terms · /legal/childrens-privacy
│   └── /sitemap.xml · /robots.txt · /llms.txt · /opengraph-image
│
├── (auth)
│   ├── /join · /login
│   └── /setup                             The 2-minute wizard ▸ below
│
├── (app)/parent ─ authenticated, noindex, DEFAULT on open
│   ├── /home                              Today: next step · digest · budget rail · alerts
│   ├── /chat                              ◆ Coach + Ask in one thread; renders app components
│   ├── /deck                              ◆ The parent's own deck, built from the kid's spares
│   │   └── /deck/trainer                   ◆ Card Trainer — 12 cards, 5 minutes
│   ├── /match                              ◆ Even Match — the self-tuning handicap
│   ├── /library                           ◆ Readings, shelved by what you're facing now
│   │   └── /library/[slug]                 article view, ends in the tool that acts on it
│   ├── /log                               ◆ Daily log — factual, per child, no screen-time score
│   │   └── /log/[yyyy-mm-dd]
│   ├── /kids                              Child switcher + add child
│   │   └── /kids/[childId]
│   │       ├── /path                       ◆ Sprout Path — current stage, readiness, next
│   │       ├── /collection                 Vault · Trade Binder · Bulk · sets · search
│   │       ├── /decks  · /decks/[deckId]   legality · missing cards · PDF export
│   │       ├── /trades                     history + pending approvals
│   │       ├── /wishlist                   edit · share · print
│   │       └── /digest                     history + check-in answers
│   ├── /budget · /budget/[yyyy-mm]         allowance · spend log · packs vs singles
│   ├── /play                               Game library + what to play tonight
│   ├── /scan                               Parent-side scan (faster, no celebration)
│   ├── /shop-day                           Readiness check + what to buy at the case
│   ├── /rules                              Vault threshold · approvals · per-child limits
│   ├── /settings/{account,pin,plan,privacy,pod}
│   └── /kid-mode/enter                     Pick a child ▸ hand over
│
└── (app)/kid ─ Kid Mode. Scoped token. No outbound links. PIN to leave.
    ├── /                                   SCAN · BINDER · DECKS · PLAY  (+ TRADE)
    ├── /scan · /scan/result/[scanId]       ▸ the one-card ritual, then the reveal
    ├── /binder · /binder/card/[itemId]     Vault (gold) · Trade Binder (green) · Bulk
    ├── /decks/build · /decks/[deckId]      ▸ Deck Builder Buddy, stage-aware
    ├── /play                               ◆ Games I can play right now
    │   └── /play/[slug]                     ▸ big-type rules, step by step
    ├── /trade · /trade/qr                  ▸ Fair Trade Scale · show/scan a trade list
    ├── /table-helper                       ▸ turn checklist + snap-a-card explainer
    ├── /check-in                           ▸ 1–2 tap questions, no typing
    └── /leave                              ▸ PIN pad (the parental gate)
```

---

## The 2-minute setup wizard

Five screens, nothing optional, and no empty state at the end. The highest-leverage flow in the
product: a parent who finishes it has already seen the core value.

1. **"Who's collecting?"** — first name or nickname + age. (Birth year only later, and only if
   they say they go to tournaments, with the reason shown.)
2. **"Where are you right now?"** — the three bands, in a parent's words: *"a pile of cards and
   no idea" / "we want to learn to play" / "he's playing at a card shop"*. Sets the starting
   stage, and therefore everything the Coach says from here on.
3. **"Set a parent PIN"** — 4 digits. One line of why: *this keeps the money and the rules on
   your side of the app.*
4. **"What stays home?"** — vault threshold, pre-filled at $5, one sentence of why.
5. **"Scan your first card"** — hand the device over, or do it yourself. The reveal is the payoff;
   the card lands in the Vault or the Binder automatically. The entire product, in thirty seconds.

---

## Navigation model

**Parent View** — bottom tabs on mobile, sidebar from `md` up:
`Home · Chat · Kids · Budget · More`, with Library, Log, Play, My deck and Shop Day under More. On
desktop the bottom bar becomes a 264px sidebar and all nine destinations are visible at once.. The child switcher is a persistent avatar row on every
`/kids` screen, never buried in settings. **"Hand it over"** (enter Kid Mode) is one prominent
tap on `/home`, because handing the device to a child is a real physical moment that happens
dozens of times a week.

**Kid Mode** — four or five enormous tiles, no tab bar, no back-button ambiguity:
`SCAN · BINDER · DECKS · PLAY · TRADE`. Minimum 64px targets. Exactly one obvious forward action
per screen. The only route out is `/leave`, behind a small, deliberately unexciting corner
button.

**Mode transitions are explicit.** A full-screen transition plays, and the chrome changes colour
completely. A parent must never wonder which mode the device is in; a child must never land in
the parent's app by accident.

---

## The SEO funnel: five clusters, each ending in something to do

Every cluster is a hub plus guides, every one ending in the free tool or game that answers it
for real. The adult-focused competitors write none of this.

| Cluster | Band | Representative queries | Ends in |
| --- | --- | --- | --- |
| **1 · Beginner parent** | A | "my kid got Pokémon cards now what" · "what do the symbols on Pokémon cards mean" · "what to buy a 7-year-old who likes Pokémon" · "how much are my kid's cards worth" | `/learn/card-anatomy` → `/tools/wishlist-builder` |
| **2 · Schoolyard safety & fakes** | A | "how to spot fake gold Pokémon cards" · "my son got scammed trading at school" · "are these Pokémon cards real" · "should I let my kid take cards to school" | `/tools/fake-card-check` |
| **3 · Organisation & storage** | A | "how to organise 1000 Pokémon cards" · "binder vs box" · "what to do with duplicate commons" · "are my old cards still legal" | `/play/pile-sort-sprint` → `/tools/is-this-card-legal` |
| **4 · Learning & family play** | B | "how to play the Pokémon card game with my child" · "Pokémon rules explained simply" · "easy card games to play with Pokémon cards" · "what is My First Battle" | `/learn/five-minutes` → `/play` |
| **5 · Money & financial literacy** | A/C | "packs vs singles which is cheaper" · "teaching kids about money with trading cards" · "how much should I spend on Pokémon cards a month" · "is this a fair trade" | `/tools/trade-check` |
| **6 · Tournaments & shops** | C | "what happens at a Pokémon League" · "Pokémon tournament for kids near me" · "what is the Junior division" · "do you need a deck list" | `/league` → `/tools/deck-check` |

**`/questions` is the workhorse.** Parent questions repeat endlessly and each is a long-tail page
with genuine intent behind it. The format is fixed and non-negotiable: **the direct answer in the
first two sentences**, the detail underneath, then the tool. A parent who got their answer and
left is a win; they come back when the next question arrives, and there is always a next question.

**Programmatic layer.** `/cards/[set]/[number]-[slug]` answers the three things a parent types
verbatim while holding a card: *is it legal, is it real, what is it worth* — with the regulation
mark, rotation status, price range, the fake-card checks for that specific print, and an add-to-
wishlist. `/sets/[slug]` catches set-symbol lookups. Both rebuild from catalogue data on a
schedule, so nothing goes stale by hand.

**Linking rules.** Question → its tool and the guide that explains it. Guide → its tool. Learn
stage → the game that drills it, and the proto-deck builder. Game → the stage it belongs to.
Card page → its set, and the fake-check for that print. Nothing terminates without a next step.

---

## Rendering, indexing and caching

| Zone | Rendering | Indexed | Revalidate |
| --- | --- | --- | --- |
| Marketing, `/questions`, `/guides`, `/learn`, `/play`, `/league`, `/for/*` | Static | Yes | On deploy |
| `/tools/*` | Static shell + client interaction, optional server lookup | Yes | On deploy |
| `/cards/*`, `/sets/*` | ISR from catalogue | Yes | 24h + on-demand after sync |
| Shared wishlist `/w/[token]` | Dynamic, unguessable token | **No** | No cache |
| `(app)/**` incl. Kid Mode | Dynamic, auth required | **No** (`noindex`, `no-store`) | — |

`/llms.txt` lists the tools, questions and games in plain text — "my kid got Pokémon cards, now
what" is now as likely to be asked of an assistant as typed into a search box, and the answer
should be able to name our tool.
