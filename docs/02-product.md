# Product definition

## 1. The product in one sentence

**DeckSprout walks a parent and their child from a shoebox of random cards to a legal deck at
a Saturday League**, one small step at a time — scanning and sorting what they own, teaching
the game in the four phases The Pokémon Company itself publishes, answering the questions
parents actually ask, and keeping the money and the trades on the parent's side of the app.

**What it is not:** a portfolio tracker. We never show a child a price chart and we never tell
a parent their collection is "up 4% this week". Prices exist here for exactly three reasons:
deciding what stays home, judging whether a trade is fair, and showing a parent where their
money went.

---

## 2. The spine: three bands, five stages

Every competitor is organised around *the collection*. DeckSprout is organised around **where
this family is on the journey** — because a parent whose kid just got a tin at a birthday party
needs completely different help from a parent driving to a League Challenge on Saturday, and
nothing on the market tells either of them what to do next.

Three bands, which are how we talk about it publicly:

| Band | The family's situation | What the parent needs |
| --- | --- | --- |
| **A · Just Cards** | A pile arrived. Nobody plays. Cards get sorted, admired, and traded at school. | What is this stuff, what is it worth, what should stay home, is this one fake, what do I buy |
| **B · Kitchen Table** | They want to actually play. The parent does not know the rules either. | Teach us both, in small pieces, using the cards we already own · something to play tonight |
| **C · Shop Day** | The kid wants to go to League at the local game store. | Is the deck legal, what do we bring, what happens there, what do I buy at the case |

Most families start in Band A and **many never leave it** — a parent's guide to the card craze
quotes a shop owner saying most kids see the cards as collectibles rather than a game. So Band A
must be completely satisfying on its own, and the move into Band B must be an invitation the
parent chooses, never a nag.

### The Sprout Path

Inside the bands sits the actual ladder. Stages 1–4 are **The Pokémon Company's own published
curriculum** from the *Learn to Play in Phases* activity guide — we use their names, we credit
the guide, and a parent who searches those names finds language that matches ours.

| | Stage | Equipment | What it teaches | Ready when the child… |
| --- | --- | --- | --- | --- |
| **A** | **0 · Sort & Keep** *(ours)* | The pile | What a card is · rarity and set symbols · what stays in the Vault · how to trade fairly · how to spot a fake | …has cards. That is the only requirement. |
| **B** | **1 · Basic Battle** | **Six Pokémon cards. No deck.** | Active vs Benched · attacking · damage · HP · Knocked Out | …can add and subtract. **Reading not required.** |
| **B** | **2 · Stage 1 Battle** | **A 12-card proto-deck each**, one type each | Basic Pokémon and Evolution · attaching Energy · a hand · turn order | …reads a little, can tell Energy and card types apart, can sit through a longer turn. |
| **B** | **3 · Stage 2 Battle** | **A ~21-card proto-deck each**, two types + 4 Trainers | Trainers · Prize cards · retreating · drawing to start · Weakness and Resistance · the real setup | …can multiply, and is happy to read short text. |
| **C** | **4 · Beyond Stage 2 → Full 60** | A real 60-card deck | Attack text, Abilities, Tools, Stadiums, Special Energy · legality, the 4-copy rule, regulation marks · League play | …is confident with everything above. |

**The thing nobody else can do.** That official guide tells a *club leader* to assemble a
12-card single-type proto-deck. It is a PDF; it has no idea what any child owns. We know the
child's collection, so we can say:

> *"Leo owns 9 of the 12 cards for a Water Stage 1 deck. He needs one more Stage 1 Pokémon —
> he has a Wartortle in his Trade Binder that works. Want me to build it?"*

Official curriculum × the kid's actual binder × an engine that knows the rules. That is the
product, and it is the feature to build first after the scan loop.

**Stages gate on skills, not age** — addition, reading, patience — exactly as the official guide
does. A parent is never told their child is behind; the app asks *"can he add up two numbers
like 30 and 40?"* and moves at the family's pace. Stages can be skipped, and a parent can always
jump straight to a stage.

---

## 3. Who this is for

### The buyer: the parent

A parent of roughly a 6–12-year-old who has become, without consenting to it, the finance and
logistics department of a hobby they do not understand. Not a player. Their mental model is
"expensive cardboard with confusing rules."

