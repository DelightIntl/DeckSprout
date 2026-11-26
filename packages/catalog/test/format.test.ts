import { describe, expect, it } from "vitest";
import type { CardPrint } from "@deck60/engine";
import { resolveFormat } from "../src/format";

const p = (mark: string | null, releaseDate: string): CardPrint => ({
  id: `${mark}-${releaseDate}`, name: "x", category: "Trainer", setId: "s", setCode: "S", setName: "S",
  number: "1", releaseDate, regulationMark: mark, effectKey: "x",
});
const prints = [p("G", "2023-04-01"), p("H", "2024-03-01"), p("I", "2025-03-01"), p("J", "2025-11-01"), p("K", "2027-01-20")];
const rotations = [{ effective: "2026-04-10", legalMarks: ["H", "I", "J"] }, { effective: "2027-04-09", legalMarks: ["I", "J", "K"] }];

describe("season-aware format", () => {
  it("adds marks from sets released after the current rotation", () => {
    const f = resolveFormat(prints, rotations, [], new Date("2027-02-01"));
    expect(f.legalMarks).toEqual(["H", "I", "J", "K"]);
    expect(f.upcoming?.effective).toBe("2027-04-09");
    expect(f.rotatingMarks).toEqual(["H"]);
  });
  it("flips on the rotation date with no code change", () => {
    const f = resolveFormat(prints, rotations, [], new Date("2027-04-09"));
    expect(f.legalMarks).toEqual(["I", "J", "K"]);
    expect(f.upcoming).toBeNull();
  });
  it("falls back to marks derived from card data with no calendar entry", () => {
    const f = resolveFormat(prints, [], ["H", "I"], new Date("2026-01-01"));
    expect(f.legalMarks).toEqual(["H", "I"]);
  });
});
