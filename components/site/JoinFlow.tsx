"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { markJoined } from "@/lib/engagement";

/**
 * The family list, asked one question at a time.
 *
 * Why steps instead of one form: a single tap is a tiny yes, and a tiny yes
 * makes the next one easier (foot-in-the-door). Each answer is useful on its
 * own, so a parent who stops at step 3 still told us something, and the email
 * comes last, once they can see exactly what they'll get for it.
 *
 * Every answer is recorded as an analytics event as it happens; the full row
 * reaches the database only when the email is given.
 */

const ROLES = [
  { v: "parent", l: "Yes, I'm a parent" },
  { v: "grandparent", l: "I'm a grandparent or carer" },
  { v: "teacher", l: "I teach or run a club" },
  { v: "player", l: "No, I play myself" },
] as const;

const AGES = ["Under 6", "6–7", "8–9", "10–12", "13+"] as const;

const STAGES = [
  { v: "collecting", l: "Just collecting", sub: "A pile of cards, nobody plays yet" },
  { v: "starting", l: "Want to start playing", sub: "Curious, but neither of us knows how" },
  { v: "playing", l: "Playing at home", sub: "We play, and want more out of it" },
  { v: "shop", l: "Ready for a card shop", sub: "They want to play other kids" },
] as const;

const HELP = [
  { v: "first-game", l: "Our first game" },
  { v: "family-games", l: "Easy games for little ones" },
  { v: "learning", l: "Maths and reading" },
  { v: "what-to-buy", l: "What to buy" },
  { v: "safety", l: "Fakes and fair trades" },
  { v: "spending", l: "Keeping spending sane" },
] as const;

/** The guide to hand back on the thank-you screen, by stage. */
const NEXT: Record<string, { href: string; label: string }> = {
  collecting: { href: "/guides/what-do-the-symbols-on-a-pokemon-card-mean", label: "Get to know the cards" },
  starting: { href: "/guides/how-to-play-pokemon-cards-with-your-kid", label: "Your first game in ten minutes" },
  playing: { href: "/guides/family-games-with-pokemon-cards", label: "Five family games to try this week" },
  shop: { href: "/guides/what-happens-at-a-pokemon-league", label: "What happens at League night" },
};

type Step = "role" | "age" | "stage" | "help" | "email" | "done";
const ORDER: Step[] = ["role", "age", "stage", "help", "email"];

