import { defaultMinimum } from "./deck";
import { reasonFor } from "./reasons";
import type { CardRole, DeckEntry, DeckList, Owned, PlanGoal, PlanLine, PlanResult, PriceLookup } from "./types";

/**
 * How much one more copy of a role matters to a deck working. These weights
 * are the scoring model we test in the concierge phase; keep them visible.
 */
export const ROLE_WEIGHT: Record<CardRole, number> = {
  attacker: 10,
  evolution: 8.5,
  basic: 9,
  search: 8,
  draw: 8,
  engine: 7,
  energy: 6,
  switch: 5,
  gust: 5,
  recovery: 4,
  stadium: 3,
  tool: 3,
  tech: 2,
};

/**
 * Copies a deck can't run without. Only the attacker's line, or cards nearly
 * every reference list plays (≥97%), count; everything else is an upgrade.
 */
export function coreMinimum(entry: DeckEntry): number {
  const line = entry.role === "attacker" || entry.role === "evolution" || entry.role === "basic";
  if (!line && (entry.inclusion ?? 0.6) < 0.97) return 0;
  return entry.minimum ?? defaultMinimum(entry.role, entry.count);
}

/** Price floor so near-free cards don't divide by zero and jump the queue. */
const PRICE_FLOOR = 0.25;

interface CopyItem {
  entryIndex: number;
  copyIndex: number; // 1-based copy number within this card
  core: boolean;
  value: number;
  price: number;
}

export interface PlanInput {
  deck: DeckList;
  owned: Owned;
  budget: number;
  goal: PlanGoal;
  price: PriceLookup;
}

/**
 * Rank every missing copy and fill the budget greedily.
 *
 * - "playable": copies needed for the deck to function come first, most
 *   important first (cheaper first on ties); upgrades follow by value per dollar.
 * - "full": rank purely by value (closest to the reference list), cheaper first
 *   on ties.
 *
 * Items that don't fit are skipped (not stopped at), so a cheap card ranked
 * after an expensive one can still make the cut.
 */
export function planPurchases({ deck, owned, budget, goal, price }: PlanInput): PlanResult {
  const deckSize = deck.entries.reduce((s, e) => s + e.count, 0);
  const ownedBefore = deck.entries.reduce((s, e) => s + Math.min(owned[e.name] ?? 0, e.count), 0);

  const items: CopyItem[] = [];
  const unpriced: string[] = [];
  const illegal: string[] = [];

  deck.entries.forEach((entry, entryIndex) => {
    const quote = price(entry);
    if (!quote.legal) illegal.push(entry.name);
    const have = Math.min(owned[entry.name] ?? 0, entry.count);
    const missing = entry.count - have;
    if (missing <= 0) return;
    if (quote.unit == null) {
      unpriced.push(entry.name);
      return;
    }
    const min = coreMinimum(entry);
    const inclusion = entry.inclusion ?? 0.6;
    for (let k = 1; k <= missing; k++) {
      const copyNumber = have + k;
      const core = copyNumber <= min;
      // Diminishing value per extra copy; inclusion lifts cards most lists play.
      const value = ROLE_WEIGHT[entry.role] * (0.5 + inclusion) * (core ? 2 : 1) / Math.pow(copyNumber, 0.6);
      items.push({ entryIndex, copyIndex: copyNumber, core, value, price: quote.unit });
    }
  });

  const byValuePerDollar = (a: CopyItem, b: CopyItem) =>
    b.value / Math.max(b.price, PRICE_FLOOR) - a.value / Math.max(a.price, PRICE_FLOOR);

  if (goal === "playable") {
    items.sort((a, b) => {
      if (a.core !== b.core) return a.core ? -1 : 1;
      if (a.core) return b.value - a.value || a.price - b.price;
      return byValuePerDollar(a, b);
    });
  } else {
    items.sort((a, b) => b.value - a.value || a.price - b.price);
  }

  let spend = 0;
  const bought = new Set<CopyItem>();
  for (const item of items) {
    if (spend + item.price <= budget + 1e-9) {
      spend += item.price;
      bought.add(item);
    }
  }

  // Group copies of the same card into lines, keeping first-appearance rank.
  const order: string[] = [];
  const groups = new Map<string, { inBudget: CopyItem[]; over: CopyItem[] }>();
  for (const item of items) {
    const key = String(item.entryIndex);
    if (!groups.has(key)) {
      groups.set(key, { inBudget: [], over: [] });
      order.push(key);
    }
    const g = groups.get(key)!;
    (bought.has(item) ? g.inBudget : g.over).push(item);
  }

  const inLines: PlanLine[] = [];
  const overLines: PlanLine[] = [];
  for (const key of order) {
    const g = groups.get(key)!;
    const entry = deck.entries[Number(key)]!;
    const quote = price(entry);
    for (const [copies, within] of [[g.inBudget, true], [g.over, false]] as const) {
      if (copies.length === 0) continue;
      const qty = copies.length;
      const unit = copies[0]!.price;
      const core = copies.some((c) => c.core);
      const line: PlanLine = {
        name: entry.name,
        role: entry.role,
        qty,
        unitPrice: round2(unit),
        lineCost: round2(unit * qty),
        printLabel: quote.printLabel,
        reason: reasonFor({ entry, qty, owned, core, unitPrice: unit, withinBudget: within }),
        inclusion: entry.inclusion ?? null,
        rank: 0,
        withinBudget: within,
        core,
      };
      (within ? inLines : overLines).push(line);
    }
  }
  const lines = [...inLines, ...overLines].map((l, i) => ({ ...l, rank: i + 1 }));

  const boughtCount = bought.size;
  const ownedAfter = ownedBefore + boughtCount;

  const playableAfter = deck.entries.every((entry, idx) => {
    const min = coreMinimum(entry);
    const have = Math.min(owned[entry.name] ?? 0, entry.count);
    const added = [...bought].filter((b) => b.entryIndex === idx).length;
    return have + added >= min;
  });

  const remainingCost = round2(items.filter((i) => !bought.has(i)).reduce((s, i) => s + i.price, 0));

  return {
    deckSlug: deck.slug,
    budget,
    goal,
    lines,
    spend: round2(spend),
    ownedBefore,
    ownedAfter,
    deckSize,
    playableAfter,
    remainingCost,
    unpriced,
    illegal,
  };
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Plain-text shopping list, one "qty name" line per card (TCGplayer Mass Entry style). */
export function toShoppingList(plan: PlanResult, includeOverBudget = false): string {
  const totals = new Map<string, number>();
  for (const l of plan.lines) {
    if (!l.withinBudget && !includeOverBudget) continue;
    totals.set(l.name, (totals.get(l.name) ?? 0) + l.qty);
  }
  return [...totals].map(([name, qty]) => `${qty} ${name}`).join("\n");
}
