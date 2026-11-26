import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, getDecks } from "@deck60/catalog";
import { ArrowRight } from "@/components/Icons";
import { JsonLd, breadcrumbs, faqPage } from "@/components/JsonLd";
import { CardTile } from "@/components/CardTile";
import { DeckAnatomy } from "@/components/DeckAnatomy";
import { featuredDeck, metaAverages, planFromScratch, toPayload } from "@/lib/deck-payload";
import { money } from "@/lib/money";
import { ROLE_CHIP } from "@/lib/roles";
import { guidesForDeck } from "@/lib/guides";
import { videosForDeck } from "@/lib/videos";
import { GuideCard } from "@/components/GuideCard";
import { VideoCard } from "@/components/VideoCard";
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
    title: `${d.name} deck list, game plan and budget build`,
    description: `How ${d.name} plays turn by turn, the list from recent top finishes, the full cost (about ${money(p.fullCost, { cents: false })}) and what to buy first at $25, $50 and $100.`,
    alternates: { canonical: `/decks/${d.slug}` },
  };
}

const TIERS = [25, 50, 100];

export default async function DeckPage({ params }: { params: P }) {
  const { slug } = await params;
  const d = getDeck(slug);
  if (!d) notFound();
  const p = toPayload(d);
  const f = featuredDeck(slug)!;
  const pb = f.playbook;
  const avg = metaAverages();
  const deckGuides = guidesForDeck(slug);
  const videos = videosForDeck(slug);
  const tiers = TIERS.map((b) => ({ budget: b, plan: planFromScratch(d, b) }));
  const playable = f.playableCost;
  const groups = (["Pokemon", "Trainer", "Energy"] as const).map((c) => ({
    c,
    label: c === "Pokemon" ? "Pokémon" : c === "Trainer" ? "Trainers" : "Energy",
    rows: d.entries.filter((e) => (p.slips[e.name]?.category ?? "Trainer") === c),
  }));
  const updated = new Date(d.updatedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

  const faq = [
    {
      q: `How much does ${d.name} cost?`,
      a: `About ${money(p.fullCost, { cents: false })} for the full 60-card list at today's cheapest legal prints. The cards it can't work without cost about ${money(playable, { cents: false })} if you own nothing.`,
    },
    {
      q: `What should I buy first for ${d.name}?`,
      a: `Start with ${tiers[1]!.plan.lines.filter((l) => l.withinBudget).slice(0, 3).map((l) => `${l.qty} ${l.name}`).join(", ")}. Tick what you already own in the planner to get your own order.`,
    },
    ...(pb
      ? [
          { q: `How do you play ${d.name}?`, a: pb.plan.map((s) => `${s.when}: ${s.do}`).join(" ") },
          { q: `Is ${d.name} good for beginners?`, a: `It's ${pb.difficulty.toLowerCase()} to pilot. Best for: ${pb.bestFor.toLowerCase()}.` },
        ]
      : []),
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
      <div className="grid items-start gap-10 md:grid-cols-12">
        <header className="min-w-0 space-y-5 md:col-span-6">
          <h1 className="text-[clamp(2.5rem,7vw,4.25rem)] font-extrabold">{d.name}</h1>
          {pb ? <p className="max-w-xl text-[20px] leading-snug text-ink">{pb.tagline}</p> : null}
          <dl className="num grid max-w-md grid-cols-3 gap-4 border-y border-rule py-4">
            <div>
              <dt className="text-[13px] text-ink-muted">Playable from</dt>
              <dd className="text-[26px] font-extrabold leading-tight wd-condensed">{money(playable, { cents: false })}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-muted">Full list</dt>
              <dd className="text-[26px] font-extrabold leading-tight wd-condensed">{money(p.fullCost, { cents: false })}</dd>
            </div>
            <div>
              <dt className="text-[13px] text-ink-muted">Top finishes</dt>
              <dd className="text-[26px] font-extrabold leading-tight wd-condensed">{(d.metaShare * 100).toFixed(1)}%</dd>
            </div>
          </dl>
          {pb ? (
            <p className="text-[15px] text-ink-soft">
              <b className="text-ink">{pb.difficulty} to pilot.</b> Best for {pb.bestFor.toLowerCase()}.
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <Link href={`/plan?deck=${d.slug}`} className="btn btn-primary">
              Plan it with what you own <ArrowRight />
            </Link>
            {deckGuides[0] ? (
              <Link href={`/guides/${deckGuides[0].slug}`} className="btn btn-quiet">
                Read the full guide
              </Link>
            ) : (
              <a href="#list" className="btn btn-quiet">See all 60 cards</a>
            )}
          </div>
          <p className="text-[13px] text-ink-muted">
            Built from {d.lists} top-16 lists · updated {updated} · prices are TCGplayer market, cheapest legal print.
          </p>
        </header>
        <ol className="grid grid-cols-3 gap-3 md:col-span-6 md:pt-2" aria-label="Core cards">
          {f.line.map((l) => (
            <li key={l.slip.name}>
              <CardTile slip={l.slip} qty={l.count} price={l.slip.price} hiRes priority />
            </li>
          ))}
        </ol>
      </div>

      {pb ? (
        <section className="mt-20" aria-labelledby="plays">
          <h2 id="plays" className="mb-6 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">How it plays</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {pb.plan.map((step, i) => (
              <li key={step.when} className="rounded-[16px] bg-shelf p-5 ring-1 ring-trim/70">
                <p className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] text-bronze wd-condensed">
                  <span className="num flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[12px] text-shelf">{i + 1}</span>
                  {step.when}
                </p>
                <p className="mt-2 text-[16px] leading-snug text-ink-soft">{step.do}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-2 text-[18px] font-extrabold">Why it wins</h3>
              <ul className="list-disc space-y-1 pl-5 text-ink-soft">
                {pb.strengths.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-[18px] font-extrabold">Watch out for</h3>
              <ul className="list-disc space-y-1 pl-5 text-ink-soft">
                {pb.watchOut.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-[18px] font-extrabold">On a budget</h3>
              <p className="text-ink-soft">{pb.budgetTip}</p>
            </div>
          </div>
        </section>
      ) : null}

      {deckGuides.length || videos.length ? (
        <section className="mt-20" aria-labelledby="learn">
          <h2 id="learn" className="mb-6 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">Learn {d.name}</h2>
          {deckGuides.length ? (
            <ul className="mb-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {deckGuides.map((g) => (
                <li key={g.slug}>
                  <GuideCard guide={g} />
                </li>
              ))}
            </ul>
          ) : null}
          {videos.length ? (
            <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {videos.map((v) => (
                <li key={v.key}>
                  <VideoCard v={v} />
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      <section className="mt-20" aria-labelledby="why">
        <h2 id="why" className="mb-2 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">Why these 60 cards</h2>
        <p className="mb-8 max-w-2xl text-ink-soft">How the list splits, compared with the average of the {getDecks().length} decks winning right now.</p>
        <DeckAnatomy profile={f.profile} avg={avg} name={d.name} />
      </section>

      <section className="mt-20" aria-labelledby="list">
        <h2 id="list" className="mb-2 scroll-mt-24 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">The list</h2>
        <p className="mb-8 text-ink-soft">Copies on the top right, price for one copy at the bottom. Tap a card to see every legal print.</p>
        <div className="space-y-12">
          {groups.map((g) =>
            g.rows.length ? (
              <div key={g.c}>
                <h3 className="num mb-4 flex items-baseline gap-2 text-[22px] font-extrabold">
                  {g.label}
                  <span className="text-[15px] font-semibold text-ink-muted">{g.rows.reduce((s, e) => s + e.count, 0)}</span>
                </h3>
                <ul className="grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                  {g.rows.map((e) => (
                    <li key={e.name}>
                      <Link href={`/cards/${p.slips[e.name]!.slug}`} className="block text-ink no-underline">
                        <CardTile slip={p.slips[e.name]!} qty={e.count} price={p.prices[e.name]?.unit ?? null} label={ROLE_CHIP[e.role]} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null,
          )}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="tiers">
        <h2 id="tiers" className="mb-2 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">What to buy first, from zero</h2>
        <p className="mb-8 max-w-2xl text-ink-soft">If you own none of it yet. Own some already? The planner starts from your cards instead.</p>
        <div className="grid gap-8 md:grid-cols-3">
          {tiers.map(({ budget, plan }) => {
            const lines = plan.lines.filter((l) => l.withinBudget);
            return (
              <div key={budget}>
                <div className="mb-3 flex items-baseline justify-between border-b-2 border-ink pb-2">
                  <span className="num text-[32px] font-extrabold leading-none wd-condensed">${budget}</span>
                  <span className="num text-[14px] text-ink-soft">
                    {plan.ownedAfter} of 60 · {plan.playableAfter ? <b className="text-ink">Playable</b> : "not playable yet"}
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
                <p className="num mt-2 text-[15px] font-bold">Spend {money(plan.spend)}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-20 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="mb-4 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">Questions</h2>
        <dl className="divide-y divide-rule border-y border-rule">
          {faq.map((q) => (
            <div key={q.q} className="py-4">
              <dt className="text-[18px] font-bold">{q.q}</dt>
              <dd className="mt-1 text-ink-soft">{q.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