export function JoinFlow({
  source,
  trigger = "inline",
  onDone,
  autoFocus = false,
}: {
  source: string;
  trigger?: string;
  onDone?: () => void;
  /** Move focus to each new question (used inside the popup). */
  autoFocus?: boolean;
}) {
  const [step, setStep] = useState<Step>("role");
  const [role, setRole] = useState("");
  const [age, setAge] = useState("");
  const [stage, setStage] = useState("");
  const [help, setHelp] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [appInterest, setAppInterest] = useState(false);
  const [platform, setPlatform] = useState("ios");
  const [callOk, setCallOk] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      if (!autoFocus) return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step, autoFocus]);

  function answer(s: Step, value: string, next: Step) {
    if (!started) {
      setStarted(true);
      track({ name: "join_start", props: { source, trigger } });
    }
    track({ name: "join_answer", props: { step: s, answer: value, source } });
    setStep(next);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          role,
          childAge: age,
          stage,
          help: help.join(","),
          appInterest,
          platform: appInterest ? platform : "",
          callOk,
          source,
          trigger,
        }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      if (!res.ok || !data.ok) {
        setError(data.message || "Couldn't save that. Try again in a moment?");
        setSending(false);
        return;
      }
      track({
        name: "join_complete",
        props: { source, trigger, role, childAge: age, stage, help: help.join(","), appInterest },
      });
      if (appInterest && (platform === "ios" || platform === "android")) {
        track({ name: "platform_intent", props: { platform, source } });
      }
      if (callOk) track({ name: "call_optin", props: { source, stage } });
      markJoined("newsletter");
      setStep("done");
      onDone?.();
    } catch {
      setError("Couldn't reach us just then. Try again?");
    }
    setSending(false);
  }

  const index = ORDER.indexOf(step);
  const isPlayer = role === "player";
  const who = role === "teacher" ? "your group" : "your family";
  const kid = role === "teacher" ? "the children" : "they";

  const back = index > 0 && step !== "done" ? (
    <button
      type="button"
      onClick={() => setStep(isPlayer && step === "email" ? "role" : ORDER[index - 1])}
      className="inline-flex h-10 items-center gap-1 rounded-full px-2 text-sm font-semibold text-ink-muted hover:text-ink"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
        <path d="M15 18l-6-6 6-6" />
      </svg>
      Back
    </button>
  ) : (
    <span />
  );

  const heading = (text: string) => (
    <h3
      ref={headingRef}
      tabIndex={-1}
      className="text-[1.6rem] leading-[1.05] font-extrabold text-ink outline-none wd-condensed sm:text-[1.85rem]"
    >
      {text}
    </h3>
  );

  return (
    <div data-waitlist-form>
      {step !== "done" && (
        <div className="mb-5 flex items-center justify-between gap-3">
          {back}
          <div className="flex items-center gap-1.5" aria-label={`Question ${index + 1} of ${ORDER.length}`}>
            {ORDER.map((s, i) => (
              <span
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i <= index ? "w-6 bg-sticker" : "w-3 bg-rule"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {step === "role" && (
        <div key="role" className="step-in">
          {heading("Are you a parent of a young Pokémon fan?")}
          <p className="mt-2 text-ink-soft">One tap. We&rsquo;ll match the guides to where you are.</p>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {ROLES.map((r) => (
              <button
                key={r.v}
                type="button"
                className="chip min-h-14 justify-start rounded-2xl px-4 text-base"
                onClick={() => {
                  setRole(r.v);
                  answer("role", r.v, r.v === "player" ? "email" : "age");
                }}
              >
                {r.l}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "age" && (
        <div key="age" className="step-in">
          {heading(role === "teacher" ? "How old are the children?" : "How old is your collector?")}
          <p className="mt-2 text-ink-soft">The youngest, if there&rsquo;s more than one.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {AGES.map((a) => (
              <button
                key={a}
                type="button"
                className="chip min-w-[5.5rem] justify-center"
                onClick={() => {
                  setAge(a);
                  answer("age", a, "stage");
                }}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "stage" && (
        <div key="stage" className="step-in">
          {heading(`Where are ${role === "teacher" ? "they" : "you two"} right now?`)}
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {STAGES.map((s) => (
              <button
                key={s.v}
                type="button"
                className="chip min-h-16 flex-col items-start justify-center gap-0 rounded-2xl px-4 py-3"
                onClick={() => {
                  setStage(s.v);
                  answer("stage", s.v, "help");
                }}
              >
                <span className="text-base font-bold">{s.l}</span>
                <span className="text-[0.85rem] font-medium text-ink-muted">{s.sub}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "help" && (
        <div key="help" className="step-in">
          {heading("What would you love help with?")}
          <p className="mt-2 text-ink-soft">Pick as many as you like.</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {HELP.map((h) => {
              const on = help.includes(h.v);
              return (
                <button
                  key={h.v}
                  type="button"
                  aria-pressed={on}
                  className="chip"
                  onClick={() => setHelp((cur) => (on ? cur.filter((x) => x !== h.v) : [...cur, h.v]))}
                >
                  {on && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                      <path d="M4 13l5 5L20 6" />
                    </svg>
                  )}
                  {h.l}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="btn btn-primary mt-6 w-full sm:w-auto"
            onClick={() => answer("help", help.join(",") || "none", "email")}
          >
            {help.length ? "Next" : "Skip"}
          </button>
        </div>
      )}

      {step === "email" && (
        <form key="email" onSubmit={submit} className="step-in">
          {heading(isPlayer ? "Get the new guides by email" : `Last thing: where should we send ${who}'s guides?`)}
          <p className="mt-2 text-ink-soft">
            {isPlayer
              ? "A new guide every week or two. Unsubscribe in one click."
              : `One short guide a week, picked for where ${kid} are now — first games, family games, what to buy. Unsubscribe in one click.`}
          </p>

          <label className="mt-5 flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-ink-soft">Your email</span>
            <input
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-13 rounded-2xl border-[1.5px] border-rule-strong bg-surface px-4 text-[1.05rem] text-ink focus:border-ink focus:outline-none"
            />
          </label>

          {!isPlayer && (
            <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-ground-deep p-4">
              <Check checked={appInterest} onChange={setAppInterest}>
                Tell me if a family app for this comes along
              </Check>
              {appInterest && (
                <div className="flex gap-2 pl-7" role="group" aria-label="Your phone">
                  {[
                    { v: "ios", l: "iPhone / iPad" },
                    { v: "android", l: "Android" },
                  ].map((p) => (
                    <button
                      key={p.v}
                      type="button"
                      aria-pressed={platform === p.v}
                      onClick={() => setPlatform(p.v)}
                      className="chip min-h-10 px-3.5 py-1.5 text-sm"
                    >
                      {p.l}
                    </button>
                  ))}
                </div>
              )}
              <Check checked={callOk} onChange={setCallOk}>
                I&rsquo;d happily share how it goes in a 15-minute chat
              </Check>
            </div>
          )}

          <button type="submit" disabled={sending} className="btn btn-primary mt-5 w-full">
            {sending ? "Saving…" : "Send me the guides"}
          </button>
          {error && (
            <p role="alert" className="mt-3 text-sm font-semibold text-danger">
              {error}
            </p>
          )}
          <p className="mt-3 text-[0.8rem] leading-relaxed text-ink-muted">
            For grown-ups only. We never ask for a child&rsquo;s name, and never share your address.{" "}
            <Link href="/legal/privacy" className="underline">
              Privacy
            </Link>
          </p>
        </form>
      )}

      {step === "done" && (
        <div key="done" className="step-in" aria-live="polite">
          <span className="sticker h-12 w-12 rounded-full">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
              <path d="M4 13l5 5L20 6" />
            </svg>
          </span>
          <h3
            ref={headingRef}
            tabIndex={-1}
            className="mt-4 text-[1.85rem] leading-[1.05] font-extrabold text-ink outline-none wd-condensed"
          >
            You&rsquo;re in. First guide is on its way.
          </h3>
          {NEXT[stage] && (
            <Link
              href={NEXT[stage].href}
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl border-[1.5px] border-ink p-4 font-bold text-ink transition-colors hover:bg-ground-deep"
            >
              <span>
                <span className="block text-sm font-semibold text-ink-muted">Start here tonight</span>
                {NEXT[stage].label}
              </span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      )}
    </div>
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
    <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-snug text-ink">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[var(--color-sticker-deep)]"
      />
      <span>{children}</span>
    </label>
  );
}
