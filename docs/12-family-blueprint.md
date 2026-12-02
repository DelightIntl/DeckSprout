# 12 · Family app blueprint (adopted 2026-11-28)

This is the product authority for the DeckSprout app and the website's app page. Where older
docs (02-product, 06-gtm, 08-feature-plugins, 11-validation) disagree on audience, stages or
price, this document wins.

`docs/13-hobby-ecosystem.md` (adopted 2026-11-30) extends this one with configurable profiles,
quests, a points ledger, rewards and the Collector Academy. It wins where the two differ; this
document remains the authority on architecture, child stages, the six shared systems and brand.

**Vision.** DeckSprout helps parents understand, guide and take part in their children's
trading-card hobby, while giving children a fun place to discover, collect, learn and play.

**Positioning.** *Growing better collectors, together.*

| For children | For parents | For families |
| --- | --- | --- |
| Discover, collect, play, learn and make their own choices | Understand, guide, protect and make informed decisions | Enjoy the hobby together, with the cards they already own |

Scanners, trackers, checklists and price tools already exist (TCGplayer scans for free). We do
not win on card data. We win on the connection between the child's real hobby and the
parent's decisions.

## 1. Architecture

One family account, several profiles, two experiences on one install.

- **Parent experience** (behind the PIN): guidance, collection oversight, buying decisions,
  controls and family activities.
- **Child experience** (opens by default): discovery, binder, wishlist, decks, games and
  age-adjusted learning. No parent controls, prices (unless allowed), payment or retailer links.
- **Shared family data**: card catalogue, collections, wishlists, decks, interests, family
  budget, new releases, learning progress.

The child knows their collection and wishlist are visible to their parent. They are never
secretly monitored through every search or tap.

## 2. Two kinds of parent, one adaptive experience

Onboarding asks: how familiar are you with trading card games, what does your child enjoy
most, how involved do you want to be.

- **Beginner parent** (primary acquisition): needs confidence, plain explanations, buying
  guidance and a way to join in. Home leads with "your next step" and "What can I help you
  with?" (Explain a card · What should I buy? · Learn to play · Trading and safety).
- **Experienced parent** (power user): skip the basics. Home is a Family Collector Hub with
  counts, technical shortcuts (deck analysis, trade comparison, prices) and family-specific
  opportunities. Never make them rebuild a whole collection first.

Either parent can switch between simple and technical explanations at any time.

**Explain this to me** is foundational: every card explains in three layers — *Simple* (what is
this card), *Why children like it* (character, artwork, collecting, play) and *More detail*
(rarity, set, role, market information).

**Parent navigation (five tabs):** Home · Collection · Discover · Play & Learn · Family.
Advanced tools live inside these, not in a separate navigation.

## 3. Child stages: development stage × hobby experience

Two separate settings: **development stage** (safety, reading level, independence, interface
density) and **hobby experience** (how much TCG explanation). A 10-year-old beginner gets
no deck jargon; a 10-year-old player skips basic lessons.

| Stage | Ages | Shape |
| --- | --- | --- |
| **Together** | Under 6 | Adult-assisted. Big pictures, a big heart for favourites, matching and sorting, card care, parent-led games. No prices, trading, links or social. |
| **Explorer** | 6–8 | My Cards · Discover · Play · My Wishes. Images before text, one task per screen, big targets, no prices by default. |
| **Collector** | 9–11 | Primary target. Home · Collection · Discover · Play, wishlist reachable from Collection and Discover. Full binder, reason-based wishes, beginner/intermediate decks, full rules, trade education. Prices only if the parent allows. |
| **Teen** | 12–16 | More mature, less mascot. Home · Collection · Decks · Explore · Wishlist. Advanced binder, deck checks, format legality, fair-trade evaluation. 13–16 control which optional insights are shared; spending limits stay visible. |

Age 12 is under COPPA; 13–16 is not, but other privacy laws apply. The first three stages
align with Apple's Kids bands, but supporting 12–16 means the app ships as Education or
Parenting, not the Kids Category.

**Interests** (overlap, change any time, never a fixed personality): Collecting · Playing ·
Artwork · Friends and trading. They decide what Home, Discover and Play show first.

Every child must have a good time with very few cards. Every child can see and understand their
own wishlist; it is not just a parent approval queue.

## 4. Six shared systems

1. **Family collection** — each child's binders (Home, School, custom), favourites, duplicates,
   trade-eligible and protected cards, decks, wishlists, goals. A photo is not an
   identification: users confirm uncertain matches.
