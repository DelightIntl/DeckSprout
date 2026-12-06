import type { ReactNode } from "react";
import { OfficialLink } from "./OfficialLink";

/**
 * The building blocks a guide is written in. Each one turns a paragraph a
 * parent would skim into something they can act on at the table:
 * a moment to try together, a numbered step, an official product, a game card.
 */

function Spark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
    </svg>
  );
}

/** "Try this together": the shared moment a guide is really about. */
export function Callout({ title, body }: { title: string; body: string; source?: string; feature?: string }) {
  return (
    <aside className="not-prose my-10 rounded-[20px] bg-ink p-5 text-surface sm:p-6">
      <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-sticker-mid">
        <Spark />
        Try this together
      </p>
      <p className="mt-2 text-xl leading-tight font-semibold wd-condensed sm:text-2xl">{title}</p>
      <p className="mt-2 leading-relaxed text-[#e9e4dc]">{body}</p>
    </aside>
  );
}

/** A numbered step. Use several in a row for a sequence. */
export function Step({ n, title, children }: { n: string | number; title: string; children?: ReactNode }) {
  return (
    <div className="not-prose my-4 flex gap-4">
      <span className="sticker h-9 w-9 shrink-0 rounded-full text-lg">{n}</span>
      <div className="min-w-0 pt-1">
        <p className="text-lg leading-snug font-semibold text-ink">{title}</p>
        {children ? <div className="mt-1 leading-relaxed text-ink-soft [&_strong]:text-ink">{children}</div> : null}
      </div>
    </div>
  );
}

const LEVEL_TONE: Record<string, { bg: string; fg: string; soft: string }> = {
  first: { bg: "var(--color-step-1)", fg: "var(--color-ink)", soft: "var(--color-step-1-soft)" },
  "1": { bg: "var(--color-step-4)", fg: "var(--color-ink)", soft: "var(--color-step-4-soft)" },
  "2": { bg: "var(--color-step-3)", fg: "#fff", soft: "var(--color-step-3-soft)" },
  "3": { bg: "var(--color-step-6)", fg: "var(--color-ink)", soft: "var(--color-step-6-soft)" },
  any: { bg: "var(--color-step-5)", fg: "#fff", soft: "var(--color-step-5-soft)" },
};

/** An official product, with its box, who it suits, what's inside, and a link to pokemon.com. */
export function Official({
  name,
  href,
  level,
  tone = "1",
  image,
  who,
  inside,
  children,
}: {
  name: string;
  href: string;
  level?: string;
  /** first | 1 | 2 | 3 | any — picks the colour. */
  tone?: string;
  /** Path under /public, e.g. /products/battle-academy.png */
  image?: string;
  who?: string;
  inside?: string;
  children?: ReactNode;
}) {
  const t = LEVEL_TONE[tone] ?? LEVEL_TONE["1"];
  return (
    <div className="not-prose my-6 overflow-hidden rounded-[24px] bg-surface shadow-[var(--shadow-card)] ring-1 ring-ink/5">
      <div className="grid sm:grid-cols-[200px_1fr]">
        {image ? (
          <div className="flex items-center justify-center p-5 sm:p-4" style={{ background: t.soft }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- official packshot */}
            <img src={image} alt={`${name} box`} width={330} height={330} loading="lazy" className="h-44 w-auto object-contain drop-shadow-[0_10px_14px_rgb(43_45_37_/_0.22)] sm:h-48" />
          </div>
        ) : null}
        <div className="p-5 sm:p-6">
          {level ? (
            <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold" style={{ background: t.bg, color: t.fg }}>
              {level}
            </span>
          ) : null}
          <p className="mt-2.5 text-[1.55rem] leading-[1.1] font-semibold text-ink wd-condensed">{name}</p>
          <dl className="mt-3 flex flex-col gap-2.5 text-[0.98rem] leading-snug">
            {who ? (
              <div className="flex gap-2.5">
                <dt className="sr-only">Best for</dt>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-sage)" strokeWidth="2.2" className="mt-0.5 shrink-0" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" /></svg>
                <dd className="text-ink"><strong className="font-semibold">Best for:</strong> {who}</dd>
              </div>
            ) : null}
            {inside ? (
              <div className="flex gap-2.5">
                <dt className="sr-only">In the box</dt>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-sage)" strokeWidth="2.2" className="mt-0.5 shrink-0" aria-hidden="true"><path d="M3 7l9-4 9 4-9 4-9-4Z" /><path d="M3 7v10l9 4 9-4V7" /></svg>
                <dd className="text-ink"><strong className="font-semibold">In the box:</strong> {inside}</dd>
              </div>
            ) : null}
          </dl>
          {children ? <div className="mt-3 leading-relaxed text-ink-soft [&_strong]:text-ink">{children}</div> : null}
          <OfficialLink href={href} className="btn btn-ghost mt-4 min-h-11 px-4 text-[0.92rem]">
            See it on pokemon.com
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </OfficialLink>
        </div>
      </div>
    </div>
  );
}

/** A family game, at a glance: who, how long, what you need. */
export function Game({
  name,
  ages,
  players,
  time,
  need,
  official = false,
  children,
}: {
  name: string;
  ages: string;
  players: string;
  time: string;
  need: string;
  official?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="not-prose panel my-6 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-surface-warm px-5 py-4">
        <h3 className="text-2xl leading-none font-semibold text-ink wd-condensed">{name}</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            official ? "bg-ink text-surface" : "bg-sage-soft text-ink-soft"
          }`}
        >
          {official ? "Official rules" : "House rules"}
        </span>
      </div>
      <dl className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-4">
        {[
          ["Ages", ages],
          ["Players", players],
          ["Time", time],
          ["You need", need],
        ].map(([k, v]) => (
          <div key={k} className="bg-surface px-4 py-3">
            <dt className="text-xs font-semibold text-ink-muted">{k}</dt>
            <dd className="mt-0.5 text-[0.95rem] leading-snug font-semibold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {children ? (
        <div className="px-5 py-4 leading-relaxed text-ink-soft [&_li+li]:mt-1.5 [&_li::marker]:font-semibold [&_li::marker]:text-sticker-deep [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-2 [&_p+ol]:mt-2 [&_ol+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-ink">
          {children}
        </div>
      ) : null}
    </section>
  );
}

/** A short highlighted note: the one fact to remember. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-6 flex gap-3 rounded-2xl border-2 border-sticker bg-sticker-soft p-4 leading-relaxed text-ink">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-sticker-deep)" strokeWidth="2.4" className="mt-0.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5M12 16.5v.5" />
      </svg>
      <div className="[&_strong]:font-semibold">{children}</div>
    </div>
  );
}
