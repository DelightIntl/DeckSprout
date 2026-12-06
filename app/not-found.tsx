import Link from "next/link";
import { Sprout } from "@/components/site/Brand";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-4 py-20 text-center sm:flex-row sm:items-start sm:gap-10 sm:py-24 sm:text-left lg:px-8">
      <Sprout pose="sad" width={157} priority className="shrink-0" />
      <div>
        <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
          That page isn&rsquo;t here
        </h1>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-soft">
          It may have moved, or it may never have existed. The guides are the best place to start.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
          <Link
            href="/guides"
            className="inline-flex h-12 items-center rounded-xl bg-honey px-5 font-semibold text-ink transition-colors hover:bg-honey-deep"
          >
            Browse the guides
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-xl border border-ink px-5 font-semibold text-ink transition-colors hover:bg-surface"
          >
            Back to the start
          </Link>
        </div>
      </div>
    </div>
  );
}
