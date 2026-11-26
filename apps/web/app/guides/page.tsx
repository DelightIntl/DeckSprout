import type { Metadata } from "next";
import { GuideCard } from "@/components/GuideCard";
import { listGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Pokémon TCG guides for budget and returning players",
  description: "Plain answers to the questions players actually ask: what's legal, what to buy first, and how to get a kid's deck working.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  const guides = listGuides();
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-extrabold">Guides</h1>
        <p className="text-[18px] text-ink-soft">
          Answers to the questions players ask most, each one ending in a tool you can use right away.
        </p>
      </div>
      <ul className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {guides.map((g) => (
          <li key={g.slug}>
            <GuideCard guide={g} />
          </li>
        ))}
      </ul>
    </div>
  );
}
