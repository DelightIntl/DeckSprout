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

/*
 * The DeckSprout Supabase project. Both values are public by design (the
 * publishable key can only call join_family_list; the table itself has RLS on
 * and no policies), so they ship as defaults and env vars can override them.
 */
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://nwmrdemviiscasicafvd.supabase.co";
const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_3KYVkXsW8oaUz765gQ4fYA_SWKLAupz";

export async function addToWaitlist(entry: WaitlistEntry): Promise<WaitlistResult> {
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  const { error } = await supabase.rpc("join_family_list", {
    p_email: entry.email,
    p_role: entry.role || null,
    p_child_age: entry.childAge || null,
    p_stage: entry.stage || null,
    p_help: entry.help || null,
    p_app_interest: entry.appInterest,
    p_platform: entry.platform || null,
    p_call_ok: entry.callOk,
    p_source: entry.source,
    p_trigger: entry.trigger || null,
  });

  if (error) {
    console.error("[family-list] join failed:", error.message);
    if (error.code === "22023") return { ok: false, stored: false, message: "That email doesn't look right." };
    return { ok: false, stored: false, message: "Couldn't save that. Try again in a moment?" };
  }
  return { ok: true, stored: true, message: "You're in." };
}