2. **Wishlist intelligence** — saved wishes are visible to the family, with an optional reason
   (favourite character, beautiful artwork, want to play with it, complete my set). Checks for
   duplicates, cards already owned, similar or cheaper versions, deck use, prices for the
   parent, budget boundaries and gift planning. Search history is never exposed.
3. **Card intelligence** — goal-first recommendations: understand the motivation, check the
   collection, check relevance, show alternatives, parent considers price, family decides. It
   always says why.
4. **New releases** — children browse, save and dream; parents get the buying and product view.
   Release data stays separate from retail links.
5. **Family learning and quests** — authored activity templates (discovery, collection,
   knowledge, gameplay, safety, family) personalised by collection and level.
6. **Family controls** — who sees each collection, protected and trade-eligible cards, spending
   boundaries, prices in the child view, wishlist notifications, enabled games, learning
   level, how much optional interest information is shared. The same rules follow the child
   everywhere.

## 5. Journeys to design and test first

1. A parent who knows nothing gets a Pokémon-loving child → no longer feels excluded.
2. A child wants an expensive card → saves it with a reason, sees alternatives, keeps the wish
   even when nothing is bought.
3. A parent wants a birthday gift → confident choice, no spoiled surprise.
4. An experienced parent improves a child's deck → more from cards already owned.
5. A new release excites the child → discovery, not uncontrolled spending.
6. A child takes cards to school → a school binder, practised trade boundaries.

## 6. Launch scope

**V1** — parent: beginner and experienced onboarding, family and child profiles, dashboard,
card identification and explanation, shared collection and wishlist, protected cards, basic
buying and gift guidance, settings and family rules. Child: age-adjusted Kid Mode, binder,
discovery and search, wishlist, basic card education, simple deck building, battle helper,
beginner family challenges. Shared: family collection, card database, interests, wishlist
visibility, basic recommendation logic, purchase boundaries, privacy and permissions.

**Phase 2** — collection-aware wishlist suggestions, affordable alternatives, Deck Doctor, Gift
Finder from real inventory, Trade Check, release personalisation, weekly family summary, family
budget, school/home binder management, binder-page scanning.

**Phase 3** — advanced deck analytics, more TCGs, set completion, price history and condition
comparison, import/export, local events, tournament prep, community (only after moderation is
mature). No marketplace and no child-to-child messaging in early versions.

Deterministic engine first; AI explains verified records, never invents legality or synergy.

## 7. Pricing

**DeckSprout Family: $5.99/month or $59.99/year** (about $5/month; set 2026-12-02), one subscription per
family, every child included. No lifetime plan at launch.

Priced against what a family actually pays today, not against a single-collector app. The
collection trackers are priced per collector, around $8/month each; a household with two
children collecting pays that twice. One subscription covering every child in the house is the
product, and the price reflects what it replaces rather than undercutting a tool that solves a
different problem. The free tier still has to be genuinely useful on its own — scanning,
binders, profiles, every guide — because the paid tier is for depth, never for access.

History: $5.99/$49.99, raised to $8.99/$89.99 on 2026-11-30 for daily collection-value tracking,
then set to $5.99/$59.99 on 2026-12-02 when the direction became the family collecting companion
(docs/14) and value tracking was retired. Below one per-collector tracker, for the whole house.

| | Free | Family |
| --- | --- | --- |
| Basic card lookup, collection and wishlist | ✓ | ✓ |
| Parent and child profiles | ✓ | ✓ |
| Essential safety and trading guidance | ✓ | ✓ |
| Card explanations | Limited | ✓ |
| Personalised gift finder | — | ✓ |
| Deck Doctor and collection-aware alternatives | — | ✓ |
| Personalised release planning | — | ✓ |
| Family quests | Limited | ✓ |
| ~~Price history and daily collection value~~ retired 2026-12-02 (docs/14); prices are approximate and dated | — | — |
| Set completion and checklists | Limited | ✓ |

Never paywall child safety, parent permissions or essential trading education. Test $4.99 /
$5.99 / $7.99 with real purchases and 60-day retention, not survey answers — and watch the
two-child household separately, since that is the case the price is built around.

## 8. Measures

Parent onboarding completion, time to first card explained, collection setup, wishlist-to-
parent-insight use, gift usefulness, deck suggestions accepted, **weekly active parent–child
pairs**, shared offline activities, parent confidence, identification corrections — and the
one that sets us apart: *how often DeckSprout helped a family enjoy the hobby without buying
more cards.*

## 9. Brand across ages

One identity — warm linen, orange accent, forest green for trust, charcoal text, rounded tactile
cards — with density that changes by stage: storybook (Together), playful collection book
(Explorer), modern hobby dashboard (Collector), sophisticated collector tool (Teen), and a clean
professional dashboard for parents.
