import Link from "next/link";
import { CardSearch } from "@/components/CardSearch";
import { Sticker } from "@/components/Sticker";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-10 pt-12 sm:px-6 md:pt-20">
      <div className="flex items-start gap-5">
        <Sticker tone="off" size={72} tilt={-10}>404</Sticker>
        <div className="space-y-3">
          <h1 className="text-[clamp(2.25rem,6vw,3.5rem)] font-extrabold">Not in the case.</h1>
          <p className="text-[18px] text-ink-soft">
            This page doesn't exist, or the card or deck has dropped out of our lists. Search for a card, or go back to the planner.
          </p>
        </div>
      </div>
      <div className="mt-10 rounded-case border border-trim bg-shelf p-5">
        <CardSearch label="Find a card" />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/plan" className="btn btn-primary">Plan a deck</Link>
        <Link href="/" className="btn btn-quiet">Home</Link>
      </div>
    </div>
  );
}
