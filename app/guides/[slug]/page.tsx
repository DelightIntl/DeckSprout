import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { CardRow } from "@/components/site/CardRow";
import { Callout, Step, Official, Game, Note } from "@/components/site/GuideBlocks";
import { Videos } from "@/components/site/Video";
import { CardTour } from "@/components/site/CardTour";
import { BoxPicker } from "@/components/site/BoxPicker";
import { ReadTracker } from "@/components/site/ReadTracker";
import { AppDownload } from "@/components/site/AppDownload";
import { RealCard } from "@/components/site/RealCard";
import { allGuides, getGuide, guidesIn, neighbours, CLUSTERS } from "@/lib/guides";
import { STEP_LOOK } from "@/lib/steps";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return allGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `${site.url}/guides/${guide.slug}` },
    openGraph: { type: "article", title: guide.title, description: guide.description, url: `${site.url}/guides/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const c = CLUSTERS[guide.cluster];
  const look = STEP_LOOK[guide.cluster];
  const onPath = c.step > 0;
  const { prev, next } = neighbours(guide.slug);
  const siblings = guidesIn(guide.cluster);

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
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadTracker slug={guide.slug} cluster={guide.cluster} />

      {/* Header: the step's soft field */}
      <header style={{ background: look.soft }}>
        <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-8 pb-8 sm:px-6 md:grid-cols-[1fr_auto] md:items-end md:pt-10 md:pb-10 lg:px-8">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[0.9rem] font-semibold text-ink-soft">
              <Link href="/guides" className="hover:text-ink">The path</Link>
              <span aria-hidden="true">/</span>
              <Link href={`/guides#${guide.cluster}`} className="flex items-center gap-1.5 hover:text-ink">
                {onPath ? (
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold"
                    style={{ background: look.bg, color: look.fg }}
                  >
                    {c.step}
                  </span>
                ) : null}
                {c.title}
              </Link>
            </nav>
            <h1 className="mt-5 max-w-[22ch] text-[clamp(2.1rem,5.6vw,3.6rem)] leading-[1.02] font-semibold">
              {guide.question}
            </h1>
            <p className="mt-4 max-w-[58ch] text-[1.1rem] leading-relaxed text-ink-soft">{guide.description}</p>
            <ul className="tnum mt-5 flex flex-wrap gap-2 text-[0.85rem] font-semibold">
              <li className="rounded-full bg-surface px-3 py-1.5 text-ink">{guide.readingMinutes} min read</li>
              {guide.glance.map((g) => (
                <li key={g} className="rounded-full bg-surface px-3 py-1.5 text-ink">
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <RealCard id={look.card} className="mx-auto mt-2 w-[104px] rotate-[5deg] sm:w-[120px] md:mt-0 md:w-[150px]" priority />
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:px-8">
        <div className="min-w-0">
          <div className="prose-sprout">
            <MDXRemote source={guide.body} components={{ CardRow, Callout, Step, Official, Game, Note, Videos, CardTour, BoxPicker }} />
          </div>

          {/* Next along the path */}
          {onPath && (prev || next) ? (
            <nav aria-label="Along the path" className="mt-10 grid gap-3 sm:grid-cols-2">
              {prev ? (
                <Link href={`/guides/${prev.slug}`} className="panel group p-5 transition-shadow hover:shadow-[var(--shadow-card)]">
                  <span className="text-sm font-semibold text-ink-muted">← Previous</span>
                  <span className="mt-1 block text-[1.1rem] leading-snug font-semibold">{prev.question}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/guides/${next.slug}`}
                  className="group rounded-[20px] p-5 text-right ring-1 ring-transparent shadow-[var(--shadow-card)] transition-shadow hover:ring-ink/15"
                  style={{ background: STEP_LOOK[next.cluster].soft }}
                >
                  <span className="text-sm font-semibold text-ink-soft">Next on the path →</span>
                  <span className="mt-1 block text-[1.1rem] leading-snug font-semibold">{next.question}</span>
                </Link>
              ) : null}
            </nav>
          ) : null}

          <div className="mt-10">
            <AppDownload compact title="Keep this guide in your pocket" />
          </div>

          <p className="mt-8 max-w-[68ch] text-[0.8rem] leading-relaxed text-ink-muted">{site.disclaimer}</p>
        </div>

        {/* Side rail: this step's guides (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <p className="text-sm font-semibold text-ink-muted">{onPath ? `Step ${c.step}: ${c.title}` : c.title}</p>
            <ul className="mt-3 flex flex-col gap-1">
              {siblings.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    aria-current={g.slug === guide.slug ? "page" : undefined}
                    className={`block rounded-xl px-3 py-2 text-[0.95rem] leading-snug ${
                      g.slug === guide.slug ? "bg-surface font-semibold text-ink shadow-[var(--shadow-card)]" : "text-ink-soft hover:bg-surface"
                    }`}
                  >
                    {g.question}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/guides" className="mt-4 inline-block text-sm font-semibold text-ink underline decoration-sticker decoration-2 underline-offset-4">
              See the whole path
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
