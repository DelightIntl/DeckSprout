# DeckSprout

**The parent's side of their kid's card-collecting hobby.** One account where a parent sets the
rules about money and safety, and the child gets a bright, playful place to scan, sort, build
decks and check trades — with every high-value card, questionable trade and dollar spent
surfacing on the parent's screen as something to talk about at dinner.

Not a portfolio tracker. Every scanner on the market serves the adult collector; this serves the
person paying.

## What this repo is

**The marketing website.** A static Next.js site of free parent guides that ranks for the
questions parents type, routes readers to a waitlist, and measures which problems they actually
have — so the iOS app (then Android) gets built against evidence rather than a guess.

```bash
pnpm install && cp .env.example .env.local && pnpm dev
```

`/` home · `/guides` + `/guides/[slug]` · `/tools/binder-check` (free, no signup) ·
`/app` (the family app and its Free / Family plans) · `/about` · `/legal/*` · `/api/waitlist`

Everything is static but the waitlist endpoint. No accounts, no Stripe, no children's data.
Start with **[docs/10-website.md](docs/10-website.md)** — it holds the telemetry contract and
the written-down rules for deciding, from the data, what to build and for which platform.

## Where things are

| Doc | What's in it |
| --- | --- |
| [docs/01-research.md](docs/01-research.md) | Competitive landscape, pricing benchmarks, COPPA, App Store rules, IP posture, recognition vendors, counterfeit reality, **and The Pokémon Company's own learn-to-play curriculum** (§11) |
| [docs/02-product.md](docs/02-product.md) | Personas, the three bands and the Sprout Path, the seven parent jobs, the Coach, the Family Game Library, plans and freemium line, non-goals, metrics, phases |
| [docs/03-sitemap.md](docs/03-sitemap.md) | Full route tree, the 2-minute setup wizard, navigation model, the six SEO clusters |
| [docs/04-architecture.md](docs/04-architecture.md) | Stack, monorepo layout, Kid Mode security model, multi-game seam, data model, the AI assistant and its guardrails, scan pipeline, the shared feedback system, offline sync, privacy |
| [DESIGN.md](DESIGN.md) · [PRODUCT.md](PRODUCT.md) | The visual authority and product context. "Warm Binder" — the colour law, type, the fixed skeleton, breakpoints as use scenes, the card as the design system, the three Kid Mode tiers, motion/sound/haptics |
| [docs/06-gtm.md](docs/06-gtm.md) | Positioning per band, the price ladder, channels, content rules, first 90 days |
| [docs/08-feature-plugins.md](docs/08-feature-plugins.md) | **Features as plugins** — the four unlock gates, the 28-entry registry in mount order, onboarding as configuration, page slot maps, the two-track learning path, and how the same UI upgrades over time |
| [docs/10-website.md](docs/10-website.md) | **This website** — the funnel, the intent-telemetry contract, the decision rules (platform, v1 feature, price, when to start building), the waitlist schema, and how to write a guide |
| [docs/11-validation.md](docs/11-validation.md) | **Will parents pay?** The intent ladder, the interest prompt's psychology and its limits, the reservation-rate decision rules, and how to onboard founding families before the iOS app exists |
| [docs/12-family-blueprint.md](docs/12-family-blueprint.md) | **The family blueprint (adopted 2026-11-28)** — vision, two kinds of parent, the four child stages, the six shared systems, V1 / Phase 2 / Phase 3, Family pricing. Wins over older docs where they disagree |
| [docs/09-assistant.md](docs/09-assistant.md) | **The assistant, Even Match and the parent's deck** — the chat component contract and grounding rules, the self-tuning handicap, why the parent needs their own deck (built from the kid's duplicates), where the kid-side AI line is drawn and why |
| [docs/07-service-setup.md](docs/07-service-setup.md) | Exactly what's needed from Supabase, Stripe, trigger.dev, Resend and the AI provider — and why card recognition needs no vendor at all |
| [.env.example](.env.example) | Copy to `.env.local` and fill in |

**Design canvas:** 25 artboards — onboarding, day-1 vs month-6, parent and Kid Mode
surfaces at phone, iPad and desktop, and the signature components — at
[claude.ai/artifact/UuUc2jWxGsgoTaPv5qvncp](https://claude.ai/artifact/UuUc2jWxGsgoTaPv5qvncp)
(private until shared).

## The three bands

| Band | The family | What they need |
| --- | --- | --- |
| **A · Just Cards** | A pile arrived, nobody plays | What's it worth, what stays home, is it fake, what to buy |
| **B · Kitchen Table** | They want to play, the parent doesn't know how either | Teach us both, in small steps, with the cards we own |
| **C · Shop Day** | The kid wants to go to League | Is the deck legal, what do we bring, what happens there |

## The Sprout Path

Stages 1–4 are The Pokémon Company's own published phases, translated for a kitchen table, with
every proto-deck built from cards the child already owns.

`0 Sort & Keep` → `1 Basic Battle` (6 cards, no deck) → `2 Stage 1 Battle` (12-card proto-deck)
→ `3 Stage 2 Battle` (~21 cards) → `4 Beyond Stage 2 → a legal 60`

## Non-negotiables

- **A child is never a user.** No child email, login, password, public profile or chat. A child
  profile is a row the parent owns.
- **Kid Mode is a server-enforced scope**, not a UI flag, and leaving it needs the parent's PIN.
- **No prices below 9**, and from 9 only if the parent switches them on. A Vault card is "a keeper", not "$28".
- **No portfolio value, no price charts, no streaks, no guilt mechanics.**
- **The engine decides, the model explains.** No AI output is shown without a tool result behind it.
- **No child data for advertising or model training. Ever.**

---

Fan-made tool. Not affiliated with The Pokémon Company or Nintendo.
