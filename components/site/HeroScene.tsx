"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CardId } from "@/lib/cards";
import { PeekStage } from "./PeekStage";

/**
 * The hero: the changing word and the picture below it move together.
 * "maths time" shows a real maths question built from the cards' real
 * numbers, "story time" a story starter, and so on. Every number here is
 * printed on the cards shown (Squirtle 151 007: Skull Bash 20; Charmander
 * 151 004: 70 HP, Weakness Water ×2).
 *
 * Rotation pauses while a parent is looking (hover, focus or a tap), holds
 * still for reduced motion, and the dots let anyone pick a scene.
 */

type Prompt = { title: string; body: ReactNode; answer?: string; cards: CardId[] };

type Scene = {
  word: string;
  bg: string;
  fg: string;
  soft: string;
  prompts: Prompt[];
  /** "Try another" label when there's more than one prompt. */
  another?: string;
  more: { href: string; label: string };
};

/*
 * Every number below is printed on the cards shown:
 * Pikachu 151 025 Pika Punch 50, Weakness Fighting · Squirtle 151 007 60 HP,
 * Skull Bash 20, Weakness Lightning ×2 · Charmander 151 004 70 HP, Weakness
 * Water ×2 · Charmeleon 151 005 Fire Blast 90 · Bulbasaur 151 001 70 HP,
 * Weakness Fire ×2. Damage counters are worth 10 each.
 */
const SCENES: Scene[] = [
  {
    word: "game night",
    bg: "var(--color-step-2)",
    fg: "var(--color-ink)",
    soft: "var(--color-step-2-soft)",
    prompts: [
      {
        cards: ["sv03.5-025", "sv03.5-001"],
        title: "Your turn!",
        body: (
          <>
            Pikachu uses <b>Pika Punch</b> for 50. Bulbasaur has 70 HP. Will it survive?
          </>
        ),
        answer: "Yes, just. It has 20 HP left.",
      },
    ],
    more: { href: "/pokemon-game-night", label: "Plan a game night" },
  },
  {
    word: "maths time",
    bg: "var(--color-step-5)",
    fg: "#fff",
    soft: "var(--color-step-5-soft)",
    another: "New question",
    prompts: [
      {
        cards: ["sv03.5-007", "sv03.5-004"],
        title: "Squirtle attacks Charmander",
        body: (
          <>
            Skull Bash does <b>20</b>, doubled (<b>×2</b>) because Charmander is weak to Water. It has{" "}
            <b>70 HP</b>. How much is left?
          </>
        ),
        answer: "20 × 2 = 40 damage. 70 − 40 = 30 HP left.",
      },
      {
        cards: ["sv03.5-025", "sv03.5-007"],
        title: "Pikachu attacks Squirtle",
        body: (
          <>
            Pika Punch does <b>50</b>, doubled (<b>×2</b>) because Squirtle is weak to Lightning. It has{" "}
            <b>60 HP</b>. Knocked out?
          </>
        ),
        answer: "50 × 2 = 100 damage. 100 is more than 60, so yes: knocked out!",
      },
      {
        cards: ["sv03.5-001"],
        title: "Counting damage counters",
        body: (
          <>
            Bulbasaur has <b>70 HP</b> and <b>3 damage counters</b> (10 each). How many more until it&rsquo;s
            knocked out?
          </>
        ),
        answer: "3 counters = 30 damage. 70 − 30 = 40 left, so 4 more counters.",
      },
    ],
    more: { href: "/pokemon-maths", label: "More maths" },
  },
  {
    word: "story time",
    bg: "var(--color-step-3)",
    fg: "#fff",
    soft: "var(--color-step-3-soft)",
    another: "New story",
    prompts: [
      {
        cards: ["sv03.5-001", "sv03.5-025", "sv03.5-007"],
        title: "Tell the next bit",
        body: <>Bulbasaur, Pikachu and Squirtle find a glowing egg by the river. Who picks it up first, and what hatches?</>,
      },
      {
        cards: ["sv03.5-004", "sv03.5-005", "sv03.5-006"],
        title: "How did it grow?",
        body: <>Charmander wants to become Charizard one day. What happens on the way? Tell it in three parts, one for each card.</>,
      },
      {
        cards: ["sv08-057", "sv03.5-133"],
        title: "The big day",
        body: <>Eevee is nervous about the big tournament. Pikachu ex has a plan to help. What is it?</>,
      },
    ],
    more: { href: "/pokemon-story-time", label: "More stories" },
  },
  {
    word: "family time",
    bg: "var(--color-step-4)",
    fg: "var(--color-ink)",
    soft: "var(--color-step-4-soft)",
    prompts: [
      {
        cards: ["sv03.5-001", "sv03.5-004", "sv03.5-007"],
        title: "Poké Catch, for all ages",
        body: <>Catch one Pokémon of each colour to win. Grass, Fire, Water: the four-year-old can play too.</>,
      },
    ],
    more: { href: "/pokemon-family-games", label: "Find a family game" },
  },
  {
    word: "Saturday fun",
    bg: "var(--color-step-1)",
    fg: "var(--color-ink)",
    soft: "var(--color-step-1-soft)",
    prompts: [
      {
        cards: ["sv08-057"],
        title: "League night bag",
        body: <>Deck in sleeves, a dice, a coin, a snack. Off to the card shop to play other kids.</>,
      },
    ],
    more: { href: "/pokemon-league-night", label: "League night checklist" },
  },
];

