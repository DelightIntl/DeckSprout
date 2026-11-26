"use client";

export type EventName =
  | "planner_started"
  | "deck_selected"
  | "owned_updated"
  | "plan_built"
  | "budget_changed"
  | "list_copied"
  | "cart_opened"
  | "plan_shared"
  | "legality_checked"
  | "rotation_checked";

const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

function distinctId(): string {
  try {
    let id = localStorage.getItem("dk.id");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("dk.id", id);
    }
    return id;
  } catch {
    return "anonymous";
  }
}

/** Funnel events. No personal data; owned cards are never sent. */
export function track(event: EventName, properties: Record<string, string | number | boolean | null> = {}) {
  if (!KEY) {
    if (process.env.NODE_ENV === "development") console.debug("[track]", event, properties);
    return;
  }
  const body = JSON.stringify({
    api_key: KEY,
    event,
    distinct_id: distinctId(),
    properties: { ...properties, $current_url: location.pathname },
  });
  const sent = typeof navigator.sendBeacon === "function" && navigator.sendBeacon(`${HOST}/capture/`, body);
  if (!sent) fetch(`${HOST}/capture/`, { method: "POST", body, keepalive: true }).catch(() => {});
}
