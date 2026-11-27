import { createClient } from "@supabase/supabase-js";

export interface WaitlistEntry {
  email: string;
  /** Age band rather than a birth date — we never need more than this. */
  childAge: string;
  /** Which problem brought them. The most useful field on the form. */
  problem: string;
  platform: string;
  /** Which page they came from, so we can see which guides convert. */
  source: string;
  /** "app" for the waitlist, "newsletter" for guides only. */
  list?: string;
  /** reserve | trial_first | free_only | guides_only | "" (inline form, not asked). */
  payIntent?: string;
  /** Happy to do a 15-minute call. */
  callOk?: boolean;
  /** Also wants the occasional guide email. Separate consent from the launch email. */
  newsletter?: boolean;
  /** What opened the prompt: guide_read, quiz_complete, exit_intent, pricing… */
  trigger?: string;
}

export interface WaitlistResult {
  ok: boolean;
  /** True when no store is configured, so dev doesn't need Supabase. */
  stored: boolean;
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(input: Partial<WaitlistEntry>): string | null {
  if (!input.email || !EMAIL.test(input.email)) return "That email doesn't look right.";
  if (input.email.length > 254) return "That email is too long.";
  for (const k of ["childAge", "problem", "platform", "source", "list", "payIntent", "trigger"] as const) {
    if (input[k] && String(input[k]).length > 120) return "Something in that form was too long.";
  }
  return null;
}

export async function addToWaitlist(entry: WaitlistEntry): Promise<WaitlistResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    // Not configured yet. Don't lose the signup silently, and don't fail the UI.
    console.info("[waitlist] no store configured, entry not persisted:", entry.email);
    return {
      ok: true,
      stored: false,
      message: entry.list === "newsletter" ? "You're subscribed." : "You're on the list.",
    };
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("waitlist").insert({
    email: entry.email.toLowerCase().trim(),
    child_age: entry.childAge,
    problem: entry.problem,
    platform: entry.platform,
    source: entry.source,
    list: entry.list ?? "app",
    pay_intent: entry.payIntent || null,
    call_ok: entry.callOk ?? false,
    newsletter: entry.newsletter ?? false,
    trigger: entry.trigger || null,
  });

  if (error) {
    // 23505 = unique violation: they already signed up. That is a success.
    if (error.code === "23505") {
      // Already on the list — but a later answer (a reservation, a call yes) is
      // stronger than the first one, so keep the upgrade rather than drop it.
      await supabase
        .from("waitlist")
        .update({
          ...(entry.payIntent ? { pay_intent: entry.payIntent } : {}),
          ...(entry.callOk ? { call_ok: true } : {}),
          ...(entry.newsletter ? { newsletter: true } : {}),
          ...(entry.list === "app" ? { list: "app" } : {}),
        })
        .eq("email", entry.email.toLowerCase().trim());
      return { ok: true, stored: true, message: "You're already on the list — we've updated your answers." };
    }
    console.error("[waitlist] insert failed:", error.message);
    return { ok: false, stored: false, message: "Couldn't save that — try again in a moment." };
  }

  return {
    ok: true,
    stored: true,
    message: entry.list === "newsletter" ? "You're subscribed." : "You're on the list.",
  };
}