What they actually say:

- "He came home and said he traded his Charizard for three cards. Was that okay?"
- "I've spent maybe $200 on packs and I genuinely don't know if he has anything good."
- "He wants me to play with him and I have no idea what any of it means."
- "There are two kids and one pile of cards and I referee it every weekend."
- "My mother wants to buy him cards for his birthday. She's going to buy fakes online."
- "He wants to go to the thing at the card shop Saturday. I don't know what we need."

They pay for: **fewer arguments, less wasted money, no scams, and a way to be part of it.**
They do not pay for: market data, grading, portfolio value, or anything resembling a trading
terminal.

### The user: the child

Three stages of capability. The design must serve all three without becoming three apps.

| | Reading & maths | What they do with cards | Design implication |
| --- | --- | --- | --- |
| **5–7** | Recognises Pokémon, counts in 10s, cannot read multi-clause Trainer text | Sorts, admires, plays Basic Battle or a matching game beside a parent | Highest scam risk — they trade on shiny, not value. Icon-only, no typing, parent co-present. Band A and Stage 1 only. |
| **8–11** | Reads fluently, does the arithmetic | Understands evolution lines, Energy, Prizes; modifies decks; goes to League; trades binders | The core target. Can drive the app alone. Needs real deck building and a trade checker they operate themselves. |
| **12–14** | Full | Tracks meta and prices themselves; wants out of "kid" interfaces | Do not fight it. A plain **Teen view** drops the celebrations and shows prices; the parent keeps the budget view. Churn here is natural and is why lifetime is priced as it is. |

Official product rating is 6+; Play! Pokémon's Junior division is roughly 11 and under. Primary
range **7–11**, with Band A and Stage 1 working properly for 6.

### Who this is explicitly not for

Adult solo collectors, pack-opening investors, grading submitters, competitive grinders. All
well served already, and each one pulls the design toward the stock-ticker product we are
differentiating against. A feature request that would delight a grinder is a signal to decline.

---

## 4. One app, one account, two modes

```
   Parent account (the only real account — email magic link)
        │
        ├── Parent View ......... default on open. Money, rules, guidance, digests.
        │
        └── Kid Mode ............ a *view*, entered from Parent View, left only by PIN.
                 ├── Child profile: Leo (9)     ← a row the parent owns
                 └── Child profile: Maya (7)       no email · no login · no password
```

Non-negotiable rules:

1. **A child is never a user.** No child email, username, password, login, public profile, chat,
   or search. A child profile holds a display name, an age band, a birth year only where a
   tournament division needs it, and an avatar from a set.
2. **Kid Mode is a server-enforced scope, not a UI flag.** Entering it mints a short-lived token
   scoped to one child and to a read/append subset of the API. A kid who finds devtools still
   cannot read the budget, change a rule, or reach billing.
3. **Leaving Kid Mode requires the 4-digit PIN.** So does spending money, opening an external
   link, or changing a rule. The PIN screen is the parental gate.
4. **No third-party analytics fires while Kid Mode is active.** Enforced in the analytics client.
5. **Kid Mode has no exit to the web.** No shop links, no browser, no share sheet.
6. **Phase 1 is one device.** Setup takes about two minutes on whatever device is to hand.

---

## 5. Parent guidance: the Coach

The feature that makes this a guidance product rather than a database. Every other app shows a
parent *what they have*; this one tells them **what to do next**.

**`/parent/next` — "Your next step with Leo."** One card, one step, at most three queued. The
Coach reads real state — the collection, the stage, the budget, the trades, the calendar — and
produces something concrete and doable:

- *"Leo's 3 cards from a Water Stage 1 deck. Two are in his Trade Binder. Build it →"*
- *"You've spent $40 on packs this month and pulled $11. The three singles he's missing cost $9. See them →"*
- *"Leo's been scanning Fire cards all week. His birthday's in 3 weeks — want a wishlist to send Grandma? →"*
- *"He's ready for Stage 2 Battle: he's been adding damage correctly for two weeks. It takes 20 minutes. Start →"*
- *"Three trades logged at school this month, all fair. Worth telling him you noticed."*
- *"League at Westfield Cards is Saturday 10am. His deck is 58/60 and one card is rotated out. Fix it →"*

