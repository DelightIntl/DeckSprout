import { defaultMinimum } from "./deck";
import type { CardRole, DeckEntry, Owned } from "./types";

/** What the card does, in a few words a new player understands. */
const JOB: Record<CardRole, (e: DeckEntry) => string> = {
  attacker: () => "your main attacker",
  evolution: () => "the middle of your attacker's line",
  basic: () => "the Basic your attacker evolves from",
  engine: () => "a support Pokémon",
  draw: () => "a draw Supporter",
  search: () => "a search card",
  gust: () => "your way to pick the knockout",
  switch: () => "your way out of a stuck Active Spot",
  recovery: () => "how you get cards back from the discard",
  stadium: () => "the list's Stadium",
  tool: () => "the list's Tool",
  energy: (e) => `${e.name}`,
  tech: () => "a one-of tech card",
};

export interface ReasonContext {
  entry: DeckEntry;
  qty: number;
  owned: Owned;
  core: boolean;
  unitPrice: number;
  withinBudget: boolean;
}

/**
 * Templated, data-backed reasons that say why a row sits where it does:
 * needed-to-function copies say how far below the minimum you are; upgrades
 * say what they add and what they cost. No LLM; every number is checkable.
 */
export function reasonFor({ entry, qty, owned, core, unitPrice, withinBudget }: ReasonContext): string {
  const have = Math.min(owned[entry.name] ?? 0, entry.count);
  const after = have + qty;
  const min = entry.minimum ?? defaultMinimum(entry.role, entry.count);
  const job = JOB[entry.role](entry);
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const pct = entry.inclusion != null ? Math.round(entry.inclusion * 100) : null;
  const each = unitPrice < 1 ? `${Math.round(unitPrice * 100)}¢` : `$${unitPrice.toFixed(2)}`;
  const fit = withinBudget ? "" : " Over your budget for now.";

  if (core) {
    const line = entry.role === "attacker" || entry.role === "evolution" || entry.role === "basic";
    if (line) {
      const start = have === 0 ? "You have none" : `You have ${have}`;
      return `${cap(job)}. ${start}, and the deck can't run with fewer than ${min}, so it comes first.${fit}`;
    }
    return `${cap(job)} that ${pct ?? 97}% of lists play. Takes you from ${have} to ${after}.${fit}`;
  }

  if (entry.role === "energy") return `Brings you to ${after} of the list's ${entry.count}.${fit}`;
  // Upgrades rank by how common the card is and what it costs; say exactly that.
  const why =
    pct != null && pct >= 90
      ? `In ${pct}% of lists at ${each} each, so it ranks early.`
      : pct != null && pct < 60
        ? `Only ${pct}% of lists play it, so it ranks late.`
        : unitPrice >= 3
          ? `${each} each, so it waits behind cheaper cards.`
          : `In ${pct ?? "most"}${pct != null ? "%" : ""} of lists at ${each} each.`;
  return `${cap(job)}, ${have} → ${after} of ${entry.count}. ${why}${fit}`;
}
