import Link from "next/link";
import { RealCard } from "@/components/site/RealCard";
import { RotatingWord } from "@/components/site/RotatingWord";
import { JoinFlow } from "@/components/site/JoinFlow";
import { CardTour } from "@/components/site/CardTour";
import { OpenPromptButton } from "@/components/site/InterestPrompt";
import { CLUSTERS, PATH, guidesIn, type ClusterId } from "@/lib/guides";
import type { CardId } from "@/lib/cards";
import { STEP_LOOK } from "@/lib/steps";


const MOMENTS: Array<{ title: string; body: string; href: string; card: CardId; tone: string }> = [
  {
    title: "The first time they beat you",
    body: "Six cards, ten minutes, no rulebook. By the third game they're explaining the rules to you.",
    href: "/guides/how-to-play-pokemon-cards-with-your-kid",
    card: "sv03.5-007",
    tone: "var(--color-step-3)",
  },
  {
    title: "Maths that doesn't feel like homework",
    body: "Every attack is a subtraction in tens. Weakness is times two. They'll ask for more.",
    href: "/guides/teach-maths-with-pokemon-cards",
    card: "sv03.5-151",
    tone: "var(--color-step-5)",
  },
  {
    title: "The four-year-old who wins",
    body: "Poké Catch is the official game for kids who can't read yet. Grandparents can play it too.",
    href: "/guides/poke-catch-easy-pokemon-game-for-young-kids",
    card: "sv03.5-001",
    tone: "var(--color-step-4)",
  },
  {
    title: "Packing the deck box for League night",
    body: "What really happens at a card shop, and the small bag of things that makes it easy.",
    href: "/guides/what-happens-at-a-pokemon-league",
    card: "sv08-057",
    tone: "var(--color-step-6)",
  },
];

