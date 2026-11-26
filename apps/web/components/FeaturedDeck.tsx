import Link from "next/link";
import type { FeaturedDeck as FD } from "@/lib/deck-payload";
import { money } from "@/lib/money";
import { CardTile } from "./CardTile";
import { ArrowRight } from "./Icons";

/** One deck end to end: what it does, how it plays turn by turn, and its core line as cards. */
export function FeaturedDeck({ deck, rank }: { deck: FD; rank?: number }) {
  const pb = deck.playbook;
  const s = deck.profile.split;
  return (
    <article className="grid gap-6 border-t border-trim pt-8 md:grid-cols-12 md:gap-10">
      <div className="min-w-0 space-y-4 md:col-span-7">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          {rank ? <span className="num text-[15px] font-bold text-ink-muted">#{rank}</span> : null}
          <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">
            <Link href={`/decks/${deck.slug}`} className="text-ink no-underline hover:underline hover:decoration-2">
              {deck.name}
            </Link>
          </h3>
        </div>
        {pb ? <p className="max-w-xl text-[18px] leading-snug text-ink-soft">{pb.tagline}</p> : null}
        <ul className="num flex flex-wrap gap-2 text-[13px] font-semibold text-ink">
          <li className="rounded-full bg-glass-deep px-3 py-1">From {money(deck.playableCost, { cents: false })}</li>
          <li className="rounded-full bg-glass-deep px-3 py-1">{(deck.metaShare * 100).toFixed(1)}% of top finishes</li>
          {pb ? <li className="rounded-full bg-glass-deep px-3 py-1">{pb.difficulty} to pilot</li> : null}
          <li className="rounded-full bg-glass-deep px-3 py-1">
            {s.pokemon} Pokémon · {s.trainer} Trainers · {s.energy} Energy
          </li>
        </ul>
        {pb ? (
          <ol className="grid gap-3 sm:grid-cols-3">
            {pb.plan.map((step) => (
              <li key={step.when} className="rounded-[14px] bg-shelf p-4 ring-1 ring-trim/70">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-bronze wd-condensed">{step.when}</p>
                <p className="mt-1 text-[14.5px] leading-snug text-ink-soft">{step.do}</p>
              </li>
            ))}
          </ol>
        ) : null}
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href={`/decks/${deck.slug}`} className="inline-flex min-h-11 items-center gap-1 font-bold text-ink underline decoration-trim-dark decoration-2 underline-offset-4 hover:decoration-ink">
            Full list and guide <ArrowRight width={16} height={16} />
          </Link>
          <Link href={`/plan?deck=${deck.slug}`} className="inline-flex min-h-11 items-center gap-1 font-bold text-ink-soft underline decoration-trim decoration-2 underline-offset-4 hover:text-ink">
            Plan it with your cards
          </Link>
        </div>
      </div>
      <ol className="grid grid-cols-3 gap-3 self-start md:col-span-5" aria-label={`${deck.name} core cards`}>
        {deck.line.map((l, i) => (
          <li key={l.slip.name}>
            <CardTile
              slip={l.slip}
              qty={l.count}
              price={l.slip.price}
              caption={deck.line.length > 1 && deck.profile.lines[0] ? (i === 0 ? "Basic" : i === deck.line.length - 1 ? "Attacker" : "Evolves") : undefined}
            />
          </li>
        ))}
      </ol>
    </article>
  );
}
