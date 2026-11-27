import type { ReactNode } from "react";
import { cardImage, type RealCard } from "@/lib/cards";

export type SlipType =
  | "grass" | "fire" | "water" | "lightning" | "psychic" | "colorless";

const TYPE_COLOR: Record<SlipType, string> = {
  grass: "var(--color-type-grass)",
  fire: "var(--color-type-fire)",
  water: "var(--color-type-water)",
  lightning: "var(--color-type-lightning)",
  psychic: "var(--color-type-psychic)",
  colorless: "var(--color-type-colorless)",
};

const TYPE_ART: Record<SlipType, string> = {
  grass: "linear-gradient(150deg,#dcecd0,#8dbd77)",
  fire: "linear-gradient(150deg,#f7d2bf,#e2764a)",
  water: "linear-gradient(150deg,#cfe3f2,#6ea8d2)",
  lightning: "linear-gradient(150deg,#fbeec2,#e3c548)",
  psychic: "linear-gradient(150deg,#e3d2ec,#a173bd)",
  colorless: "linear-gradient(150deg,#ece8e0,#b5ae9f)",
};

export interface CardSlipProps {
  /** A real print from lib/cards. When given, the card's own scan fills the slip. */
  card?: RealCard;
  /** Load the image eagerly (above the fold). */
  priority?: boolean;
  name?: string;
  set?: string;
  number?: string;
  hp?: number;
  type?: SlipType;
  /** vault draws the gold rim — the only decorative glow in the system. */
  state?: "vault" | "swap" | "bulk" | "empty";
  /** Tailwind width class, e.g. "w-20". The 5:7 ratio does the rest. */
  width?: string;
  quantity?: number;
  children?: ReactNode;
}

export function CardSlip({
  card,
  priority = false,
  name,
  set,
  number,
  hp,
  type = "water",
  state = "swap",
  width = "w-24",
  quantity,
}: CardSlipProps) {
  if (state === "empty") {
    return (
      <div
        className={`card-slip ${width} border-2 border-dashed border-rule-strong`}
        aria-hidden="true"
      />
    );
  }

  const isVault = state === "vault";
  const isBulk = state === "bulk";

  if (card) {
    return (
      <figure
        className={`card-slip ${width} relative m-0 overflow-hidden bg-sunk`}
        style={
          isVault
            ? { boxShadow: "var(--shadow-vault)" }
            : { boxShadow: "0 0 0 1px var(--color-rule), var(--shadow-lift-1)" }
        }
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- remote card scans, already sized webp */}
        <img
          src={cardImage(card)}
          alt={`${card.name}, ${card.set} ${card.number}`}
          width={245}
          height={342}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover ${isBulk ? "opacity-80 saturate-50" : ""}`}
        />
        {quantity ? (
          <span className="tnum absolute right-[6%] bottom-[5%] rounded-full bg-ink/85 px-1.5 py-0.5 text-[0.55rem] leading-none font-bold text-surface">
            ×{quantity}
          </span>
        ) : null}
        <figcaption className="sr-only">
          {card.name} · {card.set} {card.number} · {card.rarity}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={`card-slip ${width} relative m-0 flex flex-col gap-[4%] overflow-hidden p-[6%] ${
        isBulk ? "bg-sunk" : "bg-surface"
      }`}
      style={
        isVault
          ? { boxShadow: "var(--shadow-vault)" }
          : { border: "1px solid var(--color-rule)" }
      }
    >
      {!isBulk && (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[3.5%]"
          style={{ background: TYPE_COLOR[type] }}
        />
      )}

      <div className="flex items-center justify-between gap-1 pl-[5%]">
        <span className="truncate text-[0.52rem] leading-none font-bold text-ink">
          {name}
          {quantity ? ` ×${quantity}` : ""}
        </span>
        {hp ? (
          <span className="tnum shrink-0 text-[0.5rem] leading-none font-bold text-ink-soft">
            {hp}
          </span>
        ) : null}
      </div>

      <div
        aria-hidden="true"
        className="flex-1 rounded-[3px]"
        style={{ background: isBulk ? "#d7e2df" : TYPE_ART[type] }}
      />

      <figcaption className="tnum truncate pl-[5%] text-[0.45rem] leading-none font-semibold text-ink-muted">
        {set}
        {number ? ` · ${number}` : ""}
      </figcaption>
    </figure>
  );
}

/** A 3×3 binder page with the ring holes you're holding in your other hand. */
export function BinderPage({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-2 rounded-2xl bg-surface p-3 pl-2 shadow-[var(--shadow-lift-1)]">
      <div
        aria-hidden="true"
        className="flex w-3 shrink-0 flex-col items-center justify-around py-2"
      >
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="h-2.5 w-2.5 rounded-full bg-sunk shadow-[inset_0_1px_2px_rgb(25_34_32_/_0.22)]"
          />
        ))}
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-3 gap-2">{children}</div>
    </div>
  );
}
