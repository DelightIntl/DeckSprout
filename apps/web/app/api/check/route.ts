import { NextResponse } from "next/server";
import { getCard, getFormat, slipFor } from "@deck60/catalog";
import { parseDeckText } from "@deck60/engine";

export interface CheckRow {
  raw: string;
  count: number;
  name: string;
  status: "legal" | "rotating" | "rotated" | "unknown";
  slug: string | null;
  via: string | null;
  image: string | null;
}

/** POST /api/check { text } — check a pasted list line by line against Standard. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { text?: unknown } | null;
  const text = typeof body?.text === "string" ? body.text.slice(0, 20000) : "";
  if (!text.trim()) return NextResponse.json({ error: "Paste at least one card name." }, { status: 400 });
  const rows: CheckRow[] = parseDeckText(text)
    .slice(0, 200)
    .map((l) => {
      const c = getCard(l.name);
      return {
        raw: l.raw,
        count: l.count,
        name: c?.name ?? l.name,
        status: !c ? "unknown" : !c.legal ? "rotated" : c.rotatingAt ? "rotating" : "legal",
        slug: c?.slug ?? null,
        via: c?.via ?? null,
        image: c ? slipFor(c.name).image : null,
      };
    });
  const f = getFormat();
  return NextResponse.json({ rows, legalMarks: f.legalMarks, upcoming: f.upcoming });
}
