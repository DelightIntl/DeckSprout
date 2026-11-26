import "server-only";
import { getDeck, getDecks, quote, slipFor, type MetaDeck, type SlipData } from "@deck60/catalog";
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
