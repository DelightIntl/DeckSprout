import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using the DeckSprout app and this website.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        Terms
      </h1>
      <div className="prose-sprout mt-8">
        <h2>The DeckSprout app</h2>
        <p>
          The account belongs to a parent or guardian aged 18 or over, who is responsible for
          the child profiles they create and for how their children use the app. Keep your parent
          PIN private: it is what keeps Parent View and links out of the app away from children.
        </p>
        <p>
          Points, rewards and quests are an arrangement inside your family. Points have no cash
          value, cannot be bought or sold, and DeckSprout does not supply any reward a parent
          offers.
        </p>
        <p>
          The app is free during early access. If paid plans are introduced, they will be sold
          through the App Store or Google Play under their terms, and nothing will be charged
          without your agreement there.
        </p>
        <p>
          You can delete your account at any time from Family &rarr; Account in the app. We may
          suspend an account used to break the law or to attack the service.
        </p>

        <h2>What you&rsquo;re reading</h2>
        <p>
          Guides are written to be useful. They are general information, not a valuation, not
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
          The app and this website are provided as-is. Card details and prices come from third
          parties and may be wrong or out of date. We are not liable for decisions made on the
          basis of anything shown in the app or published here.
        </p>
      </div>
    </div>
  );
}
