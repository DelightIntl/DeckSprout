import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using this website.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        Terms
      </h1>
      <div className="prose-sprout mt-10">
        <h2>What you&rsquo;re reading</h2>
        <p>
          Free guides, written to be useful. They are general information, not a valuation, not
          an authentication service, and not financial advice. Card prices move daily and
          anything quoted here may be out of date by the time you read it.
        </p>

        <h2>Counterfeit checks</h2>
        <p>
          No single test tells you whether a card is genuine, and real cards vary in printing. Our
          guides and tools show you what to look at; the judgement is yours. Do not rely on them
          for a purchase, a sale, or a dispute.
        </p>

        <h2>The waitlist</h2>
        <p>
          Joining the waitlist is not a purchase and does not reserve anything. Published prices
          are indicative and may change before the app ships.
        </p>

        <h2>Intellectual property</h2>
        <p>
          Pokémon, the Pokémon Trading Card Game, and all related names and artwork belong to
          their respective owners. This is an independent fan-made project and is not
          affiliated with, endorsed by, or sponsored by The Pokémon Company, Nintendo, Creatures
          Inc., or GAME FREAK. Card names, set names and collector numbers are used descriptively
          to identify cards.
        </p>

        <h2>Liability</h2>
        <p>
          This website is provided as-is. We are not liable for decisions made on the basis of
          anything published here.
        </p>
      </div>
    </div>
  );
}
