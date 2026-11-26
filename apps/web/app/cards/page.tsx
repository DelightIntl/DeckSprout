import type { Metadata } from "next";
import Link from "next/link";
import { allCardNames, getFormat } from "@deck60/catalog";
import { CardSearch } from "@/components/CardSearch";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Pokémon TCG Standard legality checker: every legal card",
  description: "Check whether any Pokémon TCG card is legal in Standard right now, including older prints made legal by reprints.",
  alternates: { canonical: "/cards" },
};

export default function CardsIndex() {
  const cards = allCardNames({ legalOnly: true });
  const format = getFormat();
  const letters = new Map<string, typeof cards>();
  for (const c of cards) {
    const L = /[a-z]/i.test(c.name[0]!) ? c.name[0]!.toUpperCase() : "#";
    letters.set(L, [...(letters.get(L) ?? []), c]);
  }
  const keys = [...letters.keys()].sort();

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="space-y-3 md:col-span-6 min-w-0">
          <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-extrabold">Is it legal in Standard?</h1>
          <p className="text-[18px] text-ink-soft">
            {cards.length.toLocaleString()} card names are legal right now (regulation marks {format.legalMarks.join(", ")}, plus reprints and
            basic Energy). Search, or browse A to Z.
          </p>
        </div>
        <div className="md:col-span-6 md:pt-4">
          <CardSearch label="Card name" />
        </div>
      </div>

      <nav aria-label="Letters" className="sticky top-16 z-10 -mx-4 mt-10 flex gap-1 overflow-x-auto border-y border-trim bg-glass/95 px-4 py-2 backdrop-blur-sm sm:mx-0 sm:px-0 [scrollbar-width:none]">
        {keys.map((k) => (
          <a key={k} href={`#l-${k}`} className="num flex h-11 min-w-11 items-center justify-center rounded-control font-bold text-ink no-underline hover:bg-glass-deep">
            {k}
          </a>
        ))}
      </nav>

      <div className="mt-6 space-y-10">
        {keys.map((k) => {
          const list = letters.get(k)!;
          return (
            <section key={k} id={`l-${k}`} aria-labelledby={`h-${k}`} className="scroll-mt-32">
              {/* Guide words: the first and last entry in this section. */}
              <h2 id={`h-${k}`} className="mb-3 flex items-baseline gap-3 border-b-2 border-ink pb-1">
                <span className="text-[32px] font-extrabold">{k}</span>
                <span className="truncate text-[14px] font-semibold text-ink-muted" style={{ letterSpacing: 0 }}>
                  {list[0]!.name} to {list[list.length - 1]!.name}
                </span>
              </h2>
              <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
                {list.map((c) => (
                  <li key={c.slug} className="break-inside-avoid">
                    <Link href={`/cards/${c.slug}`} className="flex min-h-10 items-center justify-between gap-2 text-ink no-underline hover:underline">
                      <span className="truncate">{c.name}</span>
                      {c.rotatingAt ? <span className="shrink-0 rounded-full bg-sticker-soft px-2 text-[12px] font-bold">rotating</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
