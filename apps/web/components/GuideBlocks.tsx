import Link from "next/link";
import { deckProfile, getCard, getDeck, getDecks, getFormat, slipFor } from "@deck60/catalog";
import { deckSummaries, metaAverages } from "@/lib/deck-payload";
import { CardTile } from "./CardTile";
import { VideoCard } from "./VideoCard";
import { video as getVideo } from "@/lib/videos";
import { money } from "@/lib/money";
import { CardSearch } from "./CardSearch";
import { ArrowRight } from "./Icons";

/** Live blocks guides can embed, so a guide never goes stale or dead-ends. */

export function LegalMarks() {
  return <b>{getFormat().legalMarks.join(", ")}</b>;
}

export function CheckCard() {
  return (
    <div className="not-prose my-8 rounded-[16px] bg-glass-deep p-5">
      <CardSearch label="Check one of your cards" />
    </div>
  );
}

export function PlanDeck({ slug }: { slug?: string }) {
  const d = slug ? getDeck(slug) : getDecks()[0];
  if (!d) return null;
  return (
    <div className="my-8 flex flex-col gap-3 rounded-[16px] bg-ink p-5 text-shelf sm:flex-row sm:items-center sm:justify-between">
      <p className="m-0 text-[17px] font-bold !text-shelf">
        Plan {d.name} with the cards you already own.
      </p>
      <Link href={`/plan?deck=${d.slug}`} className="btn btn-primary shrink-0 no-underline">
        Open the planner <ArrowRight />
      </Link>
    </div>
  );
}

