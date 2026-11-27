# Research: the parent wedge

Researched 2026-11-27. Every claim below either cites a source or is labelled as an assumption.
Nothing here claims users, revenue or partnerships we do not have.

---

## 1. The competitive gap is real, and it is a positioning gap, not a feature gap

The scanner market is crowded and getting more so. A single App Store sweep for
"Pokémon card scanner" returns 20+ apps: Collectr, Collector AI, Scanémon, PokeScope,
MyDex, ScanDex, PokeCollectr, TCGScan, Pulldex, TCG Trax, CollX, and more. They are
near-identical: point camera at card, get market price, build a portfolio, watch a chart.

| App | Price (App Store listing) | What it optimises for |
| --- | --- | --- |
| Collectr | $7.99/mo · $59.99/yr | Portfolio value across Pokémon/MTG/YGO/Funko |
| Collector AI | $7.99/mo · $29.99/yr | Unlimited scans + "AI analysis" |
| TCG – Card Scanner for Pokémon | $4.99/wk · $39.99/yr · $99.99 lifetime | Scan volume |
| Scanémon | $14.99/mo · $99.99/yr · $119.99 lifetime | Fully paywalled, no free tier |
| TCGplayer (Scan & Identify) | Free app; Live Scan is Pro-seller only | Listing inventory for sale |

**The conclusion that matters:** not one of them has a buyer who is not the collector.
Every app assumes the person holding the phone owns the cards and wants them to go up in
value. The parent — who pays for the cards, drives to the shop, mediates the trade
argument, and worries about the schoolyard scam — is not a user in any of these products.
That is the wedge. It is not "scanning, but nicer". It is a different buyer with a
different job to be done.

**Honest counter-evidence:** Circana data cited for the 2026 toy-industry surge attributes
growth specifically to *adult* buyers and TikTok-driven collecting, not the traditional
kids market. Reported collector demographics skew adult (one figure: 35% of US trading-card
collectors aged 18–24). So the parent segment is almost certainly *smaller* than the adult
collector segment. We are trading market size for lack of competition and a willingness to
pay that is driven by anxiety rather than speculation. That is the bet. It should be stated
plainly rather than papered over with a big TAM number.

Market sizing for the category as a whole is unreliable and the sources disagree badly
($7.8B to $15.1B for 2025–26 depending on whether digital, singles resale and accessories
are counted). **Do not put a TAM slide in any deck using these numbers.** Size the market
bottom-up instead: Play! Pokémon League locations × average Junior-division attendance is a
far more defensible denominator, and it is countable.

---

## 2. Pricing: this is the single biggest risk in the plan

The proposed Starter tier is $13.99/mo. Benchmarks:

- **Collectr PRO** — the category leader — is **$7.99/mo, $59.99/yr**.
- **Bark Premium**, the most expensive mainstream parental-safety app, is **~$14/mo**;
  **Bark Jr is ~$5/mo**. Qustodio is ~$54.95/yr.
- Only Scanémon ($14.99/mo) prices above $13.99, and it has no free tier at all.

So $13.99/mo for one child puts DeckSprout at **the top of the parental-software market and
~2.3× the annual price of the category-leading scanner**, for a single hobby. Parents
already compare this app against Bark, not against Collectr — and Bark monitors their
child's entire digital life for the same money.

**Recommendation (not a blocker — the plan below is built to the stated prices):**

1. Ship the price ladder as specified, but treat **$13.99 as a price *test*, not a decision.**
   Put the price in one config value so it can change without a deploy.
2. Add a **$6.99/mo "Binder"** tier between Free and Starter. It is the Collectr-matching
   price point and it catches the parent who balks at $13.99 but will not stay on Free.
   Without it the free→paid cliff is a 2× jump over the obvious comparable.
3. Lead with **annual, not monthly.** $134/yr reads as "less than $12/month" and removes the
   monthly cancel decision — critical for a seasonal hobby that goes quiet in summer.
