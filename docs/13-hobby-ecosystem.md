# 13 · Hobby ecosystem: quests, rewards and the Collector Academy (adopted 2026-11-30)

This extends `docs/12-family-blueprint.md`, which remains the authority on architecture, child
stages, brand and the six shared systems. Where this document and 12 differ, this one wins; it
supersedes `docs/06-gtm.md` on acquisition order and `docs/02-product.md` on the games list.
Where the owner's brief and the shipped app differ, the differences are named in §12 rather than
quietly resolved.

**Positioning.** *One hobby. A whole family's journey.* A personalised collecting companion that
connects physical collections, education, everyday responsibilities, meaningful rewards and
shared family experiences.

The hobby is the thing. Everything here exists to make the cards on the table better — easier to
find, better understood, better looked after, more often shared. Nothing here is a reason to
stay in the app longer.

## 1. What changes

12 built a parent who understands and a child who collects. 13 adds three systems on top:

1. **Profiles become configurable** rather than age-shaped. An adult collector, a returning
   collector, a beginner parent and a nine-year-old are the same object with different settings.
2. **Quests and points** connect the hobby to the household — responsibilities, hobby care,
   learning and family activities — with parent-approved rewards that land back in the collection.
3. **The Collector Academy** turns the existing per-card quizzes into tracked mastery across
   collector skills: identification, rarity, condition, fair trading, budgeting, organisation
   and play.

What does not change: the physical hobby comes first, the engine decides and the model explains,
a child is never the customer, and quiet is a valid state.

## 2. Profiles: one shape, many configurations

Already built (`src/lib/modes.ts`, `src/lib/store.tsx`): child profiles carrying age band,
development stage, hobby experience, independence and interests; separate adult player profiles;
a parent row carrying knowledge, involvement and family rules.

What 13 asks for on top:

| Setting | Today | Needed |
| --- | --- | --- |
| Development stage | ✓ four stages | unchanged |
| Hobby experience | ✓ new / some / plays | extend with *collects* and *competes* |
| Role | implied by which table the row is in | explicit: `adult-collector`, `parent`, `child`; a parent may be both |
| Expertise per skill | — | demonstrated, per skill tree (§5), not declared once |
| Permissions | family-wide rules | per profile, with the family rule as the default |
| Teaching confidence, available time | parent onboarding only | kept, and used by the recommender |

**An adult collector must be able to use DeckSprout alone.** One profile, no children, no
household layer: scan, binders, set completion, prices, portfolio history. That is the standalone
utility the subscription rests on, and it already exists — it is a routing and onboarding change,
not a feature build. Several guardians can manage one household; the second guardian is a parent
row with the same family, not a copy of the family.

## 3. The Command Center is the household layer

The parent experience is already five tabs (Home · Collection · Discover · Play & Learn ·
Family). It does not become a sixth tab or a separate app. The household work lands inside what
is there:

- **Family** gains quest assignment and approval, the points ledger, reward approval and
  per-profile permissions. It is the one place a parent approves anything.
- **Home** keeps *your next step* and gains the approval queue when it is non-empty — and only
  then. An empty queue shows nothing.
- **Collection** gains the family view: duplicates across profiles, spares matched against other
  members' wishlists, sets that the household could finish from cards it already owns.
- **Discover** gains release-aware planning against the budget.
- **Play & Learn** gains the Academy's skill trees and per-profile mastery.

A parent must be able to run the household in under five minutes a week. Approval is one screen
with a stack of cards, each answerable with a tap; anything that cannot be answered in a tap is
designed wrong.

## 4. Two ledgers, never convertible

| | Collector XP | Quest Points |
| --- | --- | --- |
| Earned by | learning, mastery, collection care | approved quests |
| Spent | never | on parent-approved rewards |
| Goes down | never | when a reward is fulfilled |
| Who sets the rate | we do | the parent does |
| Visible to the child | yes, as progress | yes, as a balance |

XP records what somebody has learnt and cannot be spent, so learning never feels like currency.
Points are the household's own economy and we hold no opinion about what a made bed is worth.
They never convert into each other, never expire, and are never sold. There is no paid points
pack, no loot box, no randomised reward, and no punitive streak. A missed optional activity costs
nothing and is never mentioned again.

**Anti-farming is a product requirement, not a setting.** A repeatable game yields XP on
mastery, not on plays: the second correct answer to the same question in a week is worth nothing.
Point-earning quests are either parent-approved one by one, or capped per period by the parent
when they are recurring. The ledger is append-only and every entry names its reason, so a child
and a parent can always see where a balance came from.

## 5. The Collector Academy

