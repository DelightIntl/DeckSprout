import type { Metadata } from "next";
import { PriceTable } from "./PriceTable";
import { Waitlist } from "@/components/site/Waitlist";

export const metadata: Metadata = {
  title: "What it will cost",
  description:
    "DeckSprout pricing: Starter and Pod plans, monthly, annual or one-off. Nothing is charged until the app ships.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display max-w-[24ch] text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        What it will cost, and the sum that justifies it
      </h1>
      <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
        Before the plans: the average month we hear described is about $40 on booster packs,
        which pulls roughly $11 of cards a child actually wants. The singles they were chasing
        usually cost under $5.
      </p>
      <p className="mt-4 max-w-[62ch] leading-relaxed text-ink-soft">
        If that is anything like your month, this pays for itself the first time it stops a
        pack purchase. If it isn&rsquo;t, the guides are free and you should use those instead
        — we would rather say that than sell you something you don&rsquo;t need.
      </p>

      <PriceTable />

      <div className="mt-20 max-w-[62ch]">
        <h2 className="font-display text-2xl font-semibold">Nothing is charged yet</h2>
        <p className="mt-3 leading-relaxed text-ink-soft">
          There is no app to subscribe to. These prices are published early so the people on the
          waitlist know exactly what they&rsquo;re waiting for — and so we find out now, rather
          than on launch day, whether they&rsquo;re wrong.
        </p>
        <div className="mt-8">
          <Waitlist source="pricing" />
        </div>
      </div>
    </div>
  );
}
