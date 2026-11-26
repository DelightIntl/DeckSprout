import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { decksUsing, getCardBySlug, getDecks, getFormat, slipFor, slugify } from "@deck60/catalog";
import { ArrowRight } from "@/components/Icons";
import { JsonLd, breadcrumbs, faqPage } from "@/components/JsonLd";
import { CardTile } from "@/components/CardTile";
import { Tag } from "@/components/Tag";
import { money } from "@/lib/money";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = true;

/** Pre-render every card that appears in a current deck; the rest render on first visit. */
export function generateStaticParams() {
  const names = new Set(getDecks().flatMap((d) => d.entries.map((e) => e.name)));
  return [...names].map((n) => ({ slug: slugify(n) }));
}

type P = Promise<{ slug: string }>;

function verdictText(c: NonNullable<ReturnType<typeof getCardBySlug>>, marks: string[]) {
  if (!c.legal)
    return `No. ${c.name} isn't legal in Standard. Its prints carry regulation marks outside ${marks.join(", ")} and it has no current reprint with the same effect.`;
  const via =
    c.via === "basic-energy"
      ? "Basic Energy is always legal."
      : c.via === "new-set"
        ? "It's from the newest set, which is legal in Standard."
        : `Every print with the same name and effect counts, including older ones, because a current print carries a legal mark (${marks.join(", ")}).`;
  const rot = c.rotatingAt ? ` It is due to rotate out on ${c.rotatingAt}.` : "";
  return `Yes. ${c.name} is legal in Standard. ${via}${rot}`;
}

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const c = getCardBySlug((await params).slug);
  if (!c) return {};
  return {
    title: `Is ${c.name} legal in Standard?`,
    description: verdictText(c, getFormat().legalMarks).slice(0, 155),
    alternates: { canonical: `/cards/${c.slug}` },
  };
}

