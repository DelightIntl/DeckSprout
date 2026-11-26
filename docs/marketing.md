# Go-to-market and organic growth plan

Last researched: 2026-11-26. Sources at the end. Nothing here claims users, results or partnerships we don't have (see PRODUCT.md, "Evidence on Hand").

**Goal for the first 90 days:** 50–100 players who come back, not traffic.
- North star: shopping lists copied or carted per week.
- Leading signals: plan links shared, `/plan?deck=` return visits, guide → planner clicks, video → site clicks (tracked with `?ref=`).

## 1. Who we're for, and what each one needs

Three audiences, in priority order. Every piece of content is written for exactly one of them.

| Audience | The moment they find us | What they need to hear | Where they are | Our page that answers it |
| --- | --- | --- | --- | --- |
| **Returning player** (lapsed 2–5 years, has a shoebox of cards) | "Are my old cards still legal?" after a friend invites them to League | Which of your cards still count; what decks look like now; one deck to aim for | Google, r/pkmntcg, YouTube (Worlds and deck profiles), Instagram | `/rotation`, `/learn#back-after-a-break`, Basic Box guide |
| **Budget League player** (plays weekly, $25–100 a month) | "What do I buy next for Dragapult?" in the store or on the bus home | The exact next buy for their money, and why it's worth it | Discord, Reddit, YouTube deck techs, TikTok | `/plan`, deck pages, "How to beat Dragapult", staples guide |
| **Parent of a 7–13-year-old** | Kid got cards for a birthday or holiday and wants to play at League | It's simpler than it looks; buy singles, not packs; a deck that works for under $X | Google, Facebook groups, YouTube (rules videos), Instagram | Kid guide, `/learn#start-here`, packs vs singles, budget decks |

Not now: collectors and pack openers. That's the biggest audience on TikTok, but it isn't ours: they buy packs for value, and we tell people to buy singles.

## 2. Positioning, one sentence per audience

- Returning: "Find out which of your old cards still count, then finish a winning deck with what you have."
- League: "Your next buy, in order, for your budget, with the reason."
- Parent: "Turn your kid's pile of cards into a deck that works, without buying packs."

## 3. The site is the content engine

Every social post points at a page that does something: a tool, a deck page or a guide. Nothing ends on a dead end.

**Already live:**
- 24 deck pages, each with a game plan and the list shown as cards.
- About 1,500 card legality pages.
- The rotation checker.
- 16 guides, 7 of them deck and matchup guides with sources.
- `/learn`: playlists of verified YouTube videos, one per audience.

**Linking rules:**
- Deck page ↔ deck guide ↔ that deck's videos, in both directions.
- Each playlist links to the tool for its audience.
- Each guide ends in the planner.

**Publishing rhythm (data-led):**

| Trigger | Publish on the site | Then post |
| --- | --- | --- |
| A Regional finishes (about weekly in season) | Add the result to `/guides/what-is-winning-pokemon-tcg-right-now`; refresh the winning deck's guide | "How X won [event]" short video and carousel |
| A new set releases (4–6 a year) | Re-sync; publish "What [set] changes for budget decks" | "3 cards from [set] worth buying, 3 to skip" |
| A rotation is announced (yearly) | Rotation Day page: what leaves, what survives, what to buy instead | Highest-value post of the year, aimed at returning players |
| Prices move | The cheapest-winning-decks guide updates itself daily | Weekly "$50 deck of the week" |
| A question repeats in Reddit or Discord | A guide with a short answer up top (max 2 a week) | That answer as a 30-second video |

## 4. Social channels: what to post, by platform

General rules for every platform:
- Post as a player helping players.
- Every post teaches one thing.
- Show real cards on a real table, or real decision points from a game.

### YouTube (priority 1: long-form plus Shorts)

Why YouTube comes first: our audience already learns the game there. Deck profiles, tournament finals and "how to play" videos are the formats that came up for every deck we researched. It's also where returning players go to catch up.

