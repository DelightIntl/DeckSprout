# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

(Phase 1 is a mobile-first web app. Native iOS/Android is planned for phase 4 and will reuse the shared `packages/engine` and `packages/tokens`; it does not change this platform record yet.)

## Stack

Confirmed: Turborepo + pnpm monorepo. `apps/web` is Next.js (App Router, TypeScript) deployed to Vercel. Shared, framework-free packages: `packages/engine` (legality, deck check, buy planner, reasons) and `packages/tokens` (design tokens usable by web CSS and a future React Native/Expo app). AI assistant later via Vercel AI SDK (phase 3).

## Users

Primary (phase 1): returning and budget Pokémon TCG players moving into League Challenges and League Cups. They want one specific deck, already own part of it, and have a fixed amount to spend. Usually arrive on a phone from a Google search or a Reddit thread.

Secondary (served by guides now, own flow in phase 2): parents of 7–13-year-olds whose kid wants their favourite card to work at league.

Later (v2): competitive grinders maintaining 2–4 lists.

## Product Purpose

Answer "I want this deck, I own some of it, I have $X — what do I buy first?" with a ranked, explained shopping list. Success is behavioural: shopping lists copied or carted, and saved plans re-run after a new set or rotation.

## Positioning

Budget-limited, collection-aware purchase prioritisation. Scanners track cards; decklist sites show lists; neither ranks what to buy next under a budget given what you own. The input is inverted: pick a deck and tick what you own, instead of importing a whole collection. Every tick is saved, so a collection accumulates as a by-product.

## Operating Context

- Entry is mostly organic search and Reddit/Discord links, landing on data-backed tool pages (card legality, budget deck, rotation checker) or guides that open the planner pre-filled.
- Standard format rules: 60 cards, max 4 copies per name (basic Energy exempt), regulation marks define legality, older prints stay legal when a current reprint shares name and effect.
- Content goes stale with every set (4–6 a year) and every annual rotation; pages must rebuild from data.
- No account required to plan; email magic link to save (later in phase 1).

## Capabilities and Constraints

- Card catalog and prices: TCGdex API (free, no key), synced daily into local JSON (`pnpm sync:cards`). Prices are TCGplayer market prices carried by TCGdex. pokemontcg.io is a backup source (its API was returning 502s on 2026-11-26). Terms for commercial use of TCGdex price data: still to verify.
- Tournament decklists: Limitless play platform public API (online tournaments only, no key, rate-limited), top-16 lists over 30 days, rebuilt daily. In-person event data is not used. Terms for commercial use: still to confirm with Limitless; apply for a key before scaling.
- Legality: rotation calendar (`packages/catalog/data/rotations.json`) plus regulation marks plus the reprint rule; see docs/data-sources.md.
- Reddit is used for topic research only; never copy or republish posts.
- Affiliate/cart links are an intent signal, not the revenue model; disclose commissions where links appear.
- Undecided: paid tier shape and price, email provider, analytics vendor (PostHog assumed), final brand name.

## Brand Commitments

- Brand name "Deck60" (chosen by the user 2026-11-26, replacing the working name "Deckemon"), kept in one config value (`siteConfig.name`).
- Must show "Fan-made tool. Not affiliated with The Pokémon Company or Nintendo."
- Brand palette pinned by the user on 2026-11-26: light bronze, desert sand, powder petal, ash grey, dry sage, dusty olive (full shade scales in `packages/tokens/src/index.ts` → `palette`). Price/action stickers use the palette's vivid orange (powder petal 300, #ff7e1b).
- Voice: plain, direct, player-to-player. Explains the "why" behind each recommendation. No hype.

## Evidence on Hand

No users, testimonials, metrics, or partnerships yet. Do not fabricate any. Meta shares, deck lists and prices are real synced data with their sources named on every page footer and /about; online-tournament results can differ from in-person events and the site says so.

## Product Principles

1. The engine decides; surfaces explain. Every claim (legality, price, inclusion rate) traces to data.
2. Ask for the least input that still gives a good answer.
3. Every page ends in a next step — a tool, not a dead end.
4. Show the reasoning on every recommendation so players can disagree with it.
5. Build for decay: anything that changes per set rebuilds itself.

## Accessibility & Inclusion

Mobile-first; touch targets ≥44px; WCAG AA contrast. Many users are kids or parents new to the game — avoid jargon or explain it inline.
