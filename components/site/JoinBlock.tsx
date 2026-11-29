import { JoinFlow } from "./JoinFlow";
import { PeekStage } from "./PeekStage";

/** The family list, with three friendly cards peeking over the top. */
export function JoinBlock({ source, title, appInterest = false, waitlist = false }: { source: string; title?: string; appInterest?: boolean; waitlist?: boolean }) {
  return (
    <section className="px-1 py-2">
      {title ? (
        <h2 className="mx-auto mb-2 max-w-[20ch] text-center text-[clamp(1.8rem,4.4vw,2.6rem)] leading-[1.05] font-semibold">{title}</h2>
      ) : null}
      <PeekStage cards={["sv03.5-001", "sv03.5-025", "sv03.5-007"]}>
        <JoinFlow source={source} initialAppInterest={appInterest || waitlist} waitlist={waitlist} />
      </PeekStage>
    </section>
  );
}