export default async function CardPage({ params }: { params: P }) {
  const c = getCardBySlug((await params).slug);
  if (!c) notFound();
  const format = getFormat();
  const answer = verdictText(c, format.legalMarks);
  const uses = decksUsing(c.name).sort((a, b) => b.deck.metaShare - a.deck.metaShare);
  const checked = new Date(format.checkedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  const faq = [
    { q: `Is ${c.name} legal in Standard?`, a: answer },
    {
      q: `Does the version or rarity of ${c.name} matter?`,
      a: "No. Prints with the same name and effect play identically; a cheap print is as legal as a rare one. Only the regulation mark and reprints decide legality.",
    },
    c.cheapest
      ? {
          q: `What's the cheapest legal ${c.name}?`,
          a: `${c.cheapest.print.setName} ${c.cheapest.print.number} (${c.cheapest.print.setCode}), about ${money(c.cheapest.price)} at TCGplayer market price.`,
        }
      : null,
    uses.length
      ? {
          q: `Which decks play ${c.name}?`,
          a: `${uses.slice(0, 4).map((u) => u.deck.name).join(", ")}${uses.length > 4 ? " and others" : ""}, among current top-finishing decks.`,
        }
      : null,
  ].filter((x): x is { q: string; a: string } => x != null);

  return (
    <article className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 md:pt-12">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Cards", url: absoluteUrl("/cards") },
            { name: c.name, url: absoluteUrl(`/cards/${c.slug}`) },
          ]),
          faqPage(faq),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-[14px] text-ink-muted">
        <Link href="/cards" className="hover:text-ink">Cards</Link> <span aria-hidden="true">/</span> {c.name}
      </nav>

      <div className="grid gap-10 md:grid-cols-12">
        <div className="space-y-5 md:col-span-8 min-w-0">
          <h1 className="text-[clamp(2.25rem,6vw,3.75rem)] font-extrabold">Is {c.name} legal in Standard?</h1>
          <div className={`rounded-case border-2 p-5 sm:p-6 ${c.legal ? "border-ink bg-shelf" : "border-ink bg-ink text-shelf"}`}>
            <p className="text-[20px] leading-snug">
              <Tag tone={c.legal ? (c.rotatingAt ? "alert" : "plain") : "plain"} className="mr-2 align-[3px]">
                {c.legal ? (c.rotatingAt ? "Legal, rotating soon" : "Legal in Standard") : "Not legal"}
              </Tag>
              {answer.replace(/^(Yes|No)\. /, "")}
            </p>
            <p className={`mt-3 text-[13px] ${c.legal ? "text-ink-muted" : "text-trim"}`}>
              Checked {checked}. Legal marks: {format.legalMarks.join(", ")}. Confirm against the official Play! Pokémon legal card list before an event.
            </p>
          </div>
        </div>
        <div className="flex justify-center md:col-span-4 md:justify-end">
          <div className="w-full max-w-[300px]">
            <CardTile slip={slipFor(c.name)} name={false} hiRes priority state={c.legal ? "neutral" : "rotated"} price={c.cheapest?.price ?? null} />
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-12">
        <section className="md:col-span-7 min-w-0" aria-labelledby="prints">
          <h2 id="prints" className="mb-4 text-[28px] font-extrabold">Prints, cheapest legal first</h2>
          <div className="overflow-x-auto rounded-case border border-trim bg-shelf">
            <table className="num w-full min-w-[480px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className="px-4 py-3">Set</th>
                  <th scope="col" className="px-4 py-3">Mark</th>
                  <th scope="col" className="px-4 py-3">Standard</th>
                  <th scope="col" className="px-4 py-3 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {[...c.prints]
                  .sort((a, b) => Number(b.legal) - Number(a.legal) || (a.price ?? 999) - (b.price ?? 999))
                  .map((p) => (
                    <tr key={p.id} className={`border-b border-rule ${p.legal ? "" : "text-ink-muted"}`}>
                      <td className="px-4 py-2.5">
                        {p.setName} <span className="text-ink-muted">· {p.setCode} {p.number}</span>
                      </td>
                      <td className="px-4 py-2.5">{p.regulationMark ?? "—"}</td>
                      <td className="px-4 py-2.5">
                        {p.legal ? (p.via === "reprint" ? "Yes, via reprint" : p.via === "new-set" ? "Yes, new set" : "Yes") : "No"}
                      </td>
                      <td className="px-4 py-2.5 text-right">{money(p.price)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[13px] text-ink-muted">
            Scarlet & Violet and Mega Evolution era prints. Older prints of the same card are legal too when the effect matches.
          </p>
        </section>

        <aside className="space-y-4 md:col-span-5 min-w-0" aria-labelledby="decks-using">
          <h2 id="decks-using" className="text-[28px] font-extrabold">Decks that play it</h2>
          {uses.length ? (
            <ul className="divide-y divide-rule border-y border-rule">
              {uses.slice(0, 8).map(({ deck, entry }) => (
                <li key={deck.slug}>
                  <Link href={`/plan?deck=${deck.slug}`} className="group flex min-h-14 items-center justify-between gap-3 py-2 text-ink no-underline">
                    <span className="flex flex-col">
                      <span className="font-bold group-hover:underline group-hover:decoration-sticker group-hover:decoration-2">{deck.name}</span>
                      <span className="num text-[13px] text-ink-muted">
                        Plays {entry.count} · {(deck.metaShare * 100).toFixed(1)}% of top finishes
                      </span>
                    </span>
                    <span className="text-[14px] font-semibold text-ink-soft">Plan it</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-ink-soft">No current top-finishing deck plays it. It can still be a fine card for a fun deck.</p>
          )}
          {uses[0] ? (
            <Link href={`/plan?deck=${uses[0].deck.slug}`} className="btn btn-primary w-full">
              Plan {uses[0].deck.name} with what you own <ArrowRight />
            </Link>
          ) : null}
        </aside>
      </div>

      <section className="mt-14 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="mb-4 text-[28px] font-extrabold">Questions</h2>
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
