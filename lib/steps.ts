import type { CardId } from "@/lib/cards";
import type { ClusterId } from "@/lib/guides";

/** Each step's colour field, text colour, and the card that fronts it. */
export const STEP_LOOK: Record<ClusterId, { bg: string; soft: string; fg: string; card: CardId }> = {
  start: { bg: "var(--color-step-1)", soft: "var(--color-step-1-soft)", fg: "var(--color-ink)", card: "sv03.5-025" },
  "first-box": { bg: "var(--color-step-2)", soft: "var(--color-step-2-soft)", fg: "var(--color-ink)", card: "sv03.5-004" },
  "first-game": { bg: "var(--color-step-3)", soft: "var(--color-step-3-soft)", fg: "#fff", card: "sv03.5-007" },
  "family-games": { bg: "var(--color-step-4)", soft: "var(--color-step-4-soft)", fg: "var(--color-ink)", card: "sv03.5-001" },
  learn: { bg: "var(--color-step-5)", soft: "var(--color-step-5-soft)", fg: "#fff", card: "sv03.5-151" },
  "shop-day": { bg: "var(--color-step-6)", soft: "var(--color-step-6-soft)", fg: "var(--color-ink)", card: "sv08-057" },
  safety: { bg: "var(--color-ink)", soft: "var(--color-sage-soft)", fg: "#fff", card: "sv03.5-170" },
  money: { bg: "var(--color-ink)", soft: "var(--color-sage-soft)", fg: "#fff", card: "me06-105" },
};
