"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { markJoined } from "@/lib/engagement";
import {
  CHILD_AGES,
  FAIR_PRICES,
  FEATURES,
  PAYING,
  PRICES,
  type Angle,
  type PayIntent,
  type PriceId,
} from "@/lib/earlyAccess";
import { adLead } from "./AdPixels";
import { Sprout } from "./Brand";

/**
 * Early access, one question at a time. The order is deliberate:
 *
 *  1. What would help most (one tap, a tiny yes).
 *  2. The price, framed truthfully: the parent hub is free, so the real question is whether
 *     they would add their children with Family. Recorded the moment they tap, so a parent
 *     who leaves here still counts. "Just the free hub" is a respected answer, not a dead end.
 *  3. If Family felt too dear, what would feel fair (one tap, optional).
 *  4. Email, plus the family trial. Joining is free whatever they answered.
 */

type Step = "feature" | "price" | "fair" | "email" | "done";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

export function EarlyAccessForm({ angle, price }: { angle: Angle; price: PriceId }) {
  const p = PRICES[price];
  const base = { angle, price };
  const [step, setStep] = useState<Step>("feature");
  const [feature, setFeature] = useState("");
  const [intent, setIntent] = useState<PayIntent | "">("");
  const [fair, setFair] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [platform, setPlatform] = useState("ios");
  const [trial, setTrial] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [utm, setUtm] = useState<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setUtm(Object.fromEntries(UTM_KEYS.map((k) => [k, (q.get(k) ?? "").slice(0, 100)])));
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const order: Step[] = intent === "too-much" ? ["feature", "price", "fair", "email"] : ["feature", "price", "email"];
  const index = order.indexOf(step);

  function pickIntent(v: PayIntent) {
    setIntent(v);
    track({ name: "pay_intent", props: { ...base, answer: v } });
    if (PAYING.includes(v)) track({ name: "price_accepted", props: { ...base, plan: v } });
    setStep(v === "too-much" ? "fair" : "email");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!intent) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          payIntent: intent,
          priceSeen: price,
          angle,
          feature,
          fairPrice: fair,
          childAge: age,
          platform,
          trialOk: trial,
          utmSource: utm.utm_source,
          utmMedium: utm.utm_medium,
          utmCampaign: utm.utm_campaign,
          utmContent: utm.utm_content,
        }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      if (!res.ok || !data.ok) {
        setError(data.message || "Couldn't save that. Try again in a moment?");
        setSending(false);
        return;
      }
      track({ name: "waitlist_completed", props: { ...base, pay_intent: intent, feature } });
      if (trial) track({ name: "beta_volunteer", props: base });
      adLead({ angle, payIntent: intent });
      markJoined("app");
      setStep("done");
    } catch {
      setError("Couldn't reach us just then. Try again?");
    }
    setSending(false);
  }

  const heading = (text: string) => (
    <h3
      ref={headingRef}
      tabIndex={-1}
      className="mx-auto max-w-[24ch] text-center text-[1.6rem] leading-[1.08] font-semibold text-ink outline-none wd-condensed sm:text-[1.95rem]"
    >
      {text}
    </h3>
  );

  const paying = intent === "yearly" || intent === "monthly";

  return (
    <div>
      {step !== "done" && (
        <div className="mx-auto mb-5 flex max-w-[560px] items-center justify-between gap-3">
          {index > 0 ? (
            <button
              type="button"
              onClick={() => setStep(order[index - 1])}
              className="inline-flex h-10 items-center gap-1 rounded-full px-2 text-sm font-semibold text-ink-muted hover:text-ink"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Back
            </button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-1.5" aria-label={`Question ${index + 1} of ${order.length}`}>
            {order.map((s, i) => (
              <span key={s} className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${i <= index ? "w-6 bg-sticker" : "w-3 bg-rule"}`} />
            ))}
          </div>
        </div>
      )}

      {step === "feature" && (
        <div key="feature" className="step-in">
          {heading("What would help your family most?")}
          <p className="mt-2 text-center text-ink-soft">One tap. It tells us what to finish first.</p>
          <div className="mx-auto mt-5 grid max-w-[560px] gap-2.5 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <button
                key={f.v}
                type="button"
                className="choice"
                onClick={() => {
                  setFeature(f.v);
                  track({ name: "feature_picked", props: { ...base, feature: f.v } });
                  setStep("price");
                }}
              >
                <span className="min-w-0">
                  <span className="block leading-tight">{f.l}</span>
                  <span className="mt-0.5 block font-sans text-[0.85rem] font-medium text-ink-soft">{f.sub}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "price" && (
        <div key="price" className="step-in">
          {heading("The parent hub is free. Would you add your children with Family?")}
          <p className="mx-auto mt-2 max-w-[48ch] text-center text-ink-soft">
            Family adds a profile for each child, with wishlists, points goals, quests and the Academy: {p.monthly} a month or {p.yearly} a year
            for the whole house. There&rsquo;s nothing to pay today, and early access is free whatever you choose.
          </p>
          <div className="mx-auto mt-5 grid max-w-[520px] gap-2.5">
            <button type="button" className="choice justify-between" onClick={() => pickIntent("yearly")}>
              <span>Yes, yearly at {p.yearly}</span>
              <span className="font-sans text-[0.85rem] font-medium text-ink-soft">{p.yearlyNote}</span>
            </button>
            <button type="button" className="choice justify-between" onClick={() => pickIntent("monthly")}>
              <span>Yes, monthly at {p.monthly}</span>
              <span className="font-sans text-[0.85rem] font-medium text-ink-soft">cancel any time</span>
            </button>
            <button type="button" className="choice" onClick={() => pickIntent("free-first")}>
              Start with the free hub, decide later
            </button>
            <button type="button" className="choice" onClick={() => pickIntent("too-much")}>
              Maybe, if Family cost less
            </button>
            <button type="button" className="choice" onClick={() => pickIntent("no")}>
              Just the free parent hub for us
            </button>
          </div>
        </div>
      )}

      {step === "fair" && (
        <div key="fair" className="step-in">
          {heading("What would feel fair a month, for the whole family?")}
          <p className="mt-2 text-center text-ink-soft">Honest answers help us most.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            {[...FAIR_PRICES, "Not sure"].map((f) => (
              <button
                key={f}
                type="button"
                className="chip min-w-[5.5rem] justify-center"
                onClick={() => {
                  setFair(f);
                  track({ name: "fair_price", props: { ...base, answer: f } });
                  setStep("email");
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "email" && (
        <form key="email" onSubmit={submit} className="step-in mx-auto max-w-[480px]">
          {heading(paying ? "Thank you. Where should we send your early access?" : "Where should we send your free early access?")}
          <p className="mt-2 text-center text-ink-soft">
            One email when the free parent hub opens on your phone. {paying ? "Family is never charged without you choosing it in the App Store." : "Add Family later only if you want it."}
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
              className="h-13 rounded-2xl border-2 border-rule bg-surface px-4 text-[1.05rem] text-ink transition-colors hover:border-rule-strong focus:border-sticker focus:outline-none"
            />
          </label>

          <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-ground-deep p-4">
            <span className="text-sm font-semibold text-ink-soft">Your youngest collector&rsquo;s age (optional)</span>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Youngest collector’s age">
              {CHILD_AGES.map((a) => (
                <button key={a} type="button" aria-pressed={age === a} onClick={() => setAge(age === a ? "" : a)} className="chip min-h-10 px-3.5 py-1.5 text-sm">
                  {a}
                </button>
              ))}
            </div>
            <span className="text-sm font-semibold text-ink-soft">Your phone</span>
            <div className="flex gap-2" role="group" aria-label="Your phone">
              {[
                { v: "ios", l: "iPhone / iPad" },
                { v: "android", l: "Android" },
              ].map((o) => (
                <button key={o.v} type="button" aria-pressed={platform === o.v} onClick={() => setPlatform(o.v)} className="chip min-h-10 px-3.5 py-1.5 text-sm">
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl bg-sticker-soft/70 p-4 text-[1.02rem] leading-snug font-semibold text-ink">
            <input
              type="checkbox"
              checked={trial}
              onChange={(e) => setTrial(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-sticker-deep)]"
            />
            <span>
              We&rsquo;d try it early as a family
              <span className="mt-0.5 block font-sans text-[0.88rem] font-medium text-ink-soft">
                Free during testing. We may ask for a 15-minute chat about how it went.
              </span>
            </span>
          </label>

          <button type="submit" disabled={sending} className="btn btn-primary btn-lg mt-5 w-full">
            {sending ? "Saving…" : "Get free early access"}
          </button>
          {error && (
            <p role="alert" className="mt-3 text-sm font-semibold text-danger">
              {error}
            </p>
          )}
          <p className="mt-3 text-center text-[0.8rem] leading-relaxed text-ink-muted">
            For grown-ups only. Nothing to pay today. We never ask for a child&rsquo;s name and never share your email.{" "}
            <Link href="/legal/privacy" className="underline">
              Privacy
            </Link>
          </p>
        </form>
      )}

      {step === "done" && (
        <div key="done" className="step-in mx-auto max-w-[480px] text-center" aria-live="polite">
          <Sprout pose="celebrate" width={112} className="mx-auto" />
          <h3 ref={headingRef} tabIndex={-1} className="mt-4 text-[1.85rem] leading-[1.05] font-semibold text-ink outline-none wd-condensed">
            You&rsquo;re on the early-access list.
          </h3>
          <p className="mt-3 text-ink-soft">
            We&rsquo;ll email you once, when the free parent hub opens on your phone.
            {trial ? " We’ll be in touch about the family trial before then." : ""}
          </p>
          <Link href="/guides" className="choice mt-5 justify-between text-left">
            <span>
              <span className="block text-sm font-semibold text-ink-muted">Free today, no app needed</span>
              The parent guides
            </span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}
