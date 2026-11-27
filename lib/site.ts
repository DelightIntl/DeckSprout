export const site = {
  name: "DeckSprout",
  tagline: "Pokémon card guides for parents",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Free, step-by-step guides for parents of young Pokémon card fans who don't play the game themselves: the right first box, your first game, easy family games, and maths and reading at the kitchen table.",
  disclaimer:
    "Independent fan guides. Not affiliated with, endorsed by or sponsored by The Pokémon Company, Nintendo, Creatures or GAME FREAK. Card images are shown for identification.",
} as const;
