"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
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
      className={`not-prose overflow-hidden rounded-[28px] bg-ink text-surface shadow-[var(--shadow-lift)] outline-none ${compact ? "my-6" : "my-6 md:my-10"}`}
      aria-roledescription="card tour"
      aria-label={tour.title}
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-0 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* The card, zoomed to the part being explained */}
        <ZoomView cardSrc={cardImage(card, "high")} thumbSrc={cardImage(card)} alt={`${card.name}, ${card.set} ${card.number}`} box={b} stepKey={i}>
          {compare ? (
            <div className="absolute bottom-3 left-3 z-20 w-[22%] max-w-[96px] -rotate-6">
              <div className="card-slip relative overflow-hidden ring-2 ring-surface shadow-[var(--shadow-lift)]">
                {/* eslint-disable-next-line @next/next/no-img-element -- local card scan */}
                <img src={cardImage(compare)} alt={`For comparison: ${compare.name}, ${compare.set} ${compare.number}`} width={245} height={342} className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <p className="mt-1 rotate-6 text-center text-[0.7rem] font-semibold text-sticker-mid">Regular: ~${Math.round(compare.price ?? 0)}</p>
            </div>
          ) : null}
        </ZoomView>

        {/* The explanation */}
        <div className="flex min-w-0 flex-col p-4 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-sticker-mid">{tour.title}</p>
            <p className="tnum text-sm font-semibold text-[#bdb6aa]">
              {i + 1} of {total}
            </p>
          </div>

          <div key={i} className="step-in mt-2.5 md:mt-4 md:min-h-[190px]" aria-live="polite">
            {step.tag ? (
              <span className="mb-2 inline-block rounded-full bg-sticker px-2.5 py-0.5 text-xs font-semibold text-ink">
                {step.tag}
              </span>
            ) : null}
            <h3 className="text-[1.4rem] leading-[1.08] font-semibold wd-condensed md:text-[1.75rem]">{step.title}</h3>
            <p className="mt-1.5 text-[0.97rem] leading-relaxed text-[#e9e4dc] md:mt-3 md:text-[1.02rem]">{step.body}</p>
            {step.say ? (
              <p className="mt-2.5 flex gap-2.5 rounded-2xl bg-[#3e4237] p-3 text-[0.93rem] leading-snug md:mt-4 md:p-3.5 md:text-[0.98rem]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-sticker-mid)" strokeWidth="2.2" className="mt-0.5 shrink-0" aria-hidden="true">
                  <path d="M4 5h16v11H9l-5 4V5Z" />
                </svg>
                <span>
                  <span className="font-semibold text-sticker-mid">Say to your child: </span>
                  {step.say}
                </span>
              </p>
            ) : null}
          </div>

          {/* Jump dots */}
          <div className="mt-3 grid gap-1 md:mt-5 md:flex md:flex-wrap md:gap-1.5" style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }} role="tablist" aria-label="Tour steps">
            {tour.steps.map((s, n) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={`Step ${n + 1}: ${s.title}`}
                onClick={() => go(n)}
                className={`flex h-8 min-w-0 items-center justify-center rounded-full text-xs font-semibold transition-colors md:min-w-8 md:px-2 ${
                  n === i ? "bg-sticker text-ink" : n < i ? "bg-[#565a49] text-surface" : "bg-[#3e4237] text-[#bdb6aa] hover:bg-[#4a4e42]"
                }`}
              >
                {n + 1}
              </button>
            ))}
          </div>

          <div className="mt-3 flex gap-2.5 md:mt-5 md:gap-3">
            <button
              type="button"
              onClick={() => go(i - 1)}
              disabled={i === 0}
              className="btn flex-1 bg-[#3e4237] text-surface hover:bg-sticker hover:text-ink disabled:opacity-40 disabled:hover:bg-[#3e4237] disabled:hover:text-surface sm:flex-none"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => (last ? go(0) : go(i + 1))}
              className="btn btn-primary flex-[2] sm:flex-none sm:px-8"
            >
              {last ? "Start again" : started || i > 0 ? "Next" : "Start the tour"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


/**
 * A window onto the card that pans and zooms so the highlighted box fills it,
 * readable on any screen. A small whole-card map in the corner shows where
 * on the card you are.
 */
function ZoomView({
  cardSrc,
  thumbSrc,
  alt,
  box,
  stepKey,
  children,
}: {
  cardSrc: string;
  thumbSrc: string;
  alt: string;
  box: { x: number; y: number; w: number; h: number };
  stepKey: number;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  // Measure before the first paint so the card is never missing or dark.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setSize({ w: r.width, h: r.height });
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The card is laid out at the window's width; then scaled and moved so the box is centred and fills ~85%.
  const cw = size.w || 1;
  const ch = cw * (825 / 600);
  const bw = (box.w / 100) * cw;
  const bh = (box.h / 100) * ch;
  const bx = (box.x / 100) * cw;
  const by = (box.y / 100) * ch;
  const scale = size.w ? Math.max(0.9, Math.min((size.w * 0.86) / bw, (size.h * 0.62) / bh, 4)) : 1;
  // Centre the box, but never pan past the card's edges (no empty bands).
  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
  const tx = clamp(size.w / 2 - (bx + bw / 2) * scale, Math.min(0, size.w - cw * scale), 0);
  const ty = clamp(size.h / 2 - (by + bh / 2) * scale, Math.min(0, size.h - ch * scale), 0);

  return (
    <div ref={ref} className="relative h-[clamp(230px,36svh,320px)] overflow-hidden bg-[#36392f] md:h-full md:min-h-[460px]">
      {size.w ? (
        <div
          className="absolute top-0 left-0 origin-top-left transition-transform duration-700 ease-[var(--ease-case)]"
          style={{ width: cw, height: ch, transform: `translate(${tx}px, ${ty}px) scale(${scale})` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- local card scan */}
          <img src={cardSrc} alt={alt} width={600} height={825} decoding="async" fetchPriority="high" className="absolute inset-0 h-full w-full rounded-[3%] object-cover" />
          <span
            aria-hidden="true"
            className="absolute rounded-[4px] transition-[left,top,width,height] duration-700 ease-[var(--ease-case)]"
            style={{
              left: `${box.x}%`,
              top: `${box.y}%`,
              width: `${box.w}%`,
              height: `${box.h}%`,
              boxShadow: `0 0 0 ${3 / scale}px var(--color-sticker), 0 0 0 4000px rgb(20 21 17 / 0.55)`,
            }}
          />
        </div>
      ) : (
        /* Keep the card visible in the server render and before measurement. */
        <img
          src={thumbSrc}
          alt={alt}
          width={245}
          height={342}
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain p-3"
        />
      )}

      {/* Where on the card: a small whole-card map */}
      <div className="absolute right-3 bottom-3 z-10 w-[58px] rounded-[6px] bg-ink/60 p-1 shadow-[var(--shadow-lift)] ring-1 ring-white/20 sm:w-[72px]" aria-hidden="true">
        <div className="card-slip relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element -- local card scan */}
          <img src={thumbSrc} alt="" width={245} height={342} className="absolute inset-0 h-full w-full object-cover" />
          <span
            key={stepKey}
            className="absolute rounded-[2px] ring-2 ring-sticker transition-[left,top,width,height] duration-500"
            style={{ left: `${box.x}%`, top: `${box.y}%`, width: `${box.w}%`, height: `${box.h}%`, background: "rgb(255 126 27 / 0.25)" }}
          />
        </div>
      </div>
      {children}
    </div>
  );
}
