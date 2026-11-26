export const siteConfig = {
  /** Brand name. Change it here only. */
  name: "Deck60",
  tagline: "Know what to buy next.",
  description:
    "Pick a Pokémon TCG deck, tick the cards you already own, set a budget. Get a ranked shopping list with a reason for every card.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  disclaimer: "Fan-made tool. Not affiliated with The Pokémon Company or Nintendo.",
};

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