**Design rules for the Coach, which matter more than the algorithm:**

- **One step at a time.** A list of twelve things a parent should do is a list a parent ignores.
- **Never guilt.** No streaks, no "you haven't opened this in 5 days", no red badges. This is a
  hobby, not a chore, and the parent is already doing their best.
- **Always doable tonight.** Every step names a time cost and fits in one sitting.
- **Explain the why in one line.** A parent who understands the reasoning can disagree with it.
- **Quiet is a valid state.** When there is genuinely nothing to do, the Coach says so warmly
  and shows the digest instead. Inventing a task to fill the space is how this feature dies.


### The guide surfaces

The app is a parent's guide as much as a tracker, and that needs three surfaces of its own.

**Chat (`/parent/chat`) — the Coach and Ask in one surface.** Not a chatbot: a conversational
interface to the app's own components. The assistant calls a tool, gets rows, and renders a
card slip, a deck with holes in it, a trade verdict, a budget bar, a reading, a game, a runnable
lesson or an Even Match proposal — so every answer ends in something to act on. A Coach step is
a message in the thread with an action button, which means the thread becomes the history of the
family's hobby. It is never blank: it opens with the newest step and a few suggested questions.
Grounded or silent — if the tools return nothing useful it says so. See `docs/09-assistant.md`.

**Library (`/parent/library`) — the readings.** Not a blog index. A shelf organised by *what
you are facing now*, drawn from the child's band and real state: a Band A parent sees "what the
symbols mean" and "should he take cards to school"; a Band C parent sees "what happens at a
League Challenge" and "reading a deck list". Every entry shows its reading time, who it is for,
and whether it has been read. A short "read next" rail is driven by actual state — a parent
whose child just logged three school trades gets the trading-safety piece, not a generic
carousel. Articles are plain, scannable, and end in the one tool or feature that acts on them.

**Ask (`/parent/ask`) — the assistant.** Never an empty chat box, which asks a parent to know
what to ask. The page opens as **the questions other parents actually ask**, grouped and
tappable, with a field underneath. An answer is grounded in tool results against their own data
and says where each fact came from: *"Leo's Squirtle is the Illustration Rare from 151 — it's
the $77 one, not the 20-cent one. It's already in his Vault."* If the tools return nothing
useful, it says so rather than guessing. No open input of any kind exists in Kid Mode.

**Daily log (`/parent/log`) — what actually happened.** A plain chronological record per child:
cards scanned, trades logged, games played, lessons completed, time in the app. This is the
answer to "what has he been doing?" and it is deliberately **factual and non-judgmental** — no
screen-time score, no red warnings, no "excessive usage" framing. A parent reading that their
kid spent 25 minutes sorting a binder and 10 minutes playing Type Clash does not need a verdict
on it. The log's job is to give them something true to talk about, and to make the digest
checkable rather than something they have to trust.

**Weekly Parent Digest** (in-app card + Sunday email): what the child scanned, their check-in
answers in their own words, what they're close to finishing, what was spent, and the one
conversation worth having. This is the emotional core of the product and the thing a parent
would describe to another parent at the school gate.

**Explore Together** — a small set of parent-and-child activities that are not games and not
chores: *build a top-10 favourites page for Grandma · photograph his best card properly ·
find out which set his favourite card came from · count how many of the 151 originals he has ·
pick one card to save up for and make a plan.* Each is 10–20 minutes, needs no rules knowledge,
and produces something the child keeps.

---

## 5b. Kid Mode has three tiers, and they scale capability

The single biggest design mistake available here is building one Kid Mode. A screen that
delights a six-year-old insults a ten-year-old, and a ten-year-old who feels patronised leaves
for an adult tool — which is exactly the churn the lifetime tier is priced against.

So Kid Mode has three tiers. The tier **defaults from the child's Sprout Path stage** and the
parent can override it per child in Settings. It changes *what the child can do*, not only how
big the buttons are.

