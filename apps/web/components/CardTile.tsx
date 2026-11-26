import { typeBand } from "@deck60/tokens";
import type { SlipData } from "@deck60/catalog";
import type { ReactNode } from "react";
import { stickerPrice } from "@/lib/money";

export type TileState = "neutral" | "over" | "owned" | "rotated";

const bandColor = (band: string) => (typeBand as Record<string, string>)[band] ?? typeBand.Colorless;

/**
 * Card-first tile: the card scan fills the tile, and what a player needs sits
 * on the card itself (role top-left, copies top-right, price bottom-right).
 * A short caption below carries the name and one line of detail.
 */
export function CardTile({
  slip,
  qty,
  price,
  priceText,
  title,
  label,
  state = "neutral",
  caption,
  name = true,
  overlay,
  priority = false,
  hiRes = false,
  className = "",
}: {
  slip: SlipData;
  qty?: number | string;
  /** Line price shown on the card. Omit to hide. */
  price?: number | null;
  /** Text for the price pill instead of the formatted price, e.g. "From $17". */
  priceText?: string;
  /** Caption title instead of the card name (e.g. a deck name). */
  title?: string;
  /** Small chip top-left: a role or a rank. */
  label?: ReactNode;
  state?: TileState;
  caption?: ReactNode;
  name?: boolean;
  /** Extra overlay content (e.g. owned controls) pinned to the card's bottom. */
  overlay?: ReactNode;
  priority?: boolean;
  hiRes?: boolean;
  className?: string;
}) {
  const faded = state === "over" ? "opacity-45 saturate-[0.35]" : "";
  const gray = state === "rotated" || !slip.legal ? "grayscale" : "";
  return (
    <figure className={`group/tile m-0 min-w-0 ${className}`}>
      <div
        className={`relative aspect-[63/88] overflow-hidden rounded-[4.5%/3.2%] bg-glass-deep shadow-slip ring-1 ring-ink/10 transition-[opacity,filter,transform] duration-300 ease-case ${faded} ${
          state === "owned" ? "ring-2 ring-owned-deep" : ""
        }`}
      >
        {slip.image ? (
          <img
            src={`${slip.image}/${hiRes ? "high" : "low"}.webp`}
            alt={`${slip.name} card`}
            width={hiRes ? 600 : 245}
            height={hiRes ? 825 : 337}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover ${gray}`}
          />
        ) : (
          <div
            className={`absolute inset-0 flex flex-col items-center justify-center gap-2 p-3 text-center ${gray}`}
            style={{ background: `linear-gradient(160deg, color-mix(in oklab, ${bandColor(slip.band)} 28%, white), color-mix(in oklab, ${bandColor(slip.band)} 55%, white))` }}
          >
            <span className="h-[34%] w-[48%] rounded-full shadow-inner" style={{ background: bandColor(slip.band) }} aria-hidden="true" />
            <span className="text-[13px] font-extrabold leading-tight text-ink wd-condensed sm:text-[15px]">{slip.name}</span>
          </div>
        )}

        {label != null ? (
          <span className="absolute left-[6%] top-[4.5%] max-w-[70%] truncate rounded-full bg-ink/85 px-2 py-0.5 text-[10.5px] font-bold uppercase leading-[1.5] tracking-[0.04em] text-shelf backdrop-blur-[2px] wd-condensed sm:text-[11px]">
            {label}
          </span>
        ) : null}
        {qty != null ? (
          <span className="num absolute right-[6%] top-[4.5%] rounded-full bg-shelf px-2 py-0.5 text-[12px] font-extrabold leading-[1.4] text-ink shadow-sm wd-condensed sm:text-[13px]">
            ×{qty}
          </span>
        ) : null}
        {price !== undefined || priceText || state === "rotated" || !slip.legal ? (
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-end gap-1 bg-gradient-to-t from-ink/55 to-transparent p-[6%] pt-8">
            {state === "rotated" || !slip.legal ? (
              <span className="mr-auto rounded-full bg-ink px-2 py-0.5 text-[10.5px] font-bold uppercase leading-[1.5] tracking-[0.05em] text-shelf wd-condensed">Not legal</span>
            ) : null}
            {price !== undefined || priceText ? (
              <span className="num rounded-full bg-shelf px-2 py-0.5 text-[12.5px] font-extrabold leading-[1.4] text-ink wd-condensed sm:text-[13.5px]">
                {priceText ?? stickerPrice(price)}
              </span>
            ) : null}
          </span>
        ) : null}
        {overlay}
      </div>
      {name || caption ? (
        <figcaption className="mt-2 space-y-0.5 px-0.5">
          {name ? <span className="block truncate text-[14px] font-bold leading-tight text-ink wd-semi sm:text-[15px]">{title ?? slip.name}</span> : null}
          {caption ? <span className="block text-[12.5px] leading-snug text-ink-muted sm:text-[13px]">{caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
