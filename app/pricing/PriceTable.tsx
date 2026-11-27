"use client";

import { useEffect, useState } from "react";
import { plans } from "@/lib/site";
import { track } from "@/lib/analytics";
import { announceEngaged } from "@/lib/engagement";

type Interval = "monthly" | "annual" | "lifetime";

export function PriceTable() {
  const [interval, setInterval] = useState<Interval>("annual");

  useEffect(() => {
    track({ name: "pricing_view", props: { source: "pricing" } });
  }, []);

  return (
    <>
      <div
        role="tablist"
        aria-label="Billing period"
        className="mt-12 inline-flex rounded-xl border border-rule-strong bg-surface p-1"
      >
        {(["monthly", "annual", "lifetime"] as const).map((i) => (
          <button
            key={i}
            role="tab"
            aria-selected={interval === i}
            onClick={() => setInterval(i)}
            className={`h-10 rounded-lg px-4 text-sm font-bold capitalize transition-colors ${
              interval === i ? "bg-honey text-ink" : "text-ink-soft hover:text-ink"
            }`}
          >
            {i === "lifetime" ? "One-off" : i}
          </button>
        ))}
      </div>

      {interval === "annual" && (
        <p className="mt-3 text-sm font-semibold text-ink-muted">
          Annual works out around 20% below monthly.
        </p>
      )}
      {interval === "lifetime" && (
        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-ink-muted">
          Most children are deep in this for three or four years and then stop. Pay once and
          it&rsquo;s cheaper from about month twenty.
        </p>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {plans.map((plan) => {
          const amount =
            interval === "monthly"
              ? plan.monthly
              : interval === "annual"
                ? plan.annual
                : plan.lifetime;
          const suffix =
            interval === "monthly" ? "/month" : interval === "annual" ? "/year" : "once";

          return (
            <section
              key={plan.id}
              className={`flex flex-col rounded-2xl bg-surface p-6 ${
                plan.id === "starter"
                  ? "border-2 border-honey"
                  : "border border-rule-strong"
              }`}
            >
              <h2 className="font-display text-2xl font-semibold">{plan.name}</h2>
              <p className="mt-1 text-sm font-semibold text-ink-muted">{plan.forWho}</p>

              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="tnum font-display text-4xl leading-none font-semibold">
                  ${amount}
                </span>
                <span className="text-sm font-semibold text-ink-muted">{suffix}</span>
              </p>
              {interval === "annual" && (
                <p className="tnum mt-1 text-sm text-ink-muted">
                  about ${(plan.annual / 12).toFixed(2)} a month
                </p>
              )}

              <ul className="mt-6 flex flex-col gap-2.5 text-sm leading-relaxed text-ink-soft">
                {plan.includes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--color-safe)"
                      strokeWidth="3"
                      aria-hidden="true"
                      className="mt-1 shrink-0"
                    >
                      <path d="M4 13l5 5L20 6" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist-anchor"
                onClick={(e) => {
                  e.preventDefault();
                  track({ name: "price_interest", props: { plan: plan.id, interval } });
                  announceEngaged({ trigger: "pricing", context: `${plan.id}:${interval}`, force: true });
                }}
                className={`mt-7 inline-flex h-12 items-center justify-center rounded-xl font-bold transition-colors ${
                  plan.id === "starter"
                    ? "bg-honey text-ink hover:bg-honey-deep"
                    : "border border-ink text-ink hover:bg-ground"
                }`}
              >
                Tell me when it&rsquo;s ready
              </a>
            </section>
          );
        })}
      </div>
      <span id="waitlist-anchor" className="sr-only" />
    </>
  );
}
