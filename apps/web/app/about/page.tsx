import type { Metadata } from "next";
import { ROLE_WEIGHT } from "@deck60/engine";
import { catalogStats, getFormat } from "@deck60/catalog";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "How the rankings work",
  description: "Where the card data, prices and deck lists come from, and exactly how Deck60 decides what you should buy first.",
  alternates: { canonical: "/about" },
};

export default function About() {
  const f = getFormat();
  return (
    <article className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <div className="prose-guide">
        <h1 className="mb-4 text-[clamp(2.5rem,7vw,4rem)] font-extrabold">How the rankings work</h1>
        <p>
          {siteConfig.name} answers one question: with the cards you own and the money you have, what should you buy next? Here is everything
          that goes into the answer, so you can disagree with it.
        </p>
        <h2>The order</h2>
        <ol>
          <li>
            <strong>Cards the deck can't work without come first.</strong> For each card we know how many copies the deck needs to function
            (for example two of your main attacker, three of the Basic that starts its line). Those copies rank ahead of upgrades, most important job first.
          </li>
          <li>
            <strong>Then upgrades, by value for money.</strong> Each copy gets a value from its job in the deck, how many top lists play it, and whether it's
            your first copy or your fourth. We divide by its price and buy the best value first.
          </li>
          <li>
            <strong>The budget is a hard cap.</strong> If an expensive card doesn't fit, we skip it and keep filling with cheaper ones.
          </li>
        </ol>
        <p>Weights per job, as used today:</p>
        <ul>
          {Object.entries(ROLE_WEIGHT).map(([role, w]) => (
            <li key={role}>
              {role}: {w}
            </li>
          ))}
        </ul>
        <h2>The data</h2>
        <ul>
          <li>
            <strong>Cards:</strong> {catalogStats.prints.toLocaleString()} Scarlet & Violet and Mega Evolution era prints from TCGdex.
          </li>
          <li>
            <strong>Legality:</strong> regulation marks {f.legalMarks.join(", ")}, the reprint rule, and a rotation calendar we update when a
            rotation is announced. New sets are legal as soon as they sync. Always confirm against the official legal card list before an event.
          </li>
          <li>
            <strong>Prices:</strong> TCGplayer market price of the cheapest legal print, refreshed daily. Prices move; treat them as a guide.
          </li>
          <li>
            <strong>Deck lists:</strong> {catalogStats.decks} archetypes built from top-16 finishes at online Standard tournaments on the
            Limitless platform over the last 30 days. A card makes the reference list when at least half of those lists play it.
          </li>
        </ul>
        <h2>What we don't do</h2>
        <ul>
          <li>We don't store your cards on a server. Your ticks stay in your browser until accounts arrive.</li>
          <li>We don't earn a commission on the TCGplayer link today. If that changes, we'll say so next to the link.</li>
        </ul>
        <p>{siteConfig.disclaimer}</p>
      </div>
    </article>
  );
}
