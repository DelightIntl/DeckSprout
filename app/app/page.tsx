import type { Metadata } from "next";
import Link from "next/link";
import { Sprout, SproutHead } from "@/components/site/Brand";
import { JoinBlock } from "@/components/site/JoinBlock";
import { AppDownload } from "@/components/site/AppDownload";
import { StoreButtons } from "@/components/site/AppCta";
import { DevicePair, Tablet } from "@/components/site/Device";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The DeckSprout family app",
  description:
    "The family collecting companion. Children learn maths, reading, budgeting and fair trading through the cards they own, earn their goals with homework and jobs, and spend more time with real cards than screens.",
  alternates: { canonical: "/app" },
};

/* ── Content (plain data; every claim matches what the app does) ─────────── */

const PILLARS = [
  {
    who: "For children",
    line: "Scan, sort, play and make it theirs.",
    items: ["Scan the cards they really own, nothing else", "Named binders with nine-pocket pages they arrange", "Games and decks at their level, in their own colours", "A road of levels to climb in the Collector Academy", "Every game ends with a challenge for their real cards"],
    bg: "var(--color-room-explorer)",
    dot: "var(--color-step-4)",
  },
  {
    who: "For parents",
    line: "A hub that gets to know each child.",
    items: ["What they love, explained and correctable", "The right first box, and gift ideas within budget", "A budget planner, wishlists with points goals, and approximate prices", "Homework, jobs and quests you set, paid in points you price"],
    bg: "var(--color-room-collector)",
    dot: "var(--color-step-3)",
  },
  {
    who: "For families",
    line: "Everyone plays, parents included.",
    items: ["A profile for every child, and one for you, with Family", "Only a parent switches players, behind your PIN", "Games for the table with the cards you already own", "Points pooled towards one thing you do together"],
    bg: "var(--color-room-together)",
    dot: "var(--color-step-1)",
  },
];

const STAGES = [
  {
    name: "Together",
    ages: "Under 6",
    line: "You lead, they point and smile.",
    items: ["Big pictures, read aloud", "A first binder to fill together", "Matching, sorting and card-care games for two"],
    bg: "var(--color-step-1)",
    soft: "var(--color-step-1-soft)",
    fg: "var(--color-ink)",
  },
  {
    name: "Explorer",
    ages: "6–8",
    line: "Four big choices and one idea a day.",
    items: ["My binders, Scan cards, Play", "Pictures before text, one task per screen", "No prices, chat or links"],
    bg: "var(--color-step-4)",
    soft: "var(--color-step-4-soft)",
    fg: "var(--color-ink)",
  },
  {
    name: "Collector",
    ages: "9–11",
    line: "A real hobby companion.",
    items: ["Binders, scanning and set progress", "Deck building around a favourite Pokémon", "Trade practice before school swaps"],
    bg: "var(--color-step-3)",
    soft: "var(--color-step-3-soft)",
    fg: "#fff",
  },
  {
    name: "Teen",
    ages: "12–16",
    line: "More powerful, less mascot.",
    items: ["Full card text, 60-card deck checks", "Format, Leagues and fair-trade thinking", "From 13, they choose what’s shared"],
    bg: "var(--color-step-5)",
    soft: "var(--color-step-5-soft)",
    fg: "#fff",
  },
];

