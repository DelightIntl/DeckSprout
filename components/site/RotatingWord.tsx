"use client";

import { useEffect, useState } from "react";

/**
 * The hero's changing word. Every word is a real thing families do with the
 * cards; each has its own step colour. Pauses when the tab is hidden and
 * holds the first word for people who prefer reduced motion.
 */
const WORDS = [
  { w: "game night", bg: "var(--color-step-2)", fg: "var(--color-ink)" },
  { w: "maths practice", bg: "var(--color-step-5)", fg: "#fff" },
  { w: "reading time", bg: "var(--color-step-3)", fg: "#fff" },
  { w: "a Saturday plan", bg: "var(--color-step-4)", fg: "var(--color-ink)" },
  { w: "your thing, together", bg: "var(--color-step-1)", fg: "var(--color-ink)" },
];

export function RotatingWord() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % WORDS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  const cur = WORDS[i];
  return (
    <span className="relative inline-block">
      {/* Screen readers get the whole idea once, not a ticking word. */}
      <span className="sr-only">game night, maths practice, reading time and a Saturday plan</span>
      <span
        key={cur.w}
        aria-hidden="true"
        className="word-in inline-block -rotate-1 rounded-[0.18em] px-[0.18em] pb-[0.04em] shadow-[var(--shadow-sticker)]"
        style={{ background: cur.bg, color: cur.fg }}
      >
        {cur.w}.
      </span>
    </span>
  );
}
