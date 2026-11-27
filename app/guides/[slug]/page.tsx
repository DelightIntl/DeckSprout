import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Callout } from "@/components/site/Callout";
import { CardRow } from "@/components/site/CardRow";
import { ReadTracker } from "@/components/site/ReadTracker";
import { Waitlist } from "@/components/site/Waitlist";
import { allGuides, getGuide, CLUSTERS } from "@/lib/guides";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return allGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `${site.url}/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `${site.url}/guides/${guide.slug}`,
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = allGuides()
    .filter((g) => g.cluster === guide.cluster && g.slug !== guide.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    dateModified: guide.updated || undefined,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/guides/${guide.slug}`,
  };

  return (
    <article className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadTracker slug={guide.slug} cluster={guide.cluster} />

      <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
        <Link href="/guides" className="font-semibold hover:text-ink">Guides</Link>
        <span aria-hidden="true">/</span>
        <span>{CLUSTERS[guide.cluster].label}</span>
      </nav>

      <h1 className="font-display mt-5 max-w-[30ch] text-[clamp(2rem,4.2vw,3rem)] leading-[1.1] font-semibold">
        {guide.question}
      </h1>

      <p className="tnum mt-5 text-sm font-semibold text-ink-muted">
        {guide.readingMinutes} min read
        {guide.updated ? ` · updated ${guide.updated}` : ""}
      </p>

      <div className="prose-sprout mt-10">
        <MDXRemote
          source={guide.body}
          components={{
            CardRow,
            Callout: (props: React.ComponentProps<typeof Callout>) => (
              <Callout {...props} source={guide.slug} />
            ),
          }}
        />
      </div>

      <div className="mt-16 max-w-[68ch]">
        <Waitlist source={`guide:${guide.slug}`} compact />
      </div>

      {related.length > 0 && (
        <section className="mt-16 max-w-[68ch] border-t border-rule pt-8">
          <h2 className="font-display text-xl font-semibold">More on this</h2>
          <ul className="mt-4 flex flex-col">
            {related.map((g) => (
              <li key={g.slug} className="border-t border-rule first:border-t-0">
                <Link href={`/guides/${g.slug}`} className="flex items-baseline gap-4 py-3">
                  <span className="min-w-0 flex-1 font-semibold">{g.question}</span>
                  <span className="tnum shrink-0 text-xs font-semibold text-ink-muted">
                    {g.readingMinutes} min
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-12 max-w-[68ch] text-xs leading-relaxed text-ink-muted">
        {site.disclaimer}
      </p>
    </article>
  );
}
