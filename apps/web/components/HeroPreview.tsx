"use client";

import Link from "next/link";
import { useState } from "react";
import type { HeroDeck } from "@/lib/deck-payload";
import { track } from "@/lib/analytics";
import { money } from "@/lib/money";
import { CardTile } from "./CardTile";
import { ArrowRight, Check } from "./Icons";

/**
 * Home hero preview: "you own this line, here are your next three buys",
 * computed by the real planner. Upright cards, prices on the card, one
 * game-plan strip.
 */
export function HeroPreview({ decks }: { decks: HeroDeck[] }) {
  const [active, setActive] = useState(0);
  const deck = decks[active]!;
  const next = deck.buys.reduce((s, b) => s + b.cost, 0);

  return (
    <div className="rounded-[20px] bg-shelf p-4 shadow-[0_1px_0_rgb(43_45_37/0.04),0_24px_48px_-28px_rgb(43_45_37/0.35)] ring-1 ring-trim/70 sm:p-6">
      <div role="tablist" aria-label="Pick a deck" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {decks.map((d, i) => (
          <button
            key={d.slug}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => {
              setActive(i);
              track("deck_selected", { deck: d.slug, from: "hero" });
            }}
            className={`min-h-10 shrink-0 rounded-full px-3.5 text-[14px] font-bold wd-semi transition-colors ${
              i === active ? "bg-ink text-shelf" : "bg-glass text-ink-soft hover:text-ink"
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2">
        <span className="text-[13px] font-semibold text-ink-muted">You own</span>
        {deck.owned.map((o) => (
          <span key={o.slip.name} className="num inline-flex items-center gap-1 rounded-full bg-owned-soft py-1 pl-2 pr-2.5 text-[13px] font-bold text-ink">
            <Check width={13} height={13} strokeWidth={3} /> {o.count} {o.slip.name}
          </span>
        ))}
      </div>

      <p className="mt-4 text-[13px] font-semibold text-ink-muted">Your next buys</p>
      <ol className="mt-2 grid grid-cols-3 gap-3 sm:gap-4" aria-label={`Next buys for ${deck.name}`}>
        {deck.buys.map((it, i) => (
          <li key={`${deck.slug}-${it.slip.name}`}>
            <CardTile
              slip={it.slip}
              qty={it.qty}
              price={it.cost}
              label={`${i + 1}`}
              priority={active === 0}
              caption={<span className="line-clamp-2">{it.reason}</span>}
            />
          </li>
        ))}
      </ol>

      <dl className="num mt-5 grid grid-cols-3 gap-3 border-t border-rule pt-4">
        <div>
          <dt className="text-[12.5px] text-ink-muted">These 3</dt>
          <dd className="text-[22px] font-extrabold leading-tight wd-condensed">{money(next)}</dd>
        </div>
        <div>
          <dt className="text-[12.5px] text-ink-muted">To make playable</dt>
          <dd className="text-[22px] font-extrabold leading-tight wd-condensed">{money(deck.playableCost, { cents: false })}</dd>
        </div>
        <div>
          <dt className="text-[12.5px] text-ink-muted">To finish the list</dt>
          <dd className="text-[22px] font-extrabold leading-tight wd-condensed">{money(deck.finish, { cents: false })}</dd>
        </div>
      </dl>

      {deck.turn1 ? (
        <div className="mt-4 rounded-[14px] bg-ink px-4 py-3.5 text-shelf">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-trim wd-condensed">Turn 1 game plan</p>
          <p className="mt-1 text-[14.5px] leading-snug">{deck.turn1}</p>
        </div>
      ) : null}

      <Link
        href={`/plan?deck=${deck.slug}`}
        className="mt-4 inline-flex min-h-11 items-center gap-1 text-[15px] font-bold text-ink underline decoration-trim-dark decoration-2 underline-offset-4 hover:decoration-ink wd-semi"
      >
        Plan {deck.name} with your cards <ArrowRight width={16} height={16} />
      </Link>
    </div>
  );
}
