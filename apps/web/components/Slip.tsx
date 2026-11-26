import { typeBand } from "@deck60/tokens";
import type { SlipData } from "@deck60/catalog";
import type { ReactNode } from "react";

export type SlipState = "neutral" | "buy" | "owned" | "over" | "rotated";

const bandColor = (band: string) => (typeBand as Record<string, string>)[band] ?? typeBand.Colorless;

const stageLabel = (s: SlipData) => {
  if (s.category === "Trainer") return s.band;
  if (s.category === "Energy") return "Energy";
  if (!s.stage) return "Pokémon";
  return s.stage.replace("Stage", "Stage ");
};

/**
 * A card in a toploader. Shows the card scan from TCGdex when there is one
 * (fan use; the art belongs to The Pokémon Company), otherwise a typographic
 * slip with what a player reads at a glance (type, name, HP, attacks, print).
 */
export function Slip({
  slip,
  state = "neutral",
  sticker,
  size = "md",
  className = "",
  stickerSide = "right",
}: {
  slip: SlipData;
  state?: SlipState;
  sticker?: ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "fluid";
  className?: string;
  stickerSide?: "left" | "right";
}) {
  const width = {
    xs: "w-[64px]",
    sm: "w-[92px]",
    md: "w-[116px]",
    lg: "w-[148px]",
    fluid: "w-[92px] sm:w-[116px]",
  }[size];
  const tiny = size === "xs";
  const dim = state === "over" ? "opacity-50 saturate-[0.4]" : "";
  const gray = state === "rotated" || !slip.legal ? "grayscale" : "";
  const lift = state === "buy" ? "-translate-y-1 shadow-lifted" : "shadow-slip";
  return (
    <div
      className={`relative ${width} shrink-0 transition-[transform,opacity,filter,box-shadow] duration-300 ease-case ${dim} ${className}`}
    >
      {/* Toploader: clear acrylic sleeve with a thumb notch at the top. */}
      <div
        className={`relative aspect-[63/88] rounded-[8px] border border-trim bg-gradient-to-br from-white/95 via-white/70 to-white/85 p-[5px] ${lift} transition-[transform,box-shadow] duration-300 ease-case`}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-[5px] w-[38%] -translate-x-1/2 rounded-b-full bg-trim/70"
        />
        {slip.image ? (
          <img
            src={`${slip.image}/${size === "lg" ? "high" : "low"}.webp`}
            alt={`${slip.name} card`}
            width={size === "lg" ? 600 : 245}
            height={size === "lg" ? 825 : 337}
            loading="lazy"
            decoding="async"
            className={`block h-full w-full rounded-[4px] bg-glass-deep object-cover ${gray}`}
          />
        ) : (
        <div className={`flex h-full flex-col overflow-hidden rounded-[4px] border border-rule bg-shelf ${gray}`}>
          <div className="h-[7px] shrink-0" style={{ background: bandColor(slip.band) }} />
          <div className={`${tiny ? "hidden" : "flex"} items-baseline justify-between gap-1 px-1.5 pt-1 text-[10px] font-semibold uppercase leading-none tracking-[0.04em] text-ink-muted wd-condensed`}>
            <span className="truncate">{stageLabel(slip)}</span>
            {slip.hp ? <span className="num shrink-0 normal-case">{slip.hp} HP</span> : null}
          </div>
          <div
            className={`px-1.5 pt-1 font-extrabold leading-[1.05] text-ink wd-condensed ${tiny ? "text-[10px]" : size === "sm" || size === "fluid" ? "text-[12px] sm:text-[13px]" : size === "lg" ? "text-[16px]" : "text-[14px]"}`}
          >
            <span className="line-clamp-2">{slip.name}</span>
          </div>
          {!tiny && slip.lines?.length ? (
            <ul className="mt-1.5 space-y-1 px-1.5 text-[9.5px] leading-[1.2] text-ink-soft sm:text-[10px]">
              {slip.lines.slice(0, slip.category === "Pokemon" ? 3 : 1).map((l) => (
                <li key={l.label} className="flex items-baseline justify-between gap-1 border-t border-rule pt-1 first:border-t-0 first:pt-0">
                  <span className={slip.category === "Pokemon" ? "truncate font-semibold" : "line-clamp-4"}>{l.label}</span>
                  {l.value ? <span className="num shrink-0 font-extrabold text-ink wd-condensed">{l.value}</span> : null}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-auto flex items-end justify-between px-1.5 pb-1.5 text-[10px] leading-none text-ink-muted">
            <span className={`num wd-condensed ${tiny ? "text-[8px]" : ""}`}>{slip.printLabel ?? ""}</span>
            {!slip.legal || state === "rotated" ? (
              <span className="rounded-sm bg-ink px-1 py-0.5 text-[9px] font-bold uppercase tracking-[0.05em] text-shelf">
                Rotated
              </span>
            ) : null}
          </div>
        </div>
        )}
        {slip.image && (!slip.legal || state === "rotated") ? (
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-sm bg-ink px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.05em] text-shelf">
            Rotated
          </span>
        ) : null}
      </div>
      {sticker ? <div className={`absolute -top-3 z-20 ${stickerSide === "left" ? "-left-3" : "-right-2"}`}>{sticker}</div> : null}
    </div>
  );
}
