import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] leading-tight font-semibold">
        That page isn&rsquo;t here
      </h1>
      <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink-soft">
        It may have moved, or it may never have existed. The guides are the best place to start.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/guides"
          className="inline-flex h-12 items-center rounded-xl bg-honey px-5 font-bold text-ink transition-colors hover:bg-honey-deep"
        >
          Browse the guides
        </Link>
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-xl border border-ink px-5 font-bold text-ink transition-colors hover:bg-surface"
        >
          Back to the start
        </Link>
      </div>
    </div>
  );
}
