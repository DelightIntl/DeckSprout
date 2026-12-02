import Link from "next/link";
import { Sprout } from "@/components/site/Brand";
import { RealCard } from "@/components/site/RealCard";
import { CardTour } from "@/components/site/CardTour";
import { AppDownload } from "@/components/site/AppDownload";
import { StoreButtons } from "@/components/site/AppCta";
import { DevicePair, Phone, Tablet } from "@/components/site/Device";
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

/* Collect. Learn. Grow. — what parents pay for, in the site's own step colours. */
const GROW = [
  { t: "Learning in every card", b: "Maths in every attack, reading on every card, budgeting, card care and fair trades, at their level in the Collector Academy.", bg: "var(--color-step-3-soft)", dot: "var(--color-step-3)", tag: "Learn" },
  { t: "Homework and jobs that count", b: "A weekly quest board: homework before screens, a job at home, a lesson and a card challenge. You approve, they earn goals you choose.", bg: "var(--color-step-6-soft)", dot: "var(--color-step-6)", tag: "Responsibility" },
  { t: "More card time, less screen time", b: "Short sessions that end at the table. Set a daily limit, and when it runs out the app hands them something to do with their real cards.", bg: "var(--color-step-4-soft)", dot: "var(--color-step-4)", tag: "Card time" },
  { t: "A hobby within your budget", b: "One monthly number, approved wishlists and rewards they earn. Approximate prices for keeping special cards safe, never a portfolio to watch.", bg: "var(--color-step-1-soft)", dot: "var(--color-step-1)", tag: "Budget" },
];

/* A typical adventure (illustrative): a few minutes on the screen, most of it off. */
const ADVENTURE = [
  { t: "Pick this week’s quest", m: 1, where: "In the app", b: "Their board offers a challenge, a job at home and something to do together." },
  { t: "Learn one idea", m: 3, where: "In the app", b: "A short Collector Academy lesson: weakness, rarity or a fair trade." },
  { t: "Do it with real cards", m: 20, where: "At the table", b: "Build a binder page, climb the HP ladder or practise a trade with you." },
  { t: "Show a grown-up", m: 5, where: "Together", b: "They explain what they did. You approve the quest and the points land." },
];

const KIDS = [
  { t: "Scan the cards they own", b: "A photo of a real card adds it. No catalogue to scroll, so their binder only holds what’s on their table." },
  { t: "Sort binders page by page", b: "Named binders with nine pockets a page. Drag a card into place, swap two, or take one out, just like the real thing." },
  { t: "Quests that leave the screen", b: "Homework, jobs and card challenges on a weekly board. Every game round ends with something to do with their real cards." },
  { t: "Make it theirs", b: "Their favourite Pokémon as a picture, their own colour and a background pattern. The app grows with them from under 6 to 16." },
];

const PARENTS = [
  { t: "What they love", b: "Favourite Pokémon, types and what they enjoy, learned from their binder and the odd one-tap question. Always explained, always yours to correct." },
  { t: "Where do we start?", b: "Four questions, then one clear first box, an optional second and a first week of things to do. No booster-pack lottery." },
  { t: "Quests, rewards and a budget", b: "Set homework and jobs, approve them in a tap and decide what points are worth. One monthly hobby budget keeps every wish in proportion." },
  { t: "Gift ideas and birthdays", b: "Ideas built on what they love, within your budget. Add a birthday and the hub nudges you a few weeks before." },
  { t: "Plain-English guides", b: "Pokémon in five minutes, fair trades, mystery boxes and packs, and a healthy hobby: collect, play, remember." },
];

const ROOMS = [
  { name: "Together", ages: "Under 6", bg: "var(--color-step-1)", soft: "var(--color-room-together)", fg: "var(--color-ink)", line: "Big pictures, read aloud, you lead." },
  { name: "Explorer", ages: "6–8", bg: "var(--color-step-4)", soft: "var(--color-room-explorer)", fg: "var(--color-ink)", line: "Four big choices and one idea a day." },
  { name: "Collector", ages: "9–11", bg: "var(--color-step-3)", soft: "var(--color-room-collector)", fg: "#fff", line: "Binders, decks and trade practice." },
  { name: "Teen", ages: "12–16", bg: "var(--color-step-5)", soft: "var(--color-room-teen)", fg: "#fff", line: "Full card text and 60-card decks." },
];