4. The **lifetime tier at $269/$399 is genuinely smart here** and should be marketed hard.
   This hobby has a natural end date: the child ages out at ~12–14. A parent who believes
   they will use this for four years does the arithmetic and buys lifetime. Lifetime also
   solves the churn problem that kills seasonal subscriptions.
5. Price the **Pod tier on children, not features.** A second child must be the reason to
   upgrade, because "my second kid also collects" is a fact, not a judgement call.

**What has to be true for $13.99 to hold:** the app must replace a recurring cash decision,
not just inform one. A parent pays $14/month to stop losing $40/month on booster packs and
to stop a $30 card walking out of the house in a backpack. That framing — *this pays for
itself* — has to be the headline on the pricing page, with the budget tracker as the proof.

---

## 3. Children's privacy: the architecture is forced by law, and that is good news

The amended COPPA Rule was published 2025-04-22 and the compliance date reported by
multiple firms is **2026-04-22 — i.e. it is in force now.** Relevant points:

- The amendments added a standalone definition of **"mixed audience"**: a service directed
  to children that does not target children as its *primary* audience and does not collect
  personal information from any visitor other than to estimate whether they are a child.
- Mixed-audience services must **age-screen before collecting personal information**, and
  the screen must be **neutral** — it may not default to an age or nudge users to falsify.
- **Separate parental consent** is now required before disclosing a child's data to third
  parties, and explicitly for disclosures made for advertising or **to train or develop AI**.
- New obligations include a **written data-retention policy** and expanded direct notice
  naming the third parties that receive data.

**Design consequence — and it is the single most important architectural decision:**

> A child is never a user. A child profile is a *row the parent owns*, not an account.

Concretely: no child email, no child username, no child password, no child login, no public
profiles, no chat, no child-to-child anything that is not mediated by a parent-approved QR
exchange in physical proximity. A child profile stores a display name (a nickname is
encouraged in the UI) and an **age band or birth year** — birth year only because Play!
Pokémon divisions require it, and it is stored on the parent's record, about their child.
Kid Mode is a **view inside the parent's authenticated session**, gated by the parent's PIN.

This is not merely compliant; it is cheaper and simpler to build, and it removes the entire
verifiable-parental-consent workflow. The user's original instinct here was correct.

**Also required:** if scan images are sent to a third-party recognition vendor, that is a
third-party disclosure. Scan images of cards are not personal information about the child,
but the safe posture is explicit: send the **image only**, never a child identifier, and say
so in the privacy policy. Never send scan images for model training without separate consent.

---

## 4. App Store: do NOT ship in the Kids Category

Apple's Guideline 1.3 (Kids Category) requires, for apps in that category:

- no links out of the app, **no purchase prompts**, and no other "distractions" unless
  behind a **parental gate**;
- **no personally identifiable or device information sent to third parties**;
- **no third-party analytics and no third-party advertising** (narrow exception only for
  services that themselves adhere to 1.3);
- the obligations **persist** even if you later deselect the category;
- the phrases **"For Kids" / "For Children" in metadata are reserved** to that category.
- Kids Category apps must comply with 1.3 **and** 5.1.4 (privacy/kids), and declare one of
  three age bands (5 and under / 6–8 / 9–11).

DeckSprout is a **parent's app with a child-facing view**. The buyer, the account holder,
the subscriber and the primary user are all the parent. Shipping in the Kids Category would
forbid the subscription prompts, the shop links and the analytics the business depends on —
for no benefit, since parents do not browse the Kids Category to find budgeting tools.

**Therefore:**
- Ship under **Parenting / Utilities**, rated 4+, with marketing copy aimed at parents.
- Avoid "For Kids"/"For Children" in the App Store title, subtitle and keywords.
- Still implement a **real parental gate** on every exit from Kid Mode and on anything that
  spends money or leaves the app — because it is right, and because it pre-empts review
  friction if a reviewer reads the kid view as child-directed.
