# The assistant, Even Match, and the parent's own deck

Five proposals, assessed on their merits. Three I'd back as specified, one I'd change, and one
is a correction to a mistake of mine.

---

## 1. Ask belongs in the nav — but as one surface, not two

**Verdict: yes, with a correction.** Don't add Ask as a sixth destination. **Merge the Coach and
Ask into one conversational surface**, because they are the same thing in two shapes: the Coach
is the assistant speaking first, Ask is the parent speaking first. Running them as separate
destinations means two inboxes for the same relationship, and the parent has to guess which one
holds the thing they half-remember.

```
Before   Home · Next · Kids · Budget · Play          (+ Ask and Library buried under More)
After    Home · Chat · Kids · Budget · More
```

The Coach's old design rule — *one step at a time, not a wall of advice* — survives intact,
because a Coach step becomes **a message in the thread with an action button on it**. That is
better than the card I specced before: the thread becomes the history of the family's hobby,
and a parent can reply to a suggestion instead of just dismissing it.

**What does not change:** Home keeps its `focus` slot showing the newest open step, so the
actionable thing is never buried in a scrollback. And the tools stay as direct buttons — a
parent standing at a shop counter with thirty seconds does not want to type. **Chat is the
guidance layer, not the interface to everything.**

**One concern worth naming:** chat invites open-ended questions, and open-ended questions are
where models hallucinate. §2's grounding rule exists specifically to contain that.

---

## 2. The chat renders the app's own components — this is the strongest idea here

**Verdict: yes, and it is what makes this not a chatbot.**

Every question a parent has about this hobby has a visual answer: a card, a price, a deck with
holes in it, a verdict, a chart, a lesson. A text-only chat would be strictly worse than the
tool pages it replaces. A chat that renders **the same components the rest of the app is built
from** is strictly better, because every answer ends in something you can act on — which is the
"never a dead end" rule the whole site is already built on.

### The component contract

The model does not write prose about data. It calls a tool, gets rows, and emits a component.

| Component | Renders | Grounded by |
| --- | --- | --- |
| `text` | A short answer, 2–4 sentences | must cite another component or a reading |
| `card` | The 5:7 slip + name, set, number, HP, legality, price band | `getPrint` · `priceRange` |
| `card.explain` | Plain-English card text at a stage level | the card's printed text, verbatim-checked |
| `deck` | Bucket view with empty slots and what's missing | `getMissingForDeck` |
| `trade.verdict` | The balance beam, inline | `scoreTrade` |
| `budget` | One bar, one comparison | `getBudgetMonth` |
| `compare` | A two-row table (packs vs singles, this card vs that) | the rows behind it |
| `reading` | A Library article card with reading time | the Library index |
| `game` | A family game with players, time, and a Start button | the game registry |
| `lesson` | A runnable Sprout Path phase, launchable to the iPad | `getStageReadiness` |
| `checklist` | Shop-day readiness, ticked against real state | `checkDeckLegality` |
| `match` | An Even Match proposal (§3) | `proposeHandicap` |
| `wishlist.draft` | A proposed list the parent confirms or edits | `draftWishlist` |
| `action` | A button that routes into the app | — |

### Rules

1. **Grounded or silent.** Every factual claim traces to a tool result. The component *is* the
   citation — a card slip in the thread is the evidence, not decoration. If the tools return
   nothing useful, the assistant says so.
2. **The engine decides, the model explains.** Legality, fairness, budget maths, handicaps and
   readiness are pure functions in `packages/engine`. The model chooses what matters now and
   says it warmly. It is never the arbiter of a rule.
3. **No writes without confirmation.** `wishlist.draft`, `match` and `lesson` are proposals. The
   assistant never spends money, completes a trade, changes a rule, moves a card, or emails.
4. **Messages are append-only and parent-visible forever.** The thread is a record, like the
   trade log.
5. **Cache aggressively.** `card.explain` caches by `(print_id, stage)` — the same Charizard
   explanation is generated once for every family, not once per family.

---

## 3. Even Match — the best idea in this round, and it needs a name

