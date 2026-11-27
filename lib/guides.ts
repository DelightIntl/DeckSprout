import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const CLUSTERS = {
  safety: {
    label: "Safety and fakes",
    blurb: "Counterfeits, schoolyard trades, and what should never leave the house.",
  },
  money: {
    label: "Money",
    blurb: "What packs really cost, what singles cost, and how to set a sane monthly limit.",
  },
  starting: {
    label: "Starting out",
    blurb: "What you're looking at, what the symbols mean, and what to buy first.",
  },
  playing: {
    label: "Playing together",
    blurb: "Learning the game as an adult who doesn't play it, in small pieces.",
  },
  tournaments: {
    label: "Shops and tournaments",
    blurb: "What a League actually is, and what to bring.",
  },
} as const;

export type ClusterId = keyof typeof CLUSTERS;

export interface GuideMeta {
  slug: string;
  title: string;
  /** The question a parent actually types. Used as the H1 where it differs. */
  question: string;
  description: string;
  cluster: ClusterId;
  readingMinutes: number;
  updated: string;
  /**
   * YYYY-MM-DD. A guide with a future date is written but not live: it is
   * hidden from the index, the sitemap and its own URL in production, and
   * shown with a marker in development. Search compounds over months, so a
   * steady cadence beats dumping everything on one day.
   *
   * Flipping one live needs a rebuild — push, or hit a Vercel deploy hook.
   */
  publish: string;
  /** The app feature this guide naturally leads to. Drives the callout. */
  feature: string;
  featured?: boolean;
}

export interface Guide extends GuideMeta {
  body: string;
}

const DIR = path.join(process.cwd(), "content", "guides");

function parse(file: string): Guide {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title ?? ""),
    question: String(data.question ?? data.title ?? ""),
    description: String(data.description ?? ""),
    cluster: (data.cluster ?? "starting") as ClusterId,
    readingMinutes: Number(data.readingMinutes ?? Math.max(2, Math.round(content.split(/\s+/).length / 220))),
    updated: String(data.updated ?? ""),
    publish: String(data.publish ?? data.updated ?? ""),
    feature: String(data.feature ?? ""),
    featured: Boolean(data.featured),
    body: content,
  };
}

/** In development everything is visible, so drafts can be previewed. */
export const SHOW_SCHEDULED = process.env.NODE_ENV !== "production";

export function isLive(guide: Guide, today = new Date()): boolean {
  if (!guide.publish) return true;
  return guide.publish <= today.toISOString().slice(0, 10);
}

/** Everything that exists, newest first. Includes scheduled guides. */
export function allWritten(): Guide[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(parse)
    .sort((a, b) => (a.publish < b.publish ? 1 : -1));
}

/** What the site actually serves. */
export function allGuides(): Guide[] {
  return allWritten().filter((g) => SHOW_SCHEDULED || isLive(g));
}

export function getGuide(slug: string): Guide | undefined {
  return allGuides().find((g) => g.slug === slug);
}

export function guidesByCluster(): Array<{ id: ClusterId; guides: Guide[] }> {
  const all = allGuides();
  return (Object.keys(CLUSTERS) as ClusterId[])
    .map((id) => ({ id, guides: all.filter((g) => g.cluster === id) }))
    .filter((c) => c.guides.length > 0);
}
