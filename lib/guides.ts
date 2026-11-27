import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/**
 * The site is a path, not a pile. Six steps take a family from "a pile of
 * cards arrived" to "we play at the card shop on Saturdays"; the shelf holds
 * the questions that come up at any point (fakes, trades, money).
 */
export const CLUSTERS = {
  start: {
    step: 1,
    label: "Start here",
    title: "Get to know the cards",
    blurb: "What's on a card, what it's worth, and how to turn a pile into a collection you both enjoy.",
  },
  "first-box": {
    step: 2,
    label: "The first box",
    title: "Pick the right first box",
    blurb: "The official beginner products, in order, and which one fits your child's age.",
  },
  "first-game": {
    step: 3,
    label: "First game",
    title: "Play your first game",
    blurb: "Six cards and ten minutes, then a real game. No rulebook first.",
  },
  "family-games": {
    step: 4,
    label: "Family games",
    title: "Games for the whole table",
    blurb: "Official easy modes and simple house games for little ones, grandparents and big groups.",
  },
  learn: {
    step: 5,
    label: "Learn together",
    title: "Learn with the cards",
    blurb: "Maths, reading and sorting, hiding inside a game they already love.",
  },
  "shop-day": {
    step: 6,
    label: "Shop day",
    title: "Your first League night",
    blurb: "What happens at a card shop, what to bring, and how to know they're ready.",
  },
  safety: {
    step: 0,
    label: "Safety",
    title: "Fakes, trades and school",
    blurb: "Keep the special cards safe and the swaps fair.",
  },
  money: {
    step: 0,
    label: "Money",
    title: "Spending without regret",
    blurb: "Packs, singles and a monthly number that works.",
  },
} as const;

export type ClusterId = keyof typeof CLUSTERS;

export const PATH: ClusterId[] = ["start", "first-box", "first-game", "family-games", "learn", "shop-day"];
export const SHELF: ClusterId[] = ["safety", "money"];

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
  /** Position inside its step. Lower comes first. */
  order: number;
  /** Optional at-a-glance facts shown under the title, e.g. "Ages 4+", "10 min". */
  glance: string[];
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
    cluster: (data.cluster in CLUSTERS ? data.cluster : "start") as ClusterId,
    readingMinutes: Number(data.readingMinutes ?? Math.max(2, Math.round(content.split(/\s+/).length / 220))),
    updated: String(data.updated ?? ""),
    publish: String(data.publish ?? data.updated ?? ""),
    feature: String(data.feature ?? ""),
    featured: Boolean(data.featured),
    order: Number(data.order ?? 50),
    glance: Array.isArray(data.glance) ? data.glance.map(String) : [],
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

export function guidesIn(id: ClusterId): Guide[] {
  return allGuides()
    .filter((g) => g.cluster === id)
    .sort((a, b) => a.order - b.order);
}

/** The whole path in reading order: step 1's guides, then step 2's, and so on. */
export function pathOrder(): Guide[] {
  return PATH.flatMap((id) => guidesIn(id));
}

/** Previous and next guide along the path (shelf guides get none). */
export function neighbours(slug: string): { prev?: Guide; next?: Guide } {
  const list = pathOrder();
  const i = list.findIndex((g) => g.slug === slug);
  if (i < 0) return {};
  return { prev: list[i - 1], next: list[i + 1] };
}
