/* Generated from TCGdex (api.tcgdex.net) on 2026-11-27 by a one-off script.
 * Real prints, real numbers, TCGplayer market prices as of that date.
 * Prices move daily: anything stating a price on the site says "about". */

import type { SlipType } from "@/components/app-ui/CardSlip";

export interface RealCard {
  id: string;
  name: string;
  set: string;
  /** As printed, e.g. 014/103. */
  number: string;
  hp?: number;
  type: SlipType;
  category: string;
  stage?: string;
  rarity: string;
  /** Regulation mark, when TCGdex has it. */
  mark?: string;
  /** TCGdex asset base: append /low.webp or /high.webp. */
  image: string;
  /** TCGplayer market price, USD. */
  price?: number;
}

export const PRICES_AS_OF = "2026-11-27";

export const CARDS = {
  "me06-014": { id: "me06-014", name: "Meowscarada ex", set: "Delta Reign", number: "014/103", hp: 320, type: "grass", category: "Pokemon", stage: "Basic", rarity: "Double rare", image: "https://assets.tcgdex.net/en/me/me06/014", price: 0.41 },
  "me06-029": { id: "me06-029", name: "Wishiwashi ex", set: "Delta Reign", number: "029/103", hp: 260, type: "water", category: "Pokemon", stage: "Basic", rarity: "Double rare", image: "https://assets.tcgdex.net/en/me/me06/029", price: 0.59 },
  "me06-033": { id: "me06-033", name: "Raikou ex", set: "Delta Reign", number: "033/103", hp: 200, type: "lightning", category: "Pokemon", stage: "Basic", rarity: "Double rare", image: "https://assets.tcgdex.net/en/me/me06/033", price: 0.52 },
  "me06-041": { id: "me06-041", name: "Kilowattrel", set: "Delta Reign", number: "041/103", hp: 120, type: "lightning", category: "Pokemon", stage: "Stage1", rarity: "Uncommon", image: "https://assets.tcgdex.net/en/me/me06/041", price: 0.06 },
  "me06-037": { id: "me06-037", name: "Pawmi", set: "Delta Reign", number: "037/103", hp: 60, type: "lightning", category: "Pokemon", stage: "Basic", rarity: "Common", image: "https://assets.tcgdex.net/en/me/me06/037", price: 0.09 },
  "me06-040": { id: "me06-040", name: "Wattrel", set: "Delta Reign", number: "040/103", hp: 60, type: "lightning", category: "Pokemon", stage: "Basic", rarity: "Common", image: "https://assets.tcgdex.net/en/me/me06/040", price: 0.11 },
  "me06-012": { id: "me06-012", name: "Sprigatito", set: "Delta Reign", number: "012/103", hp: 70, type: "grass", category: "Pokemon", stage: "Basic", rarity: "Common", image: "https://assets.tcgdex.net/en/me/me06/012", price: 0.18 },
  "me06-013": { id: "me06-013", name: "Floragato", set: "Delta Reign", number: "013/103", hp: 90, type: "grass", category: "Pokemon", stage: "Stage1", rarity: "Uncommon", image: "https://assets.tcgdex.net/en/me/me06/013", price: 0.13 },
  "me06-105": { id: "me06-105", name: "Sprigatito", set: "Delta Reign", number: "105/103", hp: 70, type: "grass", category: "Pokemon", stage: "Basic", rarity: "Illustration rare", image: "https://assets.tcgdex.net/en/me/me06/105", price: 9.14 },
  "me06-084": { id: "me06-084", name: "Mega Rayquaza ex", set: "Delta Reign", number: "084/103", hp: 280, type: "colorless", category: "Pokemon", stage: "Basic", rarity: "Double rare", image: "https://assets.tcgdex.net/en/me/me06/084", price: 4.57 },
  "me06-078": { id: "me06-078", name: "Eevee", set: "Delta Reign", number: "078/103", hp: 70, type: "colorless", category: "Pokemon", stage: "Basic", rarity: "Common", image: "https://assets.tcgdex.net/en/me/me06/078", price: 0.18 },
  "me06-101": { id: "me06-101", name: "Tasty Rice Ball", set: "Delta Reign", number: "101/103", type: "colorless", category: "Trainer", rarity: "Common", image: "https://assets.tcgdex.net/en/me/me06/101", price: 0.11 },
  "sv08-052": { id: "sv08-052", name: "Quaquaval", set: "Surging Sparks", number: "052/191", hp: 170, type: "water", category: "Pokemon", stage: "Stage2", rarity: "Uncommon", mark: "H", image: "https://assets.tcgdex.net/en/sv/sv08/052", price: 0.17 },
  "sv09-033": { id: "sv09-033", name: "Remoraid", set: "Journey Together", number: "033/159", hp: 60, type: "water", category: "Pokemon", stage: "Basic", rarity: "Common", mark: "I", image: "https://assets.tcgdex.net/en/sv/sv09/033", price: 0.1 },
  "sv03.5-170": { id: "sv03.5-170", name: "Squirtle", set: "151", number: "170/165", hp: 60, type: "water", category: "Pokemon", stage: "Basic", rarity: "Illustration rare", mark: "G", image: "https://assets.tcgdex.net/en/sv/sv03.5/170", price: 77.02 },
  "sv03.5-007": { id: "sv03.5-007", name: "Squirtle", set: "151", number: "007/165", hp: 60, type: "water", category: "Pokemon", stage: "Basic", rarity: "Common", mark: "G", image: "https://assets.tcgdex.net/en/sv/sv03.5/007", price: 0.31 },
  "sv03.5-004": { id: "sv03.5-004", name: "Charmander", set: "151", number: "004/165", hp: 70, type: "fire", category: "Pokemon", stage: "Basic", rarity: "Common", mark: "G", image: "https://assets.tcgdex.net/en/sv/sv03.5/004", price: 0.25 },
  "sv03.5-005": { id: "sv03.5-005", name: "Charmeleon", set: "151", number: "005/165", hp: 100, type: "fire", category: "Pokemon", stage: "Stage1", rarity: "Uncommon", mark: "G", image: "https://assets.tcgdex.net/en/sv/sv03.5/005", price: 0.29 },
  "sv03.5-006": { id: "sv03.5-006", name: "Charizard ex", set: "151", number: "006/165", hp: 330, type: "fire", category: "Pokemon", stage: "Stage2", rarity: "Double rare", mark: "G", image: "https://assets.tcgdex.net/en/sv/sv03.5/006", price: 7.76 },
  "sv03.5-199": { id: "sv03.5-199", name: "Charizard ex", set: "151", number: "199/165", hp: 330, type: "fire", category: "Pokemon", stage: "Stage2", rarity: "Special illustration rare", mark: "G", image: "https://assets.tcgdex.net/en/sv/sv03.5/199", price: 279.59 },
} as const satisfies Record<string, RealCard>;

export type CardId = keyof typeof CARDS;

export function card(id: CardId): RealCard {
  return CARDS[id];
}

export function cardImage(c: RealCard, size: "low" | "high" = "low"): string {
  return `${c.image}/${size}.webp`;
}
