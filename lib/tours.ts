import type { CardId } from "@/lib/cards";

/**
 * Card tours: a real card, walked through one part at a time.
 *
 * Plain data, no React, so the same tours can drive the website's
 * <CardTour> and, later, the app's teaching screens. Each box is a
 * percentage of the card (x, y from the top-left; w, h in % of width and
 * height), measured on TCGdex's 600 × 825 scans of the Scarlet & Violet layout.
 *
 * Every step has two voices: `body` explains it to the grown-up, and `say`
 * is a line to read out to the child, so the tour teaches both at once.
 */
export interface TourBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface TourStep {
  title: string;
  box: TourBox;
  body: string;
  say?: string;
  /** Optional tag shown on the step, e.g. "Value clue". */
  tag?: string;
}

export interface Tour {
  id: string;
  title: string;
  card: CardId;
  /** A second card shown for comparison on the last step, if any. */
  compare?: CardId;
  steps: TourStep[];
}

export const TOURS: Record<string, Tour> = {
  "read-a-card": {
    id: "read-a-card",
    title: "Read your first card",
    card: "sv03.5-004",
    steps: [
      {
        title: "The name",
        box: { x: 18, y: 2.5, w: 40, h: 6 },
        body: "Which Pokémon this is. There are hundreds of different Charmander cards, so the name alone never identifies a card.",
        say: "Can you read its name? Let's sound it out together.",
      },
      {
        title: "Basic, Stage 1 or Stage 2",
        box: { x: 2, y: 2.5, w: 17, h: 4.5 },
        body: "A Basic can be played straight away. Stage 1 and Stage 2 cards must be placed on top of the Pokémon they evolve from.",
        say: "Basic means this one can start the game.",
      },
      {
        title: "HP: how tough it is",
        box: { x: 72, y: 2.5, w: 15, h: 6.5 },
        body: "Hit Points. When the damage on a Pokémon reaches this number, it's Knocked Out. Most Basics have 40 to 100; big ex cards go past 300.",
        say: "70 HP. How many hits of 10 would knock it out?",
        tag: "Maths",
      },
      {
        title: "The type",
        box: { x: 88.5, y: 2.5, w: 8, h: 6.5 },
        body: "The coloured symbol shows its type, here Fire. Type decides which Energy powers its attacks and what it's strong or weak against. It's also the easiest way to sort a pile.",
        say: "What colour is the symbol? Find another Fire card!",
      },
      {
        title: "The artwork",
        box: { x: 7.5, y: 9.5, w: 85.5, h: 38 },
        body: "On an ordinary card the picture sits in a frame. When the art spills over the whole card, you're usually holding a rare version.",
        tag: "Value clue",
      },
      {
        title: "Attacks",
        box: { x: 6, y: 59, w: 88, h: 19 },
        body: "Each attack shows its Energy cost on the left and its damage on the right. Steady Firebreathing needs two Fire Energy and does 30 damage. Beginners can ignore the small text at first.",
        say: "This attack needs two Fire Energy. Count the symbols!",
        tag: "Maths",
      },
      {
        title: "Weakness, resistance, retreat",
        box: { x: 3, y: 85.3, w: 94, h: 4.5 },
        body: "Weakness: Water attacks do double damage to this Pokémon. Retreat: discard one Energy to swap it with a Benched Pokémon.",
        say: "Water beats Fire, so a Water attack does times two!",
      },
      {
        title: "The regulation mark",
        box: { x: 2.6, y: 93, w: 4.4, h: 3.8 },
        body: "This single letter decides whether a card is allowed at official events. Older letters rotate out each year. At the kitchen table, every card is fine.",
      },
      {
        title: "Set and collector number",
        box: { x: 6.8, y: 93, w: 20.5, h: 4 },
        body: "The set code and number, 004 of 165, identify this exact card. This is what you search for to find its price.",
        tag: "Price check",
      },
      {
        title: "The rarity symbol",
        box: { x: 27.5, y: 93, w: 3.6, h: 4 },
        body: "A circle means common, a diamond uncommon, a star rare. Stars in gold, or a number higher than the set size, mean a special card worth checking.",
        tag: "Value clue",
      },
    ],
  },

  "spot-a-rare": {
    id: "spot-a-rare",
    title: "Spot a rare card",
    card: "sv03.5-199",
    compare: "sv03.5-006",
    steps: [
      {
        title: "Clue 1: the number is past the set size",
        box: { x: 6.5, y: 93, w: 22, h: 4 },
        body: "199 out of 165. Cards numbered beyond the set are 'secret rares', printed on top of the normal set. Always the first thing to check.",
        say: "Is the first number bigger than the second? That's a secret!",
        tag: "Value clue",
      },
      {
        title: "Clue 2: gold stars",
        box: { x: 28, y: 93, w: 5.6, h: 4 },
        body: "Two gold stars mark a Special Illustration Rare, one of the rarest prints in a set.",
        tag: "Value clue",
      },
      {
        title: "Clue 3: art across the whole card",
        box: { x: 3, y: 15, w: 94, h: 40 },
        body: "No frame around the picture: the illustration fills the card, text sits on top. Full-card art is the look of a collector print.",
        say: "Where does the picture stop? It doesn't!",
        tag: "Value clue",
      },
      {
        title: "ex: a powerful Pokémon",
        box: { x: 18, y: 2.5, w: 40, h: 6.5 },
        body: "'ex' after a name means a stronger Pokémon with high HP. The catch: when it's Knocked Out, your opponent takes two Prize cards, not one.",
      },
      {
        title: "Evolves from…",
        box: { x: 2, y: 6, w: 48, h: 10 },
        body: "Stage 2: it can only be played on top of a Charmeleon, which goes on a Charmander. The commonest reason a favourite card 'doesn't work'.",
        say: "Which Pokémon does it grow from? Let's find it in the pile.",
      },
      {
        title: "The rule box",
        box: { x: 34, y: 89, w: 63, h: 7.5 },
        body: "Special Pokémon carry a rule box explaining their extra rule, here the two-Prize-card rule for ex.",
      },
      {
        title: "Check the price the right way",
        box: { x: 6.5, y: 93, w: 22, h: 4 },
        body: "Search the name plus the number (\"Charizard ex 199/165\") and look at what it has sold for, not asking prices. This one is about $280. The regular Charizard ex from the same set, number 006, is about $8.",
        tag: "Price check",
      },
    ],
  },
};
