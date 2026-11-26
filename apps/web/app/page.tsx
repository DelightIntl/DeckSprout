import Link from "next/link";
import { getDeck, getFormat, slipFor } from "@deck60/catalog";
import { CaseDemo, type DemoDeck } from "@/components/CaseDemo";
import { CardSearch } from "@/components/CardSearch";
import { ArrowRight, Check } from "@/components/Icons";
import { Sticker } from "@/components/Sticker";
import { JsonLd } from "@/components/JsonLd";
import { Slip } from "@/components/Slip";
import { deckSummaries, planFromScratch } from "@/lib/deck-payload";
import { listGuides } from "@/lib/guides";
import { money } from "@/lib/money";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const revalidate = 86400;

export default function Home() {
  const decks = deckSummaries();
  const top = decks[0]!;
  const deck = getDeck(top.slug)!;

  // The real first buys for the top decks, in buying order, from zero cards.
  const demoDecks: DemoDeck[] = decks.slice(0, 4).map((d) => {
    const p = planFromScratch(getDeck(d.slug)!, 100000);
    return {
      slug: d.slug,
      name: d.name,
      playableCost: d.playableCost,
      fullCost: d.fullCost,
      items: p.lines.slice(0, 5).map((l) => ({ slip: slipFor(l.name), qty: l.qty, cost: l.lineCost })),
    };
  });
  const format = getFormat();
  const guides = listGuides().slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: siteConfig.name,
          url: absoluteUrl("/"),
          applicationCategory: "GameApplication",
          operatingSystem: "Web",
          description: siteConfig.description,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <section className="mx-auto grid max-w-6xl gap-5 px-4 pb-12 pt-6 sm:px-6 md:grid-cols-12 md:grid-rows-[auto_auto_auto_1fr] md:gap-x-10 md:gap-y-5 md:pt-16">
        <h1 className="text-[clamp(2.75rem,8vw,5rem)] font-extrabold text-ink md:col-span-5 md:row-start-1 md:pt-6">Know what to buy next.</h1>
        <div className="min-w-0 md:col-span-7 md:col-start-6 md:row-span-4 md:row-start-1">
          <CaseDemo decks={demoDecks} />
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-5 md:row-start-3">
          <Link href="/plan" className="btn btn-primary">
            Plan a deck <ArrowRight />
          </Link>
          <Link href="/decks" className="btn btn-quiet">
            Browse decks
          </Link>
        </div>
        <div className="space-y-2 md:col-span-5 md:row-start-2">
          <p className="max-w-md text-[18px] text-ink-soft">
            Pick a deck, tick the cards you already own, and set a budget. You get a shopping list in buying order, with the reason for
            every card.
          </p>
          <p className="text-[14px] text-ink-muted">Free. No account. Works on your phone at the card shop.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 rounded-case border border-trim bg-shelf p-5 sm:p-8 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div className="space-y-2">
            <h2 className="text-[28px] font-extrabold">Back after a break?</h2>
            <p className="text-ink-soft">
              Standard currently allows regulation marks <b className="text-ink">{format.legalMarks.join(", ")}</b>. Older prints still
              count when a current reprint has the same name and effect. Check any card in a second.
            </p>
            <Link href="/rotation" className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink underline decoration-sticker decoration-2">
              Check a whole list at once <ArrowRight width={16} height={16} />
            </Link>
          </div>
          <CardSearch />
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-[clamp(2rem,5vw,2.75rem)] font-extrabold">Decks winning right now</h2>
            <p className="max-w-2xl text-ink-soft">
              Share of top-16 finishes at online Standard tournaments over the last 30 days, and what each costs from zero.
            </p>
          </div>
          <Link href="/decks" className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink underline decoration-sticker decoration-2">
            All {decks.length} decks <ArrowRight width={16} height={16} />
          </Link>
        </div>
        <ol className="grid gap-x-6 gap-y-2 md:grid-cols-2">
          {decks.slice(0, 8).map((d, i) => (
            <li key={d.slug}>
              <Link
                href={`/decks/${d.slug}`}
                className="group grid min-h-[92px] grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-rule py-3 text-ink no-underline"
              >
                <span className="num w-6 text-right text-[15px] font-bold text-ink-muted">{i + 1}</span>
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-[20px] font-extrabold wd-condensed group-hover:underline group-hover:decoration-sticker group-hover:decoration-2">
                    {d.name}
                  </span>
                  <span className="num text-[14px] text-ink-muted">
                    {(d.metaShare * 100).toFixed(1)}% of top finishes · playable from {money(d.playableCost, { cents: false })}
                  </span>
                </span>
                <span className="num rounded-full bg-sticker px-3 py-1.5 text-[15px] font-extrabold wd-condensed" style={{ transform: "rotate(-4deg)" }}>
                  {money(d.fullCost, { cents: false })}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="min-w-0 space-y-4 md:col-span-5">
            <h2 className="text-[clamp(2rem,5vw,2.75rem)] font-extrabold">Tick what you own. Skip the spreadsheet.</h2>
            <p className="text-ink-soft">
              You don't import a collection. Pick the deck you want, tick the 20-odd different cards in it, and the planner does the rest.
              Every card you tick is remembered for the next deck you plan.
            </p>
            <Link href="/plan" className="btn btn-primary">
              Start with a deck <ArrowRight />
            </Link>
          </div>
          <div className="case-frame flex min-w-0 items-end gap-4 overflow-x-auto px-5 pb-5 pt-5 md:col-span-7 [scrollbar-width:none]">
            {deck.entries.slice(0, 5).map((e, i) => (
              <Slip
                key={e.name}
                slip={slipFor(e.name)}
                size="sm"
                sticker={
                  i < 2 ? (
                    <Sticker tone="owned" size={40} tilt={-6} label={`You own ${e.count}`}>
                      <span className="flex items-center gap-0.5">
                        <Check width={12} height={12} strokeWidth={3} />
                        {e.count}
                      </span>
                    </Sticker>
                  ) : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>

      {guides.length ? (
        <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 text-[clamp(2rem,5vw,2.75rem)] font-extrabold">Guides</h2>
          <ul className="grid gap-x-8 md:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug} className="border-t-2 border-ink py-4">
                <Link href={`/guides/${g.slug}`} className="group block text-ink no-underline">
                  <span className="block text-[22px] font-extrabold leading-tight wd-condensed group-hover:underline group-hover:decoration-sticker group-hover:decoration-2">
                    {g.title}
                  </span>
                  <span className="mt-2 block text-[15px] text-ink-soft">{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
