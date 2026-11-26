import Link from "next/link";
import { getFormat } from "@deck60/catalog";
import { CardSearch } from "@/components/CardSearch";
import { DeckGrid } from "@/components/DeckGrid";
import { FeaturedDeck } from "@/components/FeaturedDeck";
import { GuideCard } from "@/components/GuideCard";
import { HeroPreview } from "@/components/HeroPreview";
import { ArrowRight } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { deckSummaries, featuredDeck, heroDeck, type FeaturedDeck as FD, type HeroDeck } from "@/lib/deck-payload";
import { listGuides } from "@/lib/guides";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const revalidate = 86400;

const HERO_DECKS = ["dragapult-ex", "ogerpon-meganium-hydrapple", "n-zoroark", "mega-lucario-ex"];

export default function Home() {
  const decks = deckSummaries();
  const hero = HERO_DECKS.map(heroDeck).filter((d): d is HeroDeck => d != null && d.buys.length > 0);
  const featured = decks
    .map((d) => featuredDeck(d.slug))
    .filter((d): d is FD => d != null && d.playbook != null)
    .slice(0, 3);
  const format = getFormat();
  const guides = listGuides().slice(0, 6);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: siteConfig.name,
          url: absoluteUrl("/"),
          applicationCategory: "GameApplication",
          operatingSystem: "Web",
          description: siteConfig.description,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 pb-16 pt-8 sm:px-6 md:grid-cols-12 md:pt-14">
        <div className="space-y-6 md:col-span-5 md:pt-2">
          <Link
            href="/rotation"
            className="num inline-flex min-h-8 items-center gap-2 rounded-full bg-shelf px-3 text-[13px] font-bold text-ink no-underline ring-1 ring-trim hover:ring-ink"
          >
            <span className="h-2 w-2 rounded-full bg-owned-deep" aria-hidden="true" />
            Standard {format.legalMarks.join(" · ")} · prices updated daily
          </Link>
          <h1 className="text-[clamp(2.6rem,6.4vw,4.4rem)] font-extrabold">Build a winning deck from the cards you own.</h1>
          <p className="max-w-md text-[18px] text-ink-soft">
            Pick a deck that's winning right now and tick the cards you already have. You get the cards to buy next, in order, within your budget, and a
            plan for how the deck plays.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/plan" className="btn btn-primary">
              Build from my cards <ArrowRight />
            </Link>
            <Link href="/decks" className="btn btn-quiet">
              See winning decks
            </Link>
          </div>
          <p className="text-[14px] text-ink-muted">Free. No account. Works on your phone at the card shop.</p>
        </div>
        <div className="min-w-0 md:col-span-7">
          <HeroPreview decks={hero} />
        </div>
      </section>

      <section className="bg-glass-deep">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-[1fr_1.15fr] md:items-center md:py-14">
          <div className="space-y-2">
            <h2 className="text-[clamp(1.9rem,4.5vw,2.5rem)] font-extrabold">Back after a break?</h2>
            <p className="max-w-md text-ink-soft">
              Standard allows regulation marks <b className="text-ink">{format.legalMarks.join(", ")}</b>. Older prints still count when a current reprint
              has the same name and effect.
            </p>
            <Link href="/rotation" className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink underline decoration-trim-dark decoration-2 underline-offset-4">
              Check a whole pile at once <ArrowRight width={16} height={16} />
            </Link>
          </div>
          <CardSearch label="Type any card to check it" />
        </div>
      </section>

      {featured.length ? (
        <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6" aria-labelledby="popular">
          <div className="mb-8 max-w-2xl space-y-2">
            <h2 id="popular" className="text-[clamp(2rem,5vw,2.75rem)] font-extrabold">The most popular decks, end to end</h2>
            <p className="text-ink-soft">What each deck does, how it plays turn by turn, and the cards it's built around.</p>
          </div>
          <div className="space-y-12">
            {featured.map((d, i) => (
              <FeaturedDeck key={d.slug} deck={d} rank={i + 1} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6" aria-labelledby="winning">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl space-y-1">
            <h2 id="winning" className="text-[clamp(2rem,5vw,2.75rem)] font-extrabold">Decks winning right now</h2>
            <p className="text-ink-soft">Share of top-16 finishes at online Standard tournaments in the last 30 days, and what each costs to make playable from zero.</p>
          </div>
          <Link href="/decks" className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink underline decoration-trim-dark decoration-2 underline-offset-4">
            All {decks.length} decks <ArrowRight width={16} height={16} />
          </Link>
        </div>
        <DeckGrid decks={decks} limit={12} />
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6" aria-labelledby="start">
        <h2 id="start" className="mb-8 text-[clamp(2rem,5vw,2.75rem)] font-extrabold">Where are you starting?</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {[
            {
              who: "Back after a break",
              need: "Find out which of your old cards still count, see what decks look like now, and pick one to aim for.",
              links: [
                ["/rotation", "Check your old cards"],
                ["/learn#back-after-a-break", "Catch-up videos"],
                ["/guides/what-is-winning-pokemon-tcg-right-now", "What's winning now"],
              ],
            },
            {
              who: "Playing League on a budget",
              need: "Get your next buy in order for your money, and learn the deck you'll face every week.",
              links: [
                ["/plan", "Plan your next buy"],
                ["/guides/how-to-beat-dragapult-ex", "How to beat Dragapult"],
                ["/guides/best-budget-pokemon-decks", "Cheapest winning decks"],
              ],
            },
            {
              who: "Helping a kid start",
              need: "Learn the rules free, turn their pile of cards into a deck that works, and skip the packs.",
              links: [
                ["/learn#start-here", "Learn-the-rules videos"],
                ["/guides/kid-got-pokemon-cards-now-what", "From a pile to a deck"],
                ["/guides/packs-vs-singles-cheapest-way-to-build", "Packs or singles?"],
              ],
            },
          ].map((p) => (
            <li key={p.who} className="rounded-[16px] bg-shelf p-5 ring-1 ring-trim/70">
              <h3 className="text-[22px] font-extrabold">{p.who}</h3>
              <p className="mt-1.5 text-[15px] text-ink-soft">{p.need}</p>
              <ul className="mt-4 space-y-1">
                {p.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href!} className="inline-flex min-h-10 items-center gap-1 font-bold text-ink underline decoration-trim-dark decoration-2 underline-offset-4 hover:decoration-ink">
                      {label} <ArrowRight width={15} height={15} />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6" aria-labelledby="how">
        <h2 id="how" className="mb-8 text-[clamp(2rem,5vw,2.75rem)] font-extrabold">How it works</h2>
        <ol className="grid gap-8 md:grid-cols-3">
          {[
            ["Pick a deck", "Start from a deck that's placing at tournaments this month, or one built around a Pokémon you already like."],
            ["Tick what you own", "Tap each card you have. Any legal print counts, and your cards are remembered for the next deck."],
            ["Buy in order", "Set a budget. Cards the deck can't work without come first, then upgrades by value for money."],
          ].map(([t, d], i) => (
            <li key={t} className="space-y-2">
              <span className="num flex h-10 w-10 items-center justify-center rounded-full bg-ink text-[17px] font-extrabold text-shelf">{i + 1}</span>
              <h3 className="text-[22px] font-extrabold">{t}</h3>
              <p className="text-ink-soft">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {guides.length ? (
        <section className="mx-auto mt-24 max-w-6xl px-4 sm:px-6" aria-labelledby="guides">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 id="guides" className="text-[clamp(2rem,5vw,2.75rem)] font-extrabold">Guides</h2>
            <Link href="/guides" className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink underline decoration-trim-dark decoration-2 underline-offset-4">
              All guides <ArrowRight width={16} height={16} />
            </Link>
          </div>
          <ul className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <GuideCard guide={g} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
