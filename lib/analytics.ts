"use client";

import { track as vercelTrack } from "@vercel/analytics";

/**
 * Intent telemetry.
 *
 * There is no app yet, so the job of this site is to measure *buying intent*
 * before anything is built. Every event below answers a question we need
 * answered before writing a line of Swift or Kotlin:
 *
 *   - which guides bring parents who convert, not just parents who read
 *   - which feature is the one they tap on (Vault? fakes? budget?)
 *   - iOS or Android first
 *   - does $13.99 survive contact with a real parent
 */
export type IntentEvent =
  /** A guide was read to the end (75% scroll + 30s dwell). */
  | { name: "guide_read"; props: { slug: string; cluster: string } }
  /** An in-article callout for a specific app feature was clicked. */
  | { name: "feature_interest"; props: { feature: string; source: string } }
  /** The waitlist form was opened. */
  | { name: "waitlist_open"; props: { source: string } }
  /** The waitlist form was submitted. The strongest signal we have. */
  | {
      name: "waitlist_join";
      props: {
        source: string;
        childAge: string;
        problem: string;
        platform: string;
      };
    }
  /** Which platform a parent says they want. Decides what we build first. */
  | { name: "platform_intent"; props: { platform: "ios" | "android"; source: string } }
  /** The pricing page was reached — a parent who is evaluating, not browsing. */
  | { name: "pricing_view"; props: { source: string } }
  /** A price tier was clicked. This is the price test. */
  | {
      name: "price_interest";
      props: { plan: string; interval: "monthly" | "annual" | "lifetime" };
    }
  /** The free quiz: started, and finished with a result. */
  | { name: "quiz_start"; props: Record<string, never> }
  | { name: "quiz_complete"; props: { risk: string; flagged: number } }
  /** The interest prompt appeared, and why. Never fires on page load. */
  | { name: "prompt_shown"; props: { trigger: string; path: string } }
  /** One answer inside the prompt. step 1 = problem, 2 = would-pay, 3 = email. */
  | { name: "prompt_answer"; props: { step: number; answer: string; trigger: string } }
  /** Closed without finishing. Which step they left on tells us where it asks too much. */
  | { name: "prompt_dismiss"; props: { step: number; trigger: string } }
  /**
   * The pay-intent ladder. reserve > trial_first > free_only > guides_only.
   * The number that matters is reserve as a share of everyone who answered.
   */
  | { name: "pay_intent"; props: { answer: string; trigger: string; problem: string } }
  /** Guides-only email list. Interest in the writing, not the app. */
  | { name: "newsletter_join"; props: { source: string } }
  /** Said yes to a 15-minute call. The rarest and most useful signal. */
  | { name: "call_optin"; props: { source: string; payIntent: string } };

export function track(event: IntentEvent): void {
  try {
    vercelTrack(event.name, event.props as Record<string, string | number | boolean>);
  } catch {
    // Telemetry must never break a page.
  }
}
