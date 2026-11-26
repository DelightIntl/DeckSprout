import type { Metadata } from "next";
import Link from "next/link";
import { Slip } from "@/components/Slip";
import { deckSummaries } from "@/lib/deck-payload";
import { money } from "@/lib/money";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Budget Pokémon TCG deck lists, with real costs",
  description: "Every deck taking top finishes in Standard right now, what the full list costs, and what it costs to make it playable.",
  alternates: { canonical: "/decks" },
};

export default function DecksPage() {
  const decks = deckSummaries();
  const byCost = [...decks].sort((a, b) => a.playableCost - b.playableCost);
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-extrabold">Decks, by what they cost</h1>
        <p className="text-[18px] text-ink-soft">
          Every archetype with at least six top-16 finishes at online Standard tournaments in the last 30 days. Cheapest to make playable first.
        </p>
      </div>
      <div className="mt-10 overflow-x-auto rounded-case border border-trim bg-shelf">
        <table className="num w-full min-w-[620px] border-collapse text-left text-[15px]">
          <thead>
            <tr className="border-b-2 border-ink">
              <th scope="col" className="px-4 py-3 font-bold">Deck</th>
              <th scope="col" className="px-4 py-3 text-right font-bold">Playable from</th>
              <th scope="col" className="px-4 py-3 text-right font-bold">Full list</th>
              <th scope="col" className="px-4 py-3 text-right font-bold">Top finishes</th>
            </tr>
          </thead>
          <tbody>
            {byCost.map((d) => (
              <tr key={d.slug} className="border-b border-rule hover:bg-glass">
                <th scope="row" className="px-4 py-2 font-normal">
                  <Link href={`/decks/${d.slug}`} className="flex min-h-12 items-center gap-3 font-bold text-ink no-underline hover:underline">
                    <span className="hidden sm:block">
                      <Slip slip={d.hero} size="sm" className="!w-[44px]" />
                    </span>
                    <span className="text-[18px] wd-condensed">{d.name}</span>
                  </Link>
                </th>
                <td className="px-4 py-2 text-right font-bold">{money(d.playableCost, { cents: false })}</td>
                <td className="px-4 py-2 text-right text-ink-soft">{money(d.fullCost, { cents: false })}</td>
                <td className="px-4 py-2 text-right text-ink-soft">{(d.metaShare * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-[13px] text-ink-muted">
        "Playable from" is the cost of the copies each deck needs to function, bought from zero at the cheapest legal prints. Online results
        lean toward experienced players and can differ from in-person League Cups.
      </p>
    </div>
  );
}