function Ticks({ items, color }: { items: { t: string; b: string }[]; color: string }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((i) => (
        <li key={i.t} className="flex gap-3.5">
          <span aria-hidden="true" className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-[10px]" style={{ background: color }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4.5 4.5L19 7" /></svg>
          </span>
          <span>
            <span className="block text-[1.18rem] leading-tight font-semibold wd-condensed">{i.t}</span>
            <span className="mt-1 block leading-relaxed text-ink-soft">{i.b}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}


const LADDER = [
  { name: "My First Battle", age: "Ages 6+", what: "Two 17-card mini decks and simpler rules", img: "/products/my-first-battle-pikachu-bulbasaur.webp", bg: "var(--color-step-1-soft)" },
  { name: "Battle Academy", age: "Start here", what: "Three ready decks and a game board for two", img: "/products/battle-academy.webp", bg: "var(--color-step-4-soft)" },
  { name: "Mega Battle Decks", age: "Next step", what: "One 60-card deck built around a big Pokémon", img: "/products/mega-battle-deck.webp", bg: "var(--color-step-3-soft)" },
  { name: "League Battle Decks", age: "Card shop ready", what: "A strong deck for League nights", img: "/products/league-battle-deck.webp", bg: "var(--color-step-6-soft)" },
];

export default function Home() {
  return (
    <>
      {/* ── Hero: the app, with real screens ─────────────────── */}
      <section className="pattern-stars relative overflow-hidden bg-gradient-to-b from-sticker-soft/70 to-ground">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-10 pb-14 sm:px-6 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-8 lg:pt-16 lg:pb-20">
          <div className="min-w-0 text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full bg-surface px-3.5 py-1.5 text-xs font-bold tracking-[0.08em] text-sticker-deep uppercase shadow-[var(--shadow-card)] sm:text-sm">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-step-4" /> The family collecting companion
            </p>
            <h1 className="mt-5 text-[clamp(2.5rem,7vw,4.6rem)] leading-[0.98] font-semibold">
              The family app for the Pokémon card hobby
            </h1>
            <p className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-ink-soft sm:text-lg lg:mx-0">
              Turn their Pokémon cards into learning, homework done and jobs that count. A few minutes in the app, then real cards at the table. You get
              a hub that learns what they love and keeps the hobby within your budget. No Pokémon knowledge needed.
            </p>
            <StoreButtons placement="hero" className="mt-7 justify-center lg:justify-start" />
            <p className="mt-4 text-sm text-ink-muted">
              iPhone, iPad and Android. No ads, no chat, no endless games.{" "}
              <a href="#inside" className="font-bold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">See inside</a>
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-[600px]">
            <span aria-hidden="true" className="absolute inset-[8%] rounded-full bg-step-4/25 blur-3xl" />
            <DevicePair
              priority
              tablet={{ src: "/app/ipad-hub.webp", alt: "The Parent hub on iPad: switch player, a birthday reminder, help tiles and what each child loves" }}
              phone={{ src: "/app/iphone-kidhome.webp", alt: "A child’s home on iPhone: My binders, Scan cards and Play" }}
            />
            {/* Sprout stands beside the devices and waves you in. */}
            <Sprout pose="wave" width="19%" priority className="pointer-events-none absolute bottom-[-1%] left-[-1%] z-[2] max-w-[128px] drop-shadow-[0_10px_16px_rgb(43_45_37_/_0.16)]" />
          </div>
        </div>
      </section>

      {/* ── Collect. Learn. Grow. ──────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">Collect. Learn. Grow.</h2>
          <p className="max-w-[44ch] text-[1.05rem] leading-relaxed text-ink-soft">
            Pokémon is why they&rsquo;re interested. Learning, responsibility, time away from screens and a hobby you share are why it&rsquo;s worth it.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GROW.map((g) => (
            <li key={g.t} className="flex flex-col rounded-[24px] p-6 ring-1 ring-ink/5" style={{ background: g.bg }}>
              <span className="flex items-center gap-2 text-sm font-bold">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: g.dot }} />
                {g.tag}
              </span>
              <span className="mt-3 text-[1.4rem] leading-[1.1] font-semibold wd-condensed">{g.t}</span>
              <span className="mt-2 leading-relaxed text-ink-soft">{g.b}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── A typical adventure: 4 minutes on screen, 25 off ── */}
      <section className="pattern-dots bg-room-together">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
          <p className="text-xs font-bold tracking-[0.14em] text-sticker-deep uppercase sm:text-sm">More card time, less screen time</p>
          <h2 className="mt-2 max-w-[20ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">Four minutes on the screen. Twenty-five at the table.</h2>
          <p className="mt-4 max-w-[54ch] text-[1.08rem] leading-relaxed text-ink-soft">
            The app is the guide, not the game. Every quest, lesson and round ends by sending your child back to the cards they already own.
          </p>
          {/* The split, drawn to scale: the screen is the small part. */}
          <div className="mt-8 flex h-4 w-full overflow-hidden rounded-full ring-1 ring-ink/5" role="img" aria-label="About 4 minutes in the app and 25 minutes away from the screen">
            <span style={{ width: `${(4 / 29) * 100}%`, background: "var(--color-step-3)" }} />
            <span style={{ width: `${(25 / 29) * 100}%`, background: "var(--color-step-4)" }} />
          </div>
          <div className="mt-2 flex justify-between text-sm font-bold text-ink-soft">
            <span>4 min in the app</span>
            <span>25 min off the screen</span>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADVENTURE.map((a, i) => (
              <li key={a.t} className="flex flex-col rounded-[22px] bg-surface p-5 shadow-[var(--shadow-card)] ring-1 ring-ink/5">
                <span className="flex items-center justify-between">
                  <span className="sticker h-8 w-8 rounded-full text-sm">{i + 1}</span>
                  <span className="text-xs font-bold" style={{ color: a.where === "In the app" ? "var(--color-step-3)" : "#2f6b2b" }}>
                    {a.where} · {a.m} min
                  </span>
                </span>
                <span className="mt-3 text-[1.25rem] leading-tight font-semibold wd-condensed">{a.t}</span>
                <span className="mt-1 text-[0.95rem] leading-snug text-ink-soft">{a.b}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-ink-muted">An example adventure. Times vary by child and activity.</p>
        </div>
      </section>

      {/* ── For kids ───────────────────────────────────────── */}
      <section id="inside" className="pattern-leaves scroll-mt-20 bg-room-explorer">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_1.05fr] md:py-16 lg:px-8">
          <div className="relative order-2 mx-auto w-full max-w-[330px] md:order-1">
            <Phone src="/app/iphone-binder.webp" alt="A full binder page on iPhone: nine cards in their pockets and a to-sort tray below" />
            <Sprout pose="excited" width="35%" className="pointer-events-none absolute right-[-15%] bottom-[-2%] max-w-[138px] drop-shadow-[0_10px_16px_rgb(43_45_37_/_0.16)]" />
          </div>
          <div className="order-1 md:order-2">
            <p className="text-xs font-bold tracking-[0.14em] text-[#2f6b2b] uppercase sm:text-sm">For kids</p>
            <h2 className="mt-2 max-w-[16ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">Their real cards, in binders they arrange</h2>
            <Ticks items={KIDS} color="#3f9a46" />
          </div>
        </div>
      </section>

      {/* ── For parents ────────────────────────────────────── */}
      <section className="pattern-dots bg-room-collector">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.05fr_1fr] md:py-16 lg:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-[#1f5bb3] uppercase sm:text-sm">For parents</p>
            <h2 className="mt-2 max-w-[17ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">A Parent hub that gets to know each child</h2>
            <Ticks items={PARENTS} color="#2a6fd1" />
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <Tablet src="/app/ipad-loves.webp" alt="What Leo loves: his favourite Pokémon ranked with reasons, his types and what he enjoys" />
            <Sprout pose="thinking" width="24%" className="pointer-events-none absolute bottom-[-3%] left-[-8%] max-w-[130px] drop-shadow-[0_10px_16px_rgb(43_45_37_/_0.16)]" />
          </div>
        </div>
      </section>

      {/* ── Everyone has a profile, and a room of their own ────── */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div className="mx-auto w-full max-w-[480px]">
            <Tablet src="/app/ipad-look.webp" alt="Your look: a child picks their colour, background pattern and picture" />
          </div>
          <div>
            <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">Everyone plays, each in a room of their own</h2>
            <p className="mt-4 max-w-[50ch] text-[1.08rem] leading-relaxed text-ink-soft">
              Every child gets a profile that fits their age, and parents can have one too. Only a parent switches players, from the Parent hub behind
              your PIN.
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {ROOMS.map((r) => (
                <li key={r.name} className="overflow-hidden rounded-[20px] shadow-[var(--shadow-card)] ring-1 ring-ink/5" style={{ background: r.soft }}>
                  <span className="flex items-baseline justify-between px-4 py-2.5" style={{ background: r.bg, color: r.fg }}>
                    <span className="text-[1.15rem] font-semibold wd-condensed">{r.name}</span>
                    <span className="text-xs font-bold">{r.ages}</span>
                  </span>
                  <span className="block px-4 py-3 text-[0.92rem] leading-snug text-ink-soft">{r.line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Try it: read a card ─────────────────────────────── */}
      <section className="bg-sage-soft">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <Sprout pose="reading" width={85} className="hidden shrink-0 sm:block" />
            <h2 className="max-w-none text-center font-sans text-[clamp(1.7rem,3.8vw,2.7rem)] leading-[1.08] font-bold tracking-tight text-sticker-deep">
              Read their first card with them
            </h2>
          </div>
          <p className="mx-auto mt-5 hidden max-w-[52ch] text-center text-[1.08rem] leading-relaxed text-ink-soft sm:block">
            Tap through a real card. Each step explains it to you, then gives you one line to say to
            your child.
          </p>
          <div className="pt-3 sm:pt-5">
            <CardTour id="read-a-card" />
          </div>
        </div>
      </section>

      {/* ── The path ───────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-4 sm:px-6 md:pt-12 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">
            Your path, from a pile of cards to League night
          </h2>
          <p className="max-w-[38ch] text-[1.05rem] leading-relaxed text-ink-soft">
            Six steps written for parents, here and in the app. Read a short guide on the sofa,
            try it at the table tonight.
          </p>
        </div>

        <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PATH.map((id: ClusterId) => {
            const c = CLUSTERS[id];
            const look = STEP_LOOK[id];
            const n = guidesIn(id).length;
            return (
              <li key={id}>
                <Link
                  href={`/guides#${id}`}
                  className="float-card group relative flex h-full min-h-[210px] flex-col overflow-hidden rounded-[24px] p-5 pr-[38%] shadow-[var(--shadow-card)] ring-1 ring-ink/5 sm:p-6 sm:pr-[38%]"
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
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12 lg:px-8">
          <h2 className="max-w-[20ch] text-[clamp(2rem,4.6vw,3.2rem)] leading-[1] font-semibold">
            What your child will remember isn&rsquo;t the cards
          </h2>
          <p className="mt-4 max-w-[52ch] text-[1.1rem] leading-relaxed text-[#d9d3c8]">
            It&rsquo;s the afternoons with you. Every guide ends in something you do together, at the
            table, this week.
          </p>

          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {MOMENTS.map((m, i) => (
              <li key={m.title}>
                <Link
                  href={m.href}
                  className="float-card group flex h-full items-center gap-5 rounded-[24px] bg-[#363930] p-5 sm:p-6"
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
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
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
              <li key={l.name} className="float-card flex flex-col overflow-hidden rounded-[22px] bg-surface shadow-[var(--shadow-card)] ring-1 ring-ink/5">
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

      {/* ── Get the app ─────────────────────────────────────── */}
      <div id="get-app" className="scroll-mt-20 pt-4">
        <AppDownload />
      </div>

      {/* ── Binder check ───────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <Link
          href="/tools/binder-check"
          className="panel float-card group flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8"
        >
          <span>
            <span className="block text-[1.6rem] leading-tight font-semibold wd-condensed">
              Is your child&rsquo;s binder safe for school?
            </span>
            <span className="mt-1 block text-ink-soft">Four questions for parents. One minute, no sign-up.</span>
          </span>
          <span className="btn btn-ghost">Run the check</span>
        </Link>
      </section>
    </>
  );
}
