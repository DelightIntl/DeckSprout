import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HUBS, getHub, type Activity } from "@/lib/hubs";
import { getGuide } from "@/lib/guides";
import { site } from "@/lib/site";
import { CardFan } from "@/components/site/CardFan";
import { PromptDeck } from "@/components/site/PromptDeck";
import { Checklist } from "@/components/site/Checklist";
import { GamePicker } from "@/components/site/GamePicker";
import { Videos } from "@/components/site/Video";
import { AppDownload } from "@/components/site/AppDownload";
import { Sprout } from "@/components/site/Brand";
import { OfficialLink } from "@/components/site/OfficialLink";

export const dynamicParams = false;

export function generateStaticParams() {
  return HUBS.map((h) => ({ hub: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ hub: string }> }): Promise<Metadata> {
  const { hub } = await params;
  const h = getHub(hub);
  if (!h) return {};
  return {
    title: h.seoTitle,
    description: h.description,
    alternates: { canonical: `${site.url}/${h.slug}` },
    openGraph: { title: h.seoTitle, description: h.description, url: `${site.url}/${h.slug}` },
  };
}

const anchor = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");

export default async function HubPage({ params }: { params: Promise<{ hub: string }> }) {
  const { hub } = await params;
  const h = getHub(hub);
  if (!h) notFound();

  const guides = h.guides.map((s) => getGuide(s)).filter((g): g is NonNullable<typeof g> => Boolean(g));
  const others = HUBS.filter((o) => o.slug !== h.slug);

  return (
    <>
      {/* Header */}
      <header style={{ background: h.soft }}>
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:py-10 lg:px-8">
          <div className="min-w-0">
            <span
              className="inline-block -rotate-1 rounded-[10px] px-3 py-1 text-[1rem] font-semibold wd-condensed shadow-[var(--shadow-sticker)]"
              style={{ background: h.bg, color: h.fg }}
            >
              {h.word}
            </span>
            <h1 className="mt-4 max-w-[16ch] text-[clamp(2.2rem,6vw,3.8rem)] leading-[1.02] font-semibold">{h.title}</h1>
            <p className="mt-4 max-w-[52ch] text-[1.1rem] leading-relaxed text-ink-soft">{h.intro}</p>
            <ul className="mt-5 flex flex-wrap gap-2 text-[0.85rem] font-semibold">
              {h.chips.map((c) => (
                <li key={c} className="rounded-full bg-surface px-3 py-1.5 text-ink">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-[340px]">
            <CardFan cards={h.hero} size="lg" />
            {/* Sprout waits beside the fan, at the size of one of the cards. */}
            <Sprout pose="idle" width="29%" className="pointer-events-none absolute bottom-[-4%] left-[-8%] max-w-[117px] drop-shadow-[0_10px_16px_rgb(43_45_37_/_0.16)]" />
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-8 sm:px-6 md:gap-8 md:pt-10 lg:px-8">
        {/* The interactive centrepiece */}
        {h.levels ? <PromptDeck title={h.deckTitle ?? "Try these"} levels={h.levels} accent={h.bg} soft={h.soft} /> : null}
        {h.picker ? <GamePicker games={h.activities} accent={h.bg} /> : null}
        {h.checklist ? <Checklist id={h.slug} title={h.checklist.title} items={h.checklist.items} accent={h.bg} /> : null}

        {/* Activities */}
        <section>
          <h2 className="text-[clamp(1.8rem,4vw,2.4rem)] leading-tight font-semibold">
            {h.picker ? "The games" : "Try these together"}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {h.activities.map((a) => (
              <ActivityCard key={a.name} a={a} accent={h.bg} soft={h.soft} />
            ))}
          </div>
        </section>

        {h.videos?.length ? (
          <div className="-my-6">
            <Videos keys={h.videos.join(",")} />
          </div>
        ) : null}

        {/* Guides */}
        {guides.length ? (
          <section>
            <h2 className="text-[clamp(1.8rem,4vw,2.4rem)] leading-tight font-semibold">Read more</h2>
            <ul className="mt-5 grid gap-3 md:grid-cols-3">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="flex h-full flex-col rounded-[22px] bg-surface p-5 shadow-[var(--shadow-card)] ring-1 ring-ink/5 transition-shadow hover:ring-ink/15"
                  >
                    <span className="text-[1.15rem] leading-snug font-semibold text-ink">{g.question}</span>
                    <span className="mt-2 line-clamp-3 text-[0.95rem] leading-snug text-ink-soft">{g.description}</span>
                    <span className="mt-auto pt-3 text-sm font-semibold text-ink">{g.readingMinutes} min read →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Official */}
        {h.resources.length ? (
          <section className="rounded-[28px] bg-ink p-5 text-surface sm:p-7">
            <h2 className="text-[1.6rem] leading-tight font-semibold sm:text-[1.9rem]">From The Pokémon Company</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {h.resources.map((r) => (
                <li key={r.href}>
                  <OfficialLink href={r.href} className="flex h-full flex-col rounded-[20px] bg-[#363930] p-4 transition-colors hover:bg-[#3e4237]">
                    <span className="flex items-center gap-1.5 font-semibold text-sticker-mid">
                      {r.label}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                        <path d="M7 17 17 7M9 7h8v8" />
                      </svg>
                    </span>
                    <span className="mt-1 text-[0.95rem] leading-snug text-[#d9d3c8]">{r.note}</span>
                  </OfficialLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Get the app */}
        <AppDownload compact title="More ideas like this, in the family app" />

        {/* Other hubs */}
        <nav aria-label="More moments">
          <h2 className="text-[1.5rem] leading-tight font-semibold">More things to do together</h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/${o.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full px-4 font-semibold text-ink transition-[filter] hover:brightness-95"
                  style={{ background: o.soft }}
                >
                  {o.word}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

function ActivityCard({ a, accent, soft }: { a: Activity; accent: string; soft: string }) {
  return (
    <article id={anchor(a.name)} className="scroll-mt-24 overflow-hidden rounded-[24px] bg-surface shadow-[var(--shadow-card)] ring-1 ring-ink/5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-5">
        <h3 className="text-[1.35rem] leading-tight font-semibold text-ink">{a.name}</h3>
        <span
          className="rounded-full px-2.5 py-1 text-xs font-semibold"
          style={a.official ? { background: "var(--color-ink)", color: "#fff" } : { background: soft, color: "var(--color-ink-soft)" }}
        >
          {a.official ? "Official" : "House rules"}
        </span>
      </div>
      <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 px-5 text-[0.88rem]">
        <div className="flex gap-1"><dt className="text-ink-muted">Ages</dt><dd className="font-semibold text-ink">{a.ages}</dd></div>
        <div className="flex gap-1"><dt className="text-ink-muted">Time</dt><dd className="font-semibold text-ink">{a.time}</dd></div>
        <div className="flex gap-1"><dt className="text-ink-muted">Need</dt><dd className="font-semibold text-ink">{a.need}</dd></div>
      </dl>
      <ol className="mt-3 flex flex-col gap-2 px-5">
        {a.steps.map((s, n) => (
          <li key={s} className="flex gap-3 text-[0.98rem] leading-snug text-ink-soft">
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
              style={{ background: accent, color: accent.includes("step-3") || accent.includes("step-5") ? "#fff" : "var(--color-ink)" }}
            >
              {n + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
      {a.teaches ? (
        <p className="mx-5 mt-4 mb-5 rounded-2xl px-3.5 py-2.5 text-[0.92rem] text-ink" style={{ background: soft }}>
          <b>Teaches:</b> {a.teaches}
        </p>
      ) : (
        <div className="h-5" />
      )}
    </article>
  );
}
