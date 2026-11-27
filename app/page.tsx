import Link from "next/link";
import { RealCard } from "@/components/site/RealCard";
import { HeroScene } from "@/components/site/HeroScene";
import { JoinBlock } from "@/components/site/JoinBlock";
import { CardTour } from "@/components/site/CardTour";
import { OpenPromptButton } from "@/components/site/InterestPrompt";
import { CLUSTERS, PATH, guidesIn, type ClusterId } from "@/lib/guides";
import type { CardId } from "@/lib/cards";
import { STEP_LOOK } from "@/lib/steps";


const MOMENTS: Array<{ title: string; body: string; href: string; card: CardId; tone: string }> = [
  {
    title: "The first time they beat you",
    body: "Six cards, ten minutes, no rulebook. By the third game they're explaining the rules to you.",
    href: "/pokemon-game-night",
    card: "sv03.5-007",
    tone: "var(--color-step-3)",
  },
  {
    title: "Maths that doesn't feel like homework",
    body: "Every attack is a subtraction in tens. Weakness is times two. They'll ask for more.",
    href: "/pokemon-maths",
    card: "sv03.5-151",
    tone: "var(--color-step-5)",
  },
  {
    title: "The four-year-old who wins",
    body: "Poké Catch is the official game for kids who can't read yet. Grandparents can play it too.",
    href: "/pokemon-family-games",
    card: "sv03.5-001",
    tone: "var(--color-step-4)",
  },
  {
    title: "Packing the deck box for League night",
    body: "What really happens at a card shop, and the small bag of things that makes it easy.",
    href: "/pokemon-league-night",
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
        <HeroScene>
          <p className="mx-auto mt-5 max-w-[42ch] text-[1.12rem] leading-relaxed text-ink-soft sm:text-[1.18rem] lg:mx-0">
            Free guides for parents who don&rsquo;t play (yet). Understand the cards, play your first
            game together, and turn that shoebox into afternoons you&rsquo;ll both remember.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 lg:justify-start">
            <Link href="/guides" className="btn btn-primary btn-lg">
              Start the path
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <OpenPromptButton className="inline-flex min-h-11 items-center px-2 font-display text-[1rem] font-semibold text-ink underline decoration-sticker decoration-2 underline-offset-4 transition-colors hover:text-sticker-deep">
              Get a guide a week
            </OpenPromptButton>
          </div>
        </HeroScene>
      </section>

      {/* ── Try it: read a card ─────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-8">
        <h2 className="max-w-[20ch] text-[clamp(1.75rem,4.6vw,3.2rem)] leading-[1.02] font-semibold">
          Read their first card with them
        </h2>
        <p className="mt-3 hidden max-w-[52ch] text-[1.08rem] leading-relaxed text-ink-soft sm:block">
          Tap through a real card. Each step explains it to you, then gives you one line to say to
          your child.
        </p>
        <CardTour id="read-a-card" />
      </section>

      {/* ── The path ───────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 sm:px-6 md:pt-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">
            Your path, from a pile of cards to League night
          </h2>
          <p className="max-w-[38ch] text-[1.05rem] leading-relaxed text-ink-soft">
            Six steps written for parents. Start wherever your family is: read a short guide on the
            sofa, try it at the table tonight.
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
                  className="group relative flex h-full min-h-[210px] flex-col overflow-hidden rounded-[24px] p-5 pr-[38%] shadow-[var(--shadow-card)] ring-1 ring-ink/5 transition-transform duration-300 ease-[var(--ease-case)] hover:-translate-y-1 sm:p-6 sm:pr-[38%]"
                  style={{ background: look.soft }}
                >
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
                  {/* The step's card rises out of the tile's corner and floats */}
                  <span
                    className="pointer-events-none absolute right-[-3%] bottom-[-22%] w-[36%] max-w-[170px] rotate-[9deg] transition-transform duration-500 ease-[var(--ease-case)] group-hover:-translate-y-4 group-hover:rotate-[3deg]"
                    aria-hidden="true"
                  >
                    <span className="peek-card block" style={{ "--d": `${PATH.indexOf(id) * 90}ms` } as React.CSSProperties}>
                      <RealCard id={look.card} />
                    </span>
                  </span>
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
            What your child will remember isn&rsquo;t the cards
          </h2>
          <p className="mt-4 max-w-[52ch] text-[1.1rem] leading-relaxed text-[#d9d3c8]">
            It&rsquo;s the afternoons with you. Every guide ends in something you do together, at the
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
                      Explore →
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
              Buying for your child? Skip the packs.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[1.08rem] leading-relaxed text-ink-soft">
              The Pokémon Company makes beginner boxes designed for learning together. Most parents
              never hear about them and buy booster packs instead. Here they are, in order.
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
      <section id="join" className="scroll-mt-20 px-4 pt-4 sm:px-6 lg:px-8">
        <JoinBlock source="home" title="One idea a week for you and your child" />
      </section>

      {/* ── Binder check ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8">
        <Link
          href="/tools/binder-check"
          className="panel group flex flex-wrap items-center justify-between gap-5 p-6 transition-colors hover:border-rule-strong sm:p-8"
        >
          <span>
            <span className="block text-[1.6rem] leading-tight font-semibold wd-condensed">
              Is your child&rsquo;s binder safe for school?
            </span>
            <span className="mt-1 block text-ink-soft">Four questions for parents. One minute, no sign-up.</span>
          </span>
          <span className="btn btn-ghost">Run the free check</span>
        </Link>
      </section>
    </>
  );
}
