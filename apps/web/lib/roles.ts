import type { DeckEntry } from "@deck60/engine";

/** Long role names for captions. */
export const ROLE_LABEL: Record<DeckEntry["role"], string> = {
  attacker: "Main attacker",
  evolution: "Evolution",
  basic: "Basic of the line",
  engine: "Support Pokémon",
  draw: "Draw",
  search: "Search",
  gust: "Gust",
  switch: "Switch",
  recovery: "Recovery",
  stadium: "Stadium",
  tool: "Tool",
  energy: "Energy",
  tech: "Tech",
};

/** Short chip labels that fit on a card. */
export const ROLE_CHIP: Record<DeckEntry["role"], string> = {
  attacker: "Attacker",
  evolution: "Evolves",
  basic: "Basic",
  engine: "Support",
  draw: "Draw",
  search: "Search",
  gust: "Gust",
  switch: "Switch",
  recovery: "Recover",
  stadium: "Stadium",
  tool: "Tool",
  energy: "Energy",
  tech: "Tech",
};
