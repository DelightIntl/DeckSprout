import { createClient } from "@supabase/supabase-js";

/*
 * The ad landing page (/early-access). One product and one price, sold three ways, so the
 * ads can find out which parent need lands. Each angle has its own URL:
 *
 *   /early-access          family: more card time, less screen time
 *   /early-access/budget   budget: collecting that fits the family budget
 *   /early-access/learn    learn:  a confident little collector
 *
 * Add ?p=899 to show the $8.99 price test instead of the real $5.99 (see PRICES). Every row
 * records the angle and the price that parent saw, so no answer is ever read against the
 * wrong price. UTM tags are stored as well, so each ad can be compared with the others.
 *
 * Every claim here matches what the app does today. The page is clearly prelaunch: no
 * reviews, no counters, no store buttons.
 */

export type Angle = "family" | "budget" | "learn";
export const ANGLES: Angle[] = ["family", "budget", "learn"];

export interface AngleCopy {
  eyebrow: string;
  headline: string;
  sub: string;
  points: [string, string, string];
  shots: { tablet: { src: string; alt: string }; phone: { src: string; alt: string } };
  /** Three short "how it works" steps for this angle. */
  how: { title: string; body: string }[];
}

export const ANGLE_COPY: Record<Angle, AngleCopy> = {
  family: {
    eyebrow: "For families with a Pokémon card fan",
    headline: "More card time. Less screen time.",
    sub: "Turn the hobby your child already loves into real-world quests, games at the kitchen table and things you do together.",
    points: ["Quests off the screen", "Games for the whole family", "Lessons for young collectors"],
    shots: {
      tablet: { src: "/app/ipad-home.webp", alt: "A child’s home screen on iPad: binders, scan cards, a challenge and the deck builder" },
      phone: { src: "/app/iphone-kidhome.webp", alt: "A young child’s home screen with big, simple choices" },
    },
    how: [
      { title: "A few minutes in the app", body: "Your child scans the cards they own, fills binders and picks a quest for the week." },
      { title: "Then real cards at the table", body: "Sorting, counting damage, a Basic Battle with you, a job at home. Each session ends by pointing away from the screen." },
      { title: "You set the limits", body: "A daily card time for each child, quests you approve, and points paid towards rewards you choose." },
    ],
  },
  budget: {
    eyebrow: "For parents of a Pokémon card fan",
    headline: "Big collecting adventures. A budget that works for your family.",
    sub: "Help your child collect sensibly, plan what to get next and earn their goals, without a pack at every checkout.",
    points: ["A monthly hobby budget", "Wishlists you approve", "Quests that earn rewards"],
    shots: {
      tablet: { src: "/app/ipad-gift.webp", alt: "Gift ideas on iPad: cards your child loves and doesn’t own yet, within your budget" },
      phone: { src: "/app/iphone-binder.webp", alt: "A binder page your child arranges themselves" },
    },
    how: [
      { title: "Set a monthly number", body: "Pick a hobby budget once. The wishlist shows approximate prices next to it, and only you see them." },
      { title: "They ask, you decide", body: "Children add cards they love to a wishlist and request rewards. Nothing is bought in the app, ever." },
      { title: "Goals they earn", body: "Homework, jobs and card challenges earn points you price, so the next card is something they worked towards." },
    ],
  },
  learn: {
    eyebrow: "For parents of a Pokémon card fan",
    headline: "Raise a confident little collector.",
    sub: "Fair trading, card care, rarity, money and responsibility, learned through the hobby your child already loves.",
    points: ["The Collector Academy", "Learning games", "Real-world missions"],
    shots: {
      tablet: { src: "/app/ipad-hub.webp", alt: "The parent hub on iPad, with guides and each child’s progress" },
      phone: { src: "/app/iphone-kidhome.webp", alt: "A child’s home screen with the Academy and today’s challenge" },
    },
    how: [
      { title: "Learn by playing", body: "The Collector Academy teaches the game and the hobby a few minutes at a time, at your child’s reading level." },
      { title: "Practice before school", body: "“Would you trade?” games teach fair trades and saying “I need to check with my parents first.”" },
      { title: "Missions with real cards", body: "Every lesson ends with something to do with the cards on the table: sort, count, compare, care for." },
    ],
  },
};

export function angleFrom(slug: string | undefined): Angle {
  return slug === "budget" || slug === "learn" ? slug : "family";
}

