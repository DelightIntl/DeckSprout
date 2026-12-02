# 14 · Direction: the family collecting companion (adopted 2026-12-02)

**Collect. Learn. Grow.** DeckSprout is not a Pokémon investment tracker. It is a healthy,
educational, budget-conscious family hobby companion. Pokémon is why children are interested;
learning, responsibility, time away from screens and a shared hobby are why parents pay.

This reframes 12 and 13 rather than replacing them. Most of what this direction asks for was
already built; the main change is what we stop doing.

## 1. Validation against what is built

| Brief: build | State |
| --- | --- |
| Card identification and scanning | Built (`lib/recognise.ts`, scan screens) |
| Personal and shared collections | Built (binders per person, "Inside the house" swaps) |
| Approximate prices with dated estimates | **Changed 2026-12-02**: prices screen and card page now say "About $X", "checked <date>" |
| Rarity and condition education | Built (Academy trees, card explanations) |
| Fair-trade education | Built ("Would you trade?", trade check, lessons) |
| Family budgets and wishlists | Built (`FamilyRules.monthlyBudget`, wishlist, wish page against budget) |
| Mission tree and real-world quests | Built (weekly board, quest templates incl. homework and chores) |
| Parent-approved rewards | Built (rewards, requests, pledges, point value) |
| Adaptive collector education | Built (Collector Academy, stages) |
| Physical collection activities | **Added 2026-12-02**: `lib/offScreen.ts`, 12 challenges with real cards |
| New expansion discovery | Built (release check) |
| Store visit planning | Built (`parent/store-visit.tsx`) |

| Brief: skip | State |
| --- | --- |
| Real-time market prices | Never built; cache refreshes at most twice a day |
| eBay, marketplace, buying and selling | Never built |
| Investment portfolio analytics, P&L | **Retired 2026-12-02**: value-over-time chart, "moved the most", collection total and daily snapshot removed from the UI |
| Price movement alerts | Never shipped (the teaser was removed earlier) |
| Public value leaderboards | Never built |
| Games designed for prolonged engagement | Rounds are short and now end by pointing off the screen |

`lib/prices.ts` still has `snapshot`, `portfolioHistory` and `movers`; nothing calls them. The
`price_snapshots` table stays until we decide to drop it.

## 2. Screen-time reduction as a feature

- **Every round ends off the screen.** The quiz end screen shows "Now with your real cards": one
  challenge for the child's stage, steady for the day (`todaysOffScreen`).
- **Time up is card time.** When the parent's daily limit runs out, Kid Mode shows "Screen time
  is done for today. Card time is not." with a challenge, instead of only "find a parent".
- **Parent Home measures the right things.** "This week" counts off-screen quests, jobs and
  homework, learning quests, and the hobby budget planned this month. Never minutes in the app
  and never cards bought.

The adventure shape (about 4 minutes in the app, 25 at the table) is on the landing page as an
illustrative example, labelled as such.

## 3. Copy

- App welcome: "Collect. Learn. Grow." plus four points: card time over screen time, learning in
  every card, homework and jobs that count, a hobby you share.
- Website: same UI and colours. The hero names homework, jobs, learning and less screen time; new
  sections "Collect. Learn. Grow." and "Four minutes on the screen. Twenty-five at the table.";
  /app replaces the daily-value feature with the weekly quest board and adds "Card time, not
  screen time" and dated prices.

## 4. Open decisions (owner)

1. **Yearly price.** The brief says $69.99/yr; 12 §7 says $89.99/yr (decided 2026-11-30). The
   site still shows $89.99. The app shows nothing for sale during early access.
2. **The Family tier list in 12 §7** still names "Price history and daily collection value";
   that feature is retired, so the paid tier's depth is now quests, Academy depth, gift finder,
   release and store-visit planning.
3. **Printable missions** and an "offline schedule" from the brief are not built.
4. **Homeschool segment**: worth a landing page of its own once validated.
5. **North-star measures** (13 §13) gain: off-screen quests per family per week, and the share of
   families inside their chosen budget. Neither is collected server-side yet — no analytics.
