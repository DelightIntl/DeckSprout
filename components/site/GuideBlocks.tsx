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
      <p className="flex items-center gap-2 text-[0.8rem] font-bold text-sticker-mid">
        <Spark />
        Try this together
      </p>
      <p className="mt-2 text-xl leading-tight font-extrabold wd-condensed sm:text-2xl">{title}</p>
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
        <p className="text-lg leading-snug font-bold text-ink">{title}</p>
        {children ? <div className="mt-1 leading-relaxed text-ink-soft [&_strong]:text-ink">{children}</div> : null}
      </div>
    </div>
  );
}

/** An official product or resource, linked to The Pokémon Company's own page. */
export function Official({
  name,
  href,
  level,
  who,
  inside,
  children,
}: {
  name: string;
  href: string;
  level?: string;
  who?: string;
  inside?: string;
  children?: ReactNode;
}) {
  return (
    <div className="not-prose panel my-5 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="text-xl leading-tight font-extrabold text-ink wd-condensed">{name}</p>
        {level ? (
          <span className="rounded-full bg-sticker-soft px-3 py-1 text-xs font-bold text-sticker-deep">{level}</span>
        ) : null}
      </div>
      <dl className="mt-3 grid gap-2 text-[0.95rem] sm:grid-cols-[7rem_1fr]">
        {who ? (
          <>
            <dt className="font-semibold text-ink-muted">Best for</dt>
            <dd className="text-ink">{who}</dd>
          </>
        ) : null}
        {inside ? (
          <>
            <dt className="font-semibold text-ink-muted">In the box</dt>
            <dd className="text-ink">{inside}</dd>
          </>
        ) : null}
      </dl>
      {children ? <div className="mt-3 leading-relaxed text-ink-soft">{children}</div> : null}
      <OfficialLink
        href={href}
        className="mt-4 inline-flex items-center gap-1.5 text-[0.95rem] font-bold text-ink underline decoration-sticker decoration-2 underline-offset-4 hover:decoration-sticker-deep"
      >
        See it on pokemon.com
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      </OfficialLink>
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
        <h3 className="text-2xl leading-none font-extrabold text-ink wd-condensed">{name}</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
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
            <dd className="mt-0.5 text-[0.95rem] leading-snug font-bold text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      {children ? (
        <div className="px-5 py-4 leading-relaxed text-ink-soft [&_li+li]:mt-1.5 [&_li::marker]:font-bold [&_li::marker]:text-sticker-deep [&_ol]:list-decimal [&_ol]:pl-5 [&_p+p]:mt-2 [&_p+ol]:mt-2 [&_ol+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-ink">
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
      <div className="[&_strong]:font-bold">{children}</div>
    </div>
  );
}
