# Validating that parents will pay — before building the iOS app

> **Superseded on the site, 2026-11-27.** The owner removed pricing from the website and made it
> a pure guide. The interest prompt now runs the family-list flow (are you a parent → age →
> stage → help wanted → email), with app interest as one opt-in checkbox. The research below
> still holds and is the plan for *later*, once there is something to price: run the price step
> in email to opted-in families, not on the public site.

Written 2026-11-27. This is the reasoning behind the interest prompt
(`components/site/InterestPrompt.tsx`) and the numbers we have agreed to judge it by. Read
`docs/10-website.md` §2 first; this extends its decision rules.

## 1. The problem with a waitlist

A free email signup costs a parent nothing, so it measures curiosity, not demand. Published
data on consumer waitlists (Lenny Rachitsky, 2022, via a16z speedrun) puts conversion from
waitlist to paying customer at **5–25%**, around 20% when people get in within a month and under
10% after three months. One founder's account on the RevenueCat blog: ~500 "I'd buy on day one"
signups became ~60 purchases.

So a long list proves little. What proves something is **a parent taking a costlier action at a
real price**. The research converges on a ladder, weakest to strongest:

| Rung | Action | What it proves |
| --- | --- | --- |
| 0 | Reads a guide to the end | The problem is real to them |
| 1 | Newsletter (guides only) | They like the writing, not necessarily the app |
| 2 | Waitlist, no price seen | Interest |
| 3 | Waitlist after seeing the real price, and picking "try free first" | Interest that survived a price |
| 4 | **Holds a founding place** at a stated price, no card | Intent to pay at that price |
| 5 | **Agrees to a 15-minute call** | Pain strong enough to give up time |
| 6 | Pays a refundable deposit | Will pay (not built yet — see §5) |

Buffer's 2011 test is the template: a pricing page inserted *between* the description and the
email form, so visitors had to pick a plan first. The step that mattered was the price, not the
email. Our pricing page's buttons now do exactly that — they open the prompt at the money
question.

Sources: getlaunchlist.com/blog/fake-door-test · theanna.io/how-to-validate-demand ·
truewick.app/blog/fake-door-test · revenuecat.com/blog/growth/customer-validation-subscription-app ·
buffer.com/resources/idea-to-paying-customers-in-7-weeks-how-we-did-it

## 2. Why a prompt at all, and why this one

`docs/10-website.md` originally said "no popups". That changed on 2026-11-27 because the inline
form only reaches parents who scroll to the bottom, and it never asks the money question. The
change is constrained by three bodies of evidence:

**Google's intrusive-interstitial guidance** (developers.google.com/search/docs/appearance/avoid-intrusive-interstitials)
demotes pages where a dialog covers the main content immediately on arrival from search,
especially on mobile. Banners using "a reasonable amount of screen space" are fine. So: never on
arrival, never full-screen, no backdrop. On phones it is a bottom sheet capped at ~52% of the
viewport height; on desktop a 400px card in the corner. The article stays readable behind it.

**Nielsen Norman Group on popups** (nngroup.com/articles/popups) lists the failure patterns:
appearing before the user has seen anything, interrupting a task, guilt-trip dismiss copy
("No thanks, I like overpaying"), and asking for too much at once. So: it opens only *after*
value was delivered (guide read to the end, binder check finished, a price clicked, or desktop
exit intent after 25s), "Not now" is a plain button, Escape closes it, and it asks for one tap
before it asks for anything else.

**Behavioural psychology, used honestly:**

- *Foot-in-the-door / commitment and consistency* (Freedman & Fraser, 1966; Cialdini). A small
  first yes makes a larger second yes likelier. Step 1 is one tap, no email: "what's the
  hardest part in your house?"
- *Endowed progress* (Nunes & Drèze, 2006). People complete things they see as already
  started. Three progress dots; the first fills on open.
- *Reciprocity.* The prompt only appears after a free guide or tool, and the thank-you screen
  gives something back — the guide for the problem they named.
- *Price anchoring, but with the real price.* The founding offer ($67 for year one) is shown
  beside the real plan price ($13.99/mo, $134/yr). Both are true. A test run at a price we would
  never charge tells us nothing.
- *The parent's specific anxieties.* This buyer is protective, time-poor and wary of being sold
  to about their child. Every step repeats what we *don't* do: no card, adults only, nothing
  asked about the child, one email.