**Verdict: yes, and it should be a first-class feature, not a chat answer.**

The problem is real and nobody solves it: **a parent playing their 8-year-old either crushes
them or throws the game, and the child can tell which.** Both outcomes are bad. Being let win
is worse than losing, because it teaches a child that the adult isn't really playing.

So: **Even Match** builds two deliberately unequal sides from the same cards, so the game is
close. The handicap is applied to the parent, in notches, biggest lever first:

| Notch | Handicap on the parent | Available from |
| --- | --- | --- |
| 1 | Ignore Weakness bonuses | Basic Battle |
| 2 | Use only Pokémon under a HP cap | Basic Battle |
| 3 | Bench 3 instead of 5 | Stage 2 Battle |
| 4 | Draw 5 to start instead of 7 | Stage 2 Battle |
| 5 | No Trainer cards | Stage 3 Battle |
| 6 | Take 4 Prize cards to the child's 6 | Stage 3 Battle |

**The part that makes it work: it self-tunes.** After each game the app records who won and by
how much (Prizes left). Two parent wins in a row → one notch harder. Three child wins in a row →
one notch easier. **The target is the parent winning about a third of the time** — the child
usually wins, but not always, which is the only ratio where winning still means something.

**And the handicap is shown openly, not hidden.** From Explorer tier up, the child sees "Dad's
playing with a handicap: no Trainers, 4 Prizes." This is the right call for three reasons: a
child who suspects they're being humoured stops trusting the game; an open handicap reframes the
parent as someone taking on a challenge rather than condescending; and it gives the child
something to aim at — *"next time play me with no handicap."*

Even Match is also the thing that makes §4 necessary.

---

## 4. A parent deck — yes, and it fixes a real gap I had missed

**Verdict: yes. This corrects a flaw in everything above.**

Every spec so far treats the parent as a facilitator who never holds cards: they set rules, read
guides, approve trades, run lessons. But the persona's actual problem is *"I don't understand
this game"*, and the fix they proposed — **scan it, read what it does, then play** — is simply
how anyone learns a card game. Reading about it on a sofa is second best.

A parent with their own deck gets four things no amount of Library content delivers:

1. **They learn 12 cards properly instead of 200 badly.** Depth beats coverage, and 12 is enough
   to play a real game.
2. **Even Match needs two decks.** Without a parent deck, §3 has nothing to balance.
3. **A second legitimate reason to scan**, which is the product's core loop.
4. **The parent stops being a supervisor and becomes a player.** That is the original goal of
   this whole product — getting a parent *into* their child's hobby, not auditing it.

### Where the cards come from, which is the good part

**The child's duplicates.** The Swap pile is full of cards nobody wants and the Bulk pile is
worse — a known, annoying problem with no answer in the product so far.

> *"Leo has 86 cards he'll never use. Twelve of them make you a deck. Want me to build it?"*

This costs nothing, needs no purchase, gives the duplicates a purpose, and is a far better use
of bulk commons than the "donate them" advice every other guide gives. **Build the parent's
starter deck out of the child's junk** — it is also quietly funny in a way parents will repeat.

### Shape

A **parent player profile**, not a child profile. The data model gets
`player_profile { kind: 'child' | 'parent' }` rather than a special case, and a parent profile
simply has no vault rule, no budget, no digest and no Kid Mode tier — it holds a deck, the cards
in it, and progress through reading them.

### The Card Trainer

The "read what each card does" half, and it must not be a wall of text. One card at a time,
twelve cards, about five minutes:

- The card, large, with its real printed text.
- **What it actually does**, in plain language, at the stage the family is playing.
- **What it's for** — *"this is your main attacker"* / *"this one just buys you a turn."*
- Three taps: *got it · explain again · what beats this?*

At the end: *"That's your deck. You know what all twelve do. Go and lose to Leo."*

---

## 5. Kid-side chat — the one I would not ship as asked

**Verdict: no open text input for under-13s. Here is what I would do instead, and why.**

