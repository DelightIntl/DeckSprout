import type { Metadata } from "next";
import Link from "next/link";
import { getCard, getFormat, slipFor, type SlipData } from "@deck60/catalog";
import { CardTile } from "@/components/CardTile";
import { ArrowRight } from "@/components/Icons";
import { JsonLd, faqPage } from "@/components/JsonLd";
import { RotationChecker } from "@/components/RotationChecker";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const f = getFormat();
  return {
    title: "Pokémon TCG rotation checker: are my old cards still legal?",
    description: `Type or paste your cards and see which you can still play in Standard. Legal regulation marks right now: ${f.legalMarks.join(", ")}. Older prints count when a reprint is legal.`,
    alternates: { canonical: "/rotation" },
  };
}

/** A specific print of a card as a tile (so the example shows the exact old or new print). */
function printSlip(name: string, setCode: string): { slip: SlipData; mark: string | null; set: string } | null {
  const c = getCard(name);
  const pr = c?.prints.find((p) => p.setCode === setCode && p.image) ?? c?.prints.find((p) => p.image);
  if (!c || !pr) return null;
  return { slip: { ...slipFor(name), image: pr.image ?? null, legal: pr.legal }, mark: pr.regulationMark?.toUpperCase() ?? null, set: pr.setName };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function RotationPage() {
  const f = getFormat();
  const examples = [
    { ex: printSlip("Night Stretcher", "ASC"), verdict: "Legal", why: "Its regulation mark is in the legal list." },
    { ex: printSlip("Rare Candy", "SVI"), verdict: "Still legal", why: "An old print, but Rare Candy was reprinted with a legal mark, so every print with the same effect counts." },
    { ex: printSlip("Charizard ex", "OBF"), verdict: "Not legal", why: "Every print has an old mark and there's no current reprint. Fine at the kitchen table, not at League." },
  ].filter((e) => e.ex);
  const allMarks = ["D", "E", "F", "G", ...f.legalMarks.filter((m) => !["D", "E", "F", "G"].includes(m))];

  const qa = [
    {
      q: "Which regulation marks are legal in Standard?",
      a: `Right now: ${f.legalMarks.join(", ")}. The mark is the small white letter in a black box at the bottom-left corner of the card.`,
    },
    {
      q: "Can I still play an old card?",
      a: "Yes, if a card with the same name and the same effect has been reprinted with a legal mark. The old print then counts too. Basic Energy is always legal.",
    },
    {
      q: "Are rotated cards worthless?",
      a: "No. They're still fine for casual games with friends and family, and many stay legal in the Expanded format. They just can't be used at Standard League nights and tournaments.",
    },
    {
      q: "When is the next rotation?",
      a: f.upcoming
        ? `The next rotation takes effect on ${fmt(f.upcoming.effective)}, when ${f.rotatingMarks.join(", ")} leave Standard.`
        : "Standard rotates about once a year, usually in spring. The next rotation hasn't been announced yet; we flag affected cards as soon as it is.",
    },
    {
      q: "Does the card's rarity or art matter?",
      a: "No. A plain common and a full-art version with the same name and effect play the same. Buy the cheapest legal print.",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-14">
      <JsonLd data={faqPage(qa)} />
      <div className="grid items-end gap-10 md:grid-cols-12">
        <div className="space-y-4 md:col-span-7">
          <h1 className="text-[clamp(2.5rem,7vw,4.25rem)] font-extrabold">Got older cards? See which ones you can still play.</h1>
          <p className="max-w-xl text-[18px] text-ink-soft">
            League nights and tournaments use the <b className="text-ink">Standard</b> format, which only allows recent cards. Each year the oldest
            cards rotate out. Check a whole pile here before you build a deck or buy anything.
          </p>
          <a href="#check" className="btn btn-primary">
            Check my cards <ArrowRight />
          </a>
        </div>
        <div className="md:col-span-5">
          <p className="mb-2 text-[13px] font-semibold text-ink-muted">Regulation marks in Standard today</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Regulation marks">
            {allMarks.map((m) => {
              const legal = f.legalMarks.includes(m);
              const soon = f.rotatingMarks.includes(m);
              return (
                <li
                  key={m}
                  className={`flex h-16 w-[52px] flex-col items-center justify-center rounded-[10px] ${legal ? (soon ? "bg-sticker-soft text-ink" : "bg-ink text-shelf") : "bg-glass-deep text-ink-muted"}`}
                >
                  <span className={`text-[26px] font-extrabold leading-none wd-condensed ${legal ? "" : "line-through"}`}>{m}</span>
                  <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.06em] wd-condensed">{legal ? (soon ? "Soon out" : "Legal") : "Out"}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[14px] text-ink-soft">
            {f.rotation ? `Since ${fmt(f.rotation.effective)}. ` : ""}
            {f.upcoming ? `Next rotation: ${fmt(f.upcoming.effective)}.` : "Next rotation: not announced yet (usually spring)."}
          </p>
        </div>
      </div>

      <section className="mt-20" aria-labelledby="read">
        <h2 id="read" className="mb-2 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">How to tell, card by card</h2>
        <p className="mb-8 max-w-2xl text-ink-soft">
          Look for the letter in the bottom-left corner. If it's {f.legalMarks.join(", ")}, the card is legal. If it's older, the card may still count
          through a reprint. Three real examples:
        </p>
        <ul className="grid gap-8 sm:grid-cols-3">
          {examples.map(({ ex, verdict, why }) => (
            <li key={ex!.slip.name} className="grid grid-cols-[120px_1fr] gap-4 sm:grid-cols-[minmax(0,200px)] sm:content-start">
              <CardTile slip={ex!.slip} name={false} state={ex!.slip.legal ? "neutral" : "rotated"} />
              <div className="space-y-1">
                <p
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-[13px] font-bold wd-semi ${
                    ex!.slip.legal ? "bg-owned-soft text-ink" : "bg-ink text-shelf"
                  }`}
                >
                  {verdict}
                </p>
                <p className="text-[18px] font-extrabold leading-tight">
                  {ex!.slip.name} <span className="text-[14px] font-semibold text-ink-muted">· {ex!.set}{ex!.mark ? `, mark ${ex!.mark}` : ""}</span>
                </p>
                <p className="text-[15px] text-ink-soft">{why}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="check" className="mt-20 scroll-mt-24" aria-labelledby="checker">
        <h2 id="checker" className="mb-6 text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold">Check your cards</h2>
        <RotationChecker />
      </section>

      <section className="mt-20 grid gap-8 md:grid-cols-3" aria-label="What to do next">
        {[
          ["Some cards rotated?", "Swap them for current cards that do the same job. Every deck page shows today's legal list.", "/decks", "Browse current decks"],
          ["Building around a favourite?", "Tick the cards you still have in a winning deck and see what to buy next.", "/plan", "Open the planner"],
          ["New to the rules?", "Read the plain-English guide to what changed and what still works.", "/guides/are-my-old-pokemon-cards-still-legal", "Read the guide"],
        ].map(([t, d, href, cta]) => (
          <div key={t} className="space-y-2 border-t border-trim pt-5">
            <h3 className="text-[20px] font-extrabold">{t}</h3>
            <p className="text-ink-soft">{d}</p>
            <Link href={href!} className="inline-flex min-h-11 items-center gap-1 font-bold text-ink underline decoration-trim-dark decoration-2 underline-offset-4">
              {cta} <ArrowRight width={16} height={16} />
            </Link>
          </div>
        ))}
      </section>

      <section className="mt-20 max-w-3xl" aria-labelledby="faq">
        <h2 id="faq" className="mb-4 text-[28px] font-extrabold">How rotation works</h2>
        <dl className="divide-y divide-rule border-y border-rule">
          {qa.map((x) => (
            <div key={x.q} className="py-4">
              <dt className="text-[18px] font-bold">{x.q}</dt>
              <dd className="mt-1 text-ink-soft">{x.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
