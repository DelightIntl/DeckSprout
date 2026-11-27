import { NextResponse } from "next/server";
import { addToWaitlist, validate, type WaitlistEntry } from "@/lib/waitlist";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: Partial<WaitlistEntry>;
  try {
    body = (await request.json()) as Partial<WaitlistEntry>;
  } catch {
    return NextResponse.json({ ok: false, message: "That didn't come through properly." }, { status: 400 });
  }

  const problem = validate(body);
  if (problem) return NextResponse.json({ ok: false, message: problem }, { status: 400 });

  const s = (v: unknown) => (v == null ? "" : String(v));
  const result = await addToWaitlist({
    email: s(body.email),
    role: s(body.role),
    childAge: s(body.childAge),
    stage: s(body.stage),
    help: s(body.help),
    appInterest: body.appInterest === true,
    platform: s(body.platform),
    callOk: body.callOk === true,
    source: s(body.source) || "unknown",
    trigger: s(body.trigger),
  });

  return NextResponse.json({ ok: result.ok, message: result.message }, { status: result.ok ? 200 : 500 });
}
