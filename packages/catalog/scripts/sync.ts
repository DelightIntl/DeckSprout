/**
 * Sync Scarlet & Violet and Mega Evolution era cards from TCGdex into
 * data/cards.json and data/format.json.
 *
 *   pnpm sync:cards
 *
 * Source: https://tcgdex.dev (free, no key). TCGdex's set-level `legal` flag is
 * unreliable, so legal regulation marks are derived from per-card flags.
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { CardPrint, FormatConfig } from "@deck60/engine";

const API = "https://api.tcgdex.net/v2/en";
const SERIES = ["sv", "me"];
const CONCURRENCY = 12;
const here = dirname(fileURLToPath(import.meta.url));

async function get<T>(path: string, tries = 4): Promise<T> {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(`${API}${path}`, { headers: { "user-agent": "deck60-sync/0.1" } });
      if (!res.ok) throw new Error(`${res.status} ${path}`);
      return (await res.json()) as T;
    } catch (err) {
      if (i >= tries) throw err;
      await new Promise((r) => setTimeout(r, 500 * 2 ** i));
    }
  }
}

async function pool<T, R>(items: T[], fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  let done = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]!);
        if (++done % 250 === 0) console.log(`  ${done}/${items.length} cards`);
      }
    }),
  );
  return out;
}

type Any = Record<string, any>;

function cheapestUsd(card: Any): { price: number | null; tcgplayerId: number | null } {
  let best: number | null = null;
  let id: number | null = null;
  const consider = (tp: Any | null | undefined) => {
    if (!tp) return;
    for (const [k, v] of Object.entries(tp)) {
      if (!v || typeof v !== "object" || k === "unit") continue;
      const m = (v as Any).marketPrice ?? (v as Any).midPrice;
      if (typeof m === "number" && m > 0 && (best == null || m < best)) {
        best = m;
        id = (v as Any).productId ?? id;
      }
    }
  };
  for (const v of card.variants_detailed ?? []) consider(v?.pricing?.tcgplayer);
  consider(card.pricing?.tcgplayer);
  return { price: best, tcgplayerId: id };
}

function effectKey(card: Any): string {
  const parts: string[] = [card.name];
  if (card.category === "Pokemon") {
    for (const a of card.abilities ?? []) parts.push(`A:${a.name}:${a.effect ?? ""}`);
    for (const a of card.attacks ?? []) parts.push(`T:${a.name}:${a.damage ?? ""}:${a.effect ?? ""}`);
    parts.push(`HP:${card.hp ?? ""}`);
  } else {
    parts.push(card.effect ?? "");
  }
  return parts.join("|").toLowerCase().replace(/\s+/g, " ");
}

function slipLines(card: Any): { label: string; value?: string }[] {
  if (card.category === "Pokemon") {
    const out: { label: string; value?: string }[] = [];
    for (const a of card.abilities ?? []) out.push({ label: a.name, value: "Ability" });
    for (const a of card.attacks ?? []) out.push({ label: a.name, value: a.damage != null && a.damage !== "" ? String(a.damage) : undefined });
    return out.slice(0, 3);
  }
  const effect = String(card.effect ?? "").replace(/\s+/g, " ").trim();
  if (!effect) return [];
  const first = effect.split(/(?<=\.)\s/)[0] ?? effect;
  return [{ label: first.length > 110 ? `${first.slice(0, 107)}…` : first }];
}

function toPrint(card: Any, set: Any): CardPrint {
  const { price, tcgplayerId } = cheapestUsd(card);
  const trainerType = card.trainerType ?? null;
  return {
    id: card.id,
    name: card.name,
    category: card.category,
    setId: set.id,
    setCode: set.abbreviation?.official ?? set.id.toUpperCase(),
    setName: set.name,
    number: card.localId,
    releaseDate: set.releaseDate,
    regulationMark: card.regulationMark ?? null,
    stage: card.stage ?? null,
    evolvesFrom: card.evolveFrom ?? null,
    hp: card.hp ?? null,
    types: card.types ?? undefined,
    trainerType: trainerType === "Pokémon Tool" || trainerType === "Tool" ? "Tool" : trainerType,
    energyType: card.energyType === "Normal" || card.energyType === "Basic" ? "Basic" : card.energyType ? "Special" : null,
    effectKey: effectKey(card),
    rarity: card.rarity ?? null,
    lines: slipLines(card),
    image: card.image ?? null,
    price: price == null ? null : Math.round(price * 100) / 100,
    tcgplayerId,
    sourceStandardLegal: card.legal?.standard ?? null,
  };
}

async function main() {
  const sets: Any[] = [];
  for (const s of SERIES) {
    const serie = await get<Any>(`/series/${s}`);
    for (const brief of serie.sets) sets.push(await get<Any>(`/sets/${brief.id}`));
  }
  console.log(`${sets.length} sets`);
  const jobs = sets.flatMap((set) => (set.cards ?? []).map((c: Any) => ({ id: c.id as string, set })));
  console.log(`${jobs.length} cards to fetch`);
  const prints = (
    await pool(jobs, async ({ id, set }) => {
      try {
        return toPrint(await get<Any>(`/cards/${encodeURIComponent(id)}`), set);
      } catch (e) {
        console.warn(`skip ${id}: ${(e as Error).message}`);
        return null;
      }
    })
  ).filter((p): p is CardPrint => p != null && ["Pokemon", "Trainer", "Energy"].includes(p.category));

  const markCounts: Record<string, { legal: number; total: number }> = {};
  for (const p of prints) {
    if (!p.regulationMark) continue;
    const m = (markCounts[p.regulationMark] ??= { legal: 0, total: 0 });
    m.total++;
    if (p.sourceStandardLegal) m.legal++;
  }
  const legalMarks = Object.entries(markCounts)
    .filter(([, c]) => c.legal / c.total > 0.5)
    .map(([m]) => m)
    .sort();
  const format: FormatConfig = {
    id: "standard",
    legalMarks,
    source: "Derived from TCGdex per-card Standard flags. Verify against the official Play! Pokémon legal card list.",
    checkedAt: new Date().toISOString(),
  };

  prints.sort((a, b) => a.releaseDate.localeCompare(b.releaseDate) || a.id.localeCompare(b.id));
  writeFileSync(join(here, "../data/cards.json"), JSON.stringify(prints));
  writeFileSync(join(here, "../data/format.json"), JSON.stringify({ ...format, markCounts }, null, 2));
  console.log(`wrote ${prints.length} prints; legal marks ${legalMarks.join(", ")}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
