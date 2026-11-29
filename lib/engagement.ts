"use client";

/**
 * The tiny bus between "the parent just got value" and the interest prompt.
 *
 * Pages never open the prompt directly on load. They announce that something
 * worth acting on happened — a guide was read to the end, the binder check
 * finished, a price was clicked — and the prompt decides whether this is a
 * good moment (see InterestPrompt for the rules).
 */

export type PromptTrigger =
  | "guide_read"
  | "quiz_complete"
  | "browse"
  | "exit_intent"
  | "manual";

export interface EngagedDetail {
  trigger: PromptTrigger;
  /** Optional context, e.g. the guide slug or the quiz risk band. */
  context?: string;
  /** True when the parent asked for it (a button), which skips the frequency cap. */
  force?: boolean;
  /** Which store button opened the waitlist, to preselect the phone. */
  platform?: "ios" | "android" | "any";
}

const EVENT = "ds:engaged";

export function announceEngaged(detail: EngagedDetail): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<EngagedDetail>(EVENT, { detail }));
}

export function onEngaged(fn: (d: EngagedDetail) => void): () => void {
  const handler = (e: Event) => fn((e as CustomEvent<EngagedDetail>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

/* ── Memory, kept on the device only ─────────────────────────────── */

const JOINED = "ds.joined";
const DISMISSED_AT = "ds.prompt.dismissedAt";
const SHOWN_SESSION = "ds.prompt.shown";

/** After a dismissal, stay quiet for this long. */
const QUIET_DAYS = 14;

function safe<T>(fn: () => T, fallback: T): T {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export function markJoined(kind: "app" | "newsletter"): void {
  safe(() => localStorage.setItem(JOINED, kind), undefined);
}

export function hasJoined(): boolean {
  return safe(() => localStorage.getItem(JOINED) !== null, false);
}

export function markDismissed(): void {
  safe(() => localStorage.setItem(DISMISSED_AT, String(Date.now())), undefined);
}

export function recentlyDismissed(): boolean {
  return safe(() => {
    const at = Number(localStorage.getItem(DISMISSED_AT) ?? 0);
    return at > 0 && Date.now() - at < QUIET_DAYS * 86_400_000;
  }, false);
}

export function shownThisSession(): boolean {
  return safe(() => sessionStorage.getItem(SHOWN_SESSION) === "1", false);
}

export function markShownThisSession(): void {
  safe(() => sessionStorage.setItem(SHOWN_SESSION, "1"), undefined);
}
