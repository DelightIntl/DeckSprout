import type { Metadata } from "next";
import Link from "next/link";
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
      <ul className="mt-10 divide-y divide-rule border-y border-rule">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="group grid gap-2 py-6 text-ink no-underline md:grid-cols-[1fr_1.2fr] md:gap-8">
              <span className="text-[26px] font-extrabold leading-tight wd-condensed group-hover:underline group-hover:decoration-sticker group-hover:decoration-2">
                {g.title}
              </span>
              <span className="text-ink-soft">{g.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
