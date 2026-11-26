import Link from "next/link";
import { getDeck, getDecks, getFormat } from "@deck60/catalog";
import { deckSummaries } from "@/lib/deck-payload";
import { money } from "@/lib/money";
import { CardSearch } from "./CardSearch";
import { ArrowRight } from "./Icons";

/** Live blocks guides can embed, so a guide never goes stale or dead-ends. */

export function LegalMarks() {
  return <b>{getFormat().legalMarks.join(", ")}</b>;
}

export function CheckCard() {
  return (
    <div className="not-prose my-8 rounded-case border border-trim bg-shelf p-5">
      <CardSearch label="Check one of your cards" />
    </div>
  );
}

export function PlanDeck({ slug }: { slug?: string }) {
  const d = slug ? getDeck(slug) : getDecks()[0];
  if (!d) return null;
  return (
    <div className="case-frame my-8 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="m-0 text-[17px] font-bold text-ink">
        Plan {d.name} with the cards you already own.
      </p>
      <Link href={`/plan?deck=${d.slug}`} className="btn btn-primary shrink-0 no-underline">
        Open the planner <ArrowRight />
      </Link>
    </div>
  );
}

export function CheapestDecks({ count = 5 }: { count?: number }) {
  const decks = deckSummaries()
    .sort((a, b) => a.playableCost - b.playableCost)
    .slice(0, count);
  return (
    <ol className="my-6">
      {decks.map((d) => (
        <li key={d.slug}>
          <Link href={`/decks/${d.slug}`}>{d.name}</Link>: playable from about {money(d.playableCost, { cents: false })}, full list about{" "}
          {money(d.fullCost, { cents: false })}.
        </li>
      ))}
    </ol>
  );
}

export const guideComponents = { LegalMarks, CheckCard, PlanDeck, CheapestDecks };
