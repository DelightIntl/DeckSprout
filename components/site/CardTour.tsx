"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CARDS, cardImage } from "@/lib/cards";
import { TOURS } from "@/lib/tours";

/**
 * A guided walk around a real card, like a product onboarding tour:
 * a spotlight lands on one part of the card, a panel explains it, and
 * Next moves on. Tap a numbered dot to jump. Arrow keys work too.
 *
 * Everything it shows comes from lib/tours.ts, so the app can reuse the data.
 */
export function CardTour({ id, compact = false }: { id: string; compact?: boolean }) {
  const tour = TOURS[id];
  const [i, setI] = useState(0);
  const [started, setStarted] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const total = tour?.steps.length ?? 0;
  const go = useCallback(
    (n: number) => {
      setStarted(true);
      setI(Math.max(0, Math.min(total - 1, n)));
    },
    [total],
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [i, go]);

  if (!tour) return null;
  const card = CARDS[tour.card];
  const step = tour.steps[i];
  const last = i === total - 1;
  const compare = last && tour.compare ? CARDS[tour.compare] : null;
  const b = step.box;

  return (
    <div
      ref={rootRef}
      tabIndex={-1}
      className={`not-prose my-10 overflow-hidden rounded-[28px] bg-ink text-surface shadow-[var(--shadow-lift)] outline-none ${compact ? "" : ""}`}
      aria-roledescription="card tour"
      aria-label={tour.title}
    >
      <div className="grid gap-0 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* The card with its spotlight */}
        <div className="relative flex items-center justify-center bg-[#36392f] px-6 pt-7 pb-5 md:p-8">
          <div className="relative w-full max-w-[300px]">
            <div className="card-slip relative overflow-hidden shadow-[0_18px_40px_-12px_rgb(0_0_0_/_0.6)]">
              {/* eslint-disable-next-line @next/next/no-img-element -- remote card scan */}
              <img
                src={cardImage(card, "high")}
                alt={`${card.name}, ${card.set} ${card.number}`}
                width={600}
                height={825}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {/* Spotlight: everything outside the box dims */}
              <span
                aria-hidden="true"
                className="absolute rounded-[6px] ring-[3px] ring-sticker transition-all duration-500 ease-[var(--ease-case)]"
                style={{
                  left: `${b.x}%`,
                  top: `${b.y}%`,
                  width: `${b.w}%`,
                  height: `${b.h}%`,
                  boxShadow: "0 0 0 2000px rgb(20 21 17 / 0.62)",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute animate-ping rounded-[6px] ring-2 ring-sticker-mid"
                key={i}
                style={{
                  left: `${b.x}%`,
                  top: `${b.y}%`,
                  width: `${b.w}%`,
                  height: `${b.h}%`,
                  animationIterationCount: 2,
                }}
              />
            </div>
            {compare ? (
              <div className="absolute -right-3 -bottom-3 w-[38%] rotate-[8deg] md:-right-8">
                <div className="card-slip relative overflow-hidden ring-2 ring-surface shadow-[var(--shadow-lift)]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- remote card scan */}
                  <img
                    src={cardImage(compare)}
                    alt={`For comparison: ${compare.name}, ${compare.set} ${compare.number}`}
                    width={245}
                    height={342}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <p className="mt-1.5 text-center text-xs font-bold text-sticker-mid">
                  Regular: about ${Math.round(compare.price ?? 0)}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        {/* The explanation */}
        <div className="flex flex-col p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-sticker-mid">{tour.title}</p>
            <p className="tnum text-sm font-semibold text-[#bdb6aa]">
              {i + 1} of {total}
            </p>
          </div>

          <div key={i} className="step-in mt-4 min-h-[190px]" aria-live="polite">
            {step.tag ? (
              <span className="mb-2 inline-block rounded-full bg-sticker px-2.5 py-0.5 text-xs font-bold text-ink">
                {step.tag}
              </span>
            ) : null}
            <h3 className="text-[1.75rem] leading-[1.05] font-extrabold wd-condensed">{step.title}</h3>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-[#e9e4dc]">{step.body}</p>
            {step.say ? (
              <p className="mt-4 flex gap-2.5 rounded-2xl bg-[#3e4237] p-3.5 text-[0.98rem] leading-snug">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-sticker-mid)" strokeWidth="2.2" className="mt-0.5 shrink-0" aria-hidden="true">
                  <path d="M4 5h16v11H9l-5 4V5Z" />
                </svg>
                <span>
                  <span className="font-bold text-sticker-mid">Say to your child: </span>
                  {step.say}
                </span>
              </p>
            ) : null}
          </div>

          {/* Jump dots */}
          <div className="mt-5 flex flex-wrap gap-1.5" role="tablist" aria-label="Tour steps">
            {tour.steps.map((s, n) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={`Step ${n + 1}: ${s.title}`}
                onClick={() => go(n)}
                className={`flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs font-bold transition-colors ${
                  n === i ? "bg-sticker text-ink" : n < i ? "bg-[#565a49] text-surface" : "bg-[#3e4237] text-[#bdb6aa] hover:bg-[#4a4e42]"
                }`}
              >
                {n + 1}
              </button>
            ))}
          </div>

          <div className="mt-5 flex gap-3">
            <button
              type="button"
              onClick={() => go(i - 1)}
              disabled={i === 0}
              className="btn min-h-12 flex-1 bg-[#3e4237] text-surface hover:bg-[#4a4e42] disabled:opacity-40 sm:flex-none"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => (last ? go(0) : go(i + 1))}
              className="btn btn-primary min-h-12 flex-[2] sm:flex-none sm:px-8"
            >
              {last ? "Start again" : started || i > 0 ? "Next" : "Start the tour"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
