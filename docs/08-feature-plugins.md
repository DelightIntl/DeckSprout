# Features as plugins: what appears when, and why

The app a family sees in week one and the app they see in year two are the same skeleton with a
different set of features mounted in it. This document is the registry and the rules.

---

## 1. The problem this solves

On day one a family has: a pile of cards, a child's age, and nothing else. No collection, no
duplicates, no deck, no trade history, no spend log, no stage. **Every feature except scanning
is an empty state.** A full-featured app shown to that family is a screen of disabled buttons
and zeroes, which reads as "you are behind" before they have done anything.

And the opposite failure is just as real: an eleven-year-old who has been playing at a card shop
for a year, handed the six-year-old's two-tile screen, closes the app and opens an adult one.

So features mount and retire. **The frame never changes; the contents do.**

---

## 2. Four gates, which compose

A feature is visible when its gates pass. Each gate exists because something different is true.

| Gate | Source | Example |
| --- | --- | --- |
| **Age** | Onboarding, one question | Deck ratios never show below 10. Icon-only navigation never shows above 9. |
| **Intent** | Onboarding, the parent's own words | Parent ticks "he trades at school" → Trade Check and Fake Card Check mount immediately, before any trade exists. |
| **Data** | Real rows | Set completion needs ≥10 cards in one set. Budget needs ≥1 spend entry. Nothing shows a zero. |
| **Stage** | Sprout Path readiness | Deck Builder's 12-card mode needs Stage 2; the full 60 needs Stage 4. |

**Intent is the gate that makes this humane.** Data gates alone mean a parent has to earn every
feature by using the app, which is backwards — they already know their situation. Asking once,
in their own language, lets the app arrive configured. A parent who says "he wants to go to the
card shop" gets Shop Day on day one even with an empty collection, because the *need* is real
even though the data isn't.

**The rule that keeps it from feeling creepy:** when a feature mounts on its own, the parent
gets one plain line saying why, and a way to hide it. *"Trade Check is now on your home screen,
because Leo logged his first swap. Hide it."* No feature ever appears silently, and nothing is
ever unlocked with a celebration — this is not a game.

---

## 3. The feature registry

`packages/features` exports one manifest per feature. The shell reads the registry, evaluates
gates against state, and fills slots. No screen imports a feature directly.

```ts
export interface Feature {
  id: string;
  name: string;
  surface: 'parent' | 'kid' | 'both';
  slot: { parent?: ParentSlot; kid?: KidSlot };
  priority: number;              // order within a slot
  minTier?: KidTier;             // 'guided' | 'explorer' | 'pro'
  minAge?: number;
  requires?: string[];           // other feature ids
  unlock: Gate;                  // { allOf | anyOf | age | intent | data | stage }
  retireWhen?: Gate;             // moves to Library or disappears
  explain: string;               // the one line shown when it mounts
}
```

### The registry, in mount order

| # | Feature | Surface | Unlocks when | Retires |
| --- | --- | --- | --- | --- |
| 1 | **Scan & identify** | both | always — this is the floor | never |
| 2 | **Vault / Swap split** | both | always (threshold set in onboarding) | never |
| 3 | **Card reader** — what is this card, is it legal, is it real | parent | always | never |
| 4 | **Reading: first steps** | parent | always | at Band B |
| 5 | **Set completion** | both | ≥10 cards in one set | never |
| 6 | **Duplicates → Swap list** | both | ≥3 duplicates | never |
| 7 | **Daily log** | parent | ≥2 days of activity | never |
| 8 | **Weekly digest** | parent | ≥1 check-in answered | never |
| 9 | **Fake Card Check** | parent | intent `fakes` or `trades_at_school`, or a card worth >3× the vault threshold arrives by trade | never |
| 10 | **Budget tracker** | parent | intent `spending`, or ≥1 spend entry, or day 7 with ≥20 cards | never |
| 11 | **Trade Check** | both | intent `trades_at_school`, or ≥1 trade, or ≥5 duplicates | never |
| 12 | **Trade history** | parent | ≥2 trades | never |
| 13 | **Sprout Path: Basic Battle** | both | age ≥6 and intent `learn`, or ≥20 cards and age ≥6 | at Stage 2 → Library |
| 14 | **Family games (3)** | both | Basic Battle mounted | never |
| 15 | **Table Helper** | both | Stage ≥1 | never |
| 16 | **Deck Builder — 12-card proto** | both | Stage 2 | at Stage 4 → becomes full builder |
| 17 | **Family games (full library)** | both | Stage ≥2 | never |
| 18 | **Collection search & filter** | parent | ≥60 cards | never |
| 19 | **Deck Builder — full 60** | both | Stage 4, or age ≥10 and intent `shop` | never |
| 20 | **Legality & rotation warnings** | both | a deck exists with ≥40 cards | never |
| 21 | **Shop Day Co-Pilot** | parent | intent `shop`, or a legal 60 exists | never |
| 22 | **Deck list PDF** | parent | Shop Day mounted and a legal 60 exists | never |
| 23 | **Wishlist** | both | ≥1 card the child wants and cannot afford, or a birthday within 6 weeks, or 1 Nov–24 Dec | never |
| 24 | **Ask** | parent | day 3 | never |
| 25 | **Coach** | parent | day 7, and ≥2 other features mounted | never |
| 26 | **Prices visible to the child** | kid | tier Pro **and** the parent explicitly enables it | never |
| 27 | **Second child** | parent | parent adds one | never |
| 28 | **Play Pod** | parent | Pod plan and ≥1 linked parent | never |

