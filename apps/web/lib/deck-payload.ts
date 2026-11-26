import "server-only";
import { deckProfile, getDeck, getDecks, getPlaybook, quote, slipFor, type DeckProfile, type MetaDeck, type Playbook, type SlipData } from "@deck60/catalog";
import { ROLE_LABEL } from "./roles";
import { planPurchases, type DeckList, type PlanResult } from "@deck60/engine";

/** Everything the client planner needs for one deck, and nothing more. */
export interface DeckPayload {
  deck: DeckList;
  metaShare: number;
  lists: number;
  slips: Record<string, SlipData>;
  prices: Record<string, { unit: number | null; printLabel: string | null; legal: boolean }>;
  fullCost: number;
}

export function deckPayload(slug: string): DeckPayload | null {
  const d = getDeck(slug);
  return d ? toPayload(d) : null;
}

export function toPayload(d: MetaDeck): DeckPayload {
  const slips: DeckPayload["slips"] = {};
  const prices: DeckPayload["prices"] = {};
  let fullCost = 0;
  for (const e of d.entries) {
    slips[e.name] = slipFor(e.name);
    const q = quote(e);
    prices[e.name] = q;
    fullCost += (q.unit ?? 0) * e.count;
  }
  const { metaShare, lists, ...deck } = d;
  return { deck, metaShare, lists, slips, prices, fullCost: Math.round(fullCost * 100) / 100 };
}

export function planFromScratch(d: MetaDeck, budget: number): PlanResult {
  return planPurchases({ deck: d, owned: {}, budget, goal: "playable", price: quote });
}

export interface DeckSummary {
  slug: string;
  name: string;
  metaShare: number;
  lists: number;
  fullCost: number;
  playableCost: number;
  hero: SlipData;
}

export function deckSummaries(): DeckSummary[] {
  return getDecks().map((d) => {
    const p = toPayload(d);
    const plan = planFromScratch(d, 100000);
    const core = plan.lines.filter((l) => l.core).reduce((s, l) => s + l.lineCost, 0);
    const attacker = d.entries.find((e) => e.role === "attacker") ?? d.entries[0]!;
    return {
      slug: d.slug,
      name: d.name,
      metaShare: d.metaShare,
      lists: d.lists,
      fullCost: p.fullCost,
      playableCost: Math.round(core * 100) / 100,
      hero: slipFor(attacker.name),
    };
  });
}

/* ---------- Home and deck-page views ---------- */


export interface BuyItem {
  slip: SlipData;
  qty: number;
  cost: number;
  reason: string;
}

export interface FeaturedDeck extends DeckSummary {
  playbook: Playbook | null;
  profile: DeckProfile;
  /** The main evolution line (or the key Basics), as cards. */
  line: { slip: SlipData; count: number }[];
}

export function featuredDeck(slug: string): FeaturedDeck | null {
  const d = getDeck(slug);
  const s = deckSummaries().find((x) => x.slug === slug);
  if (!d || !s) return null;
  const profile = deckProfile(d);
  const main = profile.lines[0];
  const line = main
    ? main.steps.map((st) => ({ slip: slipFor(st.name), count: st.count }))
    : d.entries
        .filter((e) => e.role === "attacker" || e.role === "basic" || e.role === "engine")
        .slice(0, 3)
        .map((e) => ({ slip: slipFor(e.name), count: e.count }));
  return { ...s, playbook: getPlaybook(slug), profile, line };
}

export interface HeroDeck {
  slug: string;
  name: string;
  owned: { slip: SlipData; count: number }[];
  buys: BuyItem[];
  /** Cost to finish the whole list from the owned line. */
  finish: number;
  playableCost: number;
  turn1: string | null;
}

/**
 * The hero demo: suppose you already own the deck's main line, what are the
 * next buys? Uses the real planner so the example is never made up.
 */
export function heroDeck(slug: string): HeroDeck | null {
  const d = getDeck(slug);
  if (!d) return null;
  const profile = deckProfile(d);
  const ownedNames = profile.lines[0]?.steps.map((s) => s.name) ?? d.entries.filter((e) => e.role === "attacker").map((e) => e.name);
  const owned: Record<string, number> = {};
  for (const n of ownedNames) owned[n] = d.entries.find((e) => e.name === n)?.count ?? 0;
  const plan = planPurchases({ deck: d, owned, budget: 100000, goal: "playable", price: quote });
  return {
    slug: d.slug,
    name: d.name,
    owned: ownedNames.map((n) => ({ slip: slipFor(n), count: owned[n]! })),
    buys: plan.lines.slice(0, 3).map((l) => ({
      slip: slipFor(l.name),
      qty: l.qty,
      cost: l.lineCost,
      reason: ROLE_LABEL[d.entries.find((e) => e.name === l.name)?.role ?? "tech"],
    })),
    finish: plan.spend,
    playableCost: plan.lines.filter((l) => l.core).reduce((sum, l) => sum + l.lineCost, 0),
    turn1: getPlaybook(slug)?.plan[0]?.do ?? null,
  };
}

/** Average split and Trainer jobs across every current deck (for "is this normal?" comparisons). */
export function metaAverages(): { pokemon: number; trainer: number; energy: number; draw: number; search: number; gust: number } {
  const ds = getDecks();
  const sum = { pokemon: 0, trainer: 0, energy: 0, draw: 0, search: 0, gust: 0 };
  for (const d of ds) {
    const p = deckProfile(d);
    sum.pokemon += p.split.pokemon;
    sum.trainer += p.split.trainer;
    sum.energy += p.split.energy;
    sum.draw += p.jobs.draw;
    sum.search += p.jobs.search;
    sum.gust += p.jobs.gust;
  }
  const n = Math.max(1, ds.length);
  return Object.fromEntries(Object.entries(sum).map(([k, v]) => [k, Math.round((v / n) * 10) / 10])) as typeof sum;
}
