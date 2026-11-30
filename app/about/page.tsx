import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Sprout } from "@/components/site/Brand";
import { AppDownload } from "@/components/site/AppDownload";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who DeckSprout is for, where the card data comes from, and what we will never do with it.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <Sprout pose="reading" width={90} priority className="shrink-0" />
        <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
          About this
        </h1>
      </div>

      <div className="prose-sprout mt-8">
        <p>
          Most Pokémon card advice online is written for adult collectors: prices, grading, investing. Almost none of it is written for the parent sitting at the kitchen table with a seven-year-old and a shoebox of cards, wondering where to start.
        </p>

        <h2>What this is</h2>
        <p>
          Step-by-step guides for the grown-up at the table: how to read a card, which
          beginner box to buy, how to play your first game, easy family games, and how to turn
          a collection into maths and reading practice. Every guide ends in something you do
          together.
        </p>

        <h2>The family app</h2>
        <p>
          DeckSprout is also a family app, built around one idea: <strong>growing better collectors, together</strong>.
          Children get a place to discover, collect and play at their own level, from under 6 to 16.
          Parents get to understand the hobby, guide it and make better decisions, whether they have
          never played or play every week. <Link href="/app">See how the app works</Link>.
        </p>

        <h2>Where the card data comes from</h2>
        <p>
          Card names, sets, collector numbers, HP and regulation marks come from public card
          databases. Prices are market prices carried by those sources and move daily, so
          anything you read here is indicative rather than a valuation. Card artwork belongs to
          its rights holder and we neither host nor sell it.
        </p>

        <h2>What we will never do</h2>
        <ul>
          <li>Ask a child to make an account. There is no child login, anywhere, ever.</li>
          <li>Collect anything about your child beyond a nickname and an age range, plus the cards and wishes your family chooses to save in the app.</li>
          <li>Track your child in secret. Children know their collection and wishes are shared with you, and their searches never are.</li>
          <li>Sell or share your data, or use anything about your family to train a model.</li>
          <li>Show a young child a price. Never under 9, and from 9 only if you switch it on. A card worth keeping is &ldquo;a keeper&rdquo;, not a number.</li>
          <li>Tell you a card is definitely fake. No single test is reliable, so we show you what to look at and you decide.</li>
        </ul>

        <h2>Where the official links go</h2>
        <p>
          Wherever The Pokémon Company already explains something well, such as its beginner
          products, its How to Play videos and its printables, we link straight to it rather
          than rewriting it.
        </p>
      </div>

      <div className="mt-10">
        <AppDownload compact />
      </div>

      <p className="mt-8 text-xs leading-relaxed text-ink-muted">{site.disclaimer}</p>
    </div>
  );
}