export function HeroScene({ children }: { children?: ReactNode }) {
  const [i, setI] = useState(0);
  const [q, setQ] = useState(0);
  const [reveal, setReveal] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden || paused.current) return;
      setReveal(false);
      setQ(0);
      setI((n) => (n + 1) % SCENES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  const s = SCENES[i];
  const p = s.prompts[q % s.prompts.length];
  const pick = (n: number) => {
    paused.current = true;
    setReveal(false);
    setQ(0);
    setI(n);
  };
  const next = () => {
    paused.current = true;
    setReveal(false);
    setQ((n) => (n + 1) % s.prompts.length);
  };

  const linkCls =
    "inline-flex min-h-11 items-center gap-1.5 rounded-full px-1.5 font-display text-[0.95rem] font-semibold whitespace-nowrap text-ink transition-colors hover:text-sticker-deep";

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-8 sm:px-6 md:pt-12 lg:grid-cols-[1.3fr_minmax(0,420px)] lg:gap-14 lg:px-8 lg:pt-16">
      {/* Left on large screens, top on phones: the headline */}
      <div className="text-center lg:text-left">
        <h1 className="text-[clamp(2.4rem,8vw,4.6rem)] leading-[1.02] font-semibold lg:text-[clamp(2.9rem,3.9vw,4.1rem)]">
          Pokémon cards are
          <br />
          <span className="sr-only">game night, maths time, story time, family time and Saturday fun</span>
          <span
            aria-hidden="true"
            className="inline-grid -rotate-1 rounded-[0.22em] px-[0.28em] pt-[0.02em] pb-[0.08em] whitespace-nowrap shadow-[var(--shadow-sticker)] transition-colors duration-500"
            style={{ background: s.bg, color: s.fg }}
          >
            {SCENES.map((sc, n) => (
              <span key={sc.word} className={`col-start-1 row-start-1 text-center ${n === i ? "word-in" : "invisible"}`}>
                {sc.word}
              </span>
            ))}
          </span>
        </h1>
        {children}
      </div>

      {/* Phones and tablets: a clear break between the intro and the scene */}
      <div className="-mb-2 flex items-center gap-3 text-[0.9rem] font-semibold text-ink-muted lg:hidden" aria-hidden="true">
        <span className="h-px flex-1 bg-rule-strong" />
        Try one now
        <span className="h-px flex-1 bg-rule-strong" />
      </div>

      {/* Right on large screens, below on phones: the scene */}
      <div
        className="min-w-0"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
        onTouchStart={() => (paused.current = true)}
      >
        <PeekStage
          cards={p.cards}
          stageKey={`${i}-${q}`}
          vs={p.cards.length === 2}
          footerBg={s.soft}
          accent={s.bg}
          maxWidth={440}
          minBody={248}
          footer={
            <>
              {s.prompts.length > 1 ? (
                <button type="button" onClick={next} className={linkCls}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" />
                  </svg>
                  {s.another}
                </button>
              ) : null}
              <Link href={s.more.href} className={linkCls}>
                {s.more.label}
                <span aria-hidden="true">→</span>
              </Link>
            </>
          }
        >
          <div key={`${i}-${q}`} className="step-in">
            <span
              className="inline-block rounded-full px-2.5 py-0.5 text-[0.8rem] font-semibold wd-condensed"
              style={{ background: s.soft, color: "var(--color-ink)" }}
            >
              {s.word.charAt(0).toUpperCase() + s.word.slice(1)}
            </span>
            <p className="mt-1.5 text-[1.3rem] leading-tight font-semibold text-ink wd-condensed">{p.title}</p>
            <p className="mx-auto mt-1.5 max-w-[34ch] text-[1rem] leading-relaxed text-ink-soft [&_b]:font-bold [&_b]:text-ink">
              {p.body}
            </p>
            {p.answer ? (
              reveal ? (
                <p className="step-in mx-auto mt-3 max-w-[34ch] rounded-2xl bg-sticker-soft px-4 py-2.5 text-[0.98rem] font-semibold text-ink">{p.answer}</p>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    paused.current = true;
                    setReveal(true);
                  }}
                  className="btn btn-primary mt-3"
                >
                  Show the answer
                </button>
              )
            ) : null}
          </div>
        </PeekStage>

        {/* Scene picker */}
        <div className="mt-2 flex justify-center gap-1" role="tablist" aria-label="Choose a moment">
          {SCENES.map((sc, n) => (
            <button
              key={sc.word}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={sc.word}
              onClick={() => pick(n)}
              className="flex h-9 items-center px-1"
            >
              <span
                className="block h-2.5 rounded-full transition-all duration-300"
                style={{ width: n === i ? 28 : 10, background: n === i ? sc.bg : "var(--color-rule-strong)" }}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}