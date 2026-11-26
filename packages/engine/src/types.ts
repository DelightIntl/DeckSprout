/**
 * Core domain types. This package is framework-free on purpose: the web app,
 * API routes and a future Expo (iOS/Android) app all import it unchanged.
 */

export type Category = "Pokemon" | "Trainer" | "Energy";

export type TrainerType = "Item" | "Supporter" | "Stadium" | "Tool";

/** One physical print of a card (a specific set + number). */
export interface CardPrint {
  id: string;
  name: string;
  category: Category;
  setId: string;
  /** Official set abbreviation, e.g. "TWM". */
  setCode: string;
  setName: string;
  number: string;
  releaseDate: string;
  regulationMark: string | null;
  stage?: string | null;
  evolvesFrom?: string | null;
  hp?: number | null;
  types?: string[];
  trainerType?: TrainerType | null;
  energyType?: "Basic" | "Special" | null;
  /**
   * Cards that share a name AND an effect are the same card for legality
   * (the reprint rule). Built by the catalog from attacks/abilities/effect text.
   */
  effectKey: string;
  rarity?: string | null;
  /** Card scan base URL (append "/low.webp" or "/high.webp"). Art belongs to The Pokémon Company. */
  image?: string | null;
  /** Short readable card text for the slip: attack and ability lines, or a Trainer's effect. */
  lines?: { label: string; value?: string }[];
  /** Cheapest USD market price across this print's variants, if known. */
  price?: number | null;
  tcgplayerId?: number | null;
  /** What the data source says, kept for cross-checking our own resolver. */
  sourceStandardLegal?: boolean | null;
}

export interface FormatConfig {
  id: "standard";
  /** Regulation marks currently legal in Standard, e.g. ["H", "I", "J"]. */
  legalMarks: string[];
  /** Where legalMarks came from and when it was last checked. */
  source: string;
  checkedAt: string;
  /**
   * Prints released on or after this date with no regulation mark yet are
   * treated as legal (data sources often lag a new set's marks by weeks).
   */
  newSetsFrom?: string | null;
}

export type CardRole =
  | "attacker"
  | "evolution"
  | "basic"
  | "engine"
  | "draw"
  | "search"
  | "gust"
  | "switch"
  | "recovery"
  | "stadium"
  | "tool"
  | "energy"
  | "tech";

export interface DeckEntry {
  name: string;
  count: number;
  role: CardRole;
  /**
   * Share of reference lists that play this card (0–1). Sample decks carry
   * sample values; never present them as tournament data.
   */
  inclusion?: number;
  /** Copies needed for the deck to function at all (defaults by role). */
  minimum?: number;
  /** Preferred print, "SET 123", when a name has several different cards. */
  print?: string;
}

export interface DeckList {
  slug: string;
  name: string;
  summary: string;
  entries: DeckEntry[];
  source: "sample" | "tournament";
  sourceNote: string;
  updatedAt: string;
}

/** Owned copies by card name. Any legal print of a name counts. */
export type Owned = Record<string, number>;

export type PlanGoal = "playable" | "full";

export interface PriceQuote {
  unit: number | null;
  /** The print the price belongs to, e.g. "TWM 128". */
  printLabel: string | null;
  legal: boolean;
}

export type PriceLookup = (entry: DeckEntry) => PriceQuote;

export interface PlanLine {
  name: string;
  role: CardRole;
  qty: number;
  unitPrice: number;
  lineCost: number;
  printLabel: string | null;
  reason: string;
  /** Share of reference lists that play this card (0–1), if known. */
  inclusion: number | null;
  /** 1-based rank in buying order. */
  rank: number;
  withinBudget: boolean;
  /** True when these copies are needed before the deck can function. */
  core: boolean;
}

export interface PlanResult {
  deckSlug: string;
  budget: number;
  goal: PlanGoal;
  lines: PlanLine[];
  spend: number;
  ownedBefore: number;
  ownedAfter: number;
  deckSize: number;
  /** Deck reaches every role minimum after the in-budget buys. */
  playableAfter: boolean;
  /** Cost of everything still missing after the in-budget buys. */
  remainingCost: number;
  /** Missing cards with no known price; excluded from totals. */
  unpriced: string[];
  /** Cards in the list that are not legal in Standard. */
  illegal: string[];
}
