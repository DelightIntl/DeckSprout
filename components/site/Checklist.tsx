"use client";

import { useEffect, useState } from "react";

/** A tick-off list that remembers its ticks on this device. */
export function Checklist({ id, title, items, accent }: { id: string; title: string; items: string[]; accent: string }) {
  const key = `ds.check.${id}`;
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      if (Array.isArray(saved) && saved.length === items.length) setDone(saved);
    } catch {}
  }, [key, items.length]);

  const toggle = (n: number) =>
    setDone((cur) => {
      const next = cur.map((v, i) => (i === n ? !v : v));
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {}
      return next;
    });

  const count = done.filter(Boolean).length;
  const all = count === items.length;

  return (
    <section className="rounded-[28px] bg-surface p-5 shadow-[var(--shadow-card)] ring-1 ring-ink/5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[1.5rem] leading-tight font-semibold text-ink sm:text-[1.75rem]">{title}</h2>
        <span className="tnum text-sm font-semibold text-ink-soft">
          {count} of {items.length}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-sunk" aria-hidden="true">
        <span className="block h-full rounded-full transition-[width] duration-500" style={{ width: `${(count / items.length) * 100}%`, background: accent }} />
      </div>
      <ul className="mt-4 flex flex-col gap-2">
        {items.map((t, n) => (
          <li key={t}>
            <label className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl px-3.5 py-2.5 transition-colors ${done[n] ? "bg-sage-soft" : "bg-ground hover:bg-ground-deep"}`}>
              <input type="checkbox" checked={done[n]} onChange={() => toggle(n)} className="peer sr-only" />
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ink ${done[n] ? "border-ink bg-ink text-surface" : "border-rule-strong bg-surface"}`}
              >
                {done[n] ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" aria-hidden="true">
                    <path d="M4 13l5 5L20 6" />
                  </svg>
                ) : null}
              </span>
              <span className={`text-[1rem] leading-snug ${done[n] ? "text-ink-muted line-through" : "text-ink"}`}>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      {all ? <p className="step-in mt-4 rounded-2xl bg-sticker-soft px-4 py-3 font-semibold text-ink">All set. Have a brilliant time!</p> : null}
    </section>
  );
}
