"use client";

import Link from "next/link";
import { useState } from "react";
import type { DeckSummary } from "@/lib/deck-payload";
import { money } from "@/lib/money";
import { CardTile } from "./CardTile";

type Sort = "played" | "budget";

/** Every deck as its signature card, sortable by play rate or by cost. */
export function DeckGrid({
  decks,
  limit,
  initial = "played",
  linkTo = "deck",
}: {
  decks: DeckSummary[];
  limit?: number;
  initial?: Sort;
  linkTo?: "deck" | "plan";
}) {
  const [sort, setSort] = useState<Sort>(initial);
  const sorted = [...decks].sort((a, b) => (sort === "played" ? b.metaShare - a.metaShare : a.playableCost - b.playableCost));
  const shown = limit ? sorted.slice(0, limit) : sorted;
  return (
    <div>
      <div role="radiogroup" aria-label="Sort decks" className="mb-5 inline-flex rounded-full bg-glass-deep p-1">
        {(
          [
            ["played", "Most played"],
            ["budget", "Lowest budget"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            role="radio"
            aria-checked={sort === k}
            onClick={() => setSort(k)}
            className={`min-h-10 rounded-full px-4 text-[14px] font-bold wd-semi transition-colors ${sort === k ? "bg-shelf text-ink shadow-sm" : "text-ink-soft hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <ol className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
        {shown.map((d, i) => (
          <li key={d.slug}>
            <Link href={linkTo === "plan" ? `/plan?deck=${d.slug}` : `/decks/${d.slug}`} className="block text-ink no-underline transition-transform duration-200 ease-case hover:-translate-y-1">
              <CardTile
                slip={d.hero}
                title={d.name}
                label={sort === "played" ? `#${i + 1}` : undefined}
                priceText={`From ${money(d.playableCost, { cents: false })}`}
                caption={
                  <span className="num">
                    {(d.metaShare * 100).toFixed(1)}% of top finishes · full {money(d.fullCost, { cents: false })}
                  </span>
                }
              />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
