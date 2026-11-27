"use client";

import { useEffect, useState } from "react";

/**
 * The hero's changing word. All words sit in the same grid cell, so the
 * coloured box is always as wide as the longest one: it never jumps, never
 * misfits a short word, and never wraps on a phone. Holds still for people
 * who prefer reduced motion, and pauses in a hidden tab.
 */
const WORDS = [
  { w: "game night", bg: "var(--color-step-2)", fg: "var(--color-ink)" },
  { w: "maths time", bg: "var(--color-step-5)", fg: "#fff" },
  { w: "story time", bg: "var(--color-step-3)", fg: "#fff" },
  { w: "family time", bg: "var(--color-step-4)", fg: "var(--color-ink)" },
  { w: "Saturday fun", bg: "var(--color-step-1)", fg: "var(--color-ink)" },
];

export function RotatingWord() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % WORDS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  const cur = WORDS[i];
  return (
    <span className="inline-block">
      <span className="sr-only">game night, maths time, story time and family time</span>
      <span
        aria-hidden="true"
        className="inline-grid -rotate-1 rounded-[0.22em] px-[0.28em] pt-[0.02em] pb-[0.08em] whitespace-nowrap shadow-[var(--shadow-sticker)] transition-colors duration-500"
        style={{ background: cur.bg, color: cur.fg }}
      >
        {WORDS.map((w, n) => (
          <span
            key={w.w}
            className={`col-start-1 row-start-1 text-center ${n === i ? "word-in" : "invisible"}`}
          >
            {w.w}
          </span>
        ))}
      </span>
    </span>
  );
}