Formats, in order of effort:
1. **"How [deck] won [event]" (8–12 min).** Walk through the winning list and 3–5 key decisions from the broadcast. Narrate over our own deck-page visuals and screenshots, or link to the official broadcast rather than re-uploading it.
2. **"Budget [deck]: what to buy first at $25 / $50 / $100" (6–8 min).** Built straight from the deck page tiers. Pinned comment: `/plan?deck=<slug>&ref=yt`.
3. **"Back after a break" series (5 min each).** What changed since 2023, which old cards still count, one deck to aim for. This is the series for returning players.
4. **Shorts (under 60 s), 3–5 a week, cut from 1–3:**
   - "Is this card still legal?" (show the regulation mark).
   - "This one card makes Dragapult work."
   - "Don't buy packs to build a deck: here's why, in 40 seconds."

Each video description links to the matching deck page or guide. Each one goes into a `/learn` playlist, once it holds up as genuinely useful.

### TikTok (priority 2: Shorts recut, plus native formats)

- Recut the Shorts natively: hook in the first second, captions on, vertical camera over the table.
- Native formats that fit us:
  - **"Rate my budget deck"** stitches, using a player's list and the planner's next buy.
  - **"Parent explainer"**: what Pokémon cards a kid actually needs for League.
  - **"Old card or new card?"** quiz, showing the regulation mark.
- Avoid pack-opening, price-flip and "investing" content. It brings the wrong audience and pulls the wrong way on positioning.
- Expect low reach early. One 2026 creator report found most TikTok and Shorts creators get under 1,000 views a post, so judge formats on saves and profile clicks, not views.

### Instagram (priority 3: carousels and Reels)

- **Carousels:** deck lists as card images, "4 steps to your first deck", the Worlds top 8 as cards. They're saved and shared, and they're our design system's strength.
- **Reels:** cross-post the TikTok and Shorts cuts.
- **Stories:** "This week's cheapest winning deck", with a link sticker to the deck page.
- Parents are more reachable here than on TikTok. Post the parent carousel monthly.

### Where we earn trust before posting links

- **r/pkmntcg and r/PokemonTCG:** answer questions in full in the comment itself. Link only when the tool really answers it, and follow each sub's self-promotion rules.
- **League Discords:** do the same, and offer the weekly "$50 deck" as a post the moderators can choose to share.
- **Local stores:** QR stickers on the singles case ("What should I buy next?"), a printable "Your first deck" handout, and a `?ref=store-<name>` link per store.

## 5. Using AI to produce content, honestly

AI helps us go fast on the parts that are data. People do the parts that need judgment and a real voice.

**The pipeline:**
1. **Data (automated):** deck lists, costs, card text, matchup tables and event results come from our synced data and named sources. The model never invents a number, so every figure in a script must trace to a source URL or a dataset row.
2. **Draft (AI-assisted):** the model drafts the script, carousel copy and guide sections from that data, in our voice: plain, player-to-player, and explaining why.
3. **Check (human, required):** an active player checks every card claim against the card text, every result against its source, and every recommendation against how the deck actually plays. Nothing publishes without a named reviewer.
4. **Make it real (human):** real hands, real cards on a real table, and gameplay footage from our own games. No AI-generated card art. No synthetic "players". No cloned voices pretending to be someone.
5. **Label it:** if a video uses realistic synthetic media, use YouTube's disclosure toggle and TikTok's AI label. Say "written with AI help, checked by [name]" on guides that were.

**Why this matters:**
- YouTube's monetization policy treats mass-produced, templated or repetitive content as "inauthentic". In July 2026 it clarified this to include channels that rely on AI and templates to produce near-identical videos.
- AI used for scripting or editing is fine when the video adds unique value.
- Both YouTube and TikTok require labels on realistic AI-generated content, and can apply labels themselves.
- Low-effort AI content would get demonetized, and it would also cost us the trust the whole product depends on.

**Good AI uses here:**
- Turning a Limitless matchup table into a readable "what beats what" script.
- Summarizing a Regional's top 8 into a first draft.
- Generating 10 hook variants to test.
- Cutting a 10-minute video into Short candidates.
- Translating guides once they're reviewed.

**Bad uses:**
- AI-generated "gameplay".
- Invented tournament stories.
- Faceless channels posting daily lists without analysis.
- Comment-bait.

## 6. What tends to spread in this space (hypotheses to test)