- Keep **zero third-party analytics firing while Kid Mode is active.** This is a hard
  technical requirement, enforced in the analytics client, not a guideline.

---

## 5. Intellectual property: the real constraint on the product surface

This needs stating bluntly because it shapes what the app may *show*.

- **Card data** (names, set, collector number, HP, types, rule text, regulation mark) is
  available under permissive licences: the `tcgdex/cards-database` repo and
  `PokemonTCG/pokemon-tcg-data` are both MIT-licensed, and the TCGdex API is free and
  keyless. **The MIT licence covers the data and the code — it does not and cannot license
  the card artwork,** which is The Pokémon Company's copyright.
- The Pokémon Company's own published content guidance (the streaming guidelines, the
  closest official document found) permits monetisation through a platform's built-in tools
  but **rules out other commercial exploitation of its IP, naming derivative apps.**
- No official fan-content or third-party-app licence for TCG apps was found. Commercial
  scanners clearly operate in this space in practice, but practice is not permission.

**Posture to adopt (and it is a product-design posture, not just a legal footnote):**

1. The paid value lives in **the parent's own data and the tools around it** — their
   spending, their vault rules, their child's trade history, their digests, their decks.
   None of that is Pokémon IP. The subscription is never sold as "access to card data".
2. Display the child's collection using **the photo the child actually scanned** wherever
   possible. It is more charming (it is *their* card, with their thumb in the corner), it is
   better for the fake-card use case, and it sidesteps re-hosting official art.
3. Where official art is needed for identification, **hot-link the catalogue's image URL;
   never mirror art into our own CDN or bake it into marketing assets.**
4. **No Pokémon logos, trade dress, or card art in paid ads, App Store screenshots, or the
   landing page hero.** Film real cards on a real table instead, or use original illustration.
5. Carry "Fan-made tool. Not affiliated with The Pokémon Company or Nintendo." in the footer
   of every page and in the App Store description.
6. Keep the brand free of `Poké`, `-mon`, and any Pokémon character name. **DeckSprout is
   clean** on this test; it also reads as multi-game, which matters for the Lorcana path.
7. **Get a real IP opinion before spending money on paid acquisition or raising.** Budget for
   it. This is the item most likely to invalidate the business, and it is cheap to de-risk
   relative to that.

---

## 6. Card recognition: build it, and keep a vendor as the last resort

**This reverses the conclusion first recorded here**, and the reason is worth stating because it
is a reasoning error worth not repeating: the original note asked "which vendor identifies
trading cards?" and answered it correctly. The right question was "what does *our* recognition
problem actually require?", and the answer is much less.

