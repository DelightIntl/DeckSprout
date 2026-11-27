import type { Metadata } from "next";
import Link from "next/link";
import { guidesByCluster, isLive, SHOW_SCHEDULED, CLUSTERS } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides for parents",
  description:
    "Free, plain-English guides for parents whose kids collect Pokémon cards: fakes, schoolyard trades, what to stop buying, and how to play together.",
};

export default function GuidesIndex() {
  const clusters = guidesByCluster();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display max-w-[26ch] text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        Guides for the person paying
      </h1>
      <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
        Written for a parent who doesn&rsquo;t play the game and has no plans to start. Each one
        answers in the first two sentences, then explains why.
      </p>

      {clusters.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-rule-strong p-8 text-ink-soft">
          The first guides are being written now.
        </p>
      ) : (
        <div className="mt-14 flex flex-col gap-16">
          {clusters.map(({ id, guides }) => (
            <section key={id}>
              <h2 className="font-display text-2xl leading-snug font-semibold">
                {CLUSTERS[id].label}
              </h2>
              <p className="mt-2 max-w-[58ch] text-ink-soft">{CLUSTERS[id].blurb}</p>

              <ul className="mt-6 flex flex-col">
                {guides.map((g) => (
                  <li key={g.slug} className="border-t border-rule last:border-b">
                    <Link
                      href={`/guides/${g.slug}`}
                      className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-4 transition-colors hover:bg-surface-warm"
                    >
                      <span className="font-display min-w-0 flex-[999_1_280px] text-lg leading-snug font-semibold">
                        {g.question}
                      </span>
                      <span className="min-w-0 flex-[1_1_200px] text-sm leading-relaxed text-ink-soft">
                        {g.description}
                      </span>
                      <span className="tnum shrink-0 text-xs font-semibold text-ink-muted">
                        {SHOW_SCHEDULED && !isLive(g)
                          ? `scheduled ${g.publish}`
                          : `${g.readingMinutes} min`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
