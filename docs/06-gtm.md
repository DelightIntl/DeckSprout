# Pricing, positioning and go-to-market

## 1. Positioning, one sentence per band

- **Band A · Just Cards** — "Know what your kid's cards are worth, what should stay home, and which ones are fake."
- **Band B · Kitchen Table** — "Learn to play together in four small steps, using the cards you already own."
- **Band C · Shop Day** — "Turn his pile into a legal deck and walk into the card shop knowing what happens next."

**The umbrella line:** *Every card app is built for the collector. This one is built for the person paying.*

## 2. The price ladder

| Plan | Monthly | Annual | Lifetime | Stripe shape |
| --- | --- | --- | --- | --- |
| Free | $0 | — | — | no object |
| *(test)* Binder | $6.99 | $67 | — | recurring |
| **Starter** | **$13.99** | **$134** | **$269** | recurring × 2 + one-time |
| **Pod** | **$19.99** | **$189** | **$399** | recurring × 2 + one-time |

**How to present it:** annual is the default toggle, with the monthly equivalent shown
(`$134/yr — about $11.17 a month`). Lifetime sits beside it with the honest arithmetic that
sells it: *"Most kids are into this for three or four years. Lifetime is cheaper from month 20."*

**The pricing page leads with the budget maths, not the feature list.** The hero is one real
number: *the average parent in our data spent $X on packs last month and pulled $Y of cards.*
Until there is data, use the worked example from the product and label it as an example. A
parent decides whether $13.99 is worth it by comparing it to what they are already wasting, so
put that comparison above the plan table.

**Do not launch monthly-only.** The hobby goes quiet over summer and a monthly subscriber
cancels in July. Annual and lifetime both solve that; monthly exists for people who will not
commit, and should be priced to make annual look obvious.

**Known risk, carried from research §2:** $13.99 is above Collectr PRO ($7.99) and level with
Bark Premium (~$14), which monitors a child's whole digital life. Keep every price in one
server-side config record and run a landing-page price test before the build is deep. The
$6.99 Binder tier is the hedge against a 2× free→paid cliff.

## 3. Channels, in priority order

**1. Organic search — the main engine.** Nobody is writing for this audience. `/questions` is
the workhorse (direct answer in two sentences, then the tool), `/cards/*` catches the
card-in-hand searches, and the five guide clusters catch the rest. Cost per visitor: zero.
This is the whole reason the funnel is built before the app.

**2. YouTube, aimed at the parent.** The audience already learns the game there, and every
existing channel talks to players. Formats, in order of effort:
- *"Your kid got Pokémon cards. Here's what actually matters."* (8 min, the flagship)
- *"How to spot a fake in 90 seconds"* — screen-recorded over real cards on a table
- *"Teach your kid to play in 15 minutes"* — one video per Sprout Path stage, four in all
- *"$40 of packs vs $9 of singles"* — open the packs, total it up, show the receipt
- Shorts cut from each: one check from the fake-card list, one rules mistake, one trade call

**3. Where parents already ask.** Facebook parenting groups, school WhatsApp threads, local
shop counters, r/PokemonTCG and r/pkmntcg when a parent posts. **Answer the question in full,
in the comment, and link only when the tool genuinely settles it.** Follow each community's
self-promotion rules; one real account, a real person, and disclosure that you built it.

**4. Local game stores.** The highest-intent channel and the cheapest. A QR card on the singles
case ("Is this a fair trade?"), a printable *What happens at League* handout for first-time
parents, and a `?ref=store-<name>` link per shop. Shop owners want more Junior-division
regulars; this helps them get them.

**5. Grandparents, seasonally.** The wishlist tool is a November–December product in its own
right. *"Send Grandma a list so she doesn't buy fakes"* is the single most shareable thing here,
and every shared wishlist is a landing page with a signup on it.

## 4. The content rules (carried over, still right)

- Data comes from synced sources and never from a model's memory. Every figure traces to a
  source URL or a dataset row.
- A real player checks every card claim and every statement about how the game plays. Nothing
  publishes without a named reviewer.
- Real hands, real cards, a real table. No AI-generated card art, no synthetic "parents", no
  cloned voices. Label AI-assisted writing and name the person who checked it.
- **Content aimed at parents, never at children directly.** No data collection from minors.
- No invented user counts, testimonials, or results. We have none yet; say so.
- No Pokémon logos, trade dress or card art in any paid ad, App Store screenshot or landing-page
  hero (research §5).

## 5. First 90 days

Goal: **50 families who come back**, not traffic.

| Weeks | Build | Publish | Watch |
| --- | --- | --- | --- |
| 1–2 | Marketing shell, `/questions` (15 seeded), fake-card check, legality lookup, email capture, **price test on 3 tiers** | Submit sitemap; 3 YouTube videos; answer 10 real questions in communities | Indexed pages, price-test clicks |
| 3–4 | Wishlist builder, card-anatomy page, 3 family games | "Spot a fake in 90 seconds"; first parent-group answers; print handouts to 2 local shops | Wishlist shares, tool completions |
| 5–8 | Core app: account + PIN + scan → vault → reveal; budget tracker | One Sprout Path video per stage; "$40 packs vs $9 singles" | Activation rate through the 5-step wizard |
| 9–12 | Digest + check-ins; Coach v1 | Holiday wishlist push (mid-Nov onward); 5 shop partners | **Weekly active parent–child pairs** · free→paid conversion at the scan ceiling |

North star throughout: **weekly active parent–child pairs** — the child did something and the
parent saw it, in the same week.

## 6. What would make me change the plan

Stated up front so they are checked rather than rationalised later:

- **The price test fails at $13.99.** Then Binder at $6.99 becomes the main tier and Starter
  becomes the multi-feature upsell.
- **The free recognition cascade is too inaccurate in real kitchens.** Then the candidate picker
  carries more of the load (acceptable), and if that still disappoints, layer 6 turns on for the
  failures — which is a cost line, not a redesign.
- **Band A families never move to Band B.** Then the learn-to-play ladder is a marketing asset
  rather than the product spine, and the money goes into collection and safety depth.
- **An IP opinion comes back hostile.** Then the product keeps the parent's own data and tools
  and drops catalogue art entirely, relying on the child's own scan photos.
