import { NextResponse } from "next/server";
import { searchCards } from "@deck60/catalog";

/** GET /api/cards?q=name — card search with legality. Used by web and (later) mobile. */
export function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  const results = searchCards(q, 8).map((c) => ({
    name: c.name,
    slug: c.slug,
    legal: c.legal,
    rotatingAt: c.rotatingAt,
    category: c.category,
    cheapest: c.cheapest ? { price: c.cheapest.price, print: `${c.cheapest.print.setCode} ${c.cheapest.print.number}` } : null,
  }));
  return NextResponse.json({ results }, { headers: { "cache-control": "public, max-age=300, s-maxage=3600" } });
}
