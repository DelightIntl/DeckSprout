"use client";

import { useState } from "react";
import type { PromptLevel } from "@/lib/hubs";
import { CardFan } from "./CardFan";
import { Rich } from "./Rich";

/** Questions or story starters, grouped by level, one at a time with a reveal. */
export function PromptDeck({ title, levels, accent, soft }: { title: string; levels: PromptLevel[]; accent: string; soft: string }) {
  const [lv, setLv] = useState(0);
  const [q, setQ] = useState(0);
  const [reveal, setReveal] = useState(false);
  const level = levels[lv];
  const p = level.prompts[q % level.prompts.length];

  return (
    <section className="overflow-hidden rounded-[28px] shadow-[var(--shadow-card)]" style={{ background: soft }}>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
        <h2 className="text-[1.6rem] leading-tight font-semibold text-ink sm:text-[1.9rem]">{title}</h2>
        <span className="tnum text-sm font-bold text-ink-soft">
          {(q % level.prompts.length) + 1} of {level.prompts.length}
        </span>
      </div>

      {levels.length > 1 ? (
        <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-6 pb-1 sm:px-8 no-scrollbar" role="tablist" aria-label="Level">
          {levels.map((l, n) => (
            <button
              key={l.label}
              type="button"
              role="tab"
              aria-selected={n === lv}
              onClick={() => {
                setLv(n);
                setQ(0);
                setReveal(false);
              }}
              className="shrink-0 rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors"
              style={n === lv ? { background: accent, color: accent.includes("step-3") || accent.includes("step-5") ? "#fff" : "var(--color-ink)" } : { background: "var(--color-surface)", color: "var(--color-ink-soft)" }}
            >
              {l.label}
            </button>
          ))}
        </div>
      ) : null}

      <div key={`${lv}-${q}`} className="step-in grid items-center gap-5 p-5 sm:p-7 md:grid-cols-[0.9fr_1.1fr] md:gap-8">
        <div className="min-h-[170px] sm:min-h-[220px]">
          <CardFan cards={p.cards} />
        </div>
        <div className="rounded-[22px] bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6">
          <p className="text-[1.35rem] leading-tight font-semibold text-ink wd-condensed sm:text-[1.5rem]">{p.title}</p>
          <p className="mt-2 text-[1.02rem] leading-relaxed text-ink-soft sm:text-[1.08rem]">
            <Rich text={p.body} />
          </p>
          {p.answer && reveal ? (
            <p className="step-in mt-3 rounded-2xl bg-sticker-soft px-4 py-3 leading-relaxed text-ink">
              <Rich text={p.answer} />
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2.5">
            {p.answer && !reveal ? (
              <button type="button" onClick={() => setReveal(true)} className="btn btn-primary">
                Show the answer
              </button>
            ) : null}
            {level.prompts.length > 1 || levels.length > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setReveal(false);
                  if (q + 1 < level.prompts.length) setQ(q + 1);
                  else if (lv + 1 < levels.length) {
                    setLv(lv + 1);
                    setQ(0);
                  } else {
                    setLv(0);
                    setQ(0);
                  }
                }}
                className="btn btn-ghost"
              >
                Next one
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
