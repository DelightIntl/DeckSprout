"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";

/**
 * The in-article callout. Calm and illustrated, never a popup or an interstitial —
 * a parent mid-article is reading, and interrupting them is how you lose the trust
 * the article just earned.
 */
export function Callout({
  feature,
  source,
  title,
  body,
  cta = "See how it works",
  href = "/#how",
}: {
  feature: string;
  source: string;
  title: string;
  body: string;
  cta?: string;
  href?: string;
}) {
  return (
    <aside className="not-prose my-8 rounded-2xl border border-rule-strong bg-surface p-5">
      <p className="font-display text-lg leading-snug font-semibold text-ink">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
      <Link
        href={href}
        onClick={() => track({ name: "feature_interest", props: { feature, source } })}
        className="mt-4 inline-flex h-10 items-center rounded-xl bg-honey px-4 text-sm font-bold text-ink transition-colors hover:bg-honey-deep"
      >
        {cta}
      </Link>
    </aside>
  );
}
