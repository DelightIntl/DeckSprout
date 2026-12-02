export const site = {
  name: "DeckSprout",
  tagline: "The family app for the Pokémon card hobby",
  /** The family blueprint's positioning line (docs/12-family-blueprint.md). */
  positioning: "Growing better collectors, together.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "DeckSprout is the family collecting companion for the Pokémon card hobby: children learn maths, reading, budgeting and fair trading through the cards they own, earn their goals with homework and jobs, and spend more time with real cards than screens. Parents get a hub that keeps the hobby within budget.",
  /** Store links. Empty until the app is live: buttons then lead to the launch list on /app. */
  appStore: process.env.NEXT_PUBLIC_APP_STORE_URL ?? "",
  playStore: process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "",
  disclaimer:
    "Independent fan guides. Not affiliated with, endorsed by or sponsored by The Pokémon Company, Nintendo, Creatures or GAME FREAK. Card images are shown for identification.",
} as const;
