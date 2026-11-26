import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import { guideComponents } from "@/components/GuideBlocks";
import { JsonLd, breadcrumbs, faqPage } from "@/components/JsonLd";
import { CardTile } from "@/components/CardTile";
import { Tag } from "@/components/Tag";
import { slipFor } from "@deck60/catalog";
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
        </p>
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
    </article>
  );
}
