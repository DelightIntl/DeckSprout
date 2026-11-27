import { NextResponse } from "next/server";
import { addToWaitlist, validate, type WaitlistEntry } from "@/lib/waitlist";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: Partial<WaitlistEntry>;
  try {
    body = (await request.json()) as Partial<WaitlistEntry>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "That didn't come through properly." },
      { status: 400 },
    );
  }

  const problem = validate(body);
  if (problem) {
    return NextResponse.json({ ok: false, message: problem }, { status: 400 });
  }

  const result = await addToWaitlist({
    email: String(body.email),
    childAge: String(body.childAge ?? ""),
    problem: String(body.problem ?? ""),
    platform: String(body.platform ?? ""),
    source: String(body.source ?? "unknown"),
    list: body.list === "newsletter" ? "newsletter" : "app",
    payIntent: String(body.payIntent ?? ""),
    callOk: body.callOk === true,
    newsletter: body.newsletter === true,
    trigger: String(body.trigger ?? ""),
  });

  return NextResponse.json(
    { ok: result.ok, message: result.message },
    { status: result.ok ? 200 : 500 },
  );
}
