"use client";

import { useState } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { announceEngaged } from "@/lib/engagement";
import { AppDownload } from "@/components/site/AppDownload";

interface Option {
  label: string;
  /** Higher means more exposure. */
  weight: number;
  /** Shown in the result when this option was chosen. */
  note?: string;
}

const QUESTIONS: Array<{ id: string; q: string; help?: string; options: Option[] }> = [
  {
    id: "value",
    q: "Is there anything in that binder they'd be genuinely upset to lose?",
    help: "A full-art card, a birthday present, anything they call their best one.",
    options: [
      { label: "Yes, at least one", weight: 3, note: "Pull those out before the binder leaves the house. That is the single highest-value thing you can do today." },
      { label: "I honestly don't know", weight: 3, note: "Not knowing is the actual problem here — a card can't be protected if nobody knows it's worth protecting." },
      { label: "No, it's all commons", weight: 0, note: "Good. A binder of commons is the right thing to take to school." },
    ],
  },
  {
    id: "trades",
    q: "How do trades get settled at their school?",
    options: [
      { label: "Kids sort it out themselves", weight: 3, note: "This is where almost every bad swap happens, and a seven-year-old trades on which card looks shiniest." },
      { label: "A teacher or adult is usually around", weight: 1, note: "Better, though most supervising adults don't know card values either." },
      { label: "Trading isn't allowed at school", weight: 0, note: "Then your exposure is mostly loss and damage, not swaps." },
      { label: "No idea", weight: 2, note: "Worth asking them tonight. The answer is usually 'we just swap'." },
    ],
  },
  {
    id: "source",
    q: "Has anything arrived from a marketplace listing, a bargain shop, or a “100 cards for $10” bundle?",
    options: [
      { label: "Yes", weight: 3, note: "Those are the three commonest routes for counterfeits into a child's collection. Worth checking the backs against a known-real card." },
      { label: "Only sealed packs from a real shop", weight: 0, note: "That's the safest route there is." },
      { label: "Mostly gifts, so I can't tell", weight: 2, note: "Gifted singles are worth a look — a relative buying online has no way to tell a fake either." },
    ],
  },
  {
    id: "record",
    q: "If a card went missing tomorrow, would you know which one?",
    options: [
      { label: "No", weight: 3, note: "Without any record, a missing card is simply unprovable — which also makes it impossible to resolve with another parent." },
      { label: "Roughly, for the good ones", weight: 1, note: "That covers the cards that matter most, which is most of the value." },
      { label: "Yes, it's all written down or photographed", weight: 0, note: "You're already doing the thing this app automates." },
    ],
  },
];

export function Quiz() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);

  const total = QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] !== undefined ? q.options[answers[q.id]].weight : 0),
    0,
  );
  const answeredAll = QUESTIONS.every((q) => answers[q.id] !== undefined);
  const flagged = QUESTIONS.filter(
    (q) => answers[q.id] !== undefined && q.options[answers[q.id]].weight >= 2,
  );

  const risk = total >= 8 ? "high" : total >= 4 ? "some" : "low";

  function choose(qid: string, index: number) {
    if (!started) {
      setStarted(true);
      track({ name: "quiz_start", props: {} });
    }
    setAnswers((a) => ({ ...a, [qid]: index }));
  }

  function finish() {
    setDone(true);
    track({ name: "quiz_complete", props: { risk, flagged: flagged.length } });
    // Give them a few seconds with their result before asking anything.
    window.setTimeout(() => announceEngaged({ trigger: "quiz_complete", context: risk }), 6000);
  }

  return (
    <div className="mt-12">
      <ol className="flex flex-col gap-10">
        {QUESTIONS.map((q, qi) => (
          <li key={q.id}>
            <fieldset>
              <legend className="font-display max-w-[44ch] text-xl leading-snug font-semibold">
                <span className="tnum text-ink-muted">{qi + 1}. </span>
                {q.q}
              </legend>
              {q.help && (
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-ink-soft">{q.help}</p>
              )}
              <div className="mt-4 flex flex-col gap-2">
                {q.options.map((opt, oi) => {
                  const selected = answers[q.id] === oi;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => choose(q.id, oi)}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-[0.95rem] font-semibold transition-colors ${
                        selected
                          ? "border-2 border-honey bg-surface"
                          : "border border-rule bg-surface hover:border-rule-strong"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          selected ? "border-honey bg-honey" : "border-rule-strong"
                        }`}
                      />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      {!done && (
        <button
          type="button"
          disabled={!answeredAll}
          onClick={finish}
          className="mt-10 h-12 rounded-xl bg-honey px-6 font-semibold text-ink transition-colors hover:bg-honey-deep disabled:opacity-50"
        >
          {answeredAll ? "See the result" : "Answer all four"}
        </button>
      )}

      {done && (
        <section className="mt-12 rounded-2xl border-2 border-honey bg-surface p-6 sm:p-8">
          <h2 className="font-display text-2xl leading-snug font-semibold">
            {risk === "high"
              ? "I wouldn't send that binder to school as it is."
              : risk === "some"
                ? "Mostly fine, with one or two things worth fixing."
                : "That binder is in good shape."}
          </h2>

          {flagged.length > 0 ? (
            <ul className="mt-6 flex flex-col gap-5">
              {flagged.map((q) => (
                <li key={q.id} className="border-t border-rule pt-5">
                  <p className="text-sm font-semibold text-ink">{q.q}</p>
                  <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-ink-soft">
                    {q.options[answers[q.id]].note}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-soft">
              Nothing here looks exposed. The thing most likely to change that is a single
              expensive card arriving — a birthday, a relative, a lucky pack.
            </p>
          )}

          <div className="mt-8 border-t border-rule pt-6">
            <p className="max-w-[60ch] leading-relaxed text-ink-soft">
              The app does this continuously: every card scanned gets sorted against a dollar
              line you set, so the keepers stay home without you having to remember which ones
              they are.
            </p>
            <Link
              href="/guides"
              className="mt-4 inline-block font-semibold text-ink underline decoration-honey decoration-2 underline-offset-4"
            >
              Read the guides on fakes and schoolyard trades
            </Link>
          </div>

          <div className="mt-8">
            <AppDownload compact title="Sort their binders together in the app" shot="/app/iphone-binder.webp" alt="A binder page in the DeckSprout app" />
          </div>
        </section>
      )}
    </div>
  );
}
