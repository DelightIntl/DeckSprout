export function money(n: number | null | undefined, opts: { cents?: boolean } = {}): string {
  if (n == null) return "—";
  const cents = opts.cents ?? true;
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });
}

/** Sticker-short price: $0.40, $3, $12, $120. */
export function stickerPrice(n: number | null | undefined): string {
  if (n == null) return "?";
  if (n < 10) return `$${n.toFixed(2).replace(/\.00$/, "")}`;
  return `$${Math.round(n)}`;
}