**What we deliberately do not use:** fake countdowns, invented "families joined" counters,
"only 3 left" when it isn't true, pre-ticked consent boxes, or confirm-shaming. The founding cap
(`founding.places` in `lib/site.ts`) is a real limit honoured at launch. Trust is the product;
spending it to move a signup metric would be a bad trade.

## 3. The prompt, step by step

| Step | Asks | Records | Notes |
| --- | --- | --- | --- |
| 1 | The hardest part (one tap, six options) | `prompt_answer` step 1 | Skipped when opened from /pricing |
| 2 | Would it be worth paying for? Real price shown. Hold a founding place / try free first / free only / just the guides | `pay_intent` | **The core number.** Fires before any email, so even drop-offs count |
| 3 | Email, phone platform, optional guide emails, optional 15-minute call | `waitlist_join` or `newsletter_join`, `platform_intent`, `call_optin` | Call checkbox only for the two paying answers |
| done | Thank you + the guide for their problem | — | — |

Frequency: once per browser session; 14 days of silence after "Not now"; never again after
joining (stored in `localStorage`, on the device only). Pricing-page clicks always open it.

## 4. Decision rules (written before looking at data)

Add these to the gate in `docs/10-website.md` §2. All are measured over parents who reached
step 2, not over all visitors.

- **Reservation rate** = `pay_intent:reserve` ÷ all `pay_intent` answers.
  - **≥ 20%**: the price is believable. Proceed.
  - **10–20%**: re-test with the $6.99 Binder tier as the anchor before building.
  - **< 10%**: the offer or the wedge is wrong. Do not build; rewrite the pitch around the
    top `problem` and re-run.
- **Free-only rate** over 50% means we have an audience for content, not a product. Keep writing
  guides; don't build.
- **Calls:** do at least **15 calls** from `call_ok = true` rows before the first line of Swift.
  Use *The Mom Test* rules (Rob Fitzpatrick): ask about the last time it happened and what they
  did, never "would you use…". The question to get answered: what have they already spent money
  or time on to fix this?
- **The build gate** becomes: 300 app signups with a dominant problem (as before) **and** a
  reservation rate ≥ 20% **and** 15 calls done.

## 5. Onboarding parents before the app exists

The aim is that by the day the iOS app ships, a few hundred families have already done something
with us, so launch day is a reunion, not a cold start.

1. **Within 48 hours of a founding reservation**, send a short personal (not templated-looking)
   email from a real person: thanks, one question ("what happened the last time a trade went
   wrong?"), and the call link if they ticked it. Replies are the research.
2. **A monthly founding-family note**: what got built, what their answers changed. Waitlists go
   cold after about three months; this keeps them warm.
3. **Concierge before code.** Offer founding families a "send us photos of the binder, we'll
   tell you which cards to keep home" service by email. It's the Vault feature done by hand, it
   tests whether parents value the outcome, and it produces the first real collection data.
4. **TestFlight beta** for founding families who did a call, a few weeks before App Store launch.
   Apple allows up to 10,000 external testers; it needs a short beta review, not full review.
5. **Refundable deposit (rung 6).** Once the gate in §4 passes, add a Stripe Checkout for a small
   refundable deposit (e.g. $5, taken off the first year) to the founding email. Say plainly it's
   a pre-order, give an honest date, refund on request without argument. This is the last check
   before committing months to native code. Not built yet: it needs Stripe keys, and doing it
   before the gate passes would be taking money for a guess.

## 6. Data

New waitlist columns (SQL in `docs/10-website.md` §3): `list`, `pay_intent`, `call_ok`,
`newsletter`, `trigger`. A repeat signup *upgrades* an existing row (a later reservation or call
yes wins) rather than being dropped.

Useful queries:

```sql
-- The reservation rate, by what triggered the prompt
select trigger,
       count(*) filter (where pay_intent = 'reserve')::float / nullif(count(*) filter (where pay_intent <> ''), 0) as reserve_rate,
       count(*) as n
from waitlist group by trigger order by n desc;

-- Which problem pays
select problem, pay_intent, count(*) from waitlist
where pay_intent is not null group by 1, 2 order by 1, 3 desc;

-- The call list
select email, problem, pay_intent, created_at from waitlist
where call_ok order by created_at;
```

Note the database only sees parents who reached step 3. The `pay_intent` analytics event fires at
step 2, so the full reservation rate (including people who left before the email) comes from
Vercel Analytics → Events, not from SQL.