**Nothing in that list is a surprise to the parent**, because items 9–11 and 21 all have an
intent path: if they said it in onboarding, it is there from the start.

**Why the Coach is last (#25).** An assistant with nothing to observe produces generic advice,
which is worse than silence and teaches the parent to ignore it. It needs a week of real state
before it can say anything true. Shipping it on day one would be the single easiest way to make
the product feel like a template.

---

## 4. Onboarding: the parent configures the app in 90 seconds

Five screens. Screen 2 is the one that matters.

**1 · "Who's collecting?"** — first name or nickname, and **age**. One number, and it decides:
the Kid Mode tier, the touch-target floor, the type face, which numbers the child sees, whether
prices are even offerable, and which lessons are reachable. Birth year is asked later, only if
they pick the card-shop option, with the reason shown ("tournaments are split by age").

**2 · "What's going on right now?"** — multi-select, in a parent's words, not features:

- ☐ *He just got a pile of cards and I don't know what any of it is* → Band A. Card reader and the first reading are already there.
- ☐ *He trades with friends at school* → mounts **Trade Check** + **Fake Card Check** on day one.
- ☐ *I want to get a handle on what we're spending* → mounts **Budget** on day one.
- ☐ *He wants to learn to play and I don't know the game either* → mounts **Basic Battle** + **family games**.
- ☐ *He already plays at a card shop* → Band C. Mounts **full deck builder**, **legality**, **Shop Day**.
- ☐ *Someone's buying him a present soon* → mounts **Wishlist**.

Nothing is required. A parent who ticks nothing gets the floor: scan, vault, card reader, one
reading. That is a complete, useful app.

**3 · "Set a parent PIN"** — four digits. One line of why: *this keeps the money and the rules
on your side of the app.*

**4 · "What stays home?"** — the vault threshold, pre-filled at $5. **Shown only if they ticked
trading or spending**; otherwise it defaults silently and appears later when Trade Check mounts.
Asking a parent to set a dollar rule before they know what their kid's cards are worth is asking
them to guess.

**5 · "Scan your first card"** — hand it over, or do it yourself. The reveal is the payoff and
the card lands in the Vault or the Swap pile automatically. The whole product, demonstrated, in
thirty seconds.

**What onboarding never does:** ask for a birth date, ask the child anything, require a payment
method, show a feature tour, or present a checklist of things left to set up.

---

## 5. Page slot maps

Every screen is a fixed ordered list of named slots. A feature declares its slot. The shell
renders slots in order and **skips unmounted features without collapsing the frame** — so a
feature appearing never moves anything above it, and the screen a parent learned in week one is
still recognisable in month six.

### Parent Home

| Slot | Day 1 | Month 6 |
| --- | --- | --- |
| `focus` | "Scan a few more and I'll show you what he's got" | Coach step: "Leo's 3 cards from a Water deck" |
| `money` | *(not mounted)* | Budget rail — $40 packs vs $11 pulled |
| `child` | *(not mounted)* | Digest note + today's log summary |
| `collection` | 4 cards just scanned | Set completion ring + recently scanned shelf |
| `tools` | *(not mounted)* | Trade Check · Fake Check · Shop Day |
| `act` | **Hand it over to Leo** | **Hand it over to Leo** |

Day 1 has two filled slots and is not embarrassing about it. The empty slots are absent, not
greyed.

### Kid Home

| Slot | Guided (5–7) | Explorer (8–9) | Pro (10–12) |
| --- | --- | --- | --- |
| `tile.1` | **SCAN** | **SCAN** | toolbar: scan · search · filter |
| `tile.2` | **BINDER** | **BINDER** | — |
| `tile.3` | — | **DECKS** | — |
| `tile.4` | — | **PLAY** | — |
| `strip` | "You found 3 new ones!" | deck progress · set % | list/grid of the collection, with deck and trade rows |
| `exit` | Give it back | Give it back | Leave |

**Guided is two tiles.** Not four greyed ones. A six-year-old with a brand-new pile needs Scan
and Binder, and nothing else exists to need.

### Other surfaces

- **Collection** — `toolbar` (search/filter, ≥60 cards) · `groups` (vault/swap/bulk) · `sets` (≥10 in a set) · `bulk-tools` (≥100 cards)
- **Child detail** — `path` · `collection` · `decks` (Stage 2) · `trades` (≥1) · `wishlist` · `log`
- **Library** — `now` (what you're facing, from state) · `band` · `all` · `read-next`
- **Budget** — `insight` (packs vs singles, ≥1 pack entry) · `rail` · `log` · `add`

---

## 6. Learning the game, two tracks and one table

"Learn to play" is three different jobs and conflating them is why existing content fails the
parent.

**Track P — the parent, so they can help.** Read on a sofa, not at the table. The 5-minute
explainer written for someone who does not care about the game. Card anatomy as one annotated
card. A jargon decoder. Per stage: what it teaches, what you need, how long, the readiness
check, the five-step script, and the three things that go wrong. This track is **reading**, and
it is in the Library.

**Track C — the child, so they can play.** Never an article. A guided session on the device, one
instruction per screen, tap to advance. At Guided it needs no reading at all: pictures of what
to do, HP as big numbers, the app tracking damage. This is **doing**, and it is in Kid Mode.

**Track T — together, at the table.** The actual lesson. The app is the referee and the
scorekeeper, not the game: the cards are on the table and the screen is face-up between two
people. One phase per sitting, and the app says when to stop.

The sequence, following The Pokémon Company's own four phases:

| Stage | At the table | The app's job |
| --- | --- | --- |
| **1 · Basic Battle** | Six Pokémon cards, no deck | Pick the six from what they own · track damage · say whose turn · stop at the knockout |
| **2 · Stage 1 Battle** | A 12-card proto-deck each | **Build the deck from their binder** · explain Energy once · prompt the evolve step |
| **3 · Stage 2 Battle** | ~21 cards, Trainers and Prizes | Add the four Trainers · explain Prize cards · the Weakness reminder |
| **4 · Beyond Stage 2** | The same deck, then a real 60 | Reveal attack text · then Abilities · then legality and the 4-copy rule |

**"Intuitively" means taught by doing.** The first lesson is not a page to read; it is *"go and
get six Pokémon cards — I'll tell you what to do next."* That is also exactly what the official
guide prescribes, including its instruction to **ignore all attack text except the damage
number** until the fourth phase. Progressive disclosure of the rules is the published pedagogy,
not a simplification we invented, and `engine/explain.ts` implements it.

The parent is never required to read Track P first. A family can start a Basic Battle cold, and
the app will teach the adult the same way it teaches the child — one instruction at a time.

---

## 7. How the same UI upgrades

Five mechanisms, in order of how visible they are:

1. **Slots fill.** The commonest change. A new feature appears in its slot; nothing above it
   moves. The parent's muscle memory survives.
2. **A component grows a mode.** The Deck Builder is one component with three modes (proto-12,
   proto-21, full-60) chosen by stage. Not three features. Same screen, same layout, more
   buckets and a legality strip.
3. **The tier steps up.** Kid Mode moves Guided → Explorer → Pro. Targets shrink, the face
   changes, numbers appear, tiles become a toolbar. **The parent is asked before it changes**,
   because a child's interface changing without warning is disorienting: *"Leo's 9 now — want to
   switch him to Explorer? He'll get Decks and Play, and his own Trade Check."*
4. **Numbers switch on.** Set completion at 10 cards, deck ratios at Pro, prices only when the
   parent explicitly allows it. Each is a threshold in the registry, not a redesign.
5. **Features retire.** The Basic Battle lesson leaves Kid Mode at Stage 2 and moves to the
   Library, where it stays findable. Guided-only affordances go at Explorer. Retirement is what
   stops a four-year-old account becoming a cluttered one — most products only ever add.

**The invariant:** the header, the nav, the page margins, the card slip, and the slot order never
change across any of this. Growth happens inside a frame the family already knows.

---

## 8. What ships first

Phase 1 is the floor plus whatever onboarding mounts. That is a small, finished app:

- Onboarding (5 screens) · parent account · PIN · one child
- Scan → identify → Vault/Swap → reveal
- Binder, in the tier the age implies
- Card reader: what is this, is it legal, is it real
- One reading, and the daily log from day two
- **Plus, only if the parent ticked it:** Trade Check, Fake Check, Budget, Basic Battle, Shop Day

Everything else in the registry is a later mount against the same shell. **Nothing is built
twice** — a feature deferred to month six is written against the slot it will occupy, and the
shell does not change when it arrives.
