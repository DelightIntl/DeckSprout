import { NextResponse } from "next/server";
import { addEarlyAccess, angleFrom, priceFrom, validateEarlyAccess, type EarlyAccessEntry } from "@/lib/earlyAccess";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: Partial<EarlyAccessEntry>;
  try {
    body = (await request.json()) as Partial<EarlyAccessEntry>;
  } catch {
    return NextResponse.json({ ok: false, message: "That didn't come through properly." }, { status: 400 });
  }

  const problem = validateEarlyAccess(body);
  if (problem) return NextResponse.json({ ok: false, message: problem }, { status: 400 });

  const s = (v: unknown) => (v == null ? "" : String(v));
  const result = await addEarlyAccess({
    email: s(body.email),
    payIntent: body.payIntent!,
    priceSeen: priceFrom(s(body.priceSeen)),
    angle: angleFrom(s(body.angle)),
    feature: s(body.feature),
    fairPrice: s(body.fairPrice),
    childAge: s(body.childAge),
    platform: s(body.platform),
    trialOk: body.trialOk === true,
    utmSource: s(body.utmSource),
    utmMedium: s(body.utmMedium),
    utmCampaign: s(body.utmCampaign),
    utmContent: s(body.utmContent),
  });

  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
