import {
  isBasicEnergy,
  normalizeName,
  resolveLegality,
  type CardPrint,
  type DeckEntry,
  type DeckList,
  type FactsLookup,
  type LegalityVerdict,
  type PriceQuote,
} from "@deck60/engine";
import cardsJson from "../data/cards.json";
import decksJson from "../data/decks.json";
import formatJson from "../data/format.json";
import rotationsJson from "../data/rotations.json";
import { resolveFormat, type Rotation, type SeasonFormat } from "./format";

export { resolveFormat, type Rotation, type SeasonFormat } from "./format";

export interface MetaDeck extends DeckList {
  metaShare: number;
  lists: number;
}

export interface CardSummary {
  name: string;
  slug: string;
  category: CardPrint["category"];
  legal: boolean;
  via: LegalityVerdict["via"];
  rotatingAt: string | null;
  cheapest: { price: number; print: CardPrint } | null;
  prints: (CardPrint & { legal: boolean; via: LegalityVerdict["via"] })[];
  /** The newest print, used for type, HP and stage on the card slip. */
  face: CardPrint;
}

const prints = cardsJson as unknown as CardPrint[];
const format: SeasonFormat = resolveFormat(
  prints,
  (rotationsJson as { rotations: Rotation[] }).rotations,
  (formatJson as { legalMarks: string[] }).legalMarks,
);
const verdicts = resolveLegality(prints, format);
const decks = decksJson as unknown as MetaDeck[];

export function slugify(name: string): string {
  return normalizeName(name)
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const byName = new Map<string, CardPrint[]>();
for (const p of prints) {
  const k = normalizeName(p.name);
  byName.set(k, [...(byName.get(k) ?? []), p]);
}
const bySlug = new Map<string, string>();
for (const [k, ps] of byName) bySlug.set(slugify(ps[0]!.name), k);

const summaryCache = new Map<string, CardSummary>();

function summarize(key: string): CardSummary | null {
  const cached = summaryCache.get(key);
  if (cached) return cached;
  const ps = byName.get(key);
  if (!ps) return null;
  const withLegal = ps
    .map((p) => ({ ...p, ...(verdicts.get(p.id) ?? { legal: false, via: null }) }))
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
  const legalPrints = withLegal.filter((p) => p.legal);
  const best = legalPrints
    .filter((p) => p.price != null)
    .sort((a, b) => (a.price ?? 0) - (b.price ?? 0))[0];
  const face = legalPrints[0] ?? withLegal[0]!;
  const legal = legalPrints.length > 0;
  const allMarks = legalPrints.map((p) => p.regulationMark?.toUpperCase()).filter(Boolean) as string[];
  const rotates =
    legal && format.upcoming && !isBasicEnergy(face) && allMarks.length > 0 && allMarks.every((m) => format.rotatingMarks.includes(m));
  const s: CardSummary = {
    name: face.name,
    slug: slugify(face.name),
    category: face.category,
    legal,
    via: legalPrints.find((p) => p.via === "mark")?.via ?? legalPrints[0]?.via ?? null,
    rotatingAt: rotates ? format.upcoming!.effective : null,
    cheapest: best ? { price: best.price!, print: best } : null,
    prints: withLegal,
    face,
  };
  summaryCache.set(key, s);
  return s;
}

export function getFormat(): SeasonFormat {
  return format;
}

export function getCard(name: string): CardSummary | null {
  return summarize(normalizeName(name));
}

export function getCardBySlug(slug: string): CardSummary | null {
  const key = bySlug.get(slug);
  return key ? summarize(key) : null;
}

export function allCardNames(opts: { legalOnly?: boolean } = {}): CardSummary[] {
  const out: CardSummary[] = [];
  for (const key of byName.keys()) {
    const s = summarize(key);
    if (s && (!opts.legalOnly || s.legal)) out.push(s);
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

export function searchCards(query: string, limit = 8): CardSummary[] {
  const q = normalizeName(query);
  if (q.length < 2) return [];
  const starts: CardSummary[] = [];
  const contains: CardSummary[] = [];
  for (const key of byName.keys()) {
    if (key.startsWith(q)) starts.push(summarize(key)!);
    else if (key.includes(q)) contains.push(summarize(key)!);
    if (starts.length >= limit) break;
  }
  return [...starts, ...contains].slice(0, limit);
}

export function getDecks(): MetaDeck[] {
  return decks;
}

export function getDeck(slug: string): MetaDeck | null {
  return decks.find((d) => d.slug === slug) ?? null;
}

export function decksUsing(name: string): { deck: MetaDeck; entry: DeckEntry }[] {
  const k = normalizeName(name);
  return decks
    .map((deck) => ({ deck, entry: deck.entries.find((e) => normalizeName(e.name) === k) }))
    .filter((x): x is { deck: MetaDeck; entry: DeckEntry } => x.entry != null);
}

/** Price quote for a deck entry: its listed print if legal and priced, else the cheapest legal print. */
export function quote(entry: DeckEntry): PriceQuote {
  const card = getCard(entry.name);
  if (!card) return { unit: null, printLabel: entry.print ?? null, legal: false };
  const cheapest = card.cheapest;
  return {
    unit: cheapest ? cheapest.price : null,
    printLabel: cheapest ? `${cheapest.print.setCode} ${cheapest.print.number}` : entry.print ?? null,
    legal: card.legal,
  };
}

export const facts: FactsLookup = (name) => {
  const c = getCard(name);
  if (!c) return null;
  return {
    legal: c.legal,
    category: c.category,
    stage: c.face.stage ?? null,
    evolvesFrom: c.face.evolvesFrom ?? null,
    basicEnergy: isBasicEnergy(c.face),
  };
};

/** Small, client-safe slice of card facts for a deck (no full catalog in the browser). */
export interface SlipData {
  name: string;
  slug: string;
  category: CardPrint["category"];
  band: string;
  hp: number | null;
  stage: string | null;
  printLabel: string | null;
  price: number | null;
  legal: boolean;
  lines: { label: string; value?: string }[];
  /** Scan of the cheapest legal print (or newest print), if available. */
  image: string | null;
}

export function slipFor(name: string): SlipData {
  const c = getCard(name);
  const f = c?.face;
  const band =
    f?.category === "Trainer"
      ? f.trainerType ?? "Item"
      : f?.category === "Energy"
        ? f.types?.[0] ?? "Energy"
        : f?.types?.[0] ?? "Colorless";
  return {
    name: c?.name ?? name,
    slug: c?.slug ?? slugify(name),
    category: f?.category ?? "Trainer",
    band,
    hp: f?.hp ?? null,
    stage: f?.stage ?? null,
    printLabel: c?.cheapest ? `${c.cheapest.print.setCode} ${c.cheapest.print.number}` : f ? `${f.setCode} ${f.number}` : null,
    price: c?.cheapest?.price ?? null,
    legal: c?.legal ?? false,
    lines: f?.lines ?? [],
    image: (c?.cheapest?.print.image ?? c?.prints.find((p) => p.image)?.image) ?? null,
  };
}

export const catalogStats = {
  prints: prints.length,
  names: byName.size,
  decks: decks.length,
};
