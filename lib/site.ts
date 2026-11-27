export const site = {
  name: "DeckSprout",
  tagline: "The parent's side of the card hobby",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Free guides for parents whose kids collect Pokémon cards: what's fake, what's worth keeping, what to stop buying, and how to actually play together.",
  disclaimer:
    "Fan-made tool. Not affiliated with The Pokémon Company or Nintendo.",
} as const;

/** Prices live in one place so a price test is a one-line change. */
export const plans = [
  {
    id: "starter",
    name: "Starter",
    forWho: "One child, one parent",
    monthly: 13.99,
    annual: 134,
    lifetime: 269,
    includes: [
      "Unlimited card scanning",
      "Home Vault and Swap pile, with your own dollar line",
      "Fair Trade check and the 7-step fake-card check",
      "Monthly spend tracker: packs versus singles",
      "Learn-to-play path, with decks built from cards you already own",
      "Weekly digest of what your child actually did",
    ],
  },
  {
    id: "pod",
    name: "Pod",
    forWho: "Two or more children, or two adults",
    monthly: 19.99,
    annual: 189,
    lifetime: 399,
    includes: [
      "Everything in Starter, for up to 5 children",
      "A second adult on the same account",
      "Per-child budgets and separate collections",
      "Card pooling with other families you trust",
    ],
  },
] as const;

/**
 * The founding-family offer shown in the interest prompt. It is a reservation,
 * not a sale: no card is taken, and reserving only means we email a link to
 * claim it at launch. Change it here and the prompt follows.
 */
export const founding = {
  plan: "starter" as const,
  /** First-year price for founding families, USD. Regular annual is plans[0].annual. */
  firstYear: 67,
  /** How many founding places there are. Real limit, enforced at launch — not a countdown trick. */
  places: 500,
};

export type PlanId = (typeof plans)[number]["id"];
