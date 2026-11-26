/**
 * Build reference decklists from recent online Standard tournaments on the
 * Limitless play platform (public API, no key, rate-limited):
 *   https://docs.limitlesstcg.com/developer.html
 *
 *   pnpm --filter @deck60/catalog sync:meta
 *
 * For each archetype: meta share among top finishes, and a reference list made
 * of the cards most lists play, at their most common count.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { normalizeName, type CardPrint, type CardRole, type DeckEntry, type DeckList } from "@deck60/engine";

const API = "https://play.limitlesstcg.com/api";
const here = dirname(fileURLToPath(import.meta.url));
const MIN_PLAYERS = 48;
const TOP = 16;
const MAX_TOURNAMENTS = 40;
const MIN_LISTS = 6;
const DAYS = 30;

type Any = Record<string, any>;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function get<T>(path: string): Promise<T> {
  for (let i = 0; ; i++) {
    const res = await fetch(`${API}${path}`, { headers: { "user-agent": "deck60-meta/0.1" } });
    if (res.ok) return (await res.json()) as T;
    if (i >= 3) throw new Error(`${res.status} ${path}`);
    await sleep(1500 * 2 ** i);
  }
}

const prints = JSON.parse(readFileSync(join(here, "../data/cards.json"), "utf8")) as CardPrint[];
const byName = new Map<string, CardPrint>();
for (const p of prints) if (!byName.has(normalizeName(p.name))) byName.set(normalizeName(p.name), p);

const GUST = ["boss's orders", "prime catcher", "counter catcher", "pokemon catcher"];
const SWITCH = ["switch", "switch cart", "escape rope", "air balloon", "jet energy"];
const RECOVERY = ["night stretcher", "super rod", "energy retrieval", "pal pad", "rescue board"];
const SEARCH_SUPPORTERS = ["arven", "brock's scouting", "lana's aid"];

function roleFor(name: string, archetypeWords: string[], lineNames: Set<string>): CardRole {
  const n = normalizeName(name);
  const p = byName.get(n);
  if (!p) return "tech";
  if (p.category === "Energy") return "energy";
  if (p.category === "Trainer") {
    if (GUST.includes(n)) return "gust";
    if (SWITCH.includes(n)) return "switch";
    if (RECOVERY.includes(n)) return "recovery";
    if (p.trainerType === "Stadium") return "stadium";
    if (p.trainerType === "Tool") return "tool";
    if (p.trainerType === "Supporter") return SEARCH_SUPPORTERS.includes(n) ? "search" : "draw";
    if (/ball|poffin|candy|vessel|communication|gear|nest/.test(n)) return "search";
    return "tech";
  }
  if (lineNames.has(n)) {
    if (archetypeWords.some((w) => n.includes(w))) return p.stage === "Basic" && !n.includes(" ex") ? "basic" : "attacker";
    return p.stage === "Basic" ? "basic" : "evolution";
  }
  return "engine";
}

function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor((s.length - 1) / 2)]!;
}

async function main() {
  const since = Date.now() - DAYS * 864e5;
  const tours = (await get<Any[]>(`/tournaments?game=PTCG&format=STANDARD&limit=200`)).filter(
    (t) => t.players >= MIN_PLAYERS && Date.parse(t.date) >= since,
  );
  const picked = tours.sort((a, b) => b.players - a.players).slice(0, MAX_TOURNAMENTS);
  console.log(`${picked.length} tournaments`);

  const lists: { deckId: string; deckName: string; cards: { name: string; count: number; set: string; number: string }[] }[] = [];
  for (const t of picked) {
    const standings = await get<Any[]>(`/tournaments/${t.id}/standings`);
    for (const s of standings) {
      if (!s.deck?.id || !s.decklist || s.placing == null || s.placing > TOP) continue;
      const cards = [...(s.decklist.pokemon ?? []), ...(s.decklist.trainer ?? []), ...(s.decklist.energy ?? [])];
      lists.push({ deckId: s.deck.id, deckName: s.deck.name, cards });
    }
    await sleep(400);
  }
  console.log(`${lists.length} top-${TOP} lists`);

  const groups = new Map<string, typeof lists>();
  for (const l of lists) groups.set(l.deckId, [...(groups.get(l.deckId) ?? []), l]);

  const decks: (DeckList & { metaShare: number; lists: number })[] = [];
  for (const [deckId, ls] of groups) {
    if (ls.length < MIN_LISTS || deckId === "other") continue;
    const stats = new Map<string, { counts: number[]; print: string }>();
    for (const l of ls) {
      const merged = new Map<string, { count: number; print: string }>();
      for (const c of l.cards) {
        const m = merged.get(c.name);
        merged.set(c.name, { count: (m?.count ?? 0) + c.count, print: m?.print ?? `${c.set} ${c.number}` });
      }
      for (const [name, v] of merged) {
        const st = stats.get(name) ?? { counts: [], print: v.print };
        st.counts.push(v.count);
        stats.set(name, st);
      }
    }
    const all = [...stats].map(([name, st]) => ({
      name,
      inclusion: st.counts.length / ls.length,
      count: median(st.counts),
      print: st.print,
      keep: false,
    }));
    let entries = all.filter((e) => e.inclusion >= 0.5).sort((a, b) => b.inclusion - a.inclusion);
    // Keep evolution lines whole: pull in any pre-evolution the lists play.
    const hasCandy = entries.some((e) => normalizeName(e.name) === "rare candy");
    for (let changed = true; changed; ) {
      changed = false;
      for (const e of [...entries]) {
        const p = byName.get(normalizeName(e.name));
        if (p?.category !== "Pokemon" || !p.evolvesFrom) continue;
        e.keep = true;
        if (entries.some((x) => normalizeName(x.name) === normalizeName(p.evolvesFrom!))) continue;
        if (p.stage === "Stage2" && hasCandy) continue;
        const pre = all.find((x) => normalizeName(x.name) === normalizeName(p.evolvesFrom!));
        if (pre) {
          pre.keep = true;
          entries.push(pre);
          changed = true;
        }
      }
    }

    // Fit to exactly 60: trim least-included copies, or pad with the most common extra copies.
    let total = entries.reduce((s, e) => s + e.count, 0);
    const rest = [...stats]
      .map(([name, st]) => ({ name, inclusion: st.counts.length / ls.length, count: 1, print: st.print, keep: false }))
      .filter((e) => e.inclusion < 0.5 && !entries.some((x) => x.name === e.name))
      .sort((a, b) => b.inclusion - a.inclusion);
    while (total > 60) {
      const e =
        [...entries].reverse().find((x) => x.count > 1 && !x.keep) ??
        [...entries].reverse().find((x) => !x.keep) ??
        entries[entries.length - 1]!;
      e.count--;
      if (e.count === 0) entries = entries.filter((x) => x !== e);
      total--;
    }
    while (total < 60 && rest.length) {
      entries.push(rest.shift()!);
      total++;
    }
    if (total !== 60) continue;

    const archetypeWords = ls[0]!.deckName.toLowerCase().split(/[\s/]+/).filter((w) => w.length > 2);
    const lineNames = new Set<string>();
    for (const e of entries) {
      const p = byName.get(normalizeName(e.name));
      if (p?.category === "Pokemon" && archetypeWords.some((w) => normalizeName(e.name).includes(w))) {
        let cur: CardPrint | undefined = p;
        while (cur) {
          lineNames.add(normalizeName(cur.name));
          cur = cur.evolvesFrom ? byName.get(normalizeName(cur.evolvesFrom)) : undefined;
        }
      }
    }
    const deckEntries: DeckEntry[] = entries.map((e) => ({
      name: e.name,
      count: e.count,
      role: roleFor(e.name, archetypeWords, lineNames),
      inclusion: Math.round(e.inclusion * 100) / 100,
      print: e.print,
    }));
    decks.push({
      slug: deckId,
      name: ls[0]!.deckName,
      summary: `Built from ${ls.length} top-${TOP} lists at recent online Standard tournaments.`,
      entries: deckEntries,
      source: "tournament",
      sourceNote: `Top-${TOP} finishes at ${picked.length} online Standard tournaments (${MIN_PLAYERS}+ players, last ${DAYS} days) on the Limitless play platform.`,
      updatedAt: new Date().toISOString(),
      metaShare: Math.round((ls.length / lists.length) * 1000) / 1000,
      lists: ls.length,
    });
  }
  decks.sort((a, b) => b.metaShare - a.metaShare);
  writeFileSync(join(here, "../data/decks.json"), JSON.stringify(decks, null, 1));
  console.log(`wrote ${decks.length} archetypes: ${decks.slice(0, 8).map((d) => `${d.name} ${(d.metaShare * 100).toFixed(1)}%`).join(", ")}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
