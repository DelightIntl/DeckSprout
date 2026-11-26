import { NextResponse } from "next/server";
import { getDeck, quote } from "@deck60/catalog";
import { planPurchases, type Owned } from "@deck60/engine";

/**
 * POST /api/plan { deck, owned, budget, goal } — the same engine the web
 * planner runs, as JSON. The future iOS/Android app and the phase 3 AI
 * assistant call this instead of re-implementing the ranking.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const deck = typeof body?.deck === "string" ? getDeck(body.deck) : null;
  if (!deck) return NextResponse.json({ error: "Unknown deck. GET /api/decks lists the current ones." }, { status: 404 });
  const budget = Number(body?.budget);
  if (!Number.isFinite(budget) || budget < 0 || budget > 10000)
    return NextResponse.json({ error: "budget must be a number of dollars between 0 and 10000." }, { status: 400 });
  const owned: Owned = {};
  if (body?.owned && typeof body.owned === "object") {
    for (const [k, v] of Object.entries(body.owned as Record<string, unknown>)) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 0) owned[k] = Math.floor(n);
    }
  }
  const goal = body?.goal === "full" ? "full" : "playable";
  return NextResponse.json(planPurchases({ deck, owned, budget, goal, price: quote }));
}
