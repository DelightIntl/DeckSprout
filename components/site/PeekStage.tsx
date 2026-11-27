import type { ReactNode } from "react";
import { CARDS, cardImage, type CardId } from "@/lib/cards";

/**
 * Real cards tucked behind a white block, peeking out over its top edge.
 * Only the best part of each card shows (name, HP and artwork), the cards
 * float gently, and re-keying the stage deals them in again. The block is
 * centred and carries the content.
 *
 * Layout per card count:
 *   1 card  — one card rising from behind the middle
 *   2 cards — two cards leaning out left and right, a VS sticker between
 *   3 cards — a small fan
 */
const LAYOUT: Record<number, Array<{ x: string; r: number; y: number }>> = {
  1: [{ x: "-50%", r: -4, y: 0 }],
  2: [
    { x: "-92%", r: -12, y: 10 },
    { x: "-8%", r: 12, y: 10 },
  ],
  3: [
    { x: "-118%", r: -14, y: 22 },
    { x: "-50%", r: 0, y: 0 },
    { x: "18%", r: 14, y: 22 },
  ],
};

export function PeekStage({
  cards,
  children,
  stageKey,
  vs = false,
}: {
  cards: CardId[];
  children: ReactNode;
  /** Change it to deal the cards in again. */
  stageKey?: string;
  vs?: boolean;
}) {
  const layout = LAYOUT[Math.min(cards.length, 3)] ?? LAYOUT[1];
  return (
    <div className="relative mx-auto w-full max-w-[560px] pt-[clamp(118px,30vw,168px)]">
      {/* Cards, behind the block */}
      <div key={stageKey} className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(200px,52vw,290px)]" aria-hidden="true">
        {cards.slice(0, 3).map((id, n) => {
          const l = layout[n];
          return (
            <span
              key={id}
              className="absolute top-0 left-1/2 w-[clamp(118px,30vw,168px)]"
              style={{ transform: `translateX(${l.x}) translateY(${l.y}px) rotate(${l.r}deg)`, zIndex: n === 1 ? 2 : 1 }}
            >
              <span className="peek-card block" style={{ "--d": `${n * 110}ms` } as React.CSSProperties}>
                <span className="card-slip relative block overflow-hidden shadow-[0_14px_30px_-10px_rgb(43_45_37_/_0.45)] ring-1 ring-ink/10">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local card scan */}
                  <img
                    src={cardImage(CARDS[id])}
                    alt=""
                    width={245}
                    height={342}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </span>
              </span>
            </span>
          );
        })}
        {vs && cards.length === 2 ? (
          <span className="sticker absolute top-[22%] left-1/2 z-10 h-12 w-12 -translate-x-1/2 rounded-full text-base sm:h-14 sm:w-14 sm:text-lg">
            VS
          </span>
        ) : null}
      </div>

      {/* The block the cards hide behind */}
      <div className="relative z-20 rounded-[28px] bg-surface px-5 pt-6 pb-5 text-center shadow-[0_-6px_18px_-10px_rgb(43_45_37_/_0.18),0_18px_40px_-18px_rgb(43_45_37_/_0.35)] ring-1 ring-ink/5 sm:px-8 sm:pt-7 sm:pb-6">
        {children}
      </div>
    </div>
  );
}
