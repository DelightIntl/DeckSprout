# Deck60

Budget Pokémon TCG deck planner: pick a deck, tick what you own, set a budget, get a ranked shopping list with a reason for every card. Phase 1 is a mobile-first web app with SEO/AEO tool pages and guides. The structure is ready for an iOS/Android app later.

## Layout

```
apps/web            Next.js 16 (App Router) site + JSON API
packages/engine     Pure TypeScript: legality, deck checks, buy planner, reasons, share codes (unit-tested)
packages/catalog    Card + meta data (synced JSON), season-aware format, query helpers
packages/tokens     Design tokens ("The Card Shop Case") as JS + generated CSS variables
docs/               Data sources + rotation process, marketing playbook
```

`engine` and `tokens` have no web dependencies, so a future Expo app (`apps/mobile`) imports them unchanged and calls `apps/web`'s API (`/api/plan`, `/api/decks`, `/api/cards`, `/api/check`).

## Run it

```bash
pnpm install
pnpm --filter @deck60/tokens build
pnpm dev
```

Copy `apps/web/.env.example` to `apps/web/.env.local` and set `NEXT_PUBLIC_SITE_URL` (and optionally PostHog) for production.

## Data

```bash
pnpm sync:cards                               # TCGdex cards + prices, then Limitless meta decks
pnpm --filter @deck60/catalog check-decks   # validate decks + legality
pnpm test                                     # engine tests
```

A GitHub Action runs the sync daily. Rotation handling is data-driven; see [docs/data-sources.md](docs/data-sources.md).

## Pages

`/` home with the live case · `/plan` planner · `/decks`, `/decks/[slug]` budget deck pages · `/cards`, `/cards/[slug]` legality pages · `/rotation` list checker · `/guides`, `/guides/[slug]` MDX guides (`apps/web/content/guides`) · `/about` how the ranking works · `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/og/plan` share images.

## Design

Product context in `PRODUCT.md`, the design direction in `.impeccable/surfaces/apps-web-app.md`, the design system in `DESIGN.md`.

Fan-made tool. Not affiliated with The Pokémon Company or Nintendo.
