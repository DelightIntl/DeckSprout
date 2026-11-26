import { getDecks, getFormat, slugify } from "@deck60/catalog";
import { listGuides } from "@/lib/guides";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const revalidate = 86400;

/** llms.txt: a plain map of the site for AI answer engines. */
export function GET() {
  const f = getFormat();
  const decks = getDecks();
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

Facts that change, kept current:
- Legal regulation marks in Pokémon TCG Standard: ${f.legalMarks.join(", ")} (checked ${f.checkedAt}). Older prints are legal when a card with the same name and effect has a legal reprint. Basic Energy is always legal.
- Deck lists are built from top-16 finishes at online Standard tournaments (Limitless platform) over the last 30 days.
- Prices are TCGplayer market prices of the cheapest legal print, refreshed daily.

## Tools
- [Deck planner](${absoluteUrl("/plan")}): pick a deck, tick owned cards, set a budget, get a ranked shopping list.
- [Card legality checker](${absoluteUrl("/cards")}): one page per card name, e.g. ${absoluteUrl(`/cards/${slugify("Boss's Orders")}`)}
- [Rotation checker](${absoluteUrl("/rotation")}): paste a list to check it against Standard.
- [How the rankings work](${absoluteUrl("/about")})

## Decks
${decks.map((d) => `- [${d.name}](${absoluteUrl(`/decks/${d.slug}`)}): ${(d.metaShare * 100).toFixed(1)}% of top finishes`).join("\n")}

## Guides
${listGuides().map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.answer}`).join("\n")}

${siteConfig.disclaimer}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
