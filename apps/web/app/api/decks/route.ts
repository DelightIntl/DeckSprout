import { NextResponse } from "next/server";
import { getDecks, getFormat } from "@deck60/catalog";

/** GET /api/decks — current archetypes and their reference lists. */
export function GET() {
  return NextResponse.json(
    { format: getFormat(), decks: getDecks() },
    { headers: { "cache-control": "public, max-age=600, s-maxage=86400" } },
  );
}
