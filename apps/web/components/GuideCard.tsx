import Link from "next/link";
import { slipFor } from "@deck60/catalog";
import type { GuideMeta } from "@/lib/guides";
import { CardTile } from "./CardTile";

/** A guide teaser led by a real card, so the list reads like the rest of the site. */
export function GuideCard({ guide }: { guide: GuideMeta }) {
  return (
    <Link href={`/guides/${guide.slug}`} className="group grid grid-cols-[88px_1fr] gap-4 text-ink no-underline sm:grid-cols-[104px_1fr]">
      {guide.cover ? <CardTile slip={slipFor(guide.cover)} name={false} /> : <span />}
      <span className="min-w-0 space-y-1.5 pt-1">
        {guide.tags[0] ? <span className="block text-[12px] font-bold uppercase tracking-[0.08em] text-bronze wd-condensed">{guide.tags[0]}</span> : null}
        <span className="block text-[20px] font-extrabold leading-tight wd-condensed group-hover:underline group-hover:decoration-2">{guide.title}</span>
        <span className="line-clamp-3 block text-[14.5px] leading-snug text-ink-soft">{guide.description}</span>
      </span>
    </Link>
  );
}
