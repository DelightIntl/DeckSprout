import type { Metadata } from "next";
import { site } from "@/lib/site";
import { JoinFlow } from "@/components/site/JoinFlow";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who DeckSprout is for, where the card data comes from, and what we will never do with it.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        About this
      </h1>

      <div className="prose-sprout mt-10">
        <p>
          Most Pokémon card advice online is written for adult collectors: prices, grading, investing. Almost none of it is written for the parent sitting at the kitchen table with a seven-year-old and a shoebox of cards, wondering where to start.
        </p>

        <h2>What this is</h2>
        <p>
          Free, step-by-step guides for the grown-up at the table: how to read a card, which
          beginner box to buy, how to play your first game, easy family games, and how to turn
          a collection into maths and reading practice. Every guide ends in something you do
          together.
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
          <li>Collect anything about your child beyond a first name and an age range.</li>
          <li>Sell or share your data, or use anything about your family to train a model.</li>
          <li>Show a child a price. A card worth keeping is &ldquo;a keeper&rdquo;, not a number.</li>
          <li>Tell you a card is definitely fake. No single test is reliable, so we show you what to look at and you decide.</li>
        </ul>

        <h2>Where the official links go</h2>
        <p>
          Wherever The Pokémon Company already explains something well, such as its beginner
          products, its How to Play videos and its printables, we link straight to it rather
          than rewriting it.
        </p>
      </div>

      <div className="mt-14">
        <div className="rounded-[28px] bg-step-1-soft p-5 sm:p-8"><JoinFlow source="about" /></div>
      </div>

      <p className="mt-10 text-xs leading-relaxed text-ink-muted">{site.disclaimer}</p>
    </div>
  );
}
