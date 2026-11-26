import type { CardRole, DeckEntry } from "./types";

export const DECK_SIZE = 60;
export const MAX_COPIES = 4;

export interface CardFacts {
  legal: boolean;
  category: "Pokemon" | "Trainer" | "Energy" | null;
  stage: string | null;
  evolvesFrom: string | null;
  basicEnergy: boolean;
}

export type FactsLookup = (name: string) => CardFacts | null;

export interface DeckIssue {
  kind: "size" | "copies" | "illegal" | "unknown" | "evolution" | "no-basic";
  message: string;
  card?: string;
}

/** Check a list against Standard construction rules. */
export function checkDeck(entries: DeckEntry[], facts: FactsLookup): DeckIssue[] {
  const issues: DeckIssue[] = [];
  const total = entries.reduce((s, e) => s + e.count, 0);
  if (total !== DECK_SIZE) {
    issues.push({ kind: "size", message: `The list has ${total} cards; a deck needs exactly ${DECK_SIZE}.` });
  }
  const names = new Set(entries.map((e) => e.name));
  let hasBasic = false;
  for (const e of entries) {
    const f = facts(e.name);
    if (!f) {
      issues.push({ kind: "unknown", card: e.name, message: `${e.name} isn't in the card database.` });
      continue;
    }
    if (!f.basicEnergy && e.count > MAX_COPIES) {
      issues.push({ kind: "copies", card: e.name, message: `${e.name}: ${e.count} copies; the limit is ${MAX_COPIES}.` });
    }
    if (!f.legal) {
      issues.push({ kind: "illegal", card: e.name, message: `${e.name} isn't legal in Standard.` });
    }
    if (f.category === "Pokemon") {
      if (f.stage === "Basic") hasBasic = true;
      if (f.evolvesFrom && !names.has(f.evolvesFrom) && !(f.stage === "Stage2" && names.has("Rare Candy"))) {
        issues.push({
          kind: "evolution",
          card: e.name,
          message: `${e.name} evolves from ${f.evolvesFrom}, which isn't in the list.`,
        });
      }
    }
  }
  if (!hasBasic) issues.push({ kind: "no-basic", message: "The list has no Basic Pokémon, so it can't start a game." });
  return issues;
}

/** Copies a deck needs before it functions, when the list doesn't say. */
export function defaultMinimum(role: CardRole, count: number): number {
  switch (role) {
    case "attacker":
    case "evolution":
      return Math.min(count, 2);
    case "basic":
      return Math.min(count, 3);
    case "draw":
    case "search":
    case "energy":
      return Math.max(1, count - 1);
    case "engine":
    case "switch":
      return Math.min(count, 1);
    default:
      return 0;
  }
}
