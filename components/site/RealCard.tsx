import { CARDS, cardImage, type CardId } from "@/lib/cards";

/** One real card scan at a card's true proportions. */
export function RealCard({
  id,
  className = "",
  priority = false,
  style,
}: {
  id: CardId;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}) {
  const c = CARDS[id];
  const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  return (
    <span
      className={`card-slip ${pos} block overflow-hidden bg-sunk shadow-[var(--shadow-card)] ring-1 ring-ink/10 ${className}`}
      style={style}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- remote card scans, pre-sized webp */}
      <img
        src={cardImage(c, priority ? "high" : "low")}
        alt={`${c.name}, ${c.set} ${c.number}`}
        width={priority ? 600 : 245}
        height={priority ? 838 : 342}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </span>
  );
}
