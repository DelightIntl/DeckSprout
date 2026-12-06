"use client";

import { track as vercelTrack } from "@vercel/analytics";

/**
 * Intent telemetry, through Vercel Web Analytics custom events (Pro plan).
 *
 * The site is a guide library. These events tell us which guides hold a parent,
 * which steps of the path they reach, and what families want help with, so
 * the next guides — and anything built later — follow evidence, not guesses.
 */
type EarlyProps = { angle: string; price: string };

export type IntentEvent =
  /** A guide was read to the end (75% scrolled + 30s on page). */
  | { name: "guide_read"; props: { slug: string; cluster: string } }
  /** A link to an official Pokémon product or resource was followed. */
  | { name: "official_click"; props: { href: string; source: string } }
  /** The family list: first tap, each answer, and the email at the end. */
  | { name: "join_start"; props: { source: string; trigger: string } }
  | { name: "join_answer"; props: { step: string; answer: string; source: string } }
  | {
      name: "join_complete";
      props: {
        source: string;
        trigger: string;
        role: string;
        childAge: string;
        stage: string;
        help: string;
        appInterest: boolean;
      };
    }
  /** Ticked "tell me if a family app comes along", with their phone. */
  | { name: "platform_intent"; props: { platform: "ios" | "android"; source: string } }
  /** Happy to do a 15-minute chat. The interview list. */
  | { name: "call_optin"; props: { source: string; stage: string } }
  /** The popup: shown (and why), and closed early. */
  | { name: "prompt_shown"; props: { trigger: string; path: string } }
  | { name: "prompt_dismiss"; props: { trigger: string } }
  /** Any app button: store buttons, "Get the family app", "Join the waitlist". */
  | { name: "cta_click"; props: { cta: string; placement: string; platform: string; path: string; live: boolean } }
  /** The ad landing page (/early-access). Every event carries the angle and the price shown. */
  | { name: "landing_page_view"; props: EarlyProps & { utm_source: string; utm_content: string } }
  | { name: "pricing_viewed"; props: EarlyProps }
  | { name: "early_access_clicked"; props: EarlyProps & { placement: string } }
  | { name: "feature_picked"; props: EarlyProps & { feature: string } }
  /** The core number: what a parent says after seeing the real price. Fires before any email. */
  | { name: "pay_intent"; props: EarlyProps & { answer: string } }
  | { name: "price_accepted"; props: EarlyProps & { plan: string } }
  | { name: "fair_price"; props: EarlyProps & { answer: string } }
  | { name: "waitlist_completed"; props: EarlyProps & { pay_intent: string; feature: string } }
  | { name: "beta_volunteer"; props: EarlyProps }
  /** The binder check. */
  | { name: "quiz_start"; props: Record<string, never> }
  | { name: "quiz_complete"; props: { risk: string; flagged: number } };

export function track(event: IntentEvent): void {
  try {
    vercelTrack(event.name, event.props as Record<string, string | number | boolean>);
  } catch {
    // Telemetry must never break a page.
  }
}
