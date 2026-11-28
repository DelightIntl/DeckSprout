export const site = {
  name: "DeckSprout",
  tagline: "The free family app for the Pokémon card hobby",
  /** The family blueprint's positioning line (docs/12-family-blueprint.md). */
  positioning: "Growing better collectors, together.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "DeckSprout is a free family app for the Pokémon card hobby: children scan the cards they own and sort them into binders, and parents get a hub that learns what each child loves, with starter boxes, gift ideas and plain-English guides.",
  /** Store links. Empty until the app is live: buttons then lead to the launch list on /app. */
  appStore: process.env.NEXT_PUBLIC_APP_STORE_URL ?? "",
  playStore: process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? "",
  disclaimer:
    "Independent fan guides. Not affiliated with, endorsed by or sponsored by The Pokémon Company, Nintendo, Creatures or GAME FREAK. Card images are shown for identification.",
} as const;