const CONNECTED = [
  { title: "What they love", body: "Favourite Pokémon, types and what they enjoy, built from their binders and an occasional one-tap “which do you like more?”. Every conclusion says why, and you can correct or clear it." },
  { title: "Where do we start?", body: "Four questions about your child, then one clear first box, an optional second and a first week of things to do. Ready decks beat a booster-pack lottery." },
  { title: "Gift ideas", body: "Cards of the Pokémon they love that they don’t own yet, priced and within your budget, plus the set they’re closest to finishing." },
  { title: "Birthdays", body: "Add a month and day, never a year. A few weeks before, the hub nudges you and quietly asks a few more questions. Nothing is ever mentioned to your child." },
  { title: "Homework, jobs and quests", body: "A weekly quest board for each child: homework before screens, a job at home, an Academy lesson and a challenge with their real cards. You approve, they earn points towards rewards you choose." },
  { title: "Card time, not screen time", body: "A few minutes in the app, then the real work happens at the table: sorting, counting, trading, teaching you. Set a daily time limit and every session ends by pointing off the screen." },
  { title: "Approximate prices, dated", body: "Which cards to keep safe at home, and what the wishlist costs next to your monthly budget. No portfolio, no price alerts, and never shown to children unless you allow it from age nine." },
  { title: "Guides for parents", body: "Pokémon in five minutes, fair trades, mystery boxes and live breaks, and how to keep it a healthy hobby: collect, play, remember." },
];

const NEVER = [
  "No child accounts, logins, chat or public profiles",
  "Nothing hidden: what the app learns about a child is first-party, visible to you, correctable and clearable",
  "No prices for young children, and none at all unless you switch them on",
  "No ads, no marketplace, no streaks or rare-card chases",
  "No investment tracking, price alerts or games built to keep them scrolling",
  "No child data sold, shared or used to train AI",
];

const BASIC = ["The Parent hub and “Where do we start?”", "The parent handbook and every guide, including safety and trading", "Ask DeckSprout: explain a card, check a trade", "The budget planner", "Parent controls and family rules"];
const FAMILY = ["Everything in the free Parent hub", "Up to five profiles, children or adults", "Binders, scanning and set completion for each", "Wishlists with points goals and progress", "Weekly quest board: homework, jobs and off-screen challenges", "The Collector Academy", "Collection-aware suggestions and every family activity"];