The request is for the assistant to be switchable on for a child's device at 8+. The underlying
need is real and good: a child holding a card wants to know what it does, and asking is the
natural way to find out. But an open text box is the wrong shape for it, for three reasons that
are not about caution:

1. **It changes the legal posture of the whole product.** The amended COPPA Rule governs
   collecting personal information from under-13s. A free-text field is a collection surface by
   definition, and children volunteer personal details unprompted — names, schools, where they
   live, how they feel. Sending that to a model provider is a third-party disclosure that needs
   separate verifiable parental consent. The entire architecture — a child as a row, no child
   account, no credentials to leak — exists to stay out of that workflow. One text box puts us
   back in it.
2. **It is an unsupervised model talking to an eight-year-old.** One bad output ends the brand.
   No prompt is worth that risk when a constrained version delivers the same value.
3. **Free text is not actually what the child wants.** They are holding a card. They want to
   know about *that card*. Typing is the obstacle, not the feature.

### What ships instead: tap-to-ask

The child taps a card and picks from questions generated for that card:

- *What does this attack do?*
- *Is this good in my deck?*
- *What beats this?*
- *Why can't I use this one?* (when it's rotated out)

The request carries a **card id and a question id** — no free text, ever. The answer is checked
against the card's printed text before it renders, and it is cached by `(print_id, question,
stage)`, so it is reviewable, cheap, and identical for every child who asks.

**And the parent sees every question asked**, in the daily log. That turns it into a signal
rather than a black box: *"Leo asked what beats Raikou ex four times this week"* tells a parent
exactly what to help with.

**At 13+ the constraint lifts** — COPPA no longer applies, and by then they are on the Teen view
anyway. That is the honest place to draw the line.

If you want the open box at 8+ regardless, it is buildable: it needs verifiable parental consent
at sign-up, a separate consent record, a moderation layer on both directions, and a provider
agreement with retention disabled. That is a month of work and a permanent compliance surface,
to replace a feature that tap-to-ask already covers. I would spend that month on Even Match.

---

## 6. Parent Home and Budget are still too colourful — you're right, and the cause is mine

**Verdict: correct, and my previous fix treated the symptom.**

I wrote the rule "colour encodes data, never a container" and then put a **four-segment chart
with a three-dot legend on the home screen**, which satisfies the letter of the rule and breaks
its spirit. Counting hues on Parent Home as it stands: two avatar colours, four rail segments,
up to four type bands, honey. Eleven hues in 390 pixels. The rule was right; I broke it.

The real fix is not recolouring. It is **removing the chart from Home**:

| Surface | Before | After |
| --- | --- | --- |
| **Home** `money` slot | Segmented rail + second bar + 3-dot legend | **One sentence and one number.** *"$40 on packs pulled $11."* Tap for the chart. |
| **Budget** hero | Two large coloured numbers, two bars, a legend | **Two bars, labelled directly, no legend.** Ink for the amounts; one coral for the shortfall. |
| **Budget** spend rows | Three tinted icon chips | Hairline rows, no chips. The kind is a word. |
| **Avatars** | Saturated blue and purple circles | Initials in ink on linen, hairline ring. The type band stays the only colour on a card. |

Two additions to DESIGN.md's rules, since both failures were mine and both are general:

> **A chart belongs on the screen that is about the chart.** Elsewhere, state the finding in a
> sentence and link to it. A summary slot gets prose and one number, never a legend.
>
> **Count the hues on the finished screen.** Parent View allows **four**: ink, linen, one honey
> accent, and at most one semantic hue — plus type bands, which belong to the cards. If a screen
> needs a legend to be read, it has too many.

---

## What this adds to the build order

Inserted into `docs/04-architecture.md` §12, after the scan loop and before the Coach:

1. `player_profile { kind }` migration, so the parent can hold a deck.
2. `engine/match.ts` — the handicap ladder and the self-tuning rule. Pure, testable, and the
   thing most likely to make a family play twice.
3. The chat surface with the component contract, replacing the separate Coach card and Ask page.
4. The Card Trainer, which is twelve screens and no new data.
5. Tap-to-ask in Kid Mode, gated to Explorer and above.
