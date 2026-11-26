import type { Metadata } from "next";
import Link from "next/link";
import { getDeck } from "@deck60/catalog";
import { Planner } from "@/components/planner/Planner";
import { Slip } from "@/components/Slip";
import { deckPayload, deckSummaries } from "@/lib/deck-payload";
import { money } from "@/lib/money";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? null;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const deck = one(sp.deck) ? getDeck(one(sp.deck)!) : null;
  if (!deck) {
    return {
      title: "Deck planner: what to buy next on a budget",
      description: "Pick a Pokémon TCG deck, tick what you own, set a budget and get a ranked shopping list.",
      alternates: { canonical: "/plan" },
    };
  }
  const og = new URLSearchParams({ deck: deck.slug, own: one(sp.own) ?? "", budget: one(sp.budget) ?? "50" });
  return {
    title: `Plan ${deck.name} on a budget`,
    description: `What to buy first for ${deck.name}, ranked by what the deck needs and what it costs.`,
    alternates: { canonical: `/decks/${deck.slug}` },
    robots: { index: false, follow: true },
    openGraph: { images: [`/og/plan?${og.toString()}`] },
  };
}

export default async function PlanPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const slug = one(sp.deck);
  const payload = slug ? deckPayload(slug) : null;

  if (payload) {
    const budget = Number(one(sp.budget));
    return (
      <Planner
        key={payload.deck.slug}
        payload={payload}
        initialOwn={one(sp.own)}
        initialBudget={Number.isFinite(budget) && budget > 0 ? budget : null}
        initialGoal={one(sp.goal) === "full" ? "full" : "playable"}
        initialStep={one(sp.step) === "plan" ? "plan" : "own"}
      />
    );
  }

  const decks = deckSummaries();
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-extrabold">Which deck do you want?</h1>
        <p className="text-[18px] text-ink-soft">
          {slug ? "We couldn't find that deck. It may have dropped out of the current lists. " : ""}
          These are the decks taking top-16 finishes at online Standard tournaments this month. Pick one, then tick what you own.
        </p>
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {decks.map((d) => (
          <li key={d.slug}>
            <Link
              href={`/plan?deck=${d.slug}`}
              className="case-frame group flex min-h-[176px] items-center gap-4 p-4 text-ink no-underline transition-shadow hover:shadow-lifted"
            >
              <Slip slip={d.hero} size="sm" />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-[22px] font-extrabold leading-tight wd-condensed group-hover:underline group-hover:decoration-sticker group-hover:decoration-2">
                  {d.name}
                </span>
                <span className="num text-[14px] text-ink-soft">{(d.metaShare * 100).toFixed(1)}% of top finishes</span>
                <span className="num text-[14px] text-ink-soft">
                  Playable from <b className="text-ink">{money(d.playableCost, { cents: false })}</b> · full {money(d.fullCost, { cents: false })}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
