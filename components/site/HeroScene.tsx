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
 * Rotation pauses while a parent is looking (hover, focus or a tap), and
 * holds still for reduced motion.
 */

type Prompt = { eyebrow?: string; title: ReactNode; body: ReactNode; cards: CardId[] };

type Scene = {
  word: string;
  bg: string;
  fg: string;
  soft: string;
  prompts: Prompt[];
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
            <span className="rounded-md bg-step-1-soft px-1.5 py-1 text-ink">
              Pikachu uses <b>Pika Punch</b> for <b>50</b>.
            </span>{" "}
            <span className="rounded-md bg-sage-soft px-1.5 py-1 text-ink">
              Bulbasaur has <b>70 HP</b>.
            </span>{" "}
            Will it survive?
          </>
        ),
      },
    ],
    more: { href: "/pokemon-game-night", label: "Plan a game night" },
  },
  {
    word: "maths time",
    bg: "var(--color-step-5)",
    fg: "#fff",
    soft: "var(--color-step-5-soft)",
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
      },
    ],
    more: { href: "/pokemon-maths", label: "More maths" },
  },
  {
    word: "story time",
    bg: "var(--color-step-3)",
    fg: "#fff",
    soft: "var(--color-step-3-soft)",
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
        title: <span className="text-[var(--color-step-3)]">The big day</span>,
        body: (
          <>
            <span className="font-bold text-[var(--color-step-3)]">Eevee</span> is nervous about the{" "}
            <b>big tournament</b>. <span className="font-bold text-[var(--color-step-3)]">Pikachu ex</span> has a
            <b> plan</b> to help. What is it?
          </>
        ),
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
        eyebrow: "Featured guide",
        title: "Ready for your first League night?",
        body: (
          <>
            A sleeved deck, a few dice, a coin and a snack are all you need. We&rsquo;ll show you what
            to expect at the card shop and help your child feel ready.
          </>
        ),
      },
    ],
    more: { href: "/pokemon-league-night", label: "See the League night checklist" },
  },
];

export function HeroScene({ children, eyebrow }: { children?: ReactNode; eyebrow?: ReactNode }) {
  const [active, setActive] = useState({ scene: 0, prompt: 0 });
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden || paused.current) return;
      setActive(({ scene, prompt }) => {
        const prompts = SCENES[scene].prompts;
        if (prompt + 1 < prompts.length) return { scene, prompt: prompt + 1 };
        return { scene: (scene + 1) % SCENES.length, prompt: 0 };
      });
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  const s = SCENES[active.scene];
  const p = s.prompts[active.prompt];

  const linkCls =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 font-display text-base font-semibold whitespace-nowrap text-ink transition-colors hover:text-sticker-deep sm:text-lg";

  return (
    <div
      className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-8 pb-10 sm:px-6 md:pt-12 md:pb-12 lg:grid-cols-[1.5fr_minmax(0,430px)] lg:items-end lg:gap-12 lg:px-8 lg:pt-16 lg:pb-16"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
    >
      {/* Left on large screens, top on phones: the headline */}
      <div className="relative text-center lg:text-left">
        {eyebrow ? (
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-sticker-deep sm:text-sm">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-[clamp(2.2rem,7.5vw,4.3rem)] leading-[1.02] font-semibold lg:text-[clamp(3rem,4vw,4rem)]">
          Turn their Pokémon cards into{" "}
          <span className="sr-only">game night, maths time, story time, family time and Saturday fun</span>
          <span
            aria-hidden="true"
            className="inline-grid -rotate-1 rounded-[0.22em] px-[0.28em] pt-[0.02em] pb-[0.08em] whitespace-nowrap shadow-[var(--shadow-sticker)] transition-colors duration-500"
            style={{ background: s.bg, color: s.fg }}
          >
            {SCENES.map((sc, n) => (
              <span key={sc.word} className={`col-start-1 row-start-1 text-center ${n === active.scene ? "word-in" : "invisible"}`}>
                {sc.word}
              </span>
            ))}
          </span>
        </h1>
        {children}
      </div>

      {/* Right on large screens, below on phones: the scene */}
      <div className="min-w-0 mt-4 lg:mt-0">
        <PeekStage
          cards={p.cards}
          stageKey={`${active.scene}-${active.prompt}`}
          vs={p.cards.length === 2}
          footerBg={s.soft}
          accent={s.bg}
          maxWidth={430}
          minBody={218}
          minBodyPhone={202}
          fixedBodyHeight
          footer={
            <div className="flex w-full items-center justify-center">
              <Link href={s.more.href} className={linkCls}>
                {s.more.label}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          }
        >
          <div key={`${active.scene}-${active.prompt}`} className="step-in">
            {p.eyebrow ? (
              <p className="mb-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ink-muted">
                {p.eyebrow}
              </p>
            ) : null}
            <p className="text-[1.2rem] leading-tight font-semibold text-ink wd-condensed sm:text-[1.3rem]">{p.title}</p>
            <p className="mx-auto mt-1 max-w-none text-[0.98rem] sm:mt-1.5 sm:max-w-[34ch] sm:text-[1rem] leading-relaxed text-ink-soft [&_b]:font-bold [&_b]:text-ink">
              {p.body}
            </p>
          </div>
        </PeekStage>

      </div>
    </div>
  );
}