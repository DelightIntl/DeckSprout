import { createClient } from "@supabase/supabase-js";

/** One row of the family list. Every field but email comes from a single tap. */
export interface WaitlistEntry {
  email: string;
  /** parent | grandparent | teacher | player */
  role: string;
  /** Age band, never a birth date. */
  childAge: string;
  /** collecting | starting | playing | shop */
  stage: string;
  /** Comma-separated: first-game, family-games, learning, what-to-buy, safety, spending */
  help: string;
  /** Ticked "tell me if a family app comes along". */
  appInterest: boolean;
  platform: string;
  /** Happy to do a 15-minute chat. */
  callOk: boolean;
  /** Page they joined from, so we can see which guides convert. */
  source: string;
  /** inline | guide_read | quiz_complete | exit_intent | manual */
  trigger: string;
}

export interface WaitlistResult {
  ok: boolean;
  stored: boolean;
  message: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(input: Partial<WaitlistEntry>): string | null {
  if (!input.email || !EMAIL.test(input.email)) return "That email doesn't look right.";
  if (input.email.length > 254) return "That email is too long.";
  for (const k of ["role", "childAge", "stage", "help", "platform", "source", "trigger"] as const) {
    if (input[k] && String(input[k]).length > 200) return "Something in that form was too long.";
  }
  return null;
}

export async function addToWaitlist(entry: WaitlistEntry): Promise<WaitlistResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.info("[family-list] no store configured, entry not persisted:", entry.email);
    return { ok: true, stored: false, message: "You're in." };
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const row = {
    email: entry.email.toLowerCase().trim(),
    role: entry.role || null,
    child_age: entry.childAge || null,
    stage: entry.stage || null,
    help: entry.help || null,
    app_interest: entry.appInterest,
    platform: entry.platform || null,
    call_ok: entry.callOk,
    source: entry.source,
    trigger: entry.trigger || null,
  };
  const { error } = await supabase.from("waitlist").insert(row);

  if (error) {
    if (error.code === "23505") {
      // Already on the list: keep their newest answers.
      const { email, ...rest } = row;
      await supabase.from("waitlist").update(rest).eq("email", email);
      return { ok: true, stored: true, message: "You're already in — we've updated your answers." };
    }
    console.error("[family-list] insert failed:", error.message);
    return { ok: false, stored: false, message: "Couldn't save that. Try again in a moment?" };
  }
  return { ok: true, stored: true, message: "You're in." };
}