function Tick({ color = "var(--color-step-4)" }: { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 shrink-0">
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

export default function AppPage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="pattern-stars relative overflow-hidden bg-gradient-to-b from-sticker-soft/70 to-ground">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-10 pb-14 sm:px-6 md:pt-14 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pt-16">
          <div className="min-w-0 text-center lg:text-left">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-sticker-deep sm:text-sm">The DeckSprout family app</p>
            <h1 className="text-[clamp(2.4rem,7vw,4.4rem)] leading-[1.02] font-semibold">{site.positioning}</h1>
            <p className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-ink-soft sm:text-lg lg:mx-0">
              Children learn maths, reading, budgeting and fair trading through the cards they already own, and earn their goals with homework and jobs
              at home. A few minutes in the app, then real cards at the table. You get a Parent hub that keeps the hobby within your budget.
            </p>
            <StoreButtons placement="hero" className="mt-7 justify-center lg:justify-start" />
            <p className="mt-4 text-sm text-ink-muted">Collect. Learn. Grow. One family account, iPhone, iPad and Android.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[600px]">
            <span aria-hidden="true" className="absolute inset-[10%] rounded-full bg-step-3/20 blur-3xl" />
            <DevicePair
              priority
              tablet={{ src: "/app/ipad-home.webp", alt: "Ava’s home on iPad: her binders, scan cards, a challenge, the deck builder and trade check" }}
              phone={{ src: "/app/iphone-who.webp", alt: "Who’s playing? A profile for every child and one for the parent" }}
            />
            <Sprout pose="wave" width="19%" priority className="pointer-events-none absolute bottom-[-1%] left-[-1%] z-[2] max-w-[128px] drop-shadow-[0_10px_16px_rgb(43_45_37_/_0.16)]" />
          </div>
        </div>
      </section>

      {/* ── Three pillars ──────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-3">
          {PILLARS.map((p) => (
            <li key={p.who} className="flex flex-col rounded-[24px] p-6" style={{ background: p.bg }}>
              <span className="flex items-center gap-2 text-sm font-bold">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.dot }} />
                {p.who}
              </span>
              <span className="mt-3 text-[1.45rem] leading-[1.1] font-semibold wd-condensed">{p.line}</span>
              <ul className="mt-4 space-y-2">
                {p.items.map((i) => (
                  <li key={i} className="flex gap-2 text-[0.98rem] leading-snug text-ink-soft">
                    <Tick color={p.dot} />
                    {i}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Stages ─────────────────────────────────────────── */}
      <section className="bg-surface-warm">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="flex max-w-[22ch] items-center gap-4 text-[clamp(2rem,4.6vw,3.1rem)] leading-[1] font-semibold">
              <Sprout pose="idea" width={74} className="hidden shrink-0 sm:block" />
              It grows with your child
            </h2>
            <p className="max-w-[42ch] text-[1.05rem] leading-relaxed text-ink-soft">
              Age sets the screen: reading level, button size, independence. Experience sets the depth, so a ten-year-old beginner never meets deck
              jargon, and a ten-year-old player skips the basics.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((s) => (
              <li key={s.name} className="flex flex-col overflow-hidden rounded-[22px] bg-surface shadow-[var(--shadow-card)] ring-1 ring-ink/5">
                <span className="flex items-baseline justify-between px-5 py-4" style={{ background: s.bg, color: s.fg }}>
                  <span className="text-[1.5rem] font-semibold wd-condensed">{s.name}</span>
                  <span className="text-sm font-bold">{s.ages}</span>
                </span>
                <span className="flex flex-1 flex-col p-5" style={{ background: s.soft }}>
                  <span className="font-semibold">{s.line}</span>
                  <ul className="mt-3 space-y-1.5">
                    {s.items.map((i) => (
                      <li key={i} className="text-[0.95rem] leading-snug text-ink-soft">{i}</li>
                    ))}
                  </ul>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Two kinds of parent ────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="max-w-[20ch] text-[clamp(2rem,4.6vw,3.1rem)] leading-[1] font-semibold">Whether you’ve never played, or you play every week</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="panel p-6 sm:p-7">
            <span className="text-sm font-bold text-sticker-deep">New to all this</span>
            <p className="mt-2 text-[1.5rem] leading-[1.1] font-semibold wd-condensed">&ldquo;I keep buying cards, but I don&rsquo;t understand what any of them do.&rdquo;</p>
            <p className="mt-3 leading-relaxed text-ink-soft">
              The hub starts with your next small step and plain questions: explain a card, where do we start, gift ideas, learn to play, and what our
              cards are worth. No jargon until you want it.
            </p>
          </div>
          <div className="panel p-6 sm:p-7">
            <span className="text-sm font-bold text-sticker-deep">Already a player or collector</span>
            <p className="mt-2 text-[1.5rem] leading-[1.1] font-semibold wd-condensed">&ldquo;Skip the basics. Show me what my kid&rsquo;s deck is missing.&rdquo;</p>
            <p className="mt-3 leading-relaxed text-ink-soft">
              A Family Collector Hub with counts, deck checks, trade comparison and prices, plus suggestions for your family. Start with one binder or
              one deck; you never have to rebuild everything first.
            </p>
          </div>
        </div>
      </section>

      {/* ── Connected ──────────────────────────────────────── */}
      <section className="bg-ink text-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="max-w-[22ch] text-[clamp(2rem,4.6vw,3.1rem)] leading-[1] font-semibold">The Parent hub: the part other card apps don&rsquo;t do</h2>
          <p className="mt-4 max-w-[54ch] text-[1.08rem] leading-relaxed text-[#d9d3c8]">
            Scanners and price trackers already exist. DeckSprout links what your child loves to the decisions you make, and explains every
            suggestion in plain words.
          </p>
          <div className="mx-auto mt-8 w-full max-w-[560px]">
            <Tablet src="/app/ipad-loves.webp" alt="What Leo loves, with ranked favourites and reasons" />
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CONNECTED.map((c) => (
              <li key={c.title} className="rounded-[22px] bg-[#363930] p-5 sm:p-6">
                <span className="block text-[1.35rem] font-semibold wd-condensed">{c.title}</span>
                <span className="mt-2 block leading-relaxed text-[#d9d3c8]">{c.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Never ──────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <h2 className="max-w-[14ch] text-[clamp(2rem,4.6vw,3.1rem)] leading-[1] font-semibold">Independent, never unsupervised</h2>
          <ul className="space-y-3">
            {NEVER.map((n) => (
              <li key={n} className="flex gap-3 rounded-2xl bg-surface p-4 ring-1 ring-rule">
                <Tick color="var(--color-sticker-deep)" />
                <span className="leading-snug">{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Plans ──────────────────────────────────────────── */}
      <section id="plans" className="scroll-mt-20 bg-sage-soft">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="text-center text-[clamp(2rem,4.6vw,3.1rem)] leading-[1] font-semibold">One plan for the whole family</h2>
          <p className="mx-auto mt-4 max-w-[50ch] text-center text-[1.05rem] leading-relaxed text-ink-soft">
            The parent hub is free. Profiles for your children come with Family, every child for one price. Child safety, parent controls and trading guidance are always free.
          </p>
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="flex flex-col rounded-[24px] bg-surface p-6 ring-1 ring-rule sm:p-7">
              <span className="text-lg font-semibold wd-condensed">Parent hub</span>
              <span className="mt-1 text-[2.4rem] leading-none font-semibold wd-condensed">$0</span>
              <span className="mt-1 text-sm text-ink-muted">For every parent, always</span>
              <ul className="mt-5 space-y-2">
                {BASIC.map((f) => (
                  <li key={f} className="flex gap-2 leading-snug">
                    <Tick />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col rounded-[24px] bg-surface p-6 shadow-[var(--shadow-card)] ring-2 ring-sticker sm:p-7">
              <span className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-lg font-semibold wd-condensed">
                  <SproutHead mood="love" size={37} />
                  DeckSprout Family
                </span>
                <span className="sticker rounded-full px-3 py-1 text-xs">Every child</span>
              </span>
              <span className="mt-1 text-[2.4rem] leading-none font-semibold wd-condensed">
                $5.99<span className="text-base font-bold text-ink-muted"> / month</span>
              </span>
              <span className="mt-1 text-sm text-ink-muted">or $59.99 a year, about $5 a month</span>
              {/*
                * The comparison that makes the price make sense. Collection trackers are priced
                * per collector, so a family with two children buys the thing twice. One
                * subscription covering every child in the house is the whole point of Family,
                * and saying so here is clearer than any feature in the list below.
                */}
              <span className="mt-3 rounded-[14px] bg-sage-soft px-3 py-2 text-sm leading-relaxed text-ink-soft">
                Collection trackers charge per collector. Two children means paying twice. This
                is one subscription, however many children you have.
              </span>
              <ul className="mt-5 space-y-2">
                {FAMILY.map((f) => (
                  <li key={f} className="flex gap-2 leading-snug">
                    <Tick color="var(--color-sticker-deep)" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mx-auto mt-6 max-w-[56ch] text-center text-sm leading-relaxed text-ink-muted">
            Prices in US dollars. We measure success by how often DeckSprout helps your family enjoy the cards you already have, not by how many you buy.
          </p>
        </div>
      </section>

      {/* ── Download ───────────────────────────────────────── */}
      <section id="download" className="scroll-mt-20 pt-12">
        <AppDownload title="Get the family app" shot="/app/iphone-binder.webp" alt="A binder page in the DeckSprout app" />
        {site.appStore || site.playStore ? null : (
          <div className="px-4 pt-10 sm:px-6 lg:px-8">
            <JoinBlock source="app" title="Join the waitlist" waitlist />
          </div>
        )}
      </section>

      <div className="mx-auto mt-10 max-w-3xl px-4 text-center sm:px-6">
        <p className="text-sm leading-relaxed text-ink-muted">
          Prefer to start with the guides? <Link href="/guides" className="font-bold text-ink underline underline-offset-4">The parent path</Link> is open to
          everyone and needs no app.
        </p>
        <p className="mt-4 text-xs leading-relaxed text-ink-muted">{site.disclaimer}</p>
      </div>
    </>
  );
}
