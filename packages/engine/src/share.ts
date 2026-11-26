import type { DeckList, Owned, PlanGoal } from "./types";

/**
 * Compact, URL-safe plan state so a plan can be shared, bookmarked, deep-linked
 * from a guide, or opened by the mobile app. Owned counts are stored per deck
 * entry position: "0123..." one digit per entry (0–9, capped).
 */
export interface PlanState {
  deck: string;
  owned: Owned;
  budget: number;
  goal: PlanGoal;
}

export function encodeOwned(deck: DeckList, owned: Owned): string {
  return deck.entries.map((e) => String(Math.min(9, Math.max(0, owned[e.name] ?? 0)))).join("");
}

export function decodeOwned(deck: DeckList, code: string | null | undefined): Owned {
  const owned: Owned = {};
  if (!code) return owned;
  deck.entries.forEach((e, i) => {
    const n = Number(code[i] ?? "0");
    if (Number.isFinite(n) && n > 0) owned[e.name] = Math.min(n, e.count);
  });
  return owned;
}

export function planSearchParams(deck: DeckList, state: Omit<PlanState, "deck">): URLSearchParams {
  const p = new URLSearchParams();
  p.set("deck", deck.slug);
  p.set("own", encodeOwned(deck, state.owned));
  p.set("budget", String(Math.round(state.budget)));
  if (state.goal !== "playable") p.set("goal", state.goal);
  return p;
}
