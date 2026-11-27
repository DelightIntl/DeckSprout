"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import {
  announceEngaged,
  hasJoined,
  markDismissed,
  markShownThisSession,
  onEngaged,
  recentlyDismissed,
  shownThisSession,
  type PromptTrigger,
} from "@/lib/engagement";
import { JoinFlow } from "./JoinFlow";

/**
 * The family-list popup. It carries the same step-by-step JoinFlow as the
 * inline section, and follows the rules in docs/11-validation.md:
 *
 *  - Earned, never on arrival: a guide read to the end, the binder check
 *    finished, desktop exit intent after 25s, or a button the parent pressed.
 *  - Non-modal: a corner card on desktop, a bottom sheet on phones capped at
 *    about 60% of the screen. No backdrop, no scroll lock.
 *  - Once a session; quiet for 14 days after "Not now"; never after joining.
 */
export function InterestPrompt() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [trigger, setTrigger] = useState<PromptTrigger>("manual");
  const openedAt = useRef(Date.now());

  const quietPage = pathname.startsWith("/legal");

  const show = useCallback(
    (t: PromptTrigger, force = false) => {
      if (!force) {
        if (quietPage || hasJoined() || recentlyDismissed() || shownThisSession()) return;
        const inline = document.querySelector("[data-waitlist-form]");
        if (inline) {
          const r = inline.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) return;
        }
      }
      markShownThisSession();
      setTrigger(t);
      setDone(false);
      setOpen(true);
      track({ name: "prompt_shown", props: { trigger: t, path: pathname } });
    },
    [pathname, quietPage],
  );

  useEffect(() => onEngaged((d) => show(d.trigger, Boolean(d.force))), [show]);

  useEffect(() => {
    openedAt.current = Date.now();
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 8) return;
      if (Date.now() - openedAt.current < 25_000) return;
      show("exit_intent");
    };
    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, [pathname, show]);

  const close = useCallback(() => {
    if (!done) {
      markDismissed();
      track({ name: "prompt_dismiss", props: { trigger } });
    }
    setOpen(false);
  }, [done, trigger]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Join the family list"
      className="ip-enter fixed inset-x-0 bottom-0 z-40 max-h-[62dvh] overflow-y-auto rounded-t-[28px] border border-rule-strong bg-surface px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-12px_40px_-8px_rgb(43_45_37_/_0.3)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-h-[min(680px,calc(100dvh-3rem))] sm:w-[440px] sm:rounded-[28px] sm:p-6"
    >
      <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-rule sm:hidden" aria-hidden="true" />
      <div className="mb-1 flex justify-end">
        <button
          type="button"
          onClick={close}
          className="-mr-2 inline-flex h-10 items-center rounded-full px-3 text-sm font-semibold text-ink-muted transition-colors hover:bg-ground-deep hover:text-ink"
        >
          {done ? "Close" : "Not now"}
        </button>
      </div>
      <JoinFlow source={`popup:${pathname}`} trigger={trigger} onDone={() => setDone(true)} autoFocus />
    </div>
  );
}

/** A button that opens the popup on request. */
export function OpenPromptButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => announceEngaged({ trigger: "manual", force: true })}>
      {children}
    </button>
  );
}
