import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, getDecks } from "@deck60/catalog";
import { ArrowRight } from "@/components/Icons";
import { JsonLd, breadcrumbs, faqPage } from "@/components/JsonLd";
import { Slip } from "@/components/Slip";
import { Sticker } from "@/components/Sticker";
import { Tag } from "@/components/Tag";
import { planFromScratch, toPayload } from "@/lib/deck-payload";
import { money, stickerPrice } from "@/lib/money";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = true;

export function generateStaticParams() {
  return getDecks().map((d) => ({ slug: d.slug }));
}

type P = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const d = getDeck((await params).slug);
  if (!d) return {};
  const p = toPayload(d);
  return {
    title: `Budget ${d.name} deck list: what to buy first`,
    description: `The ${d.name} list from recent top finishes, the full cost (about ${money(p.fullCost, { cents: false })}) and what to buy first at $25, $50 and $100.`,
    alternates: { canonical: `/decks/${d.slug}` },
  };
}

const TIERS = [25, 50, 100];

export default async function DeckPage({ params }: { params: P }) {
  const { slug } = await params;
  const d = getDeck(slug);
  if (!d) notFound();
  const p = toPayload(d);
  const tiers = TIERS.map((b) => ({ budget: b, plan: planFromScratch(d, b) }));
  const playable = planFromScratch(d, 100000).lines.filter((l) => l.core).reduce((s, l) => s + l.lineCost, 0);
  const groups = (["Pokemon", "Trainer", "Energy"] as const).map((c) => ({
    c,
    label: c === "Pokemon" ? "Pokémon" : c === "Trainer" ? "Trainers" : "Energy",
    rows: d.entries.filter((e) => (p.slips[e.name]?.category ?? "Trainer") === c),
  }));
  const updated = new Date(d.updatedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  const faq = [
    {
      q: `How much does ${d.name} cost?`,
      a: `About ${money(p.fullCost, { cents: false })} for the full 60-card list at today's cheapest legal prints. The cards it can't work without cost about ${money(playable, { cents: false })} if you own nothing.`,
    },
    {
      q: `What should I buy first for ${d.name}?`,
      a: `Start with ${tiers[1]!.plan.lines.filter((l) => l.withinBudget).slice(0, 3).map((l) => `${l.qty} ${l.name}`).join(", ")}. Tick what you already own in the planner to get your own order.`,
    },
    {
      q: `Is ${d.name} good right now?`,
      a: `It took ${(d.metaShare * 100).toFixed(1)}% of top-16 finishes at recent online Standard tournaments (${d.lists} lists).`,
    },
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 md:pt-12">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Decks", url: absoluteUrl("/decks") },
            { name: d.name, url: absoluteUrl(`/decks/${d.slug}`) },
          ]),
          faqPage(faq),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-[14px] text-ink-muted">
        <Link href="/decks" className="hover:text-ink">Decks</Link> <span aria-hidden="true">/</span> {d.name}
      </nav>
      <div className="grid gap-10 md:grid-cols-12">
        <header className="space-y-4 md:col-span-7 min-w-0">
          <Tag>{(d.metaShare * 100).toFixed(1)}% of top-16 finishes · {d.lists} lists</Tag>
          <h1 className="text-[clamp(2.5rem,7vw,4.25rem)] font-extrabold">Budget {d.name}</h1>
          <p className="max-w-xl text-[18px] text-ink-soft">
            The full list costs about <b className="text-ink">{money(p.fullCost, { cents: false })}</b>. The cards it can't work without come to about{" "}
            <b className="text-ink">{money(playable, { cents: false })}</b> from zero. It took {(d.metaShare * 100).toFixed(1)}% of top-16 finishes at recent
            online Standard tournaments.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/plan?deck=${d.slug}`} className="btn btn-primary">
              Plan it with what you own <ArrowRight />
            </Link>
          </div>
          <p className="text-[13px] text-ink-muted">
            Built from {d.lists} top-16 lists · updated {updated} · prices are TCGplayer market, cheapest legal print.
          </p>
        </header>
        <div className="case-frame flex min-w-0 items-end gap-3 overflow-x-auto p-5 md:col-span-5 [scrollbar-width:none]">
          {d.entries
            .filter((e) => e.role === "attacker" || e.role === "evolution" || e.role === "basic")
            .slice(0, 3)
            .map((e) => (
              <Slip key={e.name} slip={p.slips[e.name]!} size="md" />
            ))}
        </div>
      </div>

      <section className="mt-14" aria-labelledby="tiers">
        <h2 id="tiers" className="mb-2 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">What to buy first, from zero</h2>
        <p className="mb-6 max-w-2xl text-ink-soft">If you own none of it yet. Own some already? The planner starts from your cards instead.</p>
        <div className="grid gap-5 md:grid-cols-3">
          {tiers.map(({ budget, plan }) => {
            const lines = plan.lines.filter((l) => l.withinBudget);
            return (
              <div key={budget} className="rounded-case border border-trim bg-shelf p-5">
                <div className="mb-3 flex items-center justify-between">
                  <Sticker size={58} tilt={-6}>{`$${budget}`}</Sticker>
                  <span className="num text-right text-[14px] text-ink-soft">
                    {plan.ownedAfter} of 60 cards
                    <br />
                    {plan.playableAfter ? <b className="text-ink">Playable</b> : "Not playable yet"}
                  </span>
                </div>
                <ul className="divide-y divide-rule">
                  {lines.slice(0, 8).map((l) => (
                    <li key={l.name} className="num flex justify-between gap-3 py-1.5 text-[15px]">
                      <span className="min-w-0 truncate">
                        {l.qty} {l.name}
                      </span>
                      <span className="shrink-0 text-ink-muted">{money(l.lineCost)}</span>
                    </li>
                  ))}
                  {lines.length > 8 ? <li className="py-1.5 text-[14px] text-ink-muted">+ {lines.length - 8} more</li> : null}
                </ul>
                <p className="num mt-3 border-t-2 border-ink pt-2 text-[15px] font-bold">Spend {money(plan.spend)}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="list">
        <h2 id="list" className="mb-6 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">The list</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {groups.map((g) => (
            <div key={g.c}>
              <h3 className="num mb-2 flex justify-between border-b-2 border-ink pb-1 text-[20px] font-extrabold">
                <span>{g.label}</span>
                <span className="text-[15px] text-ink-muted">{g.rows.reduce((s, e) => s + e.count, 0)}</span>
              </h3>
              <ul className="divide-y divide-rule">
                {g.rows.map((e) => (
                  <li key={e.name} className="num grid grid-cols-[2ch_1fr_auto] items-baseline gap-2 py-2 text-[15px]">
                    <span className="font-bold">{e.count}</span>
                    <Link href={`/cards/${p.slips[e.name]!.slug}`} className="min-w-0 truncate text-ink hover:underline">
                      {e.name}
                    </Link>
                    <span className="text-[13px] text-ink-muted">{stickerPrice(p.prices[e.name]?.unit)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="mb-4 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">Questions</h2>
        <dl className="divide-y divide-rule border-y border-rule">
          {faq.map((f) => (
            <div key={f.q} className="py-4">
              <dt className="text-[18px] font-bold">{f.q}</dt>
              <dd className="mt-1 text-ink-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