Independent skill trees, each with its own level, so a thirteen-year-old who trades well and
knows nothing about condition is met correctly in both:

`identification` · `rarity` · `condition` · `authenticity` · `fair-trading` · `budgeting` ·
`organisation` · `play` · `history`

**All nine built 2026-11-30** — twenty-three levels, forty-six topics, questions generated from
the child's own cards where the data allows and authored in variants where the topic is a
judgement rather than a fact. `condition` arrived with the condition field it needed.

It is drawn as a map, walked from the bottom up: one road, every level a stop along it, every
skill a region with its own colour, banner and scenery. Two versions were thrown away first — a
list of cards with progress bars, which read as an admin screen, and a branching tree, which
asks a child to look two ways at once and turns into a diagram at nine skills. A road has
exactly one next stop, which is the question they are actually asking.

Mastery is tracked per topic within a tree, not as a count of games played, and is refreshed by
spaced repetition: a topic answered correctly twice, a week apart, is mastered until it decays.
Strength rises only when a topic is *due*, so answering the same question four times in one
sitting moves nothing; a wrong answer drops a level and brings the topic straight back. A level
opens when the one before it is known, which is strength 2 — right twice, days apart.

`activity_events` keeps the history; `skill_mastery` keeps the conclusion, because a screen
should not have to re-read a year of rows to say whether a child understands rarity symbols.

Lessons and questions keep being generated from real printed card data
(`src/lib/activities.ts`), now including the household's own cards, the current expansions and
historical sets. Parents can teach from their own collection, and children can teach parents
about sets the parent has never seen — the Academy tracks both directions.

### Games

| Game | Teaches | Status |
| --- | --- | --- |
| Rarity Explorer | rarity symbols, editions, variants, set codes | new; data already on the card (`rarity`, `set`, `regulationMark`) |
| Evolution Challenge | evolution lines and related cards | new; `stage` and `evolveFrom` already on the card |
| Collection Historian | generations, expansions, artwork, illustrators | new; series data in `src/lib/releases.ts`, `illustrator` on the card |
| Price Detective | why cards differ in value, relative not absolute | new, and gated — see §12 |
| Fair Trader | evaluating a trade on condition, value and what each side wants | extends the physical Trade Fair game with an in-app evaluator |
| Condition Detective | whitening, scratches, corner wear, surface | new; needs a condition field (§10) |
| Authenticity Awareness | the basic warning signs, and when to ask an adult | new; content only, no verdicts (§12) |
| Deck Builder | deck-building and gameplay problems | ✓ exists (`deckPlan.ts`, `deckRules.ts`, deck check) |
| Binder Treasure Hunt | finding real cards from clues | ✓ exists as Binder Bingo; extend clues from the real collection |
| Family Quiz | shared questions from everybody's collections and interests | partly exists (`quickRound`); needs multi-profile scoring |

New questions arrive with new sets automatically, from verified card metadata and dated price
records. Nothing in the Academy is authored per set by hand.

## 6. Quests

Five kinds, one object: **life** (homework, bed, laundry, reading), **hobby** (sleeve the
keepers, sort the to-sort pile, build a themed binder, catalogue a stack), **learning** (a skill
tree topic, demonstrated), **family** (play a game together, organise together, teach each
other) and **event** (a shop visit, a league, a prerelease — always optional).

**A week, not a day** (2026-11-30). A quest belongs to a period and carries a *target*: how many
days inside it finish the job. "Make your bed every day this week" is one quest worth ten points
with five days to tick, not seven quests worth two each — that is how a parent ends up approving
the same made bed every evening and a child stops reading the list. Twice a week (the laundry) is
the same quest with a target of two. A child who misses Wednesday has not failed the week.

A quest carries: kind, who it is for, points, the period it belongs to, how many days inside that
period finish it, what counts as done, and whether a parent must approve. Parents create them, pick them from templates, or accept a suggestion the
recommender made from the household's own context — age, interests, the cards actually owned,
the time available, the budget and what the child is learning. Collaborative quests exist and
are completed by the group, not by whoever taps first.

Hobby and family quests must be doable with the cards the family already owns. A quest that
requires a purchase is a quest we do not generate.

## 7. Rewards

A reward is a card, a duplicate from somebody else's spares, a binder, sleeves, choosing the
next family activity, or anything the parent writes themselves. Children can find a specific
card and put it on a reward wishlist; parents approve it, set its point cost and set spending
limits. The lifecycle is: *requested → approved → fulfilled → in the collection* — a fulfilled
card reward is added to the right profile's collection automatically, with its origin recorded,
because a reward that has to be re-scanned by hand will not be recorded at all.

