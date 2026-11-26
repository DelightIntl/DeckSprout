/**
 * Parse pasted deck lists. Accepts the Pokémon TCG Live export format
 * ("4 Arven SVI 166", section headers like "Trainer: 36") and loose lines
 * ("Ultra Ball", "2x Iono").
 */

export interface ParsedLine {
  raw: string;
  count: number;
  name: string;
  setCode: string | null;
  number: string | null;
}

const HEADER = /^(pok[eé]mon|trainers?|energy|total cards)\s*[:\-]?\s*\d*\s*$/i;
const FULL = /^(\d+)\s*x?\s+(.+?)\s+([A-Z][A-Z0-9-]{1,5})\s+([A-Za-z]*\d+[A-Za-z]*)$/;
const COUNTED = /^(\d+)\s*x?\s+(.+)$/i;

export function parseDeckText(text: string): ParsedLine[] {
  const out: ParsedLine[] = [];
  for (const rawLine of text.split(/\r?\n/)) {
    const raw = rawLine.trim();
    if (!raw || HEADER.test(raw) || raw.startsWith("#") || raw.startsWith("//")) continue;
    const full = FULL.exec(raw);
    if (full) {
      out.push({
        raw,
        count: Number(full[1]),
        name: full[2]!.trim(),
        setCode: full[3]!,
        number: full[4]!,
      });
      continue;
    }
    const counted = COUNTED.exec(raw);
    if (counted) {
      out.push({ raw, count: Number(counted[1]), name: counted[2]!.trim(), setCode: null, number: null });
      continue;
    }
    out.push({ raw, count: 1, name: raw, setCode: null, number: null });
  }
  return out;
}
