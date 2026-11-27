"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import { markJoined } from "@/lib/engagement";

const AGES = ["5 or under", "6–7", "8–9", "10–12", "13+"] as const;

const PROBLEMS = [
  { v: "fakes", l: "I think some of their cards are fake" },
  { v: "trades", l: "They keep making bad trades at school" },
  { v: "spending", l: "We're spending too much on packs" },
  { v: "playing", l: "They want to play and I don't know the game" },
  { v: "organising", l: "It's a huge unsorted pile" },
  { v: "tournaments", l: "They want to play at a card shop" },
] as const;

export function Waitlist({
  source,
  compact = false,
}: {
  source: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [childAge, setChildAge] = useState<string>("8–9");
  const [problem, setProblem] = useState<string>("fakes");
  const [platform, setPlatform] = useState<string>("ios");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, childAge, problem, platform, source }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };

      if (!res.ok || !data.ok) {
        setState("error");
        setMessage(data.message || "Couldn't save that — try again in a moment.");
        return;
      }

      track({ name: "waitlist_join", props: { source, childAge, problem, platform } });
      if (platform === "ios" || platform === "android") {
        track({ name: "platform_intent", props: { platform, source } });
      }
      markJoined("app");
      setState("done");
      setMessage(data.message);
    } catch {
      setState("error");
      setMessage("Couldn't reach us just then. Try again?");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border-2 border-honey bg-surface p-6">
        <p className="font-display text-xl leading-snug font-semibold">{message}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          We&rsquo;ll email you once, when it&rsquo;s ready to install. Nothing else, and no
          sharing your address with anyone.
        </p>
      </div>
    );
  }

  return (
    <form
      data-waitlist-form
      onSubmit={onSubmit}
      onFocus={() => {
        if (!touched) {
          setTouched(true);
          track({ name: "waitlist_open", props: { source } });
        }
      }}
      className="rounded-2xl border border-rule-strong bg-surface p-6"
    >
      <h2 className="font-display text-xl leading-snug font-semibold">
        It&rsquo;s being built. Want it when it lands?
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        One email, on launch day. Telling us what you&rsquo;re dealing with genuinely changes
        what gets built first.
      </p>

      <div className="mt-5 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-ink-soft">Your email</span>
          <input
            id="wl-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-11 rounded-xl border border-rule-strong bg-surface px-3 text-[0.95rem] text-ink placeholder:text-ink-muted"
          />
        </label>

        {!compact && (
          <>
            <fieldset className="flex flex-col gap-2">
              <legend className="text-xs font-semibold text-ink-soft">
                How old is the collector?
              </legend>
              <div className="flex flex-wrap gap-2">
                {AGES.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setChildAge(a)}
                    aria-pressed={childAge === a}
                    className={`h-9 rounded-lg px-3 text-sm font-semibold transition-colors ${
                      childAge === a
                        ? "bg-honey text-ink"
                        : "border border-rule text-ink-soft hover:border-rule-strong"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-ink-soft">
                What&rsquo;s the thing you&rsquo;d fix first?
              </span>
              <select
                id="wl-problem"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                className="h-11 rounded-xl border border-rule-strong bg-surface px-3 text-[0.95rem] text-ink"
              >
                {PROBLEMS.map((p) => (
                  <option key={p.v} value={p.v}>
                    {p.l}
                  </option>
                ))}
              </select>
            </label>

            <fieldset className="flex flex-col gap-2">
              <legend className="text-xs font-semibold text-ink-soft">
                Which should we finish first?
              </legend>
              <div className="flex flex-wrap gap-2">
                {[
                  { v: "ios", l: "iPhone or iPad" },
                  { v: "android", l: "Android" },
                  { v: "either", l: "Either is fine" },
                ].map((p) => (
                  <button
                    key={p.v}
                    type="button"
                    onClick={() => setPlatform(p.v)}
                    aria-pressed={platform === p.v}
                    className={`h-9 rounded-lg px-3 text-sm font-semibold transition-colors ${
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
          </>
        )}

        <button
          type="submit"
          disabled={state === "sending"}
          className="h-12 rounded-xl bg-honey text-[0.95rem] font-bold text-ink transition-colors hover:bg-honey-deep disabled:opacity-60"
        >
          {state === "sending" ? "Adding you…" : "Join the waitlist"}
        </button>

        {state === "error" && (
          <p role="alert" className="text-sm font-semibold text-coral-ink">
            {message}
          </p>
        )}

        <p className="text-xs leading-relaxed text-ink-muted">
          Adults only, and we never ask for anything about your child beyond an age range.
        </p>
      </div>
    </form>
  );
}