1. **A surprising result explained.** "The World Championship was won by a deck-out, not prizes." Ours to tell: we have the story and the sources (the Dragapult guide).
2. **The cheap deck that beat the expensive one.** "This $40 deck beat three Dragapult players to win a Regional." It speaks to budget players and parents directly.
3. **The quiz.** "Is this card still legal?" Viewers comment their answer, so it works on returning players.
4. **The rebuild.** "My kid's 200 random cards → a League-ready deck for $30." Make it a series; a parent can do this with us.
5. **The receipt.** A plan share image: "$22 → 59/60 Dragapult". Players post their own, and every share is an ad.

Measure each one with saves, shares and `?ref=` clicks to the site. Keep what moves players to the planner, not what moves views.

## 7. Video playlists on the site

`/learn` holds curated, verified YouTube playlists, one per audience. Each playlist is ordered, explained, and ends in a tool:
- Start here.
- Back after a break.
- Learn Dragapult.
- Learn Alakazam.
- Budget decks.

Rules:
- Every video id is checked with YouTube oEmbed before it's added (`apps/web/content/videos.json` records when).
- Only current-format videos.
- Credit the creator and link to their channel.
- Embeds load only on click.

This also builds creator relationships: tell creators we've featured them.. Give each featured creator their own `?ref=` link and a monthly "your viewers planned X decks" note; that's how the creator channel starts.

## 8. 90-day plan

| Weeks | Build | Publish | Measure |
| --- | --- | --- | --- |
| 1–2 | Search Console, PostHog events, `?ref=` on every outbound link | Submit the sitemap; first 3 YouTube videos (Dragapult budget, How to beat Dragapult, Back after a break #1) | Indexed pages, first video retention |
| 3–4 | Plan share image polish; QR stickers printed | 4 Shorts a week; 2 carousels a week; first Reddit and Discord answers | Saves, share-image posts, planner starts from social |
| 5–8 | Results page updated after each Regional | "How X won" for each Regional; parent rebuild series, part 1 | Lists copied per week (north star), returning planners |
| 9–12 | Creator outreach to featured channels; 5 store partners | Rotation preview (if announced); holiday parent guide push (mid-December) | Retention: plans re-run within 30 days |

Weekly time budget for one person: about 6 hours.
- 2 hours scripting with AI help.
- 2 hours filming on the table.
- 1 hour reviewing and posting.
- 1 hour answering questions in communities.

## 9. Risks and rules

- **IP:** card images are shown for reference as fan content, with the disclaimer, and Pokémon logos are never used. Before running paid ads or selling anything with card art, get advice on The Pokémon Company's fan content terms. Filming your own physical cards is safer than reusing official art in ads.
- **Video rights:** link to or embed official broadcasts; never re-upload them.
- **No fabrication:** no invented user counts, testimonials or win claims. Cite results.
- **Kids:** content aimed at parents, never at children directly. No data collection from minors.
- **Community rules:** follow each subreddit's and Discord's self-promotion rules. One account, a real person, and disclosure that we built the tool.

## Sources

- YouTube Help: [Disclosing use of altered or synthetic content](https://support.google.com/youtube/answer/14328491)
- YouTube blog: [How we're helping creators disclose altered or synthetic content](https://blog.youtube/news-and-events/disclosing-ai-generated-content)
- TechCrunch: [YouTube clarifies policies around AI slop (July 20, 2026)](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- Tubefilter: [YouTube inauthentic content monetization policy update (July 2026)](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/)
- TikTok Support: [About AI-generated content](https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content)
- TikTok: [Supporting responsible, transparent AI-generated content](https://www.tiktok.com/transparency/en/supporting-responsible-transparent-ai-generated-content/)
- The Influencer Marketing Factory: [Creator Economy Report 2026](https://theinfluencermarketingfactory.com/wp-content/uploads/2026/02/Creator-Economy-Report-2026.pdf) (reach distribution on TikTok and Shorts)
- Screenwise: [Pokémon and trading card culture](https://screenwiseapp.com/guides/pokemon-and-trading-card-culture) (pack-opening livestreams, TCG Live vs Pocket)
- Results and deck data used in the guides: [Limitless Labs](https://labs.limitlesstcg.com/0068/decks), [2027 season results hub](https://gamertagmythras.com/blog/pokemon-tcg/pokemon-tcg-2027-regional-season-results-hub), [Worlds 2026 results](https://pokemon.tradingcarddex.com/tournaments/worlds-2026)
