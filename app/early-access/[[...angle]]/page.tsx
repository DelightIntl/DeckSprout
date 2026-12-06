import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { AdPixels } from "@/components/site/AdPixels";
import { Sprout, SproutHead } from "@/components/site/Brand";
import { DevicePair } from "@/components/site/Device";
import { EarlyAccessForm } from "@/components/site/EarlyAccessForm";
import { EarlyAccessTracker } from "@/components/site/EarlyAccessTracker";
import { ANGLE_COPY, FAMILY_ADDS, FREE_FOR_PARENTS, PRICES, angleFrom, priceFrom } from "@/lib/earlyAccess";
import { site } from "@/lib/site";

/*
 * Where the ads land. Not in the sitemap and not indexed: it exists for paid traffic, and
 * the guides are what search should find. See lib/earlyAccess.ts for the angles and prices.
 */

export const metadata: Metadata = {
  title: "Early access: DeckSprout for families",
  description: "Free for parents: the DeckSprout parent hub and budget planner. DeckSprout Family adds a profile for each child, with wishlists, points goals, quests and the Collector Academy.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/early-access" },
};

const NEVER = [
  "No ads, chat or strangers in the app",
  "Nothing is bought inside the app, ever",
  "No child accounts or logins, and no child’s name asked here",
  "Safety and trading help are always free",
];

