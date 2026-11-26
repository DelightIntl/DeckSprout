import type { Metadata } from "next";
import { getFormat } from "@deck60/catalog";
import { JsonLd, faqPage } from "@/components/JsonLd";
import { RotationChecker } from "@/components/RotationChecker";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const f = getFormat();
  return {
    title: "Pokémon TCG rotation checker: which of my cards are still legal?",
    description: `Paste a deck list and see which cards are legal in Standard. Legal regulation marks right now: ${f.legalMarks.join(", ")}.`,
    alternates: { canonical: "/rotation" },
  };
}

export default function RotationPage() {
  const f = getFormat();
  const qa = [
    {
      q: "Which regulation marks are legal in Standard?",
      a: `Right now: ${f.legalMarks.join(", ")}. The mark is the small letter in a box at the bottom-left of the card.`,
    },
    {
      q: "Can I still play an old card?",
      a: "Yes, if a card with the same name and the same effect has been reprinted with a legal mark. The old print then counts too. Basic Energy is always legal.",
    },
    {
      q: "When is the next rotation?",
      a: f.upcoming
        ? `The next rotation takes effect on ${f.upcoming.effective}, when ${f.rotatingMarks.join(", ")} leave Standard.`
        : "Standard rotates about once a year, usually in spring. The next rotation hasn't been added to our calendar yet; we flag affected cards as soon as it's announced.",
    },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <JsonLd data={faqPage(qa)} />
      <div className="max-w-2xl space-y-3">
        <h1 className="text-[clamp(2.5rem,7vw,4rem)] font-extrabold">Which of my cards are still legal?</h1>
        <p className="text-[18px] text-ink-soft">
          Standard allows regulation marks <b className="text-ink">{f.legalMarks.join(", ")}</b> right now
          {f.upcoming ? `, until ${f.upcoming.effective}` : ""}. Paste a list to check it in one go.
        </p>
      </div>
      <div className="mt-10">
        <RotationChecker />
      </div>
      <section className="mt-16 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="mb-4 text-[28px] font-extrabold">How rotation works</h2>
        <dl className="divide-y divide-rule border-y border-rule">
          {qa.map((f) => (
            <div key={f.q} className="py-4">
              <dt className="text-[18px] font-bold">{f.q}</dt>
              <dd className="mt-1 text-ink-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
