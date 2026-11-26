import type { ReactNode } from "react";

/**
 * A fluorescent dot price sticker. Orange marks a price or a decision to buy,
 * sage marks something owned or just changed, "off" is a sticker
 * the budget can't reach.
 */
export function Sticker({
  children,
  tone = "buy",
  size = 48,
  tilt = -8,
  label,
}: {
  children: ReactNode;
  tone?: "buy" | "owned" | "off";
  size?: number;
  tilt?: number;
  label?: string;
}) {
  const bg = tone === "buy" ? "bg-sticker" : tone === "owned" ? "bg-owned" : "bg-trim-light";
  const text = tone === "off" ? "text-ink-muted" : "text-ink";
  return (
    <span
      aria-label={label}
      className={`num inline-flex items-center justify-center rounded-full ${bg} ${text} font-extrabold leading-none shadow-sticker wd-condensed transition-colors duration-300 ease-case`}
      style={{ width: size, height: size, transform: `rotate(${tilt}deg)`, fontSize: Math.round(size * 0.3) }}
    >
      {children}
    </span>
  );
}