function Tick({ color = "var(--color-step-4)" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0">
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

export default async function EarlyAccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ angle?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { angle: parts } = await params;
  if (parts && (parts.length > 1 || !["family", "budget", "learn"].includes(parts[0]))) notFound();
  const angle = angleFrom(parts?.[0]);
  const sp = await searchParams;
  const price = priceFrom(typeof sp.p === "string" ? sp.p : undefined);
  const c = ANGLE_COPY[angle];
  const p = PRICES[price];

  return (
    <>
      <AdPixels />
      <EarlyAccessTracker angle={angle} price={price} />

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="pattern-stars relative overflow-hidden bg-gradient-to-b from-sticker-soft/70 to-ground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-8 pb-12 sm:px-6 md:pt-12 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pt-14">
          <div className="min-w-0 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-surface/85 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-sticker-deep ring-1 ring-rule">
              Coming soon · early access open
            </span>
            <p className="mt-4 text-sm font-bold text-ink-soft">{c.eyebrow}</p>
            <h1 className="mt-2 text-[clamp(2.3rem,6.6vw,4.2rem)] leading-[1.02] font-semibold">{c.headline}</h1>
            <p className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-ink-soft sm:text-lg lg:mx-0">{c.sub}</p>
            <ul className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
              {c.points.map((pt) => (
                <li key={pt} className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 text-sm font-bold ring-1 ring-rule">
                  <Tick color="var(--color-sticker-deep)" />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a href="#join" data-early-cta="hero" className="btn btn-primary btn-lg w-full sm:w-auto">
                Get free early access
              </a>
              <a href="#pricing" data-early-cta="hero-pricing" className="btn btn-ghost btn-lg w-full sm:w-auto">
                What&rsquo;s free, what&rsquo;s Family
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-muted">Free for parents. Family adds your children, from {p.monthly} a month.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[600px]">
            <span aria-hidden="true" className="absolute inset-[10%] rounded-full bg-step-3/20 blur-3xl" />
            <DevicePair priority tablet={c.shots.tablet} phone={c.shots.phone} />
            <Sprout pose="wave" width="18%" priority className="pointer-events-none absolute bottom-[-1%] left-[-1%] z-[2] max-w-[120px] drop-shadow-[0_10px_16px_rgb(43_45_37_/_0.16)]" />
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="max-w-[20ch] text-[clamp(1.9rem,4.4vw,2.9rem)] leading-[1] font-semibold">How it works</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {c.how.map((h, i) => (
            <li key={h.title} className="panel p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sticker text-lg font-bold">{i + 1}</span>
              <span className="mt-4 block text-[1.35rem] leading-[1.1] font-semibold wd-condensed">{h.title}</span>
              <span className="mt-2 block leading-relaxed text-ink-soft">{h.body}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Free vs Family ─────────────────────────────────── */}
      <section id="pricing" className="scroll-mt-20 bg-sage-soft">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-center text-[clamp(1.9rem,4.4vw,2.9rem)] leading-[1] font-semibold">Free for parents. Family for the whole house.</h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-center text-[1.05rem] leading-relaxed text-ink-soft">
            Everything a parent needs to understand and plan the hobby is free, for good. Profiles for your children come with Family.
          </p>
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="flex flex-col rounded-[24px] bg-surface p-6 ring-1 ring-rule sm:p-7">
              <span className="text-lg font-semibold wd-condensed">The parent hub</span>
              <span className="mt-1 text-[2.4rem] leading-none font-semibold wd-condensed">Free</span>
              <span className="mt-1 text-sm text-ink-muted">For every parent, always</span>
              <ul className="mt-5 space-y-3">
                {FREE_FOR_PARENTS.map((f) => (
                  <li key={f.title} className="flex gap-2 leading-snug">
                    <Tick />
                    <span>
                      <span className="font-bold">{f.title}</span>
                      <span className="block text-[0.95rem] text-ink-soft">{f.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col rounded-[24px] bg-surface p-6 shadow-[var(--shadow-card)] ring-2 ring-sticker sm:p-7">
              <span className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-lg font-semibold wd-condensed">
                  <SproutHead mood="love" size={37} />
                  DeckSprout Family
                </span>
                <span className="sticker rounded-full px-3 py-1 text-xs">Every child</span>
              </span>
              <span className="mt-1 text-[2.4rem] leading-none font-semibold wd-condensed">
                {p.monthly}
                <span className="text-base font-bold text-ink-muted"> / month</span>
              </span>
              <span className="mt-1 text-sm text-ink-muted">
                or {p.yearly} a year, {p.yearlyNote}. Everything in the free hub, plus:
              </span>
              <ul className="mt-5 space-y-3">
                {FAMILY_ADDS.map((f) => (
                  <li key={f.title} className="flex gap-2 leading-snug">
                    <Tick color="var(--color-sticker-deep)" />
                    <span>
                      <span className="font-bold">{f.title}</span>
                      <span className="block text-[0.95rem] text-ink-soft">{f.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <span className="mt-5 rounded-[14px] bg-sage-soft px-3 py-2 text-sm leading-relaxed text-ink-soft">
                One price however many children you have. Collection apps charge per collector.
              </span>
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="#join" data-early-cta="pricing" className="btn btn-primary btn-lg">
              Get free early access
            </a>
            <p className="mt-3 text-sm text-ink-muted">Nothing to pay today. Prices in US dollars, planned for launch.</p>
          </div>
        </div>
      </section>

      {/* ── Trust ──────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <h2 className="max-w-[14ch] text-[clamp(1.9rem,4.4vw,2.9rem)] leading-[1] font-semibold">Made for parents first</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {NEVER.map((n) => (
              <li key={n} className="flex gap-3 rounded-2xl bg-surface p-4 ring-1 ring-rule">
                <Tick color="var(--color-sticker-deep)" />
                <span className="leading-snug">{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── The form ───────────────────────────────────────── */}
      <section id="join" className="scroll-mt-16 px-4 pb-14 sm:px-6 lg:px-8">
        <div className="panel mx-auto max-w-3xl p-6 sm:p-10">
          <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.14em] text-sticker-deep">Free early access · a few quick taps</p>
          <EarlyAccessForm angle={angle} price={price} />
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 pb-6 text-center sm:px-6">
        <p className="text-sm leading-relaxed text-ink-muted">
          DeckSprout is in development and not yet in the App Store. Screens show the app as it is being built. Want something today?{" "}
          <Link href="/guides" className="font-bold text-ink underline underline-offset-4">
            The parent guides
          </Link>{" "}
          are free and need no app.
        </p>
        <p className="mt-4 text-xs leading-relaxed text-ink-muted">{site.disclaimer}</p>
      </div>
    </>
  );
}
