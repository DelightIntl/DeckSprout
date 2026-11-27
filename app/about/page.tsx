import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Waitlist } from "@/components/site/Waitlist";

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
          There are dozens of apps that scan trading cards. Every one of them is built for the
          adult collector: portfolio totals, price charts, population reports, dark mode. Not
          one of them is built for the person who actually pays for the cards, drives to the
          shop, and referees the argument about whose Charizard it is.
        </p>

        <h2>What this is</h2>
        <p>
          Free guides for parents, and an app being built alongside them. The guides answer the
          questions parents type into Google at the kitchen table. The app automates the three
          things the guides can only explain: sorting what should stay home, judging whether a
          swap is fair, and showing where the money went.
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

        <h2>Honestly, where it stands</h2>
        <p>
          There is no app yet, no users, and nothing to install. The guides are being written
          first because they are how we find out which problems are real. If you join the
          waitlist, the three questions on the form decide what gets built first — that is not
          a nicety, it is the roadmap.
        </p>
      </div>

      <div className="mt-14">
        <Waitlist source="about" />
      </div>

      <p className="mt-10 text-xs leading-relaxed text-ink-muted">{site.disclaimer}</p>
    </div>
  );
}
