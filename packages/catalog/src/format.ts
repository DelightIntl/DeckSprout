import type { CardPrint, FormatConfig } from "@deck60/engine";

export interface Rotation {
  effective: string;
  legalMarks: string[];
  note?: string;
}

export interface SeasonFormat extends FormatConfig {
  /** The rotation entry currently in force. */
  rotation: Rotation | null;
  /** The next announced rotation, if any. */
  upcoming: Rotation | null;
  /** Marks that are legal now but drop at the upcoming rotation. */
  rotatingMarks: string[];
  /** Marks the data source disagrees with us on (for a sync warning). */
  disagreements: string[];
}

/**
 * Season-aware format resolution. Nothing is hardcoded per year:
 * - the rotation calendar says which marks stay legal from which date;
 * - marks first printed after the current rotation (new sets) are legal too;
 * - an announced future rotation produces "rotating soon" flags in advance.
 */
export function resolveFormat(
  prints: CardPrint[],
  rotations: Rotation[],
  derivedMarks: string[],
  now: Date = new Date(),
): SeasonFormat {
  const today = now.toISOString().slice(0, 10);
  const sorted = [...rotations].sort((a, b) => a.effective.localeCompare(b.effective));
  const current = [...sorted].reverse().find((r) => r.effective <= today) ?? null;
  const upcoming = sorted.find((r) => r.effective > today) ?? null;

  const firstSeen = new Map<string, string>();
  for (const p of prints) {
    if (!p.regulationMark) continue;
    const m = p.regulationMark.toUpperCase();
    const prev = firstSeen.get(m);
    if (!prev || p.releaseDate < prev) firstSeen.set(m, p.releaseDate);
  }

  let legal: string[];
  if (current) {
    const newer = [...firstSeen].filter(([, d]) => d > current.effective).map(([m]) => m);
    legal = [...new Set([...current.legalMarks, ...newer])].sort();
  } else {
    legal = [...derivedMarks].sort();
  }

  const rotatingMarks = upcoming ? legal.filter((m) => !upcoming.legalMarks.includes(m)) : [];
  const disagreements = [
    ...legal.filter((m) => !derivedMarks.includes(m)),
    ...derivedMarks.filter((m) => !legal.includes(m)),
  ];

  return {
    id: "standard",
    legalMarks: legal,
    source: current
      ? `Rotation calendar entry from ${current.effective}, plus newer sets.`
      : "Derived from card data (no rotation calendar entry in force).",
    checkedAt: today,
    newSetsFrom: current?.effective ?? null,
    rotation: current,
    upcoming,
    rotatingMarks,
    disagreements,
  };
}
