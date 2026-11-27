"use client";

import { useState } from "react";
import type { PromptLevel } from "@/lib/hubs";
import { PeekStage } from "./PeekStage";
import { Rich } from "./Rich";

/** Questions or story starters, grouped by level, one at a time with a reveal. */
export function PromptDeck({ title, levels, soft }: { title: string; levels: PromptLevel[]; accent?: string; soft: string }) {
  const [lv, setLv] = useState(0);
  const [q, setQ] = useState(0);
  const [reveal, setReveal] = useState(false);
  const level = levels[lv];
  const p = level.prompts[q % level.prompts.length];
  const multi = level.prompts.length > 1 || levels.length > 1;

  const next = () => {
    setReveal(false);
    if (q + 1 < level.prompts.length) setQ(q + 1);
    else if (lv + 1 < levels.length) {
      setLv(lv + 1);
      setQ(0);
    } else {
      setLv(0);
      setQ(0);
    }
  };

  return (
    <section className="text-center">
      <h2 className="text-[clamp(1.8rem,4vw,2.4rem)] leading-tight font-semibold">{title}</h2>

      {levels.length > 1 ? (
        <div className="no-scrollbar -mx-4 mt-4 overflow-x-auto px-4 pb-1" role="tablist" aria-label="Level">
          <div className="mx-auto flex w-max gap-2">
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
                className="chip shrink-0 whitespace-nowrap"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mt-6">
        <PeekStage
          cards={p.cards}
          stageKey={`${lv}-${q}`}
          vs={p.cards.length === 2}
          footerBg={soft}
          minBody={240}
          footer={
            multi ? (
              <button
                type="button"
                onClick={next}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 font-display text-[0.98rem] font-semibold text-ink transition-colors hover:text-sticker-deep"
              >
                Next one
                <span aria-hidden="true">→</span>
              </button>
            ) : undefined
          }
        >
          <div key={`${lv}-${q}`} className="step-in">
            <span className="inline-block rounded-full px-3 py-1 text-[0.85rem] font-semibold text-ink wd-condensed" style={{ background: soft }}>
              {level.label} · {(q % level.prompts.length) + 1} of {level.prompts.length}
            </span>
            <p className="mt-2.5 text-[1.5rem] leading-tight font-semibold text-ink wd-condensed sm:text-[1.7rem]">{p.title}</p>
            <p className="mx-auto mt-2 max-w-[40ch] text-[1.05rem] leading-relaxed text-ink-soft sm:text-[1.1rem]">
              <Rich text={p.body} />
            </p>
            {p.answer && reveal ? (
              <p className="step-in mx-auto mt-3 max-w-[40ch] rounded-2xl bg-sticker-soft px-4 py-3 leading-relaxed text-ink">
                <Rich text={p.answer} />
              </p>
            ) : null}
            {p.answer && !reveal ? (
              <button type="button" onClick={() => setReveal(true)} className="btn btn-primary mt-4">
                Show the answer
              </button>
            ) : null}
          </div>
        </PeekStage>
      </div>
    </section>
  );
}
