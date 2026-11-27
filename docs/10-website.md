# The website: an SEO funnel that decides what gets built

This repository is now the **marketing site**, not the app. The apps are iOS first, Android
after, and neither exists yet. So the site has two jobs, in this order:

1. **Rank for the questions parents actually type**, and answer them properly for free.
2. **Measure buying intent**, so the app is built against evidence rather than a guess.

The second job is the one that justifies building this before the app. A waitlist signup with
"my 8-year-old keeps making bad trades at school, and I want it on iPhone" is a far stronger
signal than an App Store page view we could never have measured anyway.

---

## 1. What's here

```
app/
  page.tsx                      home — the three problems, in phone mockups
  guides/                       index + [slug], MDX, static at build
  tools/binder-check/           the 4-question quiz. No signup, no data kept.
  pricing/                      the price test lives here
  about/ · legal/privacy · legal/terms
  api/waitlist/                 the only dynamic route in the build
  sitemap.ts · robots.ts
components/
  app-ui/                       CardSlip, BinderPage, PhoneFrame, mocks
  site/                         Chrome, Waitlist, Callout, ReadTracker
content/guides/*.mdx            the guides themselves
lib/                            site config, analytics contract, guides, waitlist
```

**Everything is static except `/api/waitlist`.** No accounts, no sessions, no Stripe, no
children's data — so there is nothing here that needs COPPA handling and nothing to breach
beyond a list of adult email addresses.

**The app mockups are real markup, not screenshots.** `components/app-ui` uses the same tokens
from `DESIGN.md` that the app will, which means the mockups stay honest while the app is built,
and the components port straight to React Native later.

---

## 2. The telemetry contract

Defined once in `lib/analytics.ts`. Every event exists to answer a question we need answered
**before** writing a line of Swift or Kotlin. If an event does not answer one, it does not ship.

| Event | Fires when | The question it answers |
| --- | --- | --- |
| `guide_read` | 75% scrolled **and** 30s dwell | Which guides hold a parent, rather than which get clicked. A pageview means nothing here. |
| `feature_interest` | An in-article callout is clicked | **Which of the three wedges is the real one** — Vault, fakes, or budget. This decides what ships in v1. |
| `waitlist_open` | The form is focused | Form friction. A big gap between open and join means the three questions are too much. |
| `waitlist_join` | Submitted | The strongest signal we have, carrying age band, problem and platform. |
| `platform_intent` | Submitted with iOS or Android | **iOS or Android first.** |
| `pricing_view` | The pricing page renders | Who is evaluating rather than browsing. |
| `price_interest` | A plan + interval is clicked | **The price test.** Whether $13.99 survives contact with a parent, and whether lifetime pulls. |
| `quiz_start` / `quiz_complete` | The free tool | Whether a zero-signup tool converts better than a guide. Carries the risk band. |
| `prompt_shown` / `prompt_dismiss` | The interest prompt opens / is closed early | Which moments earn an ask, and which step asks too much. |
| `prompt_answer` | Each answer in the prompt | The problem distribution from people who never reach a form. |
| `pay_intent` | Step 2 of the prompt, before any email | **Will they pay.** reserve / trial_first / free_only / guides_only. See `docs/11-validation.md`. |
| `newsletter_join` | Guides-only email | Content audience versus product audience. |
| `call_optin` | Ticked "I'd do a 15-minute call" | The interview list. |

Vercel Analytics is already wired in `app/layout.tsx` (`<Analytics />` + `<SpeedInsights />`).
Custom events appear under Analytics → Events once the project is deployed; they do not record
locally.

### The decision rules, written down now

Deciding thresholds *after* seeing the data is how people talk themselves into building the
thing they already wanted to build. So:

- **Platform.** Build iOS first unless Android intent is within 25% of iOS. A near-tie means
  build the one that is cheaper for you, which is iOS given the iPad use case.
- **The v1 feature.** Whichever of `feature_interest` → `vault` / `fake-check` / `budget` leads
  by a clear margin ships first and gets the onboarding. If they are level, ship the Vault,
  since the other two depend on having a scanned collection anyway.
- **Price.** If `price_interest` on Starter monthly is under a quarter of all price clicks, the
  $13.99 monthly is wrong and the **$6.99 "Binder" tier** from `docs/02-product.md` §12 goes in.
  If lifetime is over 30% of clicks, lead the pricing page with lifetime rather than annual.
- **Content.** A guide with high `guide_read` and near-zero `waitlist_join` is traffic without
  intent. Keep it for the links; stop writing more in that cluster.
- **The gate to start building.** Do not start the app until **300 waitlist signups with a
  recognisable problem distribution** — meaning one or two problems clearly dominating, not an
  even spread across all six. An even spread means we have not found the wedge yet, and
  building then is the expensive mistake this whole site exists to avoid.
- **Added 2026-11-27:** the gate also needs a **reservation rate ≥ 20%** and **15 parent calls
  done**. Rules and reasoning in `docs/11-validation.md` §4.

Those numbers are a starting position, not a law. Write down any change to them, and why,
before looking at the data again.

