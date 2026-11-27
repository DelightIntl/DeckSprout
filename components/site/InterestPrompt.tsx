"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import {
  announceEngaged,
  hasJoined,
  markDismissed,
  markJoined,
  markShownThisSession,
  onEngaged,
  recentlyDismissed,
  shownThisSession,
  type PromptTrigger,
} from "@/lib/engagement";
import { founding, plans } from "@/lib/site";

/**
 * The interest prompt: three small steps that turn a reader into a measured
 * signal of whether they'd pay. Design rules, from the research in
 * docs/11-validation.md:
 *
 *  - Earned, never on arrival. It only opens after the parent got something:
 *    a guide read to the end, the binder check finished, a price clicked, or
 *    (desktop) the cursor heading for the tab bar after 25 seconds.
 *  - Non-modal. A card in the corner on desktop, a sheet along the bottom on
 *    phones that never covers more than about half the screen. No backdrop,
 *    no scroll lock, so it is not an "intrusive interstitial" to Google and
 *    the article stays readable behind it.
 *  - Once a session, then quiet for 14 days after "Not now". Never again after
 *    joining. "Not now" is a plain button, never a guilt line.
 *  - Small yes first (one tap, no email), then the money question with the
 *    real price on screen, then the email. Each step is useful data on its
 *    own, so a parent who stops at step 2 still told us something.
 *  - No fake scarcity, no invented counts. The founding places are a real cap.
 */

const PROBLEMS = [
  { v: "fakes", l: "Spotting fakes" },
  { v: "trades", l: "Bad trades at school" },
  { v: "spending", l: "Too much on packs" },
  { v: "playing", l: "Learning to play with them" },
  { v: "organising", l: "A huge unsorted pile" },
  { v: "tournaments", l: "Card shops and League" },
] as const;

/** The guide to suggest on the thank-you screen, by problem. Reciprocity: give something back. */
const NEXT_GUIDE: Record<string, { href: string; label: string }> = {
  fakes: { href: "/guides/are-my-kids-pokemon-cards-fake", label: "The seven-check fake test" },
  trades: { href: "/guides/my-kid-made-a-bad-pokemon-trade", label: "What to do about a bad trade" },
  spending: { href: "/guides/are-pokemon-booster-packs-worth-it", label: "Packs vs singles, with real prices" },
  playing: { href: "/guides/how-to-play-pokemon-cards-with-your-kid", label: "Start playing with six cards" },
  organising: { href: "/guides/how-to-organise-pokemon-cards", label: "Two piles, twenty minutes" },
  tournaments: { href: "/guides/what-happens-at-a-pokemon-league", label: "What happens at League night" },
};

type PayIntent = "reserve" | "trial_first" | "free_only" | "guides_only";
type Step = 1 | 2 | 3 | "done";

const starter = plans.find((p) => p.id === founding.plan) ?? plans[0];

