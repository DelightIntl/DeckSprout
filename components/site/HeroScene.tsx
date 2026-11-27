"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CARDS, cardImage, type CardId } from "@/lib/cards";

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
    more: { href: "/guides/how-to-play-pokemon-cards-with-your-kid", label: "Play your first game" },
  },
  {
    word: "maths time",
    bg: "var(--color-step-5)",
    fg: "#fff",
    soft: "var(--color-step-5-soft)",
    another: "Another question",
    prompts: [
      {
        cards: ["sv03.5-007", "sv03.5-004"],
        title: "Squirtle attacks Charmander",
        body: (
          <>
            Skull Bash does <b>20</b>. Charmander is weak to Water, so the damage is <b>×2</b>. It has{" "}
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
            Pika Punch does <b>50</b>. Squirtle is weak to Lightning, so it's <b>×2</b>. Squirtle has{" "}
            <b>60 HP</b>. Is it knocked out?
          </>
        ),
        answer: "50 × 2 = 100 damage. 100 is more than 60, so yes: knocked out!",
      },
      {
        cards: ["sv03.5-001"],
        title: "Counting damage counters",
        body: (
          <>
            Bulbasaur has <b>70 HP</b> and <b>3 damage counters</b> on it. Each counter is 10. How many
            more counters until it&rsquo;s knocked out?
          </>
        ),
        answer: "3 counters = 30 damage. 70 − 30 = 40 left, so 4 more counters.",
      },
    ],
    more: { href: "/guides/teach-maths-with-pokemon-cards", label: "More maths games" },
  },
  {
    word: "story time",
    bg: "var(--color-step-3)",
    fg: "#fff",
    soft: "var(--color-step-3-soft)",
    another: "Another story",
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
    more: { href: "/guides/reading-and-sorting-with-pokemon-cards", label: "Reading and story games" },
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
    more: { href: "/guides/family-games-with-pokemon-cards", label: "Five family games" },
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
    more: { href: "/guides/what-happens-at-a-pokemon-league", label: "What happens at League" },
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

  return (
    <>
      <div className="mx-auto max-w-5xl px-4 pt-10 text-center sm:px-6 md:pt-14 lg:px-8">
        <h1 className="text-[clamp(2.5rem,8.2vw,5.2rem)] leading-[1.02] font-semibold">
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

      {/* The scene for the current word */}
      <div
        className="mx-auto mt-10 max-w-4xl px-4 sm:px-6"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
        onTouchStart={() => (paused.current = true)}
      >
        <div
          className="relative overflow-hidden rounded-[30px] px-5 py-7 transition-colors duration-500 sm:px-8 sm:py-9"
          style={{ background: s.soft }}
        >
          <div key={`${i}-${q}`} className="step-in grid items-center gap-6 md:grid-cols-[1fr_1fr] md:gap-10">
            {/* Cards */}
            <div className="relative flex min-h-[190px] items-center justify-center sm:min-h-[240px]">
              {p.cards.length === 2 ? (
                <span className="sticker absolute top-1/2 left-1/2 z-10 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full text-base">VS</span>
              ) : null}
              {p.cards.map((id, n) => {
                const mid = (p.cards.length - 1) / 2;
                const r = (n - mid) * 8;
                return (
                  <span
                    key={id}
                    className={`relative block ${p.cards.length === 1 ? "w-[46%] max-w-[200px]" : p.cards.length === 2 ? "w-[42%] max-w-[180px]" : "w-[36%] max-w-[160px]"} -mx-[3%]`}
                    style={{ transform: `rotate(${r}deg) translateY(${Math.abs(n - mid) * 10}px)`, zIndex: n === Math.round(mid) ? 2 : 1 }}
                  >
                    <span className="card-slip relative block overflow-hidden shadow-[var(--shadow-lift)] ring-1 ring-ink/10">
                      {/* eslint-disable-next-line @next/next/no-img-element -- local card scan */}
                      <img
                        src={cardImage(CARDS[id])}
                        alt={`${CARDS[id].name}, ${CARDS[id].set} ${CARDS[id].number}`}
                        width={245}
                        height={342}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </span>
                  </span>
                );
              })}
            </div>

            {/* The question or prompt */}
            <div className="rounded-[22px] bg-surface p-5 text-left shadow-[var(--shadow-card)] sm:p-6">
              <p className="text-sm font-bold" style={{ color: s.bg === "var(--color-step-1)" ? "var(--color-sticker-deep)" : s.bg }}>
                {s.word.charAt(0).toUpperCase() + s.word.slice(1)}
              </p>
              <p className="mt-1 text-[1.45rem] leading-tight font-semibold text-ink wd-condensed">{p.title}</p>
              <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft [&_b]:font-bold [&_b]:text-ink">{p.body}</p>
              {p.answer && reveal ? (
                <p className="step-in mt-3 rounded-2xl bg-sticker-soft px-4 py-3 font-semibold text-ink">{p.answer}</p>
              ) : null}
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {p.answer && !reveal ? (
                  <button
                    type="button"
                    onClick={() => {
                      paused.current = true;
                      setReveal(true);
                    }}
                    className="btn btn-primary min-h-11 px-4 text-[0.92rem]"
                  >
                    Show the answer
                  </button>
                ) : null}
                {s.prompts.length > 1 ? (
                  <button type="button" onClick={next} className="btn btn-ghost min-h-11 px-4 text-[0.92rem]">
                    {s.another}
                  </button>
                ) : null}
                <Link
                  href={s.more.href}
                  className="group inline-flex min-h-11 items-center gap-1.5 px-1 text-[0.95rem] font-bold text-ink"
                >
                  <span className="underline decoration-2 underline-offset-4" style={{ textDecorationColor: s.bg }}>
                    {s.more.label}
                  </span>
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Scene picker */}
          <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Choose a moment">
            {SCENES.map((sc, n) => (
              <button
                key={sc.word}
                type="button"
                role="tab"
                aria-selected={n === i}
                aria-label={sc.word}
                onClick={() => pick(n)}
                className="h-2.5 rounded-full transition-all duration-300"
                style={{ width: n === i ? 28 : 10, background: n === i ? sc.bg : "var(--color-rule-strong)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
