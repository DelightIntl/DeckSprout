"use client";

import Link from "next/link";
import { useState } from "react";
import type { SlipData } from "@deck60/catalog";
import { track } from "@/lib/analytics";
import { money, stickerPrice } from "@/lib/money";
import { BudgetRail } from "./BudgetRail";
import { ArrowRight } from "./Icons";
import { Slip } from "./Slip";
import { Sticker } from "./Sticker";

export interface DemoItem {
  slip: SlipData;
  qty: number;
  cost: number;
}

export interface DemoDeck {
  slug: string;
  name: string;
  playableCost: number;
  fullCost: number;
  items: DemoItem[];
}

/**
 * The home page's live case: pick a winning deck, see the real cards you'd
 * buy first (from zero), each with its price sticker. Drag the budget: cards
 * that fit lift off the shelf, the rest stay behind the glass.
 */
export function CaseDemo({ decks }: { decks: DemoDeck[] }) {
  const [active, setActive] = useState(0);
  const deck = decks[active]!;
  const total = deck.items.reduce((s, it) => s + it.cost, 0);
  const max = Math.max(5, Math.ceil(total / 5) * 5);
  const [budget, setBudget] = useState(() => Math.ceil(decks[0]!.items.slice(0, 3).reduce((s, it) => s + it.cost, 0)));
  const b = Math.min(budget, max);

  let running = 0;
  const fits = deck.items.map((it) => {
    const ok = running + it.cost <= b;
    if (ok) running += it.cost;
    return ok;
  });
  const cards = deck.items.reduce((s, it, i) => s + (fits[i] ? it.qty : 0), 0);
  const n = deck.items.length;

  return (
    <div className="case-frame overflow-hidden">
      <div role="tablist" aria-label="Pick a deck" className="flex gap-1 overflow-x-auto border-b border-trim bg-bronze-soft/70 p-1.5 [scrollbar-width:none]">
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
            className={`min-h-11 shrink-0 rounded-control px-3.5 text-[15px] font-bold wd-semi transition-colors ${
              i === active ? "bg-ink text-shelf" : "text-ink-soft hover:bg-shelf/70 hover:text-ink"
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="px-4 pt-4 sm:px-6 sm:pt-5">
        <p className="text-[15px] text-ink-soft">
          The first {n} buys for <b className="text-ink">{deck.name}</b> if you own nothing yet. Playable from about{" "}
          <b className="text-ink">{money(deck.playableCost, { cents: false })}</b>.
        </p>
      </div>

      {/* The shelf: real cards fanned in toploaders, price stickers on top. */}
      <div className="shelf-lip mx-4 mt-2 sm:mx-6">
        <ul className="flex items-end justify-center pb-2 pt-8" aria-label={`First buys for ${deck.name}`}>
          {deck.items.map((it, i) => {
            const mid = (n - 1) / 2;
            const tilt = (i - mid) * 4;
            const drop = Math.abs(i - mid) * 6;
            return (
              <li
                key={`${deck.slug}-${it.slip.name}`}
                className="-ml-9 first:ml-0 sm:-ml-6 transition-transform duration-500 ease-case"
                style={{ transform: `translateY(${fits[i] ? drop - 14 : drop}px) rotate(${tilt}deg)`, zIndex: fits[i] ? 10 + i : i }}
              >
                <Slip
                  slip={it.slip}
                  size="fluid"
                  stickerSide="left"
                  state={fits[i] ? "neutral" : "over"}
                  sticker={
                    <Sticker tone={fits[i] ? "buy" : "off"} size={50} tilt={-tilt * 2 - 6} label={`${it.qty} ${it.slip.name} for ${money(it.cost)}`}>
                      <span className="flex flex-col items-center leading-[0.95]">
                        <span>{stickerPrice(it.cost)}</span>
                        <span className="text-[10px] font-bold">×{it.qty}</span>
                      </span>
                    </Sticker>
                  }
                />
              </li>
            );
          })}
        </ul>
      </div>

      <div className="space-y-3 px-4 pb-5 pt-4 sm:px-6">
        <BudgetRail id="demo-budget" value={b} max={max} step={1} onChange={setBudget} label="Drag your budget" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="num text-[16px] text-ink-soft">
            <b className="text-ink">{money(running)}</b> buys {cards} cards ({fits.filter(Boolean).length} of {n} lines).
          </p>
          <Link href={`/plan?deck=${deck.slug}&budget=${b}`} className="inline-flex min-h-11 items-center gap-1 font-bold text-ink underline decoration-sticker decoration-2 wd-semi">
            Plan it with your cards <ArrowRight width={16} height={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