---

## 3. The waitlist store

`lib/waitlist.ts` writes to Supabase when the env vars are present, and no-ops with a console
line when they are not — so local development needs no account. Run this once in the Supabase
SQL editor:

```sql
create table public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique,
  child_age   text,
  problem     text,
  platform    text,
  source      text,
  created_at  timestamptz not null default now()
);

-- The service role key is the only thing that writes here, from the server.
alter table public.waitlist enable row level security;

create index waitlist_source_idx  on public.waitlist (source);
create index waitlist_problem_idx on public.waitlist (problem);
```

The interest prompt (added 2026-11-27) records more. Run this too, on a new or existing table:

```sql
alter table public.waitlist
  add column if not exists list       text not null default 'app',  -- app | newsletter
  add column if not exists pay_intent text,                          -- reserve | trial_first | free_only | guides_only
  add column if not exists call_ok    boolean not null default false,
  add column if not exists newsletter boolean not null default false,
  add column if not exists trigger    text;                          -- guide_read | quiz_complete | exit_intent | pricing | manual

create index if not exists waitlist_pay_intent_idx on public.waitlist (pay_intent);
```

RLS on with **no policies** means the anon key cannot read or write it at all; only the service
role (server-side, in the API route) can. That is the correct posture for a table of email
addresses.

Then set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` and in
Vercel. Nothing else in `.env.example` is needed for the website — the Stripe, Ximilar,
trigger.dev and AI keys are all for the app.

---

## 4. Writing a guide

One `.mdx` file in `content/guides/`. The frontmatter:

```yaml
---
title: "How to tell if your kid's Pokémon cards are fake"   # the <title>
question: "Are my kid's Pokémon cards fake?"                 # the H1, in a parent's words
description: "Seven checks you can do at the kitchen table." # meta + index listing
cluster: "safety"        # safety | money | starting | playing | tournaments
feature: "fake-check"    # which app feature this leads to
readingMinutes: 7
updated: "2026-11-27"
featured: true           # surfaces on the home page
---
```

**The format is fixed and it is the whole SEO strategy:** a bolded direct answer in the first
two sentences, the reasoning underneath, one `<Callout>` about two-thirds down, and a next step
at the end. A parent who got their answer and left is a win — they come back when the next
question arrives, and there is always a next question.

`<Callout feature="..." title="..." body="..." />` is available inside MDX; `source` is filled
in automatically with the guide slug so `feature_interest` tells you which guide drove it.

`<CardRow ids="sv03.5-006,sv03.5-199" note="Common|Rare" caption="..." />` shows real cards
from `lib/cards.ts` — their scans, set, number and price on the snapshot date. Show the actual
card wherever a guide names one; parents trust what they can see. To add a card, add its TCGdex
id to the generator command at the top of `lib/cards.ts` and re-run it (or add the entry by
hand from `https://api.tcgdex.net/v2/en/cards/<id>`). Pass `prices={false}` where price is
beside the point.

### Written, and what's next

Twelve are written. The publish schedule lives in each file's `publish:` date: the gift guide
went live 2026-11-27 for the holidays; the rest roll out roughly twice a week to 2026-12-18.

Next, in priority order:

1. *Are my old 1999 Pokémon cards worth anything?* (starting — high volume, adjacent intent)
2. *What does "rotated out" mean and why can't he use that card?* (tournaments — check the
   current regulation marks before writing; this one decays yearly)
3. *Two kids, one pile of cards — how do I split it fairly?* (safety)
4. *Is it safe to buy Pokémon cards on eBay / Facebook Marketplace?* (safety)
5. *My kid cries when they lose — how do I handle it at the table?* (playing)

Publish two a week for five weeks rather than all at once. Search takes roughly three to six
months to compound either way, and a steady cadence gives you something to post in parent
groups while it does.

---

## 5. Running it

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

```bash
pnpm build && pnpm typecheck
```

Deploy on Vercel: import the repo, set `NEXT_PUBLIC_SITE_URL` to the real domain, add the two
Supabase vars, done. Analytics and Speed Insights switch on by themselves on Vercel.

---

## 6. What this site deliberately does not have

- **No App Store links**, because there is no app. Every CTA goes to the waitlist, which is
  both honest and a better signal than a store tap we could not measure.
- **No popups on arrival, and nothing that blocks the page.** Changed 2026-11-27: there is now
  one interest prompt, but it only opens after a parent got value (a guide read to the end, the
  binder check finished, a price clicked, or desktop exit intent after 25s), never covers the
  article, appears once a session and goes quiet for 14 days after "Not now". The rules and the
  research behind them are in `docs/11-validation.md`. The in-article callout stays a calm block
  in the flow.
- **No fabricated social proof.** No user counts, no testimonials, no "trusted by 10,000
  families". There are none yet and saying otherwise would poison the one thing this product
  sells, which is a parent's trust.
- **No ad pixels, retargeting, session recording or heatmaps.** See `/legal/privacy` — it is a
  short page because the list is short, and that is a selling point to this audience.