export function InterestPrompt() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState<PromptTrigger>("manual");
  const [step, setStep] = useState<Step>(1);
  const [problem, setProblem] = useState("");
  const [pay, setPay] = useState<PayIntent | "">("");
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState("ios");
  const [callOk, setCallOk] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [doneMessage, setDoneMessage] = useState("");
  const headingRef = useRef<HTMLParagraphElement>(null);
  const openedAt = useRef(Date.now());

  const quietPage = pathname.startsWith("/legal");

  const show = useCallback(
    (t: PromptTrigger, force = false, startAt: Step = 1) => {
      if (!force) {
        if (quietPage || hasJoined() || recentlyDismissed() || shownThisSession()) return;
        // Don't stack on top of a waitlist form the parent is already looking at.
        const inline = document.querySelector("[data-waitlist-form]");
        if (inline) {
          const r = inline.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) return;
        }
      }
      markShownThisSession();
      setTrigger(t);
      setStep(startAt);
      setOpen(true);
      track({ name: "prompt_shown", props: { trigger: t, path: pathname } });
    },
    [pathname, quietPage],
  );

  // Page events: guide read, quiz complete, price clicked.
  useEffect(
    () =>
      onEngaged((d) => {
        if (d.trigger === "pricing") {
          // The fake door: they clicked a real price, so start at the money question.
          show("pricing", true, 2);
          return;
        }
        show(d.trigger, Boolean(d.force));
      }),
    [show],
  );

  // Desktop exit intent: pointer leaves through the top edge after 25s on the page.
  useEffect(() => {
    openedAt.current = Date.now();
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 8) return;
      if (Date.now() - openedAt.current < 25_000) return;
      show("exit_intent");
    };
    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, [pathname, show]);

  // Move focus to the heading when a step changes, so keyboard and screen
  // reader users land on the new question instead of a removed button.
  useEffect(() => {
    if (open) headingRef.current?.focus({ preventScroll: true });
  }, [open, step]);

  const close = useCallback(() => {
    if (step !== "done") {
      markDismissed();
      track({ name: "prompt_dismiss", props: { step: typeof step === "number" ? step : 4, trigger } });
    }
    setOpen(false);
  }, [step, trigger]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  function pickProblem(v: string) {
    setProblem(v);
    track({ name: "prompt_answer", props: { step: 1, answer: v, trigger } });
    setStep(2);
  }

  function pickPay(v: PayIntent) {
    setPay(v);
    track({ name: "prompt_answer", props: { step: 2, answer: v, trigger } });
    track({ name: "pay_intent", props: { answer: v, trigger, problem: problem || "unasked" } });
    if (v === "guides_only") setNewsletter(true);
    setStep(3);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    const list = pay === "guides_only" ? "newsletter" : "app";
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          childAge: "",
          problem: problem || "unasked",
          platform: list === "app" ? platform : "",
          source: `prompt:${pathname}`,
          list,
          payIntent: pay,
          callOk,
          newsletter: list === "newsletter" ? true : newsletter,
          trigger,
        }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      if (!res.ok || !data.ok) {
        setError(data.message || "Couldn't save that — try again in a moment.");
        setSending(false);
        return;
      }
      const source = `prompt:${trigger}`;
      if (list === "app") {
        track({
          name: "waitlist_join",
          props: { source, childAge: "", problem: problem || "unasked", platform },
        });
        if (platform === "ios" || platform === "android") {
          track({ name: "platform_intent", props: { platform, source } });
        }
      }
      if (list === "newsletter" || newsletter) track({ name: "newsletter_join", props: { source } });
      if (callOk) track({ name: "call_optin", props: { source, payIntent: pay } });
      track({ name: "prompt_answer", props: { step: 3, answer: list, trigger } });
      markJoined(list);
      setDoneMessage(data.message);
      setStep("done");
    } catch {
      setError("Couldn't reach us just then. Try again?");
    }
    setSending(false);
  }

  if (!open) return null;

  const progress = step === "done" ? 3 : step;
  const next = NEXT_GUIDE[problem];

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="ip-heading"
      className="ip-enter fixed inset-x-0 bottom-0 z-40 max-h-[52dvh] overflow-y-auto rounded-t-3xl border border-rule-strong bg-surface p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-8px_32px_rgb(25_34_32_/_0.14)] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-h-[min(640px,calc(100dvh-2.5rem))] sm:w-[400px] sm:rounded-3xl sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i <= progress ? "w-6 bg-honey" : "w-3 bg-sunk"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={close}
          className="-mr-2 inline-flex h-9 items-center rounded-lg px-2.5 text-sm font-semibold text-ink-muted transition-colors hover:bg-sunk hover:text-ink"
        >
          {step === "done" ? "Close" : "Not now"}
        </button>
      </div>

      {step === 1 && (
        <div className="mt-4">
          <p
            id="ip-heading"
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-xl leading-snug font-semibold outline-none"
          >
            {trigger === "quiz_complete"
              ? "One quick question while you're here"
              : "Quick one: what's the hardest part in your house?"}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            One tap. It decides what we build first.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {PROBLEMS.map((p) => (
              <button
                key={p.v}
                type="button"
                onClick={() => pickProblem(p.v)}
                className="min-h-11 rounded-xl border border-rule-strong px-3 py-2 text-left text-sm leading-snug font-semibold text-ink transition-colors hover:border-honey hover:bg-honey-pale"
              >
                {p.l}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-4">
          <p
            id="ip-heading"
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-xl leading-snug font-semibold outline-none"
          >
            {problem
              ? "If an app sorted that out, would it be worth paying for?"
              : "Would it be worth paying for?"}
          </p>
          <p className="tnum mt-1.5 text-sm leading-relaxed text-ink-soft">
            The plan is ${starter.monthly}/month or ${starter.annual}/year for one child. The first{" "}
            {founding.places} founding families get year one for ${founding.firstYear}.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <PayOption
              onClick={() => pickPay("reserve")}
              title={`Hold a founding place — $${founding.firstYear} for year one`}
              sub="No card now. We email a link at launch; ignore it if you've changed your mind."
              strong
            />
            <PayOption
              onClick={() => pickPay("trial_first")}
              title="Interested, but I'd want to try it free first"
            />
            <PayOption onClick={() => pickPay("free_only")} title="I'd only use a free version" />
            <PayOption
              onClick={() => pickPay("guides_only")}
              title="Just the guides for me, thanks"
              quiet
            />
          </div>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={submit} className="mt-4" data-prompt-form>
          <p
            id="ip-heading"
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-xl leading-snug font-semibold outline-none"
          >
            {pay === "reserve"
              ? "Where should we send your founding link?"
              : pay === "guides_only"
                ? "Get the next guide by email"
                : "Where should we tell you it's ready?"}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            {pay === "guides_only"
              ? "A new guide every week or two. Nothing else, unsubscribe in one click."
              : pay === "reserve"
                ? `One email at launch with your $${founding.firstYear} link. Nothing in between unless you tick the box below.`
                : "One email, on launch day. Nothing else unless you tick the box below."}
          </p>

          <label className="mt-4 flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-ink-soft">Your email</span>
            <input
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 rounded-xl border border-rule-strong bg-surface px-3 text-[1rem] text-ink placeholder:text-ink-muted"
            />
          </label>

          {pay !== "guides_only" && (
            <fieldset className="mt-3 flex flex-col gap-1.5">
              <legend className="text-xs font-semibold text-ink-soft">Your phone</legend>
              <div className="flex gap-2">
                {[
                  { v: "ios", l: "iPhone / iPad" },
                  { v: "android", l: "Android" },
                ].map((p) => (
                  <button
                    key={p.v}
                    type="button"
                    onClick={() => setPlatform(p.v)}
                    aria-pressed={platform === p.v}
                    className={`h-9 flex-1 rounded-lg text-sm font-semibold transition-colors ${
                      platform === p.v
                        ? "bg-honey text-ink"
                        : "border border-rule text-ink-soft hover:border-rule-strong"
                    }`}
                  >
                    {p.l}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-3 flex flex-col gap-2">
            {pay !== "guides_only" && (
              <Check checked={newsletter} onChange={setNewsletter}>
                Also send the new guides (every week or two)
              </Check>
            )}
            {(pay === "reserve" || pay === "trial_first") && (
              <Check checked={callOk} onChange={setCallOk}>
                I&rsquo;d do a 15-minute call to help shape it
              </Check>
            )}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="mt-4 h-12 w-full rounded-xl bg-honey text-[0.95rem] font-bold text-ink transition-colors hover:bg-honey-deep disabled:opacity-60"
          >
            {sending
              ? "Saving…"
              : pay === "reserve"
                ? "Hold my founding place"
                : pay === "guides_only"
                  ? "Send me the guides"
                  : "Tell me when it's ready"}
          </button>
          {error && (
            <p role="alert" className="mt-2 text-sm font-semibold text-coral-ink">
              {error}
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-ink-muted">
            Adults only. We never ask about your child, and never share your address.{" "}
            <Link href="/legal/privacy" className="underline">
              Privacy
            </Link>
          </p>
        </form>
      )}

      {step === "done" && (
        <div className="mt-4" aria-live="polite">
          <p
            id="ip-heading"
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-xl leading-snug font-semibold outline-none"
          >
            {pay === "reserve" ? "Your founding place is held." : doneMessage || "Done."}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            {pay === "reserve"
              ? `We'll email your $${founding.firstYear} link the day it's installable. No card, no obligation.`
              : "Thank you — that genuinely changes the build order."}
            {callOk ? " We'll be in touch about a time for the call that suits you." : ""}
          </p>
          {next && (
            <Link
              href={next.href}
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-rule-strong p-3 text-sm font-semibold text-ink transition-colors hover:border-honey hover:bg-honey-pale"
            >
              <span>
                <span className="block text-xs font-bold tracking-wide text-ink-muted uppercase">
                  For your problem
                </span>
                {next.label}
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

function PayOption({
  title,
  sub,
  onClick,
  strong = false,
  quiet = false,
}: {
  title: string;
  sub?: string;
  onClick: () => void;
  strong?: boolean;
  quiet?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl px-3.5 py-3 text-left transition-colors ${
        strong
          ? "border-2 border-honey bg-honey-pale hover:bg-[#fbe4bf]"
          : quiet
            ? "text-ink-muted hover:bg-sunk hover:text-ink"
            : "border border-rule-strong hover:border-honey hover:bg-honey-pale"
      }`}
    >
      <span className={`block text-sm leading-snug font-semibold ${quiet ? "" : "text-ink"}`}>
        {title}
      </span>
      {sub && <span className="mt-1 block text-xs leading-relaxed text-ink-soft">{sub}</span>}
    </button>
  );
}

function Check({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-snug text-ink-soft">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-honey-deep)]"
      />
      <span>{children}</span>
    </label>
  );
}

/** A plain button that opens the prompt on request — for "Get early access" links. */
export function OpenPromptButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => announceEngaged({ trigger: "manual", force: true })}
    >
      {children}
    </button>
  );
}
