# Data sources and the season-proof design

## What powers Deck60 today

| Need | Source | Access | Status |
| --- | --- | --- | --- |
| Card catalog (names, stage, evolves-from, HP, types, regulation mark, per-card Standard flag) | [TCGdex API](https://tcgdex.dev) / [tcgdex/cards-database](https://github.com/tcgdex/cards-database) | Free, no key | **In use** (`pnpm sync:cards`) |
| Prices (TCGplayer market, Cardmarket) | TCGdex card `pricing` / `variants_detailed` | Free, no key | **In use** (cheapest legal print, USD) |
| Tournament decklists + archetype ids | [Limitless play platform API](https://docs.limitlesstcg.com/developer.html) (`/tournaments`, `/tournaments/{id}/standings`) | Free, no key for tournament data; rate-limited; apply for a key for higher limits | **In use** (`sync:meta`, online events only) |

## Alternatives and backups

| Source | What it adds | Notes |
| --- | --- | --- |
| [PokemonTCG/pokemon-tcg-data](https://github.com/PokemonTCG/pokemon-tcg-data) | Full card JSON from pokemontcg.io, `legalities` per card, `regulationMark` | Good backup catalog. The pokemontcg.io API returned 502s on 2026-11-26; the GitHub JSON is independent of API uptime. |
| [tcgdex/cards-database](https://github.com/tcgdex/cards-database) | Same data as the TCGdex API, as source files | Pin as a git submodule or download a release if you want zero runtime dependency on the API. |
| Limitless TCG (limitlesstcg.com) | In-person Regionals / Internationals results and decklists | Not in the public API. Ask Limitless for access before using; don't scrape. |
| Official Play! Pokémon rules pages and rotation announcements | The authority on legal marks and rotation dates | Manual: add each announced rotation to `packages/catalog/data/rotations.json`. |
| TCGplayer API | Live SKU prices, cart links | TCGplayer has restricted new API access; check current terms. Prices from TCGdex are enough for phase 1. |
| Pokémon TCG Live deck exports | Players' own lists | Already parsed by `parseDeckText` (rotation checker; custom decks in phase 2). |

When the catalog becomes a real backend (phase 2), load the synced JSON into Postgres (cards, prints, prices daily, meta snapshots weekly) with the same `CardPrint` / `DeckList` types from `@deck60/engine`. The JSON files are the seed and the fallback.

## Season-proof legality: nothing is hardcoded per year

Legality is resolved in three layers (`packages/catalog/src/format.ts`, `packages/engine/src/legality.ts`):

1. **Rotation calendar** (`data/rotations.json`): one entry per announced rotation with its effective date and the marks that stay legal. The entry in force is the latest one whose date has passed.
2. **New sets are automatic**: any regulation mark first printed *after* the current rotation (a new letter from a new set) is legal as soon as it syncs. Prints whose mark hasn't been published yet (TCGdex often lags a new set by weeks) are legal when released on or after the rotation date (`via: "new-set"`).
3. **Reprint rule**: a print is legal when any print with the same name and the same effect (attacks, abilities, effect text) carries a legal mark. Basic Energy is always legal.

On top of that:

- **Advance warning**: add the next rotation as soon as it's announced, with a future date. Every card whose legal prints only carry marks that are leaving gets `rotatingAt` and shows "Rotating soon" in search, the card pages and the rotation checker, until the date passes and it flips to "Not legal" by itself, with no deploy.
- **Cross-check**: `pnpm --filter @deck60/catalog check-decks` prints a warning when the calendar and the data source disagree on legal marks, and validates every reference deck (60 cards, 4-copy rule, evolution lines, legality).
- **Daily refresh**: `.github/workflows/sync.yml` runs both syncs daily and commits changed data; Vercel redeploys and pages revalidate every 24 hours.

### Yearly checklist (about 10 minutes)

1. When Play! Pokémon announces the rotation, add `{ "effective": "<date>", "legalMarks": [...] }` to `rotations.json`.
2. Run `pnpm sync:cards` and `pnpm --filter @deck60/catalog check-decks`.
3. Publish the rotation guide and point the rotation checker at it (content calendar in `docs/marketing.md`).

## Deck game plans (editorial)

`packages/catalog/data/playbooks.json` holds a hand-written game plan per deck slug (tagline, turn-by-turn plan, strengths, weak spots, budget tip). Decks without an entry still get a data-derived profile (card split, Trainer jobs, evolution line shapes) from `deckProfile()`. Every playbook needs a review by an active player before launch; when the meta shifts and a new archetype enters the top lists, add an entry for it.