A duplicate moving from one family member's spares to another's collection is the best reward in
the system: it costs nothing, it finishes a set, and it is the clearest demonstration that a
household account beats two separate ones.

**Saved for together** (2026-11-30). Several children can pledge points towards one pooled
reward — a day out, a convention, a box to open as a family. A pledge is a promise, not a
payment: nothing leaves anybody's balance until the parent fulfils it, and then every pledger is
debited their own share with their own ledger entry. A pledge can be taken back until then. It is
the only mechanism in the app where children's balances meet, and it is worth having for exactly
that reason.

**What a point is worth** is one optional parent-only setting (cents per point). It converts
nothing and never appears in a child's space: it is there so a parent pricing rewards can keep
them coherent with each other and with the monthly budget. A reward may also carry what it costs
the household in cash, for the same reason. Free rewards lead the list on purpose — a league
night, an afternoon at the shop spending nothing, choosing Friday's dinner — because a household
with no hobby budget must still have something to offer.

## 8. Shared family collection intelligence

Built already: per-profile collections, binders and slots, spares within a profile, set progress
and missing-number checklists (`src/lib/collection.ts`), wishlists with reasons, daily portfolio
snapshots.

Needed: the same questions asked across the household — who else has this card spare, which of
our sets could be finished from what we already own, which of this child's wishes is sitting in
their sibling's trade pile. Ownership stays with the profile; a shared project does not move
cards. Gifts and internal exchanges are recorded, so a card remembers where it came from.

**Card stories.** A card can carry a note: who gave it, when, what happened that day. It is the
one thing in the app a marketplace cannot copy, and it is why a family keeps their collection
here for ten years. Private to the household, never public, never priced.

Parents can keep valuation private per profile; a parent's own portfolio view is theirs.

## 9. Releases, store visits and the budget

**Releases** already have a catalogue, snapshot top-ups and a release view
(`src/lib/releases.ts`, `src/lib/catalogue.ts`). 13 adds matching a new set against each
member's favourites and gaps, historical comparisons against older cards, and — for the parent
only — evaluating the release against the monthly budget. No scarcity messaging, no urgency
notification, and nothing that tells a child to ask for money. Every release gets at least one
activity that needs no purchase.

**Store visit mode** is three phases: before (wishlists, spares, gaps, budget, what to look for),
during (what we own, condition comparison, trade talk, an optional challenge) and after
(catalogue what came home, file it, say what we thought). It must be useful on a visit where
nothing is bought. Children's information and the household's budget never leave the app to a
retailer.

**Budget** is one optional number a parent sets (`FamilyRules.monthlyBudget` exists), never a
bank connection and never a question about income. Against it we track approved rewards, planned
purchases and what has been spent, and we always offer a path that costs nothing. Budgeting is
also a skill tree: needs against wants, patience, opportunity cost, price comparison. Every child
reaches every learning milestone regardless of what their family spends — a household with no
hobby budget at all must lose nothing but the shopping guidance.

## 10. Data model

New tables, all `profile_id`-scoped with the same RLS shape as `kid_binders` and
`portfolio_snapshots` — readable and writable only by the owning parent's household:

| Table | Holds |
| --- | --- |
| `quests` | template or parent-authored definition: kind, points, period, target days, approval, assignee |
| `quest_events` | one row per quest per period, holding that period's ticked days: counting, claimed, approved or declined |
| `point_ledger` | append-only, signed entries with a reason and a source row; balance is a sum |
| `skill_mastery` | per profile, per tree, per topic: level, last seen, next due |
| `rewards` | parent-approved reward definitions with point cost and limits |
| `reward_requests` | the request lifecycle, and the collection row a fulfilled card became |
| `reward_pledges` | who has put how many points towards a pooled reward |
| `card_notes` | a card's story within the household |
| `store_visits` | a planned or recorded visit, and what came home |

Changes to existing tables: `collection_items` gains `condition` (nullable, five plain words, no
grade) and `origin` (`scan`, `gift`, `reward`, `trade`); `child_profiles` gains an explicit role
and per-profile permission overrides; `activity_events` is the source for mastery and needs a
topic alongside its skill.

A points balance is never stored as a number on a profile. It is the sum of the ledger, always.

## 11. Build order