const LADDER = [
  { name: "My First Battle", age: "Ages 6+", what: "Two 17-card mini decks and simpler rules", img: "/products/my-first-battle-pikachu-bulbasaur.webp", bg: "var(--color-step-1-soft)" },
  { name: "Battle Academy", age: "Start here", what: "Three ready decks and a game board for two", img: "/products/battle-academy.webp", bg: "var(--color-step-4-soft)" },
  { name: "Mega Battle Decks", age: "Next step", what: "One 60-card deck built around a big Pokémon", img: "/products/mega-battle-deck.webp", bg: "var(--color-step-3-soft)" },
  { name: "League Battle Decks", age: "Card shop ready", what: "A strong deck for League nights", img: "/products/league-battle-deck.webp", bg: "var(--color-step-6-soft)" },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-4 pt-10 text-center sm:px-6 md:pt-14 lg:px-8">
          <h1 className="text-[clamp(2.5rem,8.2vw,5.2rem)] leading-[1.02] font-semibold">
            Pokémon cards are
            <br />
            <RotatingWord />
          </h1>
          <p className="mx-auto mt-6 max-w-[44ch] text-[1.15rem] leading-relaxed text-ink-soft sm:text-[1.2rem]">
            Simple, step-by-step guides for the grown-up at the table. Learn the cards, play your
            first game, and turn a shoebox into afternoons you&rsquo;ll both remember.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/guides" className="btn btn-primary w-full sm:w-auto">
              Start the path
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <OpenPromptButton className="btn btn-ghost w-full sm:w-auto">Get a guide a week</OpenPromptButton>
          </div>
        </div>

        {/* A fan of real cards on a shelf, with the moments they lead to */}
        <div className="mx-auto mt-10 max-w-4xl px-4 sm:px-6">
          <div className="shelf-lip mx-auto flex max-w-[640px] items-end justify-center">
            {(
              [
                ["sv03.5-001", "-10deg", "w-[21%]", 0],
                ["sv03.5-004", "-5deg", "w-[23%]", 80],
                ["sv03.5-199", "0deg", "w-[28%] z-10", 160],
                ["sv03.5-007", "5deg", "w-[23%]", 240],
                ["sv03.5-025", "10deg", "w-[21%]", 320],
              ] as const
            ).map(([id, r, w, d]) => (
              <RealCard
                key={id}
                id={id}
                priority={id === "sv03.5-199"}
                className={`deal -mx-[2.2%] ${w}`}
                style={{ "--r": r, "--d": `${d}ms` } as React.CSSProperties}
              />
            ))}
          </div>
          <ul className="mx-auto mt-7 flex max-w-[640px] flex-wrap justify-center gap-2.5">
            {[
              ["Your first game", "var(--color-step-3-soft)"],
              ["First evolution", "var(--color-step-4-soft)"],
              ["Maths without worksheets", "var(--color-step-5-soft)"],
              ["League night", "var(--color-step-6-soft)"],
            ].map(([t, bg]) => (
              <li key={t} className="rounded-full px-4 py-2 text-[0.95rem] font-semibold text-ink" style={{ background: bg }}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Try it: read a card ─────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 md:pt-20 lg:px-8">
        <h2 className="max-w-[20ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">
          Read your first card together, in two minutes
        </h2>
        <p className="mt-4 max-w-[52ch] text-[1.08rem] leading-relaxed text-ink-soft">
          Tap through a real card. Each step tells you what it means, and gives you one line to say
          to your child.
        </p>
        <CardTour id="read-a-card" />
      </section>

      {/* ── The path ───────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 sm:px-6 md:pt-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">
            Six steps from a pile of cards to League night
          </h2>
          <p className="max-w-[38ch] text-[1.05rem] leading-relaxed text-ink-soft">
            Start wherever your family is. Each step is a few short guides you can read on the sofa
            and try at the table.
          </p>
        </div>

        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PATH.map((id: ClusterId) => {
            const c = CLUSTERS[id];
            const look = STEP_LOOK[id];
            const n = guidesIn(id).length;
            return (
              <li key={id}>
                <Link
                  href={`/guides#${id}`}
                  className="group grid h-full grid-cols-[1fr_38%] items-center gap-4 overflow-hidden rounded-[24px] p-5 shadow-[var(--shadow-card)] ring-1 ring-ink/5 transition-transform duration-300 ease-[var(--ease-case)] hover:-translate-y-1 sm:p-6"
                  style={{ background: look.soft }}
                >
                  <span className="flex h-full min-w-0 flex-col">
                    <span className="flex items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full text-base font-bold wd-condensed"
                        style={{ background: look.bg, color: look.fg }}
                      >
                        {c.step}
                      </span>
                      <span className="text-sm font-bold text-ink-soft">{c.label}</span>
                    </span>
                    <span className="mt-4 text-[1.6rem] leading-[1.05] font-semibold wd-condensed">{c.title}</span>
                    <span className="mt-2 text-[0.95rem] leading-snug text-ink-soft">{c.blurb}</span>
                    <span className="mt-auto pt-4 text-sm font-bold text-ink">
                      {n} {n === 1 ? "guide" : "guides"}
                      <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </span>
                  <RealCard
                    id={look.card}
                    className="w-full rotate-[4deg] transition-transform duration-500 ease-[var(--ease-case)] group-hover:rotate-0 group-hover:scale-[1.03]"
                  />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ── Moments ────────────────────────────────────────── */}
      <section className="bg-ink text-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
          <h2 className="max-w-[20ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">
            The bit they&rsquo;ll remember isn&rsquo;t the cards
          </h2>
          <p className="mt-4 max-w-[52ch] text-[1.1rem] leading-relaxed text-[#d9d3c8]">
            It&rsquo;s the afternoons. Every guide here ends in something you do together, at the
            table, this week.
          </p>

          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {MOMENTS.map((m, i) => (
              <li key={m.title}>
                <Link
                  href={m.href}
                  className="group flex h-full items-center gap-5 rounded-[24px] bg-[#363930] p-5 transition-colors hover:bg-[#3e4237] sm:p-6"
                >
                  <span className="relative w-[28%] max-w-[120px] shrink-0">
                    <span
                      aria-hidden="true"
                      className="absolute inset-[-8%] rounded-full opacity-90 blur-[2px]"
                      style={{ background: m.tone }}
                    />
                    <RealCard id={m.card} className={`relative ${i % 2 ? "rotate-[5deg]" : "-rotate-[5deg]"}`} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[1.45rem] leading-[1.05] font-semibold wd-condensed sm:text-[1.65rem]">
                      {m.title}
                    </span>
                    <span className="mt-2 block leading-relaxed text-[#d9d3c8]">{m.body}</span>
                    <span className="mt-3 inline-block text-sm font-bold text-sticker-mid group-hover:underline">
                      Read the guide →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── The official ladder ────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div>
            <h2 className="max-w-[16ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">
              Skip the packs. Start with a box made for learning.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1.08rem] leading-relaxed text-ink-soft">
              The Pokémon Company makes a whole ladder of beginner products. Most parents never
              hear about them and buy booster packs instead. Here&rsquo;s the ladder, in order.
            </p>
            <Link href="/guides/which-pokemon-box-to-buy-first" className="btn btn-primary mt-7">
              Which box is right for us?
            </Link>
          </div>

          <ol className="grid grid-cols-2 gap-3 sm:gap-4">
            {LADDER.map((l, i) => (
              <li key={l.name} className="flex flex-col overflow-hidden rounded-[22px] bg-surface shadow-[var(--shadow-card)] ring-1 ring-ink/5">
                <span className="relative flex h-32 items-center justify-center sm:h-40" style={{ background: l.bg }}>
                  <span className="sticker absolute top-2.5 left-2.5 h-8 w-8 rounded-full text-sm">{i + 1}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element -- official packshot */}
                  <img src={l.img} alt={`${l.name} box`} width={300} height={300} loading="lazy" className="h-[85%] w-auto object-contain drop-shadow-[0_8px_12px_rgb(43_45_37_/_0.22)]" />
                </span>
                <span className="flex flex-1 flex-col p-3.5 sm:p-4">
                  <span className="text-xs font-bold text-sticker-deep">{l.age}</span>
                  <span className="mt-0.5 text-[1.1rem] leading-tight font-semibold wd-condensed sm:text-[1.2rem]">{l.name}</span>
                  <span className="mt-1 text-[0.88rem] leading-snug text-ink-soft">{l.what}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Join ───────────────────────────────────────────── */}
      <section id="join" className="scroll-mt-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 overflow-hidden rounded-[32px] bg-step-1 p-6 sm:p-10 md:grid-cols-[0.9fr_1.1fr] md:p-14">
          <div>
            <h2 className="max-w-[15ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">
              One good idea for your table, every week
            </h2>
            <ul className="mt-6 flex flex-col gap-3 text-[1.05rem] leading-snug">
              {[
                "A short guide matched to where your family is",
                "A new house game or learning game to try",
                "What's worth buying this month, and what isn't",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" className="mt-0.5 shrink-0" aria-hidden="true">
                    <path d="M4 13l5 5L20 6" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] bg-surface p-5 shadow-[var(--shadow-lift)] sm:p-7">
            <JoinFlow source="home" />
          </div>
        </div>
      </section>

      {/* ── Binder check ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8">
        <Link
          href="/tools/binder-check"
          className="panel group flex flex-wrap items-center justify-between gap-5 p-6 transition-colors hover:border-rule-strong sm:p-8"
        >
          <span>
            <span className="block text-[1.6rem] leading-tight font-semibold wd-condensed">
              Is their binder safe for school?
            </span>
            <span className="mt-1 block text-ink-soft">Four questions, one minute, no sign-up.</span>
          </span>
          <span className="btn btn-ghost">Run the free check</span>
        </Link>
      </section>
    </>
  );
}
