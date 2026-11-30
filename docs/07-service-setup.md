# What I need from each service

Fill `.env.local` from `.env.example` as you go. Nothing here needs code first.

---

## Supabase

1. **Create the project.** Pick the region closest to your users and note the Postgres version.
   Family data makes **point-in-time recovery worth the paid tier** — a parent who loses a
   year of their kid's collection will not come back.
2. **Send me four values** (Project Settings → API, and → Database):
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` *(server only, never shipped to the browser)*
   - Connection strings, **both**: pooled (port 6543) → `DATABASE_URL`, direct (5432) →
     `DIRECT_URL`. Drizzle migrations need the direct one; the app uses the pooled one.
3. **Auth** (Authentication → Providers / URL Configuration):
   - Enable **Email** with magic link. Disable password sign-in — a parent account with no
     password is one fewer thing to leak, and there is no child account at all.
   - Set Site URL to `http://localhost:3000` for now, and add the production URL later.
   - Add redirect URLs: `http://localhost:3000/auth/callback`.
   - Leave third-party providers off for launch. Google sign-in can come later; it is not worth
     the extra consent surface on a children's-data product on day one.
4. **Storage** → create one bucket:
   - Name `scans`, **private** (public access off).
   - File size limit 10 MB; allowed MIME types `image/jpeg, image/png, image/webp`.
   - Access only ever through signed URLs generated server-side.
5. **Database**: leave RLS **on** for every table — the migrations add the policies. No
   extensions needed (ULIDs are generated client-side, and scheduling is trigger.dev's job).
   The schema's history lives in the app repo as plain SQL, one file per change, applied oldest
   first: `../DeckSproutApp/supabase/migrations/`. **`../DeckSproutApp/supabase/README.md` is
   the guide** — what each file adds, which have run against the live project, how to apply the
   rest through the SQL Editor or `psql`, and the two failures worth recognising. Every file is
   safe to run twice, so when in doubt, run the lot.
6. **One decision I need from you:** confirm Supabase Auth for the parent session. The Kid Mode
   scoped session is our own signed cookie either way (architecture §3), so this only affects
   the parent sign-in. I have assumed yes.

---

## Stripe

1. **Stay in test mode** until the flow works end to end. Send me:
   - `STRIPE_SECRET_KEY` (test)
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (test)
   - `STRIPE_WEBHOOK_SECRET` — from the endpoint created in step 4
2. **Create two products, six prices.** Lifetime is a **one-time price**, not a 99-year
   subscription, which means checkout runs in two different modes — worth knowing now.

   | Product | Price | Type | Env var |
   | --- | --- | --- | --- |
   | DeckSprout Starter | $13.99 / month | recurring | `STRIPE_PRICE_STARTER_MONTHLY` |
   | DeckSprout Starter | $134 / year | recurring | `STRIPE_PRICE_STARTER_ANNUAL` |
   | DeckSprout Starter | $269 | one-time | `STRIPE_PRICE_STARTER_LIFETIME` |
   | DeckSprout Pod | $19.99 / month | recurring | `STRIPE_PRICE_POD_MONTHLY` |
   | DeckSprout Pod | $189 / year | recurring | `STRIPE_PRICE_POD_ANNUAL` |
   | DeckSprout Pod | $399 | one-time | `STRIPE_PRICE_POD_LIFETIME` |

   Optional, for the price test: Binder at $6.99/month and $67/year.
3. **Enable the Customer Portal** (Settings → Billing → Customer portal): allow cancel, allow
   payment-method update, allow plan switch between Starter and Pod. This removes every
   "please cancel my account" email.
4. **Webhook endpoint** → `https://<your-domain>/api/stripe/webhook`, subscribed to:
   `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`,
   `customer.subscription.deleted`, `invoice.paid`, `invoice.payment_failed`, `charge.refunded`.
   For local work, `stripe listen --forward-to localhost:3000/api/stripe/webhook`.
5. **Enable Stripe Tax** if you will sell outside your own country. Digital subscriptions attract
   VAT/GST in a lot of places and retrofitting tax is unpleasant.
6. **My recommendation: no free trial.** The free tier *is* the trial, and it converts on a real
   trigger (the 15-scan ceiling) rather than on a date. A trial also means card-on-file friction
   before the parent has seen any value.
7. **Flag for later, not now:** iOS subscriptions must go through StoreKit, and Apple takes
   15–30%. The iOS app cannot link out to web checkout for its own subscriptions. So iOS prices
   either sit higher than web or absorb the commission. Worth deciding before the native build,
   not after. The entitlement table already accepts both sources.

---

## trigger.dev

Create a project and send `TRIGGER_SECRET_KEY` and `TRIGGER_PROJECT_ID`. Jobs it will run:
daily catalogue sync, scan-recognition retries, weekly digest generation, monthly budget email,
Coach step generation, and the retention deletions (scan images at 90 days, vendor responses at
30, child-profile deletion within 7).

## Resend

Verify the sending domain (SPF + DKIM records on your DNS) and send `RESEND_API_KEY`. Then
confirm the two addresses: the `From` for transactional mail and a real reply-to that someone
reads — a parenting product with a no-reply address starts from behind.

## Vercel AI SDK

Send whichever provider key you want to use first. **Turn off prompt retention / training on
that provider account and send me confirmation**, because the amended COPPA Rule requires
separate consent to use a child's data for AI development and our answer is simply no. I have
pencilled in a larger model for the Coach, a mid-size one for Ask, and a small cached one for
card explanations (architecture §6); happy to change that once we see cost per account.

## Card recognition — nothing to buy

**No vendor signup needed.** Recognition is built from the free catalogue (architecture §7): the
image-hash cache, on-device OCR of the printed collector number, and a pgvector match against
embeddings we index ourselves from TCGdex's free images.

What this needs from you is **not** an account but two decisions:

1. **Enable the `vector` extension** on the Supabase project (Database → Extensions → `vector`).
   That is the whole infrastructure requirement.
2. **Confirm the embedding route.** Either a small CLIP-class model run in a trigger.dev job for
   indexing and server-side matching, or `transformers.js` in the browser for matching. I would
   start server-side for consistency, and revisit if latency disappoints.

The indexing job fetches about 1.3GB of low-res images once (21,000 cards at ~65KB), computes
vectors, and **keeps only the vectors** — no images are retained.

**Optional, and probably never:** a paid fallback for the few scans that fail every free layer.
[Ximilar](https://docs.ximilar.com/collectibles/recognition) is the one documented vendor, and a
vision call through the AI provider you are already paying for is an equally good candidate. Both
sit behind the same adapter interface, so this can be decided later on measured data rather than
now. If you do trial Ximilar, ask in writing whether submitted images are retained or used for
training — that answer decides whether it is usable at all.


## Still open, and needing you rather than me

1. **An IP opinion** on a paid app that identifies cards and displays catalogue art
   (research §5). Cheapest way to de-risk the one thing that could invalidate the business.
2. **Commercial terms for the price data** carried by TCGdex — still unverified, and the budget
   tracker depends on prices.
3. **The domain**, and confirmation that **DeckSprout** is the final name. It passes the
   trademark-safety test (no `Poké`, no `-mon`, no character names) and reads as multi-game,
   which the Lorcana path needs.
4. **A parent-player reviewer** — one real person who plays and has a kid, to check every claim
   about how the game actually works before it publishes.