**What the market offers.** [Ximilar](https://docs.ximilar.com/collectibles/recognition) is the
only vendor found with a documented developer API for this — a `tcg_id` endpoint returning name,
set, number and rarity, with Korean and Thai Pokémon supported. **TCGplayer has no public
scanning API**: Scan & Identify is internal, Live Scan is Pro-seller beta, and the matching is
vendor-supplied (Roca Vision). Pricing for Ximilar at our volume was never verified, which was
itself the problem — the "unlimited scans" promise on a $13.99 tier rested on an unknown.

**Why we do not need it.** Three things make our problem far easier than a general service's:

1. **We control the capture.** The photo arrives through our own card-shaped frame guide, so we
   know where on the image the name and the collector number sit.
2. **We already hold the complete catalogue.** 21,000 cards, free images at
   `{image}/low.png` (~65KB), and — decisively — TCGdex exposes `localId` plus the set's official
   count, so the **`029/103` printed on the card is a catalogue key**. Number plus set size is
   close to unique.
3. **The product asks rather than guesses.** The design already requires showing three candidates
   below a confidence threshold. So a 90%-accurate free pipeline beats a 97% paid one: the
   remaining 10% costs a child one tap, and the picker was always going to exist.

**The cascade** (full detail in `docs/04-architecture.md` §7): image-hash cache → on-device OCR
of the collector number (Apple Vision on iOS, ML Kit on Android, Tesseract.js on web — all free)
→ pgvector nearest-neighbour on the art crop, indexed once from the free images → candidate
picker → manual search. A paid vendor or a vision model stays available as layer 6 for the few
scans that fail everything above, which turns it from a per-scan tax into a rounding error.

**Honest costs of building it.** One to two weeks rather than an afternoon, plus an indexing job
to re-run per set release. Web OCR is meaningfully worse than native, so the web app leans on the
vector match and the picker while the native app gets much better text recognition for free —
a real argument for pulling the native build forward. Vintage cards without an `X/Y` number, and
glare on holo cards, are the known failure cases.


---

## 7. The fake-card feature must be a checklist, never a verdict

This matters because it is the most emotionally compelling feature in the whole product and
the easiest one to get badly wrong.

- TCGplayer's own authentication guidance (updated 2026-05-13) states plainly that **no
  single test is 100% reliable** and that genuine cards show normal print variation.
  Advanced counterfeits can mimic individual authenticity signals.
- Reported signals are real but weak individually: off colours especially at borders,
  wrong/missing set symbol or collector number, spelling and punctuation errors, font
  differences, misaligned Poké Ball back pattern, rough or frayed edges, holo that flashes
  all colours at once, deviation from the 2.5 × 3.5 in standard size.
- The problem is growing: PSA reportedly estimated counterfeits up **over 45% versus 2024**,
  with Charizard, Pikachu, Gengar, Rayquaza, Umbreon and Mewtwo most often faked — and fakes
  now include resealed boxes and counterfeit slabs, not just loose singles.

**Therefore the feature ships as "Fake Card Check: 7 things to look at, together" —** a
guided, two-minute, parent-and-child checklist with a reference photo of the genuine print
pulled from the catalogue, one check per screen, each with a plain-language why. The output
is a **confidence band with reasons** ("4 of 7 checks look off — most likely a fake; here's
what to say to the kid who traded it"), never a binary authentic/fake stamp.

Three reasons this is the right call: it is honest; it avoids liability for a wrong verdict
on a card a parent then sells or returns; and it is *better product* — it teaches the child
to spot fakes themselves, which is the actual parenting outcome, and it produces the
screen-free bonding moment the brand is built on. Machine scoring can assist individual
checks later (size, colour histogram against the reference print) but never replaces them.

---

## 8. Tournament reality: Play! Pokémon rules are data, not code

- The current official Play! Pokémon deck list (A4 PDF) sets **Junior Division: born 2013 or
  later**; Senior 2009–2012; Masters 2008 or earlier. An older 2023 copy of the same form
  shows Junior as born 2011 or later — **the cutoffs shift every season.**
- Division definitions live in the Tournament Rules Handbook §4.2.
- The form requires **set name and collector number for every card**, which means a correct
  export needs exact print data, not just card names.

**Decision:** age divisions go in a `divisions.json` calendar keyed by season, exactly as the
previous codebase already handles rotation in `rotations.json`. The deck-list PDF generator
reads it. Nothing about a season is hardcoded. This pattern already exists in the prior work
and is proven — reuse it rather than reinventing it.

---

## 9. What to carry forward from the previous build (knowledge, not code)

The repository was cleared deliberately. The previous product — budget purchase
prioritisation for adult league players — is a different buyer, a different data model and a
different brand. Starting from scratch is the right call, and nothing from that `apps/web`
or those packages is being restored.

Five pieces of *domain knowledge* earned in that build are expensive to re-derive and are
carried into the new design as input rather than as code:

1. **Legality resolves in three layers, and none of it should be hardcoded per season.**
   A rotation calendar (one dated entry per announced rotation, the entry in force being the
   latest whose date has passed); then any regulation mark first printed *after* the current
   rotation is legal automatically as soon as it syncs — which matters because catalogue data
   lags a new set by weeks; then a reprint-equivalence rule — a print is legal when any print
   sharing its name and effect carries a legal mark, with basic Energy always legal. Adding
   the *next* rotation with a future date makes cards show "rotating soon" and then flip to
   illegal on the date with no deploy. The same calendar pattern handles Play! Pokémon age
   divisions (§8). Build this once, in the catalogue package, and never touch it again.
2. **The data-source picture:** TCGdex is free, keyless, MIT-licensed for data, and carries
   TCGplayer market prices; `PokemonTCG/pokemon-tcg-data` on GitHub is the independent backup
   catalogue and survives API outages (pokemontcg.io's API was returning 502s during the
   previous build); Limitless's play-platform API covers online tournaments only. Commercial
   terms for the price data remain unverified — see §10.
3. **The catalogue needs a dual-layer schema: functional card + exact print.** The functional
   layer drives deck legality, reprint equivalence and kid-friendly rules explanations; the
   print layer drives pricing, holo/reverse variants and fake-card comparison. Conflating them
   breaks either legality or pricing. This was learned the hard way and should be designed in
   from the first migration.
4. **Content decays on a known schedule** — 4–6 sets a year plus one annual rotation — so any
   page that states a fact about the format must rebuild itself from data rather than be
   written by hand.
5. **Three parent-intent content topics were already identified as real search demand:**
   "my kid got Pokémon cards, now what", "packs vs singles — the cheapest way to build", and
   "are my old Pokémon cards still legal". These are the seeds of the new organic funnel and
   they belong to the parent audience, not the grinder audience.

## 10. Open questions that need an answer before build

1. **Commercial terms for price data.** TCGdex carries TCGplayer market prices. Terms for
   commercial redistribution of those prices were already flagged as unverified in the prior
   `docs/data-sources.md` and are still unverified. The budget tracker depends on prices.
2. **IP opinion** on a paid app that identifies cards and displays catalogue art (§5).
3. ~~Ximilar pricing at our volume.~~ **Resolved** by building recognition ourselves (§6):
   scanning costs a hash lookup, so "unlimited scans" is simply true. What needs testing instead
   is layer-2 OCR accuracy on real foil cards in kitchen lighting.
4. **Does the $13.99 price hold?** Needs a landing-page price test before the build is deep.
5. **Play! Pokémon 2027 Junior cutoff** — confirm against the live Tournament Rules Handbook,
   do not trust the cached PDF.

## Sources for §1–10

(§11 carries its own source list at the end of this document.)

- [Collectr — App Store listing](https://apps.apple.com/app/id1603892248) · [Scanémon](https://apps.apple.com/us/app/id6744415930) · [Collector AI](https://apps.apple.com/us/app/id6761311515) · [TCG Card Scanner for Pokémon](https://apps.apple.com/app/id6743366115)
- [TCGplayer — Scan & Identify FAQ](https://help.tcgplayer.com/hc/en-us/articles/27302442668695-Scan-Identify-FAQ) · [Announcing Scan & Identify](https://seller.tcgplayer.com/blog/announcing-scan-identify-revolutionize-your-inventory-listing)
- [Ximilar — Collectibles Recognition docs](https://docs.ximilar.com/collectibles/recognition) · [Korean and Thai Pokémon support](https://www.ximilar.com/?p=24256)
- [Federal Register — Children's Online Privacy Protection Rule (2025-04-22)](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) · [Fenwick — Key compliance changes in the FTC final rule](https://www.fenwick.com/insights/publications/coppas-coming-of-age-key-compliance-changes-in-ftcs-final-rule) · [Hintze — Definitional changes](https://hintzelaw.com/blog/2025/2/6/final-coppa-rule-amendments-definitional-changes/) · [Enforcement begins soon for COPPA amendments](https://www.privacyanddatasecurityinsight.com/2026/04/enforcement-begins-soon-for-significant-coppa-rule-amendments/)
- [Apple — App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Apple — Design safe and age-appropriate experiences](https://developer.apple.com/kids/)
- [Pokémon Content Guidelines for Online Streaming Platforms](https://support.pokemon.com/hc/en-us/articles/17715339053972-Pok%C3%A9mon-Content-Guidelines-for-Online-Streaming-Platforms)
- [tcgdex/cards-database (MIT)](https://www.github.com/tcgdex/cards-database) · [TCGdex FAQ](https://tcgdex.dev/faq)
- [Play! Pokémon deck list (A4 PDF)](https://www.pokemon.com/static-assets/content-assets/cms2/pdf/play-pokemon/rules/play-pokemon-deck-list-a4.pdf) · [Tournament Rules Handbook](https://play.pokemon.com/en-us/resources/documents/play-pokemon-tournament-rules-handbook)
- [Bark review and pricing](https://www.security.org/parental-controls/bark/) · [Bark pricing](https://allaboutcookies.org/bark-price) · [Best parental control apps 2026](https://www.safewise.com/blog/best-parental-control-apps/)
- [Global Market Insights — trading card games market](https://www.gminsights.com/industry-analysis/trading-card-games-market/amp) · [Mordor Intelligence — TCG market](https://mordorintelligence.com/industry-reports/trading-card-game-market) · [Spielwarenmesse — collectibles market 2026](https://www.spielwarenmesse.de/en/mag/toy-market-news/collectibles-market-size-reaching-6024-billion-in-2026/)
- [PSA counterfeit data reported](https://comicbook.com/collectibles/news/shocking-new-pokemon-fraud-report-reveals-just-how-big-the-problem-is-how-do-you-spot-them/) · [Wargamer — fake Pokémon cards](https://www.wargamer.com/pokemon-trading-card-game/fake-pokemon-cards)

---

## 11. The Pokémon Company already publishes a learn-to-play curriculum, and it is the product spine

This is the most useful thing found in the whole research pass.

**`parents.pokemon.com` exists.** The Pokémon Company runs an official parents' portal for the
TCG, framed as "Learn how your kids can collect cards, play the game, and even join casual or
competitive events." Its four sections are **Pokémon TCG Basics · What to Buy · Ways to Play ·
Learning Resources**. Two things follow from it.

**First, it validates the audience.** TPC itself addresses parents directly, in a warm,
reassuring tone ("the rules may seem overwhelming... it's actually easier to play than you
might realize"), and positions the game around family play. The parent audience is real enough
that the rights holder maintains a portal for it.

**Second, and more importantly, it documents the gap.** That portal covers basics, product
recommendations, ways to play, and learning videos. On the things the parent persona actually
loses sleep over it says **nothing at all**: no budgets, no spending guidance, no prices, no
trade-safety advice, no guidance on trading with strangers or at school, nothing on
counterfeits. Trading appears only as a pleasant activity at League events. The only safety
item on the page is a privacy seal in the footer. So the official parent resource stops exactly
where our product starts. That is the wedge, documented by the rights holder's own page.

**The official beginner product ladder** (from that portal) is worth matching exactly, because
parents will see these names in shops:

| Product | What it is | Stated audience |
| --- | --- | --- |
| **My First Battle** | "A streamlined Pokémon TCG experience with mini decks and simpler rules" | kids 6+ |
| **Battle Academy** | Three complete 60-card decks, two-player board, rulebook, tutorial guides, accessories — explicitly positioned for "family game night" | families, beginners |
| **Battle & Theme Decks** | Preconstructed 60-card decks around one Pokémon, with a rules booklet, playmat, damage counters | newer players |

The portal also names two **official alternate-rule modes — "Poké Catch" and "Raid Battle"** —
and Poké Catch is described elsewhere as a colour-matching game that works for children below
reading age. Official sanction for non-standard family play already exists, which means a
family-games library is an extension of the official product rather than an invention we have
to justify.

### The "Learn to Play in Phases" Activity Guide — the curriculum, in full

TPC publishes an 8-page activity guide (edition 3 October 2019) written for League and Club
Leaders that "breaks down the learning process into three separate activities designed to teach
as they engage and entertain," each phase adding mechanics on top of the last. Extracted in
full, the phases are:

| Phase | Equipment | New concepts taught | Stated readiness |
| --- | --- | --- | --- |
| **Basic Battle** | **No deck at all — six Pokémon cards** (three each: one Active, two Benched) | Active vs Benched Pokémon · attacking · damage · HP · Knocked Out | Can do basic addition and subtraction · **may not yet be a strong reader** · "want to see their Pokémon collection do more than sit in a binder" |
| **Stage 1 Battle** | A **12-card proto-deck** each — e.g. 3 Basic / 2 Stage 1 / 1 Stage 2 / 6 Energy, each player a single different type (Water vs Grass suggested) | Basic Pokémon and Evolution · attaching Energy · cards in hand · turn order | Basic reading ability · can identify Energy and card types · patience for longer turns |
| **Stage 2 Battle** | A **~21-card proto-deck** each — adds 4 simple Trainers and 3 Pokémon of a second type, with Energy raised to match | Trainer cards (Items unlimited, one Supporter) · **Prize cards** (two) · retreating and Retreat Cost · drawing to start the turn · Weakness and Resistance · the real setup — coin flip, shuffle, draw seven, check for a Basic, bench up to five | Addition, subtraction **and multiplication** · able and happy to read short text |
| **Beyond Stage 2** | The same deck, then grown | Replay reading **the attack text** this time: damage multipliers, Special Conditions, coin flips, search-and-shuffle · then Abilities · then Pokémon Tools, Stadiums, Special Energy, and the big Pokémon | Confident with everything above |

A detail that recurs in all three phases and matters for our card-text explainer: the guide
explicitly tells leaders to **ignore all attack text except the numeric damage** until Beyond
Stage 2. Progressive disclosure of card text is the official pedagogy, not a simplification we
invented — which is exactly what `engine/explain.ts` should implement.

**Why this changes the product design:**

1. **We do not have to invent a curriculum, and we should not.** Use the official phase names
   (Basic Battle, Stage 1 Battle, Stage 2 Battle, Beyond Stage 2) so a parent who searches them
   finds consistent language, and credit the guide.
2. **We can do the one thing the guide cannot: build each phase's proto-deck from the cards the
   child actually owns.** The guide tells a League Leader to assemble a 12-card single-type
   proto-deck; we already know the child's collection, so we can say *"Leo owns enough Water
   cards — here is his 12-card Stage 1 deck, and you need one more Stage 1 Pokémon."* The gap
   between a printed PDF for club leaders and a personalised deck from your own binder is the
   entire product, and no competitor is positioned to close it.
3. **The guide is written for club leaders, not parents.** Translating it for a non-gamer parent
   at a kitchen table — one phase per sitting, with a readiness check and the arithmetic
   expectations spelled out — is genuinely useful work that does not exist anywhere yet.
4. **Readiness is stated in skills, not ages** (addition, reading, patience). Our stage model
   should gate on the same skills, which is both more accurate and avoids making a parent feel
   their child is behind.

### Sources for this section

- [Pokémon Parents — Explore the Pokémon Trading Card Game](https://parents.pokemon.com/en-us/trading-card-game)
- [Play! Pokémon — Learn to Play in Phases Activity Guide (PDF, ed. 2019-10-03)](https://www.pokemon.com/static-assets/content-assets/cms2/pdf/play-pokemon/pokemon-club/documents-and-instructions/pokemon-club-learn-to-play-in-phases-activity-guide.pdf)
- [Pokémon TCG My First Battle (ages 6+, mini decks, simpler rules)](https://thetoyinsider.com/?p=970795)
- [Zatu — top Pokémon games for under-10s (Poké Catch as colour matching for pre-readers)](https://zatu.com/blogs/features/top-3-pokemon-games-for-under-10s)
- [A parent's guide to the Pokémon card craze — most kids treat cards as collectibles rather than a game](https://www.aol.com/news/parents-guide-pok-mon-card-101501935.html)
