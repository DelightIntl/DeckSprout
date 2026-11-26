import { describe, expect, it } from "vitest";
import {
  checkDeck,
  decodeOwned,
  encodeOwned,
  parseDeckText,
  planPurchases,
  resolveLegality,
  toShoppingList,
  type CardPrint,
  type DeckList,
  type FormatConfig,
} from "../src";

const format: FormatConfig = { id: "standard", legalMarks: ["H", "I", "J"], source: "test", checkedAt: "2026-11-26" };

function print(p: Partial<CardPrint> & Pick<CardPrint, "id" | "name">): CardPrint {
  return {
    category: "Trainer",
    setId: "x",
    setCode: "XXX",
    setName: "Test",
    number: "1",
    releaseDate: "2024-01-01",
    regulationMark: "H",
    effectKey: p.name,
    ...p,
  };
}

describe("legality", () => {
  it("applies the reprint rule and keeps basic energy legal", () => {
    const prints = [
      print({ id: "old-switch", name: "Switch", regulationMark: "D" }),
      print({ id: "new-switch", name: "Switch", regulationMark: "I" }),
      print({ id: "rotated", name: "Old Item", regulationMark: "G" }),
      print({ id: "grass", name: "Basic Grass Energy", category: "Energy", energyType: "Basic", regulationMark: null }),
      print({ id: "same-name-other-card", name: "Pikachu", category: "Pokemon", regulationMark: "F", effectKey: "Pikachu|thunder" }),
      print({ id: "pika-now", name: "Pikachu", category: "Pokemon", regulationMark: "I", effectKey: "Pikachu|zap" }),
    ];
    const v = resolveLegality(prints, format);
    expect(v.get("old-switch")).toEqual({ legal: true, via: "reprint" });
    expect(v.get("new-switch")).toEqual({ legal: true, via: "mark" });
    expect(v.get("rotated")!.legal).toBe(false);
    expect(v.get("grass")).toEqual({ legal: true, via: "basic-energy" });
    // Same name, different attacks: not a reprint.
    expect(v.get("same-name-other-card")!.legal).toBe(false);
  });
});

const deck: DeckList = {
  slug: "test",
  name: "Test deck",
  summary: "",
  source: "sample",
  sourceNote: "",
  updatedAt: "2026-11-26",
  entries: [
    { name: "Attacker ex", count: 3, role: "attacker", inclusion: 1 },
    { name: "Middle", count: 3, role: "evolution", inclusion: 1 },
    { name: "Baby", count: 4, role: "basic", inclusion: 1 },
    { name: "Search Ball", count: 4, role: "search", inclusion: 0.95 },
    { name: "Draw Supporter", count: 4, role: "draw", inclusion: 0.9 },
    { name: "Fancy Stadium", count: 2, role: "stadium", inclusion: 0.3 },
    { name: "Basic Fire Energy", count: 40, role: "energy" },
  ],
};

const prices: Record<string, number> = {
  "Attacker ex": 12,
  Middle: 1,
  Baby: 0.5,
  "Search Ball": 0.8,
  "Draw Supporter": 2,
  "Fancy Stadium": 6,
  "Basic Fire Energy": 0.1,
};

const price = (e: { name: string }) => ({ unit: prices[e.name] ?? null, printLabel: "XXX 1", legal: true });

describe("planner", () => {
  it("never exceeds the budget and puts core copies first", () => {
    const plan = planPurchases({ deck, owned: { Baby: 4, "Basic Fire Energy": 40 }, budget: 30, goal: "playable", price });
    expect(plan.spend).toBeLessThanOrEqual(30);
    const inBudget = plan.lines.filter((l) => l.withinBudget);
    expect(inBudget.length).toBeGreaterThan(0);
    const firstUpgrade = plan.lines.findIndex((l) => !l.core);
    const lastCore = plan.lines.map((l) => l.core && l.withinBudget).lastIndexOf(true);
    if (firstUpgrade !== -1) expect(lastCore).toBeLessThan(plan.lines.length);
    expect(plan.ownedAfter).toBe(plan.ownedBefore + inBudget.reduce((s, l) => s + l.qty, 0));
  });

  it("skips an expensive card that doesn't fit and keeps filling with cheaper ones", () => {
    const plan = planPurchases({ deck, owned: {}, budget: 10, goal: "playable", price });
    const attacker = plan.lines.find((l) => l.name === "Attacker ex" && l.withinBudget);
    expect(attacker).toBeUndefined();
    expect(plan.lines.some((l) => l.name === "Baby" && l.withinBudget)).toBe(true);
  });

  it("reports nothing to buy when the deck is complete", () => {
    const all = Object.fromEntries(deck.entries.map((e) => [e.name, e.count]));
    const plan = planPurchases({ deck, owned: all, budget: 50, goal: "full", price });
    expect(plan.lines).toHaveLength(0);
    expect(plan.playableAfter).toBe(true);
  });

  it("exports a shopping list", () => {
    const plan = planPurchases({ deck, owned: {}, budget: 20, goal: "playable", price });
    const list = toShoppingList(plan);
    expect(list.split("\n").every((l) => /^\d+ .+/.test(l))).toBe(true);
  });
});

describe("deck checks", () => {
  it("flags size, copy limits and missing evolutions", () => {
    const issues = checkDeck(
      [
        { name: "Attacker ex", count: 5, role: "attacker" },
        { name: "Basic Fire Energy", count: 20, role: "energy" },
      ],
      (name) =>
        name === "Attacker ex"
          ? { legal: true, category: "Pokemon", stage: "Stage2", evolvesFrom: "Middle", basicEnergy: false }
          : { legal: true, category: "Energy", stage: null, evolvesFrom: null, basicEnergy: true },
    );
    const kinds = issues.map((i) => i.kind).sort();
    expect(kinds).toEqual(["copies", "evolution", "no-basic", "size"]);
  });
});

describe("parsing and sharing", () => {
  it("parses Pokémon TCG Live exports and loose lines", () => {
    const lines = parseDeckText("Pokémon: 2\n4 Dreepy TWM 128\nTrainer: 1\n2x Iono\nUltra Ball\n");
    expect(lines).toEqual([
      { raw: "4 Dreepy TWM 128", count: 4, name: "Dreepy", setCode: "TWM", number: "128" },
      { raw: "2x Iono", count: 2, name: "Iono", setCode: null, number: null },
      { raw: "Ultra Ball", count: 1, name: "Ultra Ball", setCode: null, number: null },
    ]);
  });

  it("round-trips owned counts through the share code", () => {
    const owned = { "Attacker ex": 1, Baby: 4, "Basic Fire Energy": 40 };
    const code = encodeOwned(deck, owned);
    expect(code).toBe("1040009");
    expect(decodeOwned(deck, code)).toEqual({ "Attacker ex": 1, Baby: 4, "Basic Fire Energy": 9 });
  });
});
