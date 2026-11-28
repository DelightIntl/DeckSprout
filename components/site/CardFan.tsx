import { CARDS, cardImage, type CardId } from "@/lib/cards";

/** One to three real cards fanned out, with a VS badge between two. */
export function CardFan({ cards, size = "md" }: { cards: CardId[]; size?: "md" | "lg" }) {
  const mid = (cards.length - 1) / 2;
  const w =
    cards.length === 1
      ? size === "lg" ? "w-[50%] max-w-[220px]" : "w-[46%] max-w-[200px]"
      : cards.length === 2
        ? "w-[42%] max-w-[180px]"
        : "w-[34%] max-w-[160px]";
  return (
    <div className="relative flex items-center justify-center">
      {cards.length === 2 ? (
        <span className="sticker absolute top-1/2 left-1/2 z-10 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full text-sm sm:h-12 sm:w-12">
          VS
        </span>
      ) : null}
      {cards.map((id, n) => (
        <span
          key={id}
          className={`relative block -mx-[3%] ${w}`}
          style={{ transform: `rotate(${(n - mid) * 8}deg) translateY(${Math.abs(n - mid) * 10}px)`, zIndex: n === Math.round(mid) ? 2 : 1 }}
        >
          <span className="card-slip relative block overflow-hidden shadow-[var(--shadow-lift)] ring-1 ring-ink/10">
            {/* eslint-disable-next-line @next/next/no-img-element -- local card scan */}
            <img
              src={cardImage(CARDS[id])}
              alt={`${CARDS[id].name}, ${CARDS[id].set} ${CARDS[id].number}`}
              width={245}
              height={342}
              loading="eager"
              fetchPriority={n === Math.round(mid) ? "high" : "auto"}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </span>
        </span>
      ))}
    </div>
  );
}
