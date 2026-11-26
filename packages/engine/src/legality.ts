import type { CardPrint, FormatConfig } from "./types";

export type LegalVia = "mark" | "reprint" | "basic-energy" | "new-set";

export interface LegalityVerdict {
  legal: boolean;
  via: LegalVia | null;
}

export function isBasicEnergy(card: Pick<CardPrint, "category" | "energyType">): boolean {
  return card.category === "Energy" && card.energyType === "Basic";
}

/** A print is legal on its own when its regulation mark is in the format. */
export function isMarkLegal(card: CardPrint, format: FormatConfig): boolean {
  return card.regulationMark != null && format.legalMarks.includes(card.regulationMark);
}

/**
 * Resolve legality for every print, applying the reprint rule: a print with
 * an old (or missing) mark is still legal when another print with the same
 * name and effect carries a legal mark. Basic Energy is always legal.
 */
export function resolveLegality(
  prints: CardPrint[],
  format: FormatConfig,
): Map<string, LegalityVerdict> {
  const legalEffects = new Set<string>();
  for (const p of prints) {
    if (isMarkLegal(p, format)) legalEffects.add(p.effectKey);
  }
  const out = new Map<string, LegalityVerdict>();
  for (const p of prints) {
    if (isBasicEnergy(p)) out.set(p.id, { legal: true, via: "basic-energy" });
    else if (isMarkLegal(p, format)) out.set(p.id, { legal: true, via: "mark" });
    else if (legalEffects.has(p.effectKey)) out.set(p.id, { legal: true, via: "reprint" });
    else if (p.regulationMark == null && format.newSetsFrom && p.releaseDate >= format.newSetsFrom)
      out.set(p.id, { legal: true, via: "new-set" });
    else out.set(p.id, { legal: false, via: null });
  }
  return out;
}

export function normalizeName(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}
