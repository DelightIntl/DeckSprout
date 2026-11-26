import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { VideoCard } from "@/components/VideoCard";
import { listGuides } from "@/lib/guides";
import { absoluteUrl } from "@/lib/site";
import { playlists } from "@/lib/videos";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Learn Pokémon TCG: video playlists for new, returning and League players",
  description:
    "Hand-picked videos in the order to watch them: learning the rules, catching up after a break, the 2026 World Championship final, and how to play Dragapult ex and Alakazam.",
  alternates: { canonical: "/learn" },
};

const PATHS = [
  {
    id: "start-here",
    who: "New, or helping a kid",
    need: "Learn the rules without buying anything, then build one deck that works.",
    tool: { href: "/guides/kid-got-pokemon-cards-now-what", label: "Turn a pile of cards into a deck" },
  },
  {
    id: "back-after-a-break",
    who: "Back after a break",
    need: "Find out which of your cards still count and what decks look like now.",
    tool: { href: "/rotation", label: "Check your old cards" },
  },
  {
    id: "learn-dragapult",
    who: "Playing League nights",
    need: "Learn the deck you'll face every week, and how to beat it.",
    tool: { href: "/guides/how-to-beat-dragapult-ex", label: "How to beat Dragapult ex" },
  },
  {
    id: "budget-decks",
    who: "On a budget",
    need: "A deck that wins without the expensive cards.",
    tool: { href: "/guides/best-budget-pokemon-decks", label: "Cheapest winning decks" },
  },
];

export default function LearnPage() {
  const lists = playlists();
  const guides = listGuides();
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <JsonLd
        data={lists.map((p) => ({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: p.title,
          url: absoluteUrl(`/learn#${p.slug}`),
          itemListElement: p.items.map((v, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: v.kind === "playlist" ? `https://www.youtube.com/playlist?list=${v.id}` : `https://www.youtube.com/watch?v=${v.id}`,
            name: v.title,
          })),
        }))}
      />
      <div className="max-w-2xl space-y-3">
        <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-extrabold">Learn by watching</h1>
        <p className="text-[18px] text-ink-soft">
          Videos we'd send a friend, in the order to watch them. Pick where you are and start there. Videos load only when you press play.
        </p>
      </div>

      <nav aria-label="Pick your path" className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PATHS.map((p) => (
          <a key={p.id} href={`#${p.id}`} className="group rounded-[16px] bg-shelf p-5 text-ink no-underline ring-1 ring-trim/70 transition-shadow hover:shadow-lifted">
            <span className="block text-[20px] font-extrabold leading-tight wd-condensed group-hover:underline">{p.who}</span>
            <span className="mt-1.5 block text-[14.5px] leading-snug text-ink-soft">{p.need}</span>
          </a>
        ))}
      </nav>

      <div className="mt-16 space-y-20">
        {lists.map((pl) => {
          const path = PATHS.find((p) => p.id === pl.slug);
          const related = guides.filter((g) => (pl.deck && g.deck === pl.deck)).slice(0, 2);
          return (
            <section key={pl.slug} id={pl.slug} className="scroll-mt-24" aria-labelledby={`${pl.slug}-h`}>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div className="max-w-2xl space-y-1.5">
                  <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-bronze wd-condensed">For {pl.for.toLowerCase()}</p>
                  <h2 id={`${pl.slug}-h`} className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">
                    {pl.title}
                  </h2>
                  <p className="text-ink-soft">{pl.why}</p>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1">
                  {path ? (
                    <Link href={path.tool.href} className="inline-flex min-h-11 items-center gap-1 font-bold text-ink underline decoration-trim-dark decoration-2 underline-offset-4">
                      {path.tool.label} <ArrowRight width={16} height={16} />
                    </Link>
                  ) : null}
                  {pl.deck ? (
                    <Link href={`/decks/${pl.deck}`} className="inline-flex min-h-11 items-center gap-1 font-bold text-ink underline decoration-trim-dark decoration-2 underline-offset-4">
                      The list and costs <ArrowRight width={16} height={16} />
                    </Link>
                  ) : null}
                  {related.map((g) => (
                    <Link key={g.slug} href={`/guides/${g.slug}`} className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink-soft underline decoration-trim decoration-2 underline-offset-4 hover:text-ink">
                      {g.title}
                    </Link>
                  ))}
                </div>
              </div>
              <ol className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                {pl.items.map((v, i) => (
                  <li key={v.key} className="space-y-2">
                    <span className="num text-[13px] font-bold text-ink-muted">Watch {i + 1}</span>
                    <VideoCard v={v} />
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
      <p className="mt-16 max-w-3xl text-[13px] text-ink-muted">
        Videos belong to their creators and are embedded from YouTube. We pick them for being clear and current for the Standard format; tell us if a
        video goes out of date.
      </p>
    </div>
  );
}
