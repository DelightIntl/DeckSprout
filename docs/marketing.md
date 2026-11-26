# Marketing playbook: phase 1

Goal for weeks 1–8: 50–100 players who come back, not traffic. North star: shopping lists copied or carted per week. Retention: share of saved plans re-run within 30 days (phase 2 accounts make this exact; until then, returning visitors to `/plan?deck=`).

## 1. SEO and AEO: pages that answer, then hand off to a tool

Already built:

| Surface | Query it answers | Why it ranks / gets cited |
| --- | --- | --- |
| `/cards/[name]` (~1,500 legal names) | "is [card] legal in standard" | Direct answer first, dated check, prints table, FAQPage schema, links to decks that play it |
| `/decks/[slug]` (24) | "budget [deck]", "[deck] list cost" | Real lists from top finishes, live prices, $25/$50/$100 tiers, FAQ schema |
| `/rotation` | "pokemon rotation [year]", "are my cards still legal" | Tool + current marks + FAQ |
| `/guides/*` | Real questions from Reddit and stores | "Short answer" box up top (what AI answers quote), embedded live tools, Article + FAQ schema |
| `/llms.txt` | AI answer engines | Plain map of tools, decks, current facts |

Rules: paraphrase Reddit questions, never copy posts or usernames. A real player edits and signs every guide (replace the "Deck60" author with a real name and bio; E-E-A-T matters). Every page ends in a tool.

Weekly loop (1 hour): collect 20 questions from r/pkmntcg, r/PokemonTCG, Discord and store staff → cluster by intent → if a data page answers it, improve that page; if not, write one guide (max 2/week).

Search Console from day one: submit `/sitemap.xml`, watch impressions on card and deck pages.

## 2. Creative distribution (ideas that fit the card-shop world)

1. **QR dot stickers for local stores.** Print fluorescent orange dot stickers ("What should I buy next? Scan me") for the singles case and the League table. Give 5 stores a free sheet. It's the product's own visual language in the exact place the buying decision happens. Track with `?ref=store-<name>`.
2. **Shareable plan receipts.** Every plan has a share link and a generated image (`/og/plan`): "$22.27 → 59/60 Dragapult". Players post their builds in Discord; each post is an ad that shows the result, not a claim.
3. **The $50 Deck Challenge.** A weekly post: "Best deck you can build for $50 from zero this week", generated from real data, posted to Reddit/Discord (follow each community's self-promo rules; offer it as content, link at the end). Invite players to post their own plan receipts.
4. **Rotation Day page.** The day a rotation is announced, publish "What rotates, what survives, what to buy instead", and email anyone who saved a plan with affected cards (phase 2). Rotation is the biggest search spike of the year.
5. **Holiday new-player window (late Dec–Jan, hypothesis).** The parent and returning-player guides must be live and indexed before mid-December. Offer a printable one-page "Your first deck" handout to League organizers.
6. **Creator kit.** Let deck-tech YouTubers and streamers link `/plan?deck=<slug>` under their videos ("Got some of these? See what you still need"). Give them their own `?ref=` and a monthly "your viewers built X decks" note.
7. **Concierge as content.** Phase 0's hand-made plans become anonymized case studies: "A $40 budget, a shoebox of 2024 cards, and a League Cup top 8."

## 3. Channels, ranked

1. Competitive Discords + r/pkmntcg (by hand, as a player helping players).
2. Local stores and League organizers (stickers, handouts).
3. Organic search (compounding, slow: plan for 3–6 months).
4. Creators (deck techs).
5. Broad TikTok/Instagram: later; better for collectors.

## 4. What not to do

- No mass AI-written posts. No Reddit link drops or bots.
- No claims we can't back: no invented user counts, testimonials or savings figures.
- No official art, logos or "Pokémon" in the product name. Keep the fan-made disclaimer visible.