| | **Guided** | **Explorer** | **Pro** |
| --- | --- | --- | --- |
| Defaults from stage | 0–1 | 2–3 | 4 |
| Typical age | 5–7 | 8–9 | 10–12 |
| Home screen | 2 huge tiles + one strip | 4 tiles + strip | toolbar + list/grid |
| Touch target floor | 72px | 56px | 44px |
| Numbers shown | HP only | HP · counts · set completion % | HP · counts · deck ratios · legality |
| Card text | the damage number only | damage + a simplified effect | full text, plain-English toggle |
| Prices | never | never | only if the parent enables it |
| **Can do** | Scan · Binder | + Decks · Play · Trade check | + search & filter · deck ratios · trade history · wishlist editing |
| Reveal | sparkles + fanfare | sparkles, shorter | sheen only, sound off by default |

**Why the progression is shaped this way:**

- **Guided (5–7)** assumes a parent is sitting next to them. Two decisions exist on the whole
  screen. No typing, no numbers beyond HP, colour as the primary navigation cue. This is also
  the highest scam-risk group — they trade on shiny, not value — so the Trade Check is run by
  the parent, not the child.
- **Explorer (8–9)** is the sweet spot the product is really for. Reading and arithmetic have
  clicked. They get deck building, family games and their own Trade Check, plus the first real
  numbers: how many of a set they have, how many cards their deck still needs. Set completion
  is the one collection metric a child should see, because it motivates without teaching
  speculation.
- **Pro (10–12)** is the retention tier. They get search, filters, deck ratios and legality
  warnings — the things that would otherwise send them to an adult app. **Prices stay off by
  default and are a deliberate parent decision**, because the moment a child sees a price
  attached to a card they love, the hobby changes character. The parent chooses when that
  happens, and the setting explains what it means before they flip it.

Tier Pro deliberately looks closer to Parent View than to Guided: linen ground, Instrument Sans
instead of Baloo, 14px radii. Growing up inside the product should feel like the interface
growing up with you, not like being moved to a different app.

Every tier keeps the non-negotiables: no typing, no outbound links, no open AI input, PIN to
leave, no third-party analytics while Kid Mode is active, and no child account.

---

## 6. The seven parent jobs, and the feature for each

### J1 — "Stop my kid losing a $30 card at school"
**Home Vault vs Trade Binder.** The parent sets one threshold (default $5). Every scanned card
lands automatically in **Home Vault** (over threshold — do not take to school), **Trade Binder**
(under, or a duplicate — safe to trade), or **Bulk**. The child sees a gold-rimmed vault and a
green-ticked binder with no dollar figures — a vault card is "a keeper", not "$28". Adding a
Vault card to a trade raises a parent approval rather than refusing.

### J2 — "Stop wasting money on booster packs"
**Hobby Budget & Packs-vs-Singles tracker.** A monthly allowance; each spend logged by kind
(pack, box, single, supplies, event fee). Pack spend reconciles against the value actually
pulled, producing the one number that changes behaviour: *$40 on packs, $11 pulled, and the
three singles he wants cost $9.* This justifies the subscription price, so it lives on the
parent's home screen and in the digest.

### J3 — "End the 'whose Charizard is this' fight"
**Separate child profiles.** Every item belongs to exactly one child; moves between siblings are
logged — and the log is the actual feature, because it settles the argument.

