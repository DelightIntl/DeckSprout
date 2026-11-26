import type { ReactNode } from "react";

/**
 * A shelf-talker: the small printed tag clipped to a case shelf. Square
 * corners, a punched hole, condensed caps. Used for status and verdicts;
 * stickers stay reserved for prices.
 */
export function Tag({ children, tone = "plain", className = "" }: { children: ReactNode; tone?: "plain" | "alert" | "ink" | "owned"; className?: string }) {
  const tones = {
    plain: "bg-shelf text-ink border-ink",
    alert: "bg-sticker-soft text-ink border-sticker-deep",
    ink: "bg-ink text-shelf border-ink",
    owned: "bg-owned text-ink border-ink",
  } as const;
  const hole = tone === "ink" ? "bg-ink-soft" : "bg-glass";
  return (
    <span
      className={`relative inline-flex min-h-7 items-center gap-1.5 border py-1 pl-5 pr-2.5 text-[12px] font-bold uppercase leading-none tracking-[0.06em] wd-condensed ${tones[tone]} ${className}`}
      style={{ borderRadius: 2 }}
    >
      <span aria-hidden="true" className={`absolute left-1.5 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-current/40 ${hole}`} />
      {children}
    </span>
  );
}