export function CheapestDecks({ count = 6 }: { count?: number }) {
  const decks = deckSummaries()
    .sort((a, b) => a.playableCost - b.playableCost)
    .slice(0, count);
  return (
    <ol className="not-prose my-8 grid grid-cols-3 gap-x-3 gap-y-6 !pl-0 sm:grid-cols-6" style={{ listStyle: "none" }}>
      {decks.map((d) => (
        <li key={d.slug} className="!m-0">
          <Link href={`/decks/${d.slug}`} className="block text-ink no-underline">
            <CardTile
              slip={d.hero}
              title={d.name}
              priceText={`From ${money(d.playableCost, { cents: false })}`}
              caption={<span className="num">Full list {money(d.fullCost, { cents: false })}</span>}
            />
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** A row of real cards, for a guide to point at. */
export function CardRow({ names, prices = true }: { names: string[]; prices?: boolean }) {
  return (
    <ul className="not-prose my-8 grid grid-cols-3 gap-3 !pl-0 sm:grid-cols-5" style={{ listStyle: "none" }}>
      {names.map((n) => {
        const slip = slipFor(n);
        return (
          <li key={n} className="!m-0">
            <Link href={`/cards/${slip.slug}`} className="block text-ink no-underline">
              <CardTile slip={slip} price={prices ? slip.price : undefined} />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** The Trainers most current decks play, with how many decks play them and the cheapest price. */
export function StapleCards({ count = 10 }: { count?: number }) {
  const ds = getDecks();
  const tally = new Map<string, { decks: number; copies: number }>();
  for (const d of ds)
    for (const e of d.entries) {
      if (getCard(e.name)?.category !== "Trainer") continue;
      const t = tally.get(e.name) ?? { decks: 0, copies: 0 };
      t.decks += 1;
      t.copies += e.count;
      tally.set(e.name, t);
    }
  const top = [...tally.entries()].sort((a, b) => b[1].decks - a[1].decks).slice(0, count);
  return (
    <ol className="not-prose my-8 grid grid-cols-3 gap-x-3 gap-y-6 !pl-0 sm:grid-cols-5" style={{ listStyle: "none" }}>
      {top.map(([name, t], i) => {
        const slip = slipFor(name);
        return (
          <li key={name} className="!m-0">
            <Link href={`/cards/${slip.slug}`} className="block text-ink no-underline">
              <CardTile
                slip={slip}
                label={`#${i + 1}`}
                price={slip.price}
                caption={
                  <span className="num">
                    In {t.decks} of {ds.length} decks · usually {Math.round(t.copies / t.decks)}
                  </span>
                }
              />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** Live split of every current deck. */
export function DeckRatios() {
  const ds = getDecks();
  const avg = metaAverages();
  const rows = ds.map((d) => ({ d, p: deckProfile(d).split }));
  return (
    <div className="not-prose my-8 space-y-4">
      <p className="num text-[17px] text-ink">
        Average of the {ds.length} decks winning right now: <b>{avg.pokemon} Pokémon</b>, <b>{avg.trainer} Trainers</b>, <b>{avg.energy} Energy</b>.
      </p>
      <ul className="space-y-1.5">
        {rows.map(({ d, p }) => (
          <li key={d.slug} className="grid grid-cols-[minmax(0,10rem)_1fr] items-center gap-3 text-[13px]">
            <Link href={`/decks/${d.slug}`} className="truncate font-semibold text-ink no-underline hover:underline">
              {d.name}
            </Link>
            <span className="num flex h-6 overflow-hidden rounded-[6px] text-[11px] font-bold text-shelf" aria-label={`${p.pokemon} Pokémon, ${p.trainer} Trainers, ${p.energy} Energy`}>
              <span className="flex items-center justify-center bg-ink" style={{ width: `${(p.pokemon / 60) * 100}%` }}>{p.pokemon}</span>
              <span className="flex items-center justify-center bg-bronze" style={{ width: `${(p.trainer / 60) * 100}%` }}>{p.trainer}</span>
              <span className="flex items-center justify-center bg-owned-deep" style={{ width: `${(p.energy / 60) * 100}%` }}>{p.energy}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="flex flex-wrap gap-4 text-[13px] text-ink-muted">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-ink" />Pokémon</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-bronze" />Trainers</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-owned-deep" />Energy</span>
      </p>
    </div>
  );
}

/** Evolution lines in current decks, grouped by shape. */
export function EvolutionLines() {
  const seen = new Map<string, { shape: string; deck: string; slug: string; names: string[] }[]>();
  for (const d of getDecks()) {
    for (const l of deckProfile(d).lines) {
      if (l.steps.length < 3) continue;
      const list = seen.get(l.shape) ?? [];
      if (!list.some((x) => x.names.join() === l.steps.map((s) => s.name).join())) list.push({ shape: l.shape, deck: d.name, slug: d.slug, names: l.steps.map((s) => s.name) });
      seen.set(l.shape, list);
    }
  }
  return (
    <div className="not-prose my-8 space-y-8">
      {[...seen.entries()].map(([shape, lines]) => (
        <div key={shape}>
          <p className="num mb-3 text-[17px] font-extrabold text-ink">
            {shape} <span className="font-semibold text-ink-muted">· {lines.map((l) => l.deck).join(", ")}</span>
          </p>
          <ul className="grid max-w-md grid-cols-3 gap-3 !pl-0" style={{ listStyle: "none" }}>
            {lines[0]!.names.map((n, i) => (
              <li key={n} className="!m-0">
                <CardTile slip={slipFor(n)} qty={shape.split("-")[i]} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** One curated YouTube video (must be listed in content/videos.json). */
export function Video({ id }: { id: string }) {
  const v = getVideo(id);
  if (!v) return null;
  return (
    <div className="not-prose my-8 max-w-xl">
      <VideoCard v={v} />
    </div>
  );
}

/** A results table for a guide: rows of [label, value...]. */
export function Results({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="not-prose my-8 overflow-x-auto">
      <table className="num w-full min-w-[480px] border-collapse text-left text-[15px]">
        <thead>
          <tr className="border-b-2 border-ink">
            {head.map((h) => (
              <th key={h} scope="col" className="py-2 pr-4 font-bold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")} className="border-b border-rule">
              {r.map((c, i) => (
                <td key={i} className={`py-2 pr-4 ${i === 0 ? "font-semibold text-ink" : "text-ink-soft"}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const guideComponents = { LegalMarks, CheckCard, PlanDeck, CheapestDecks, CardRow, StapleCards, DeckRatios, EvolutionLines, Video, Results };
