import type { Metadata } from "next";
import Link from "next/link";
import { CLUSTERS, PATH, SHELF, guidesIn, isLive, SHOW_SCHEDULED, type ClusterId } from "@/lib/guides";
import { Sprout } from "@/components/site/Brand";
import { RealCard } from "@/components/site/RealCard";
import type { CardId } from "@/lib/cards";
import { STEP_LOOK } from "@/lib/steps";

export const metadata: Metadata = {
  title: "The parent's path: Pokémon card guides, step by step",
  description:
    "Six steps from a shoebox of Pokémon cards to your first League night: know the cards, pick the right first box, play your first game, family games, maths and reading, and card shop day.",
};


export default function GuidesIndex() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 md:pt-12 lg:px-8">
      <div className="flex items-start gap-5 sm:gap-8">
        <div className="min-w-0">
          <h1 className="max-w-[16ch] text-[clamp(2.4rem,6.4vw,4.2rem)] leading-[0.98] font-semibold">
            The path, one step at a time
          </h1>
          <p className="mt-5 max-w-[52ch] text-[1.12rem] leading-relaxed text-ink-soft">
            Written for a grown-up who doesn&rsquo;t play yet. Start at step 1, or jump to wherever your
            family is today.
          </p>
        </div>
        <Sprout pose="reading" width={133} priority className="hidden shrink-0 md:block" />
      </div>

      {/* Jump bar */}
      <nav aria-label="Steps" className="-mx-4 mt-8 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 no-scrollbar">
        <ol className="flex min-w-max gap-2">
          {PATH.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="flex items-center gap-2 rounded-full border-[1.5px] border-rule-strong bg-surface py-1.5 pr-4 pl-1.5 text-[0.95rem] font-semibold whitespace-nowrap hover:border-ink"
              >
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold"
                  style={{ background: STEP_LOOK[id].bg, color: STEP_LOOK[id].fg }}
                >
                  {CLUSTERS[id].step}
                </span>
                {CLUSTERS[id].label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#shelf"
              className="flex items-center rounded-full border-[1.5px] border-rule-strong bg-surface px-4 py-1.5 text-[0.95rem] font-semibold whitespace-nowrap hover:border-ink"
            >
              Safety and money
            </a>
          </li>
        </ol>
      </nav>

      <div className="mt-8 flex flex-col gap-6 md:gap-8">
        {PATH.map((id) => (
          <StepSection key={id} id={id} />
        ))}
      </div>

      <section id="shelf" className="mt-14 scroll-mt-24">
        <h2 className="text-[clamp(1.9rem,4vw,2.6rem)] leading-[1] font-semibold">
          For any step: safety and money
        </h2>
        <p className="mt-3 max-w-[52ch] text-[1.05rem] text-ink-soft">
          The questions that come up whatever stage you&rsquo;re at.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {SHELF.map((id) => (
            <div key={id} className="panel p-6">
              <h3 className="text-[1.5rem] font-semibold wd-condensed">{CLUSTERS[id].title}</h3>
              <p className="mt-1 text-ink-soft">{CLUSTERS[id].blurb}</p>
              <GuideList id={id} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StepSection({ id }: { id: ClusterId }) {
  const c = CLUSTERS[id];
  const look = STEP_LOOK[id];
  return (
    <section
      id={id}
      className="scroll-mt-24 overflow-hidden rounded-[28px] shadow-[var(--shadow-card)]"
      style={{ background: look.soft }}
    >
      <div className="grid md:grid-cols-[minmax(240px,0.8fr)_1.2fr]">
        <header className="relative overflow-hidden p-6 sm:p-8">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-full text-xl font-semibold wd-condensed"
            style={{ background: look.bg, color: look.fg }}
          >
            {c.step}
          </span>
          <h2 className="mt-5 max-w-[12ch] pr-20 text-[clamp(1.9rem,4vw,2.5rem)] leading-[0.98] font-semibold md:pr-0">
            {c.title}
          </h2>
          <p className="mt-3 max-w-[32ch] pr-20 leading-snug text-ink-soft md:pr-0">{c.blurb}</p>
          <RealCard
            id={look.card}
            className="absolute -right-4 -bottom-6 w-[90px] rotate-[10deg] md:right-auto md:bottom-auto md:relative md:mt-8 md:w-[120px] md:rotate-[-4deg]"
          />
        </header>
        <div className="p-4 sm:p-6">
          <GuideList id={id} />
        </div>
      </div>
    </section>
  );
}

function GuideList({ id }: { id: ClusterId }) {
  const guides = guidesIn(id);
  return (
    <ul className="mt-4 flex flex-col gap-3 md:mt-0">
      {guides.map((g) => (
        <li key={g.slug}>
          <Link
            href={`/guides/${g.slug}`}
            className="group flex items-start gap-4 rounded-[18px] bg-surface p-4 shadow-[0_1px_2px_rgb(43_45_37_/_0.06)] ring-1 ring-ink/5 transition-shadow hover:shadow-[var(--shadow-card)] sm:p-5"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[1.2rem] leading-tight font-semibold text-ink">{g.question}</span>
              <span className="mt-1.5 line-clamp-2 block text-[0.95rem] leading-snug text-ink-soft">
                {g.description}
              </span>
              <span className="tnum mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[0.8rem] font-semibold text-ink-muted">
                <span>{g.readingMinutes} min read</span>
                {g.glance.slice(0, 2).map((x) => (
                  <span key={x}>· {x}</span>
                ))}
                {SHOW_SCHEDULED && !isLive(g) ? <span className="text-sticker-deep">· scheduled {g.publish}</span> : null}
              </span>
            </span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="mt-1 shrink-0 text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}
