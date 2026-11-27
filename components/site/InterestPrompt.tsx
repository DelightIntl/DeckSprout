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
import { CARDS, cardImage, type CardId } from "@/lib/cards";

/**
 * The family-list popup. It carries the same step-by-step JoinFlow as the
 * inline section, and follows the rules in docs/11-validation.md:
 *
 *  - Earned, never on arrival: a guide read to the end, the binder check
 *    finished, desktop exit intent after 25s, or a button the parent pressed.
 *  - Centred dialog (owner's call, 2026-11-27): it only ever opens after the
 *    parent got value, so it is not a page-load interstitial. Escape, the
 *    close button, "Not now" and a tap outside all close it.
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

  // Lock the page behind the dialog while it's open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgb(31_32_26_/_0.55)] p-4 backdrop-blur-[3px] sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Join the family list"
        className="ip-enter relative max-h-[92dvh] w-full max-w-[540px] overflow-y-auto rounded-[30px] bg-surface shadow-[0_30px_80px_-20px_rgb(0_0_0_/_0.5)]"
      >
        {/* A cheerful band of real cards across the top */}
        <div className="relative h-28 overflow-hidden rounded-t-[30px] bg-step-1 sm:h-32">
          <div className="absolute inset-x-0 -bottom-10 flex justify-center gap-0">
            {(["sv03.5-001", "sv03.5-004", "sv03.5-025", "sv03.5-007"] as const).map((id, n) => (
              <span key={id} className="w-20 sm:w-24" style={{ transform: `rotate(${(n - 1.5) * 7}deg) translateY(${Math.abs(n - 1.5) * 8}px)` }}>
                <MiniCard id={id} />
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={done ? "Close" : "Not now, close"}
            className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink shadow-[var(--shadow-card)] hover:bg-surface"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <div className="p-5 pb-6 sm:p-8">
          <JoinFlow source={`popup:${pathname}`} trigger={trigger} onDone={() => setDone(true)} autoFocus />
          {!done && (
            <button
              type="button"
              onClick={close}
              className="mt-4 w-full rounded-full py-2 text-sm font-semibold text-ink-muted hover:text-ink"
            >
              Not now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function MiniCard({ id }: { id: CardId }) {
  const c = CARDS[id];
  return (
    <span className="card-slip relative block overflow-hidden shadow-[var(--shadow-lift)] ring-2 ring-surface">
      {/* eslint-disable-next-line @next/next/no-img-element -- remote card scan */}
      <img src={cardImage(c)} alt="" width={245} height={342} className="absolute inset-0 h-full w-full object-cover" />
    </span>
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
