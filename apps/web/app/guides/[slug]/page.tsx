import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import { guideComponents } from "@/components/GuideBlocks";
import { JsonLd, breadcrumbs, faqPage } from "@/components/JsonLd";
import { CardTile } from "@/components/CardTile";
import { Tag } from "@/components/Tag";
import { getDeck, slipFor } from "@deck60/catalog";
import { GuideCard } from "@/components/GuideCard";
import { getGuide, listGuides } from "@/lib/guides";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return listGuides().map((g) => ({ slug: g.slug }));
}

type P = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return {
    title: g.meta.title,
    description: g.meta.description,
    alternates: { canonical: `/guides/${g.meta.slug}` },
    openGraph: { type: "article", publishedTime: g.meta.published, modifiedTime: g.meta.updated },
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function GuidePage({ params }: { params: P }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const { default: Content } = await evaluate(g.body, { ...runtime, baseUrl: import.meta.url });
  const url = absoluteUrl(`/guides/${g.meta.slug}`);
  const deck = g.meta.deck ? getDeck(g.meta.deck) : null;
  const all = listGuides().filter((x) => x.slug !== g.meta.slug);
  const related = [
    ...all.filter((x) => (g.meta.deck && x.deck === g.meta.deck) || (g.meta.audience && x.audience === g.meta.audience)),
    ...all.filter((x) => x.tags[0] && x.tags[0] === g.meta.tags[0]),
    ...all,
  ]
    .filter((x, i, arr) => arr.findIndex((y) => y.slug === x.slug) === i)
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 md:pt-12">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.meta.title,
            description: g.meta.description,
            datePublished: g.meta.published,
            dateModified: g.meta.updated,
            author: { "@type": "Organization", name: g.meta.author },
            publisher: { "@type": "Organization", name: siteConfig.name },
            mainEntityOfPage: url,
            ...(g.meta.references.length ? { citation: g.meta.references.map((r) => ({ "@type": "CreativeWork", name: r.title, url: r.url })) } : {}),
          },
          breadcrumbs([
            { name: "Guides", url: absoluteUrl("/guides") },
            { name: g.meta.title, url },
          ]),
          ...(g.meta.faq.length ? [faqPage(g.meta.faq)] : []),
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-4 text-[14px] text-ink-muted">
        <Link href="/guides" className="hover:text-ink">Guides</Link>
      </nav>
      <div className="grid items-start gap-10 md:grid-cols-12">
      <header className="space-y-4 md:col-span-8">
        <h1 className="text-[clamp(2.25rem,6vw,3.75rem)] font-extrabold">{g.meta.title}</h1>
        <p className="rounded-[16px] bg-shelf p-5 text-[19px] leading-snug text-ink ring-1 ring-trim">
          <Tag className="mr-2 align-[3px]">Short answer</Tag>
          {g.meta.answer}
        </p>
        <p className="text-[14px] text-ink-muted">
          By {g.meta.author} · updated {fmt(g.meta.updated)}
          {g.meta.references.length ? (
            <>
              {" · "}
              <a href="#sources" className="underline decoration-trim-dark underline-offset-4">
                {g.meta.references.length} sources
              </a>
            </>
          ) : null}
        </p>
        {deck ? (
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-bold">
            <Link href={`/decks/${deck.slug}`} className="text-ink underline decoration-trim-dark decoration-2 underline-offset-4">
              {deck.name}: list, costs and game plan
            </Link>
            <Link href={`/plan?deck=${deck.slug}`} className="text-ink-soft underline decoration-trim decoration-2 underline-offset-4 hover:text-ink">
              Plan it with your cards
            </Link>
          </p>
        ) : null}
      </header>
      {g.meta.cover ? (
        <div className="hidden md:col-span-3 md:col-start-10 md:block">
          <CardTile slip={slipFor(g.meta.cover)} name={false} hiRes priority />
        </div>
      ) : null}
      </div>
      <div className="prose-guide mt-10">
        <Content components={guideComponents} />
      </div>
      {g.meta.faq.length ? (
        <section className="mt-14 max-w-3xl" aria-labelledby="faq">
          <h2 id="faq" className="mb-4 text-[28px] font-extrabold">Questions people ask</h2>
          <dl className="divide-y divide-rule border-y border-rule">
            {g.meta.faq.map((f) => (
              <div key={f.q} className="py-4">
                <dt className="text-[18px] font-bold">{f.q}</dt>
                <dd className="mt-1 text-ink-soft">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      {g.meta.references.length ? (
        <section id="sources" className="mt-14 max-w-3xl scroll-mt-24" aria-labelledby="sources-h">
          <h2 id="sources-h" className="mb-3 text-[22px] font-extrabold">Sources</h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-[15px] text-ink-soft">
            {g.meta.references.map((r) => (
              <li key={r.url}>
                <a href={r.url} rel="noopener nofollow" target="_blank" className="text-ink underline decoration-trim-dark underline-offset-4 hover:decoration-ink">
                  {r.title}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[13px] text-ink-muted">
            Results and percentages are as reported by these sources on the date above. Check the official Play! Pokémon results before relying on them.
          </p>
        </section>
      ) : null}
      {related.length ? (
        <section className="mt-16" aria-labelledby="related">
          <h2 id="related" className="mb-6 text-[22px] font-extrabold">Keep reading</h2>
          <ul className="grid gap-x-10 gap-y-10 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <GuideCard guide={r} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
