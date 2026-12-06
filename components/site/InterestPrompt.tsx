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
 *  - Never on arrival: a guide read to the end, the binder check finished,
 *    three content blocks browsed after six seconds, desktop exit intent
 *    after 25s, or a button the parent pressed.
 *  - Centred dialog (owner's call, 2026-11-27): it only ever opens after the
 *    parent got value, so it is not a page-load interstitial. Escape, the
 *    close button, "Not now" and a tap outside all close it.
 *  - Once a session; quiet for 14 days after "Not now"; never after joining.
 */
export function InterestPrompt({ auto = false }: { auto?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [trigger, setTrigger] = useState<PromptTrigger>("manual");
  const [requestMobileApp, setRequestMobileApp] = useState(false);
  const [waitlist, setWaitlist] = useState(false);
  const [platform, setPlatform] = useState<"ios" | "android" | undefined>(undefined);
  const openedAt = useRef(Date.now());

  // The ad landing page has its own form; a second prompt on top of it would be noise.
  const quietPage = pathname.startsWith("/legal") || pathname.startsWith("/early-access");

  const show = useCallback(
    (t: PromptTrigger, force = false, appRequest = false, list = false, phone?: "ios" | "android") => {
      if (!force) {
        if (!auto) return;
        if (quietPage || hasJoined() || recentlyDismissed() || shownThisSession()) return;
        const inline = document.querySelector("[data-waitlist-form]");
        if (inline) {
          const r = inline.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) return;
        }
      }
      markShownThisSession();
      setTrigger(t);
      setRequestMobileApp(appRequest || list);
      setWaitlist(list);
      setPlatform(phone);
      setDone(false);
      setOpen(true);
      track({ name: "prompt_shown", props: { trigger: t, path: pathname } });
    },
    [pathname, quietPage, auto],
  );

  useEffect(
    () =>
      onEngaged((d) =>
        show(d.trigger, Boolean(d.force), d.context === "mobile_app", d.context === "waitlist", d.platform === "ios" || d.platform === "android" ? d.platform : undefined),
      ),
    [show],
  );

  useEffect(() => {
    if (quietPage || !auto) return;

    let hasWaited = false;
    let hasBrowsed = false;
    const maybeShow = () => {
      if (hasWaited && hasBrowsed) show("browse");
    };
    const timer = window.setTimeout(() => {
      hasWaited = true;
      maybeShow();
    }, 6000);
    const blocks = document.querySelectorAll("main section, main article, main header, main article h2");

    if (blocks.length < 3) {
      return () => window.clearTimeout(timer);
    }

    const visited = new Set<Element>();
    const topInset = Math.floor(window.innerHeight * 0.2);
    const bottomInset = Math.floor(window.innerHeight * 0.7);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visited.add(entry.target);
        });
        if (visited.size >= 3) {
          hasBrowsed = true;
          observer.disconnect();
          maybeShow();
        }
      },
      { rootMargin: `-${topInset}px 0px -${bottomInset}px 0px` },
    );
    blocks.forEach((block) => observer.observe(block));

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname, quietPage, show, auto]);

  useEffect(() => {
    openedAt.current = Date.now();
    if (!auto || !window.matchMedia("(pointer: fine)").matches) return;
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 8) return;
      if (Date.now() - openedAt.current < 25_000) return;
      show("exit_intent");
    };
    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, [pathname, show, auto]);

  const close = useCallback(() => {
    if (!done) {
      if (!waitlist) markDismissed();
      track({ name: "prompt_dismiss", props: { trigger } });
    }
    setOpen(false);
  }, [done, trigger, waitlist]);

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
        aria-label={waitlist ? "Join the waitlist" : "Join the family list"}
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
          {waitlist && !done ? (
            <p className="mx-auto mb-4 flex w-fit items-center gap-2 text-sm font-semibold text-sticker-deep">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-step-4" /> Coming soon · join the waitlist
            </p>
          ) : null}
          <JoinFlow
            waitlist={waitlist}
            initialPlatform={platform}
            source={`popup:${pathname}`}
            trigger={trigger}
            initialAppInterest={requestMobileApp}
            onDone={() => setDone(true)}
            autoFocus
          />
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
export function OpenPromptButton({
  children,
  className,
  requestMobileApp = false,
}: {
  children: React.ReactNode;
  className?: string;
  requestMobileApp?: boolean;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        announceEngaged({
          trigger: "manual",
          force: true,
          ...(requestMobileApp ? { context: "mobile_app" } : {}),
        })
      }
    >
      {children}
    </button>
  );
}