/** The real price, and one test price. Never show a price we would not actually charge. */
export const PRICES = {
  "599": { id: "599", monthly: "$5.99", yearly: "$59.99", yearlyNote: "about $5 a month" },
  "899": { id: "899", monthly: "$8.99", yearly: "$89.99", yearlyNote: "about $7.50 a month" },
} as const;
export type PriceId = keyof typeof PRICES;
export const priceFrom = (p: string | undefined): PriceId => (p === "899" ? "899" : "599");

/** What a parent would pick, strongest first. The order is the ranking the database uses too. */
export const PAY_INTENTS = ["yearly", "monthly", "free-first", "too-much", "no"] as const;
export type PayIntent = (typeof PAY_INTENTS)[number];
export const PAYING: PayIntent[] = ["yearly", "monthly"];

export const FEATURES = [
  { v: "learning", l: "Learning", sub: "Reading, maths and fair trades" },
  { v: "budget", l: "Budget", sub: "Spending that stays sensible" },
  { v: "offline", l: "Off-screen time", sub: "More real cards, less screen" },
  { v: "quests", l: "Family quests", sub: "Jobs, homework and rewards" },
] as const;

/*
 * The offer, in the order a parent should meet it: what is free for them, then what Family
 * adds. The free hub is real value on its own, so the page never reads as a toll booth.
 */
export const FREE_FOR_PARENTS = [
  { title: "Ask DeckSprout", body: "Plain answers to “what is this card?”, “is this a fair trade?” and “what should we buy first?”" },
  { title: "The parent handbook", body: "Money, safety and fakes, playing together, screen time and the messy pile, one worry at a time." },
  { title: "Every guide and lesson", body: "Pokémon in five minutes, reading a card, family games, League nights. No jargon until you want it." },
  { title: "Safety and trading help", body: "Fair trades, school swaps and fake checks. Safety is never something you pay for." },
  { title: "The budget planner", body: "A monthly hobby number, what you’ve spent and what’s promised, so the hobby stays sensible." },
] as const;

export const FAMILY_ADDS = [
  { title: "A profile for each child", body: "Up to five profiles, children or adults, each with binders they arrange and a home screen at their age." },
  { title: "Wishlists and points goals", body: "Children save cards they love. You put a price in points on a wish, and they watch their progress towards it." },
  { title: "Quests and rewards", body: "Homework, jobs and off-screen card challenges that earn the points, towards wishes and rewards you choose." },
  { title: "The Collector Academy", body: "Learning games and lessons that end with something to do with real cards on the table." },
  { title: "The family view", body: "Everyone’s week, quests and wishlists side by side, with quests you approve and wishes you decide on." },
] as const;

export const FAIR_PRICES = ["$1.99", "$2.99", "$3.99", "$4.99"] as const;

export const CHILD_AGES = ["Under 6", "6–8", "9–11", "12–16"] as const;

export interface EarlyAccessEntry {
  email: string;
  payIntent: PayIntent;
  priceSeen: PriceId;
  angle: Angle;
  feature: string;
  fairPrice: string;
  childAge: string;
  platform: string;
  trialOk: boolean;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEarlyAccess(input: Partial<EarlyAccessEntry>): string | null {
  if (!input.email || !EMAIL.test(input.email) || input.email.length > 254) return "That email doesn't look right.";
  if (!input.payIntent || !PAY_INTENTS.includes(input.payIntent)) return "Pick an answer about the price first.";
  for (const k of ["feature", "fairPrice", "childAge", "platform", "utmSource", "utmMedium", "utmCampaign", "utmContent"] as const) {
    if (input[k] && String(input[k]).length > 100) return "Something in that form was too long.";
  }
  return null;
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://nwmrdemviiscasicafvd.supabase.co";
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_3KYVkXsW8oaUz765gQ4fYA_SWKLAupz";

export async function addEarlyAccess(e: EarlyAccessEntry): Promise<{ ok: boolean; message: string }> {
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  const { error } = await supabase.rpc("join_early_access", {
    p_email: e.email,
    p_pay_intent: e.payIntent,
    p_price_seen: e.priceSeen,
    p_angle: e.angle,
    p_feature: e.feature || null,
    p_fair_price: e.fairPrice || null,
    p_child_age: e.childAge || null,
    p_platform: e.platform || null,
    p_trial_ok: e.trialOk,
    p_utm_source: e.utmSource || null,
    p_utm_medium: e.utmMedium || null,
    p_utm_campaign: e.utmCampaign || null,
    p_utm_content: e.utmContent || null,
  });
  if (error) {
    console.error("[early-access] join failed:", error.message);
    if (error.code === "22023") return { ok: false, message: "That email doesn't look right." };
    return { ok: false, message: "Couldn't save that. Try again in a moment?" };
  }
  return { ok: true, message: "You're in." };
}