**P0 — the household spine. Built 2026-11-30.** `supabase/migrations/20261130130000_quests_points_rewards_v1.sql`
(quests, quest_events, point_ledger, rewards, reward_requests, reward_pledges, an explicit role on
a profile, an origin on a collection row), `src/lib/quests.ts`, `points.ts` and `rewards.ts`,
store wiring with the same optimistic → queue → mirror offline shape as the rest of the app, and
four screens: `parent/quests.tsx`, `parent/rewards.tsx`, `kid/quests.tsx`, `kid/rewards.tsx`. The
Family tab gained the household group and parent Home shows the queue when it is not empty.
Quests are a switchable feature per profile and are not offered under 6. The app's DESIGN.md
carries the rules; `scripts/test-quests.mjs` checks them.

Not done in P0, and the one piece of it still outstanding: the solo adult collector's own way in.
The `role` column exists and per-profile permissions already live in `ProfileSettings`, but
onboarding still assumes a parent with children, so §2's "an adult collector must be able to use
DeckSprout alone" is a routing and onboarding change still to make.

**P1 — the Academy and family intelligence.** The Academy is built (2026-11-30):
`supabase/migrations/20261130140000_academy_v1.sql`, `src/lib/academy.ts`, `kid/academy.tsx`,
the quiz screen running a level of a tree, and each child's mastery on their page in Parent
View. The rarity, evolution and history material that Rarity Explorer, Evolution Challenge and
Collection Historian were for arrives as topics inside trees rather than as separate games.

**P1 finished 2026-11-30.** Cross-profile intelligence (`src/lib/family.ts`) opens the Collection
tab in Parent View: spares in the house that somebody else here wants — by name, or because they
close a gap in a set — cards the house owns more than one of across people, and set progress for
the whole household. Offering a match adds it to Rewards as a 'spare', which is what records the
move on both sides. Collection-aware quests appear in the quests screen with the fact underneath
each one. Card stories (`card_notes`) and condition both landed with
`supabase/migrations/20261130150000_condition_and_stories_v1.sql`.

Navigation moved with it: a Collector's tabs are Home · Binders · Scan · Quests · Academy, a
Teen's are Home · Binders · Decks · Quests · Academy, and Parent View's Family tab is the Family
Center.

**P2 — context.** Release matching against each profile, budget-aware planning, store visit
mode, the recommender that turns household context into suggested quests and activities,
Condition Detective once the condition field is real.

**P3 — reach.** Community and event data where there is an authorised source, monthly household
reports, collection memories, card-shop activity templates and QR entry points.

Deterministic first, every time: eligibility, legality, points and permissions are computed; the
model only explains and varies the wording. Content is generated centrally per set, not per
request, so cost does not scale with use.

## 12. Where this brief meets what is already decided

Four places needed a decision rather than a transcription.

**Price — the brief's $69.99 a year is superseded.** It stays **$8.99/month or $89.99/year**
(2026-11-30, already on the website and in 12 §7). The argument is per-family rather than
per-collector, and the annual figure was set against that; $69.99 would undercut the monthly
price by more than the yearly commitment is worth. The test ladder remains $6.99 / $8.99 /
$11.99 with real purchases and 60-day retention.

**Audience order — adopted as written.** Collector parents first, then returning collectors, then
parents learning alongside their children. This reorders `docs/06-gtm.md`, where the beginner
parent led. It does not change who the product is *for*: the beginner parent remains the one the
explanations are written for, and the household remains the differentiator. It changes where we
go looking — adult collector communities, collector creators and card shops — and it is why the
single-collector experience in §2 has to stand up alone.

**Prices in a child's view — Price Detective is gated.** `PRODUCT.md` principle 3 holds: no
prices below the Collector stage, and then only with the parent's switch on. So Price Detective
teaches *relative* value — order these three, say why — and never shows a child a figure. The
reasons it teaches (rarity, condition, demand, print run, reprints) are the lesson; the number
is not.

**Condition and authenticity — described, never judged.** Condition is five plain words chosen
by a person for trade fairness and card care, never a grade, never a price multiplier, and never
read from a photograph by us. Authenticity Awareness teaches warning signs and *ask an adult*; it
returns no verdict on a card, and no screen in the app may imply one. Both of these are also the
app-store and liability line.

One risk the brief does not name: tying points to household responsibilities puts us next to
chore-and-allowance apps, which are judged on child-safety grounds more harshly than collection
trackers. So points are never money, never priced in the child's view, never purchasable, and a
reward is always fulfilled by a parent in the real world. We do not process a single transaction
on a child's behalf.

## 13. Measures

Paid household retention at 60 days (and separately for two-child households), weekly active
parent–child pairs, approvals completed per parent per week against time spent in the Command
Center, quests completed that needed no purchase, skill mastery gained per child, store visits
prepared, rewards fulfilled from the household's own spares — and the one from 12 that still
sets us apart: *how often DeckSprout helped a family enjoy the hobby without buying more cards.*