### J4 — "Don't let my kid get ripped off"
- **Fair Trade Scale.** Both sides go in (scan, or scan the other kid's QR trade list). A
  balance beam tilts with the value delta; verdict chip (fair within ~15% / uneven / lopsided)
  plus the reason in words. Parent approval required for any Vault card or anything over
  threshold. Saves a trade record, so "he traded three cards at school" becomes visible.
- **Fake Card Check.** A guided seven-step checklist, never a verdict — no single test is
  reliable and counterfeits are reportedly up over 45% year on year. One check per screen with a
  reference photo of the genuine print and a plain-language why: back pattern alignment, border
  colour, set symbol and collector number, text and punctuation, edge quality, holo behaviour,
  size against an on-screen ruler. Output is a confidence band with reasons, plus a script for
  the conversation with the child who traded for it.

### J5 — "Make sure relatives buy the right thing"
**Gift & Birthday Wishlist.** Up to ten cards, picked by the child or nominated by the deck
builder as the ones that would finish their deck. Exported as a clean shareable or printable
page: exact card name, set, collector number, artwork, price range — what a grandparent needs
to not buy a fake booster box.

### J5b — "I want to actually play, not supervise"
**A parent deck, built from the child's duplicates.** The parent gets a player profile of their
own — no vault rule, no budget, no digest, just a deck and the cards in it. The twelve cards come
out of the child's Swap and Bulk piles, which finally gives those a purpose: *"Leo has 86 cards
he'll never use. Twelve of them make you a deck."* Then the **Card Trainer**: one card at a time,
its real text, the plain-English version, and what it is for. Twelve screens, about five minutes,
and the parent can play a real game.

**Even Match.** Two deliberately unequal sides from the same cards, so the game is close. The
handicap lands on the parent in notches — ignore Weakness, HP cap, smaller bench, draw 5, no
Trainers, 4 Prizes to the child's 6 — and it **self-tunes** from results, targeting the parent
winning about a third of the time. It is shown to the child openly from Explorer up, because a
child who suspects they are being humoured stops trusting the game. Full reasoning in
`docs/09-assistant.md` §3.

### J6 — "Be part of it without learning the game"
- **Kid check-ins** — one or two tap-only questions after a pack, trade or league session.
  *Which card from today is your favourite?* (coolest art / strongest attack / favourite
  Pokémon) · *Collecting this set, or building a deck to battle?* · *Trade anything today?*
- **Parent Digest** (§5).
- **Table Helper** — during a game: a turn checklist (draw → attach one Energy → play Trainers →
  evolve → attack) and "snap a card you don't understand" returning a plain-English explanation.
  **Text is revealed in stages matching the child's stage** — below Stage 4 it shows only the
  damage number, because ignoring everything but the numeric damage until "Beyond Stage 2" is
  the official pedagogy, not a simplification we invented.

### J7 — "Get through Saturday at the card shop without embarrassing us"
**Shop Day Co-Pilot.** Pre-visit: is the deck exactly 60, legal under current regulation marks,
free of rotated cards, within the 4-copy rule, with sane evolution lines; are sleeves, damage
counters and the Player ID packed. Generates the official **Play! Pokémon deck list PDF** (which
needs set name and collector number for every card). Plus **"What actually happens at League"** —
a plain walkthrough for the parent who has never been inside a card shop: how long it takes,
what it costs, what the divisions mean, whether you stay, what to do if your kid loses and
cries. Post-match: two tap questions ("which card won it?", "which card was stuck in your
hand?") → one $1–$3 suggestion to buy from the case before leaving.

---

## 7. Play: the Family Game Library

The answer to "we have cards, what do we do tonight?" — and the clearest expression of the
brand. Screen-free play, with the app as the rulebook and scorekeeper, not the game.

**Official modes** (credited, linked, not reproduced): the four *Learn to Play in Phases*
activities, plus **Poké Catch** and **Raid Battle** from the official parents' portal, plus the
products that exist for this — **My First Battle** (6+), **Battle Academy** (three 60-card decks,
a board and a rulebook, explicitly for family game night), and Battle & Theme Decks.

**House games** (ours, clearly labelled, playable with any pile — no deck, no rules knowledge):

| Game | Players · time | Teaches | The idea |
| --- | --- | --- | --- |
| **Type Clash** | 2 · 10 min | Weakness and Resistance | Flip at the same time. Higher HP wins — unless your type beats theirs, which beats any HP. |
| **Evolution Race** | 2–4 · 15 min | Evolution lines, the shape of a deck | Shared pool in the middle; race to complete whole evolution lines. |
| **Energy Count** | 1–2 · 5 min | The arithmetic of attack costs | Draw a card, read its attack cost, grab exactly that many Energy. Beat the clock. |
| **Binder Bingo** | 1–4 · 20 min | Card anatomy and vocabulary | A 3×3 grid of attributes — a Fire type, HP over 100, a Stage 2, a Supporter, a holo. Hunt the pile. |
| **Trade Fair** | 2+ · 15 min | Negotiation, fairness, saying no | **Practice trading, where no card actually changes hands.** Rehearse the schoolyard before it happens. The most useful twenty minutes in the app. |
| **Pile Sort Sprint** | 1–4 · 20 min | Organisation | A timed sorting race by type, stage or set. The chore, as a game — and it does the parent's filing for them. |
| **Guess the Card** | 2+ · 10 min | Vocabulary, reading card faces | Twenty questions, using only what's printed on the card. |

Every game page carries: players, time, ages, what it teaches, what you need, how to play in
six steps or fewer, **one line of coaching for the parent** ("when he picks the shiny one over
the better one, that's the whole lesson — let it happen"), and a print view for the table.

**Family Game Night** picks tonight's game from the child's stage, their collection, who is
playing and how long they have. A streak counter is explicitly a non-goal.

---

## 8. Learn to play: for the parent first

Most "how to play" content assumes you want to play. The parent persona wants to *be able to
help*. So the ladder is written for the adult and handed to the child second.

- **"The game in 5 minutes, for someone who doesn't care about the game."** The honest version:
  you each have Pokémon, you attack, damage adds up, knocked-out Pokémon give up a Prize card,
  first to six Prizes wins. Everything else is detail.
- **One page per stage** (§2), each with: what you need, what it teaches, how long it takes, the
  readiness check, the five-step script to run it, the three things that go wrong, and the cards
  from *your own binder* that work for it.
- **"What does this card do?"** — snap any card, get an explanation at the child's current stage.
- **Card anatomy** — one annotated card: HP, type, stage, attack cost, retreat cost, weakness,
  regulation mark, set symbol, collector number. The single most-needed page for a new parent.
- **Jargon decoder** — ex, Tera, Supporter, Item, Stadium, Tool, prize, bench, rotation,
  regulation mark, reverse holo, "meta". Plain sentences, no condescension.
- **"Am I doing this right?"** — the ten rules mistakes families make at the kitchen table.

---

## 9. Collection & scanning: the table stakes

Parents will compare us to the scanners, so the baseline has to be solid. None of this is the
differentiator; all of it has to be good enough that nobody leaves over it.

**Scanning.** One card at a time as the Kid Mode ritual (§10); a faster parent-side flow;
candidate picker when identification is ambiguous; manual search fallback; name/number search
without a camera; scan from the camera roll; re-scan of the same card never costs twice (hash
cache); works on the back of a sleeved card badly, so tell the user to unsleeve.

**Collection management.** Search and filter by set, type, stage, rarity, regulation mark, price
band, location and owner. Sort by anything. Quantity and condition per item. Duplicate detection
and a "safe to trade" list generated from it. Set-completion progress ("Leo has 47 of 198 in
Surging Sparks") — genuinely motivating for a Band A family and the one collection metric a
child should see. Manual add and manual edit of everything, because scans get it wrong. Notes
per card. CSV export of the whole collection, because a parent who cannot get their data out is
right not to trust us.

**Prices.** A range, not a number, with the source and date shown. Historical price kept per
trade so a past trade's fairness still makes sense later. No charts, no portfolio total, no
"your collection is worth $X" headline anywhere a child can see — and on the parent's side it
appears only as **"you've spent $240; the cards he owns are worth roughly $90"**, which is the
honest and useful version of that number.

**Legality.** Is this card legal right now, is it rotating soon, what's the regulation mark,
what replaced it. Free and unauthenticated, because it is the best SEO tool we have.

---

## 10. The child's side

**Scan & Discover.** One card at a time, like a Pokédex entry: the card fills the screen, a
chime and a star animation on something rare, type badge, HP and attack pulled out big, then
either the gold rim lands ("Put it in the Vault!") or the sage tick lands ("Safe to trade").
Bulk-scanning a shoebox is an explicit non-goal of this flow — it is a *ritual*, and the ritual
is the retention.

**Deck Builder Buddy.** Visual buckets instead of jargon: *pick 1 star Pokémon → add its
evolution line → add 12 helpers → auto-fill Trainers and Energy from your binder.* Stage-aware:
at Stage 2 it builds the 12-card proto-deck, at Stage 3 the ~21-card one, at Stage 4 a legal 60.
Says what's missing and what it costs, which feeds the wishlist (J5) and the budget (J2).

**My Binder.** Vault, Trade Binder, Bulk — as shelves, with set-completion rings. No prices.

**Check-ins, Table Helper, Trade Scale, Family Games** — as above, all tap-only, no typing
anywhere in Kid Mode.

---

## 11. Community questions: the content and product engine

Parent questions repeat, endlessly, across Reddit, Facebook groups, school WhatsApp threads and
local shop counters. Each one is simultaneously a support answer, an SEO page, and a feature
brief.

**`/questions`** — a public, growing library. Each entry: the question in a parent's own words,
a **direct answer in the first two sentences**, the detail underneath, and the free tool that
settles it. Seeded from the recurring ones:

*Is this card real? · My son traded his best card for junk — what do I do? · Should I let him
take cards to school? · Are booster packs a rip-off? · How much should we spend a month? ·
What do I buy a 7-year-old who's just getting into this? · Are my old 1999 cards worth
anything? · Are they still legal? · How do I store 1,000 cards? · What do I do with hundreds of
duplicate commons? · How do I teach him not to get scammed? · He wants to go to a tournament —
what happens there? · How do I play this with him when I don't understand it? · Which cards
are actually worth keeping? · Two kids, one pile — how do I split it? · Is Pokémon TCG Live
worth it? · How do I know if the shop is ripping us off?*

**In-app `/parent/ask`** — the same library, searchable, answered against *their* data where
possible ("is this card real?" opens the Fake Card Check on the card they just scanned).

**Rules for this engine**, carried over from the previous build's content policy and still right:
data comes from our synced sources and never from a model's memory; every card claim and every
figure traces to a source; a real player reviews anything about how the game actually plays;
nothing publishes without a named reviewer; content aimed at parents, never at children
directly. Where a model drafted a page, say so and name the person who checked it.

---

## 12. Plans and the freemium line

Free must be genuinely useful — it is the top of the funnel and how a sceptical parent reaches
the moment where the budget tracker shows them $40 of packs and $11 of cards. The paywall sits
where **the parent's own accumulated data and the guidance built on it** become valuable, which
is also where the IP exposure is lowest.

| | **Free** | **Starter** | **Pod** |
| --- | --- | --- | --- |
| **For** | Trying it; one-off checks | 1 child + PIN-locked Parent View | Multi-kid households, co-parent & circle sharing |
| **Monthly** | $0 | **$13.99** | **$19.99** |
| **Annual (20% off)** | — | **$134/yr** (~$11.17/mo) | **$189/yr** (~$15.75/mo) |
| **Lifetime** | — | **$269** | **$399** |
| Child profiles | 1 | 1 | up to 5 |
| Card scans | **15 / month** | Unlimited | Unlimited |
| Guides, questions library, Fake Card Check, legality lookup, card anatomy | ✅ unlimited | ✅ | ✅ |
| Family Game Library | **3 games** | All games + Game Night picker + print views | ✅ |
| Learn-to-play stages | **Stage 0 + Stage 1** | All stages + readiness checks + proto-decks from their own cards | ✅ |
| Parent Coach (next step) | — | ✅ | ✅ per child |
| Reading library | 5 articles | ✅ full shelf + read-next | ✅ |
| Chat with the assistant | 3 questions / month | ✅ unlimited, grounded in their data | ✅ |
| Parent deck + Card Trainer | ✅ 1 deck | ✅ | ✅ per adult |
| Even Match | ✅ | ✅ self-tuning across games | ✅ |
| Tap-to-ask in Kid Mode | — | ✅ Explorer and up | ✅ |
| Daily log | last 3 days | ✅ full history | ✅ per child |
| Kid Mode tier | Guided only | ✅ all three, per-child override | ✅ |
| Vault / Trade Binder split | ✅ (fixed $5) | ✅ custom threshold + per-child rules | ✅ |
| Fair Trade Scale | 3 / month | Unlimited + saved trade history | ✅ |
| Decks | 1 | Unlimited + Play! deck list PDF | ✅ |
| Budget & packs-vs-singles | current month only | ✅ full history + monthly email | ✅ per child + combined |
| Parent Digest | — | ✅ weekly | ✅ |
| Wishlist | 1 list, 5 cards | Unlimited, 10 cards, shareable + printable | ✅ |
| Table Helper explainer | 5 / month | Unlimited, stage-aware | ✅ |
| Collection search, filters, set completion, CSV export | basic search | ✅ full | ✅ |
| Co-parent seat · Play Pod · second game (Lorcana) | — | — | ✅ |

**Pricing notes** (full argument in research §2):
- These are the chosen prices and the build targets them. They sit at the top of the market —
  Collectr PRO is $7.99/mo and Bark Premium, a whole-child safety product, is about $14/mo.
- **Every price lives in one server-side config value**, so a test needs no deploy.
- **Recommended test: a $6.99/mo "Binder" tier** between Free and Starter, matching the
  category-leading scanner. Without it the free→paid step is a 2× jump over the obvious
  comparable.
- **Lead with annual; market lifetime hard.** The hobby has a natural end at 12–14, which makes
  lifetime easy arithmetic for a parent of a 9-year-old and sidesteps summer churn.
- iOS bills through StoreKit while web bills through Stripe; the entitlement service accepts
  both from day one.

---

## 13. Non-goals

- **No portfolio value, no price charts, no "your collection is up 4%".**
- **No marketplace, no public listings, no open chat, no friend search, no child-to-child
  messaging.** Trading is face-to-face and QR-mediated, always.
- **No grading, PSA population reports, or slab tracking.**
- **No binary fake/authentic verdict.** Confidence band with reasons.
- **No streaks, no guilt mechanics, no notifications that pressure a child to scan more.**
- **No bulk shoebox ingestion in Kid Mode.**
- **No "For Kids" App Store positioning** and not the Kids Category (research §4).
- **No child data sold, shared for advertising, or used to train models.**
- **No reproduction of official rulebooks or the activity guide.** We link and credit; we write
  our own parent-facing translation.

---

## 14. What success looks like

North star: **weekly active parent–child pairs** — an account where, in one week, the child
scanned or played something *and* the parent opened the digest or completed a Coach step. One
without the other churns.

| Horizon | Signal | Why this one |
| --- | --- | --- |
| Activation | % of new accounts completing child profile → PIN → first scan → first vault assignment in one sitting | The whole proposition is visible at the end of that chain. |
| First week | A Coach step completed, unprompted | Proves the guidance landed, which is the reason this is not a scanner. |
| First month | ≥ 3 spend entries logged | Proves J2 landed, which is why the price holds. |
| Band movement | Accounts that move from Band A to Band B within 60 days | The clearest evidence the ladder works, and the strongest retention predictor. |
| Family play | Family games played per active account per month | The screen-free bonding claim is either true in the data or it is marketing. |
| Retention | Trades logged per active child per month | Trading is the recurring real-world event; if it is not logged, we are absent at the moment that matters. |
| Conversion | Free accounts hitting the 15-scan or Stage-2 ceiling, and 7-day conversion | Two designed triggers; if neither converts, the paywall is in the wrong place. |
| Honest churn | Accounts whose child crosses 12 | Expected, not failure. Measure it so it is not mistaken for a product problem. |

---

## 15. Build phases

| Phase | Scope | Done when |
| --- | --- | --- |
| **0 · Funnel** | Marketing site · questions library · parent guides · free tools (fake-card check, legality lookup, card anatomy, wishlist builder) · 3 family games · email capture · **price test** | Indexed; a parent gets real value with no account |
| **1 · Band A** | Parent account + PIN + child profiles · scan → identify → vault/binder · collection search and set completion · budget tracker · Kid Mode scan ritual · check-ins + weekly digest · wishlist | A parent and a 9-year-old can run a week of the hobby in the app |
| **2 · Band B** | Sprout Path stages 1–3 · **proto-decks built from their own collection** · full Family Game Library + Game Night · Table Helper with stage-aware card text · Parent Coach v1 · Explore Together | A family who has never played finishes a Stage 2 Battle at the kitchen table |
| **3 · Band C** | Legality engine · Deck Builder Buddy to a legal 60 · Fair Trade Scale + trade history · Shop Day Co-Pilot · Play! deck list PDF · "what happens at League" | A family goes to a Saturday League and needs nothing else |
| **4 · Multi-device & social** | Parent phone + child iPad · offline queue + sync · QR deck/wishlist/trade sharing · Play Pod · co-parent seat | Two devices stay in step with no Wi-Fi at the shop |
| **5 · Native & second game** | iOS (Expo) reusing engine and tokens · StoreKit · Lorcana catalogue | Phone-camera scanning is good enough that parents stop using the web app |
