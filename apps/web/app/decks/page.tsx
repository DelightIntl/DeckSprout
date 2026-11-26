import type { Metadata } from "next";
import { DeckGrid } from "@/components/DeckGrid";
import { FeaturedDeck } from "@/components/FeaturedDeck";
import { deckSummaries, featuredDeck, type FeaturedDeck as FD } from "@/lib/deck-payload";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Best Pokémon TCG decks right now, with costs and game plans",
  description:
    "Every deck taking top finishes in Standard right now: what the full list costs, what it costs to make playable, and how each deck plays turn by turn.",
  alternates: { canonical: "/decks" },
};

export default function DecksPage() {
  const decks = deckSummaries();
  const featured = decks
    .map((d) => featuredDeck(d.slug))
    .filter((d): d is FD => d != null && d.playbook != null)
    .slice(0, 3);
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-extrabold">Decks winning right now</h1>
        <p className="text-[18px] text-ink-soft">
          Every archetype with at least six top-16 finishes at online Standard tournaments in the last 30 days. Sort by how often it wins or by how
          little it costs to make playable.
        </p>
      </div>
      <div className="mt-10">
        <DeckGrid decks={decks} />
      </div>
      <p className="mt-6 max-w-3xl text-[13px] text-ink-muted">
        "From" is the cost of the copies each deck needs to function, bought from zero at the cheapest legal prints. Online results lean toward
        experienced players and can differ from in-person League Cups.
      </p>

      {featured.length ? (
        <section className="mt-20" aria-labelledby="popular">
          <div className="mb-8 max-w-2xl space-y-2">
            <h2 id="popular" className="text-[clamp(2rem,5vw,2.75rem)] font-extrabold">The top three, end to end</h2>
            <p className="text-ink-soft">How the most played decks win, and the cards they're built around.</p>
          </div>
          <div className="space-y-12">
            {featured.map((d, i) => (
              <FeaturedDeck key={d.slug} deck={d} rank={i + 1} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
