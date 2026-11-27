import { CARDS, PRICES_AS_OF, cardImage, type CardId } from "@/lib/cards";

/**
 * Real cards inside a guide. Usage in MDX:
 *
 *   <CardRow ids="sv03.5-006,sv03.5-199" caption="Same Pokémon, same HP." />
 *
 * Each card shows its scan, set and number, and — unless `prices={false}` —
 * its market price on the day lib/cards.ts was generated. Parents trust a
 * guide that shows the actual card far more than one that describes it.
 */
export function CardRow({
  ids,
  caption,
  prices = true,
  note,
}: {
  /** Comma-separated ids from lib/cards.ts. */
  ids: string;
  caption?: string;
  prices?: boolean;
  /** Optional short label per card, pipe-separated, in the same order. */
  note?: string;
}) {
  const list = ids
    .split(",")
    .map((s) => s.trim())
    .filter((id): id is CardId => id in CARDS)
    .map((id) => CARDS[id]);
  const notes = note ? note.split("|").map((s) => s.trim()) : [];

  if (list.length === 0) return null;

  return (
    <figure className="not-prose my-8">
      <div className="flex flex-wrap gap-4">
        {list.map((c, i) => (
          <div key={c.id} className="flex w-[calc(50%-0.5rem)] flex-col gap-2 sm:w-36">
            <div
              className="card-slip relative w-full overflow-hidden bg-sunk"
              style={{ boxShadow: "0 0 0 1px var(--color-rule), var(--shadow-lift-2)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- remote card scans */}
              <img
                src={cardImage(c)}
                alt={`${c.name}, ${c.set} ${c.number}, ${c.rarity}`}
                width={245}
                height={342}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-0.5 text-[0.8rem] leading-snug">
              {notes[i] ? (
                <span className="text-[0.7rem] font-bold tracking-wide text-honey-deep uppercase">
                  {notes[i]}
                </span>
              ) : null}
              <span className="font-semibold text-ink">{c.name}</span>
              <span className="tnum text-ink-muted">
                {c.set} · {c.number}
              </span>
              {prices && c.price ? (
                <span className="tnum font-semibold text-ink-soft">
                  about ${c.price < 1 ? c.price.toFixed(2) : Math.round(c.price)}
                </span>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {caption ? (
        <figcaption className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-muted">
          {caption}
          {prices ? ` Prices are TCGplayer market, ${PRICES_AS_OF}.` : ""}
        </figcaption>
      ) : null}
    </figure>
  );
}
