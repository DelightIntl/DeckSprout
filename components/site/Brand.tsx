/* eslint-disable @next/next/no-img-element -- brand art in /public, sized by its container */

import ART from "@/lib/brand-art.json";

/**
 * The DeckSprout brand marks and Sprout, the mascot.
 *
 * Art is built from `brand-kit/` by `scripts/build-brand-assets.py` into /public/brand:
 *   logo.webp / logo-dark.webp          the mascot and the wordmark, side by side
 *   wordmark.webp / wordmark-dark.webp  the lettering alone
 *   mascot.webp                         the mascot mark alone (the app icon's character)
 *   sprout/<pose>.webp                  11 full-body poses
 *   head/<mood>.webp                    8 head stickers, for small spots
 *
 * Every file is cropped to its own ink: there is no transparent margin baked in, so a width
 * set here is the character's own width and Sprout never floats in a box of empty space.
 * `lib/brand-art.json` carries the trimmed pixel sizes, so each box is reserved before the
 * image loads and nothing shifts. The `-dark` lettering is for dark panels, where "Deck"
 * reads cream instead of forest green.
 *
 * Sprout is small on purpose: about the size of a card beside the thing it is reacting to,
 * never a hero illustration.
 */

export type Pose =
  | "idle"
  | "wave"
  | "excited"
  | "celebrate"
  | "thinking"
  | "sad"
  | "sleep"
  | "idea"
  | "reading"
  | "card-reveal"
  | "loading";

export type Mood = "idle" | "happy" | "wink" | "surprised" | "laugh" | "love" | "sleepy" | "sad";

type Group = "sprout" | "head" | "logo";

const ART_TABLE = ART as unknown as Record<string, Record<string, number[]>>;

/**
 * The box to reserve, for the width/height attributes.
 *
 * Sprout and the heads are cropped to a frame measured across every pose, not to each mood's
 * own outline, so one width always gives one height: a row never changes height when the pose
 * does, and the character stays one size instead of growing when it spreads its arms. The
 * logos are each trimmed to themselves, since they never swap for one another.
 */
function size(group: Group, key: string): { width: number; height: number } {
  const [w, h] = (group === "logo" ? ART_TABLE.logo[key] : ART_TABLE.frame?.[group]) ?? ART_TABLE[group][key] ?? [1, 1];
  return { width: w, height: h };
}

/** What each pose says, for the rare spot where the pose is the only thing saying it. */
const POSE_ALT: Record<Pose, string> = {
  idle: "Sprout, the DeckSprout mascot, holding a fan of cards",
  wave: "Sprout waving hello",
  excited: "Sprout cheering with its cards",
  celebrate: "Sprout celebrating a finished set",
  thinking: "Sprout thinking about a card",
  sad: "Sprout looking sad",
  sleep: "Sprout asleep",
  idea: "Sprout with an idea",
  reading: "Sprout reading a guide",
  "card-reveal": "Sprout showing off a new card",
  loading: "Sprout waiting",
};

/**
 * Sprout, full body. Decorative by default (`aria-hidden`): the words beside it carry the
 * meaning. Pass `labelled` when the pose is the only thing saying something on its own.
 *
 * `width` is a CSS length: pixels, or a string such as "15%" where the pose should scale with
 * the block it sits in. The height follows the art.
 */
export function Sprout({
  pose = "idle",
  width = 110,
  className = "",
  labelled = false,
  priority = false,
}: {
  pose?: Pose;
  width?: number | string;
  className?: string;
  labelled?: boolean;
  priority?: boolean;
}) {
  const art = size("sprout", pose);
  return (
    <img
      src={`/brand/sprout/${pose}.webp`}
      alt={labelled ? POSE_ALT[pose] : ""}
      aria-hidden={labelled ? undefined : "true"}
      {...art}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`h-auto select-none ${className}`}
      style={{ width }}
      draggable={false}
    />
  );
}

/** Sprout's head alone: avatars, list rows, a mark beside a line of text. `size` is the width. */
export function SproutHead({ mood = "idle", size: w = 34, className = "" }: { mood?: Mood; size?: number; className?: string }) {
  const art = size("head", mood);
  return (
    <img
      src={`/brand/head/${mood}.webp`}
      alt=""
      aria-hidden="true"
      {...art}
      loading="lazy"
      className={`h-auto select-none ${className}`}
      style={{ width: w }}
      draggable={false}
    />
  );
}

/** The mascot mark alone, as used in the app icon. The logo's left half. */
export function MascotMark({ size: w = 32, className = "" }: { size?: number; className?: string }) {
  const art = size("logo", "mascot");
  return (
    <img
      src="/brand/mascot.webp"
      alt=""
      aria-hidden="true"
      {...art}
      loading="eager"
      className={`h-auto select-none ${className}`}
      style={{ width: w }}
      draggable={false}
    />
  );
}

/**
 * The full logo: mascot, wordmark and the "Collect · Learn · Grow" line. `dark` switches to
 * the cream lettering for dark panels.
 */
export function Logo({ width = 190, dark = false, className = "", priority = false }: { width?: number; dark?: boolean; className?: string; priority?: boolean }) {
  const art = size("logo", dark ? "logo-dark" : "logo");
  return (
    <img
      src={dark ? "/brand/logo-dark.webp" : "/brand/logo.webp"}
      alt="DeckSprout"
      {...art}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`h-auto select-none ${className}`}
      style={{ width }}
      draggable={false}
    />
  );
}

/** The lettering alone, where the mascot already appears beside it. */
export function Wordmark({ width = 120, dark = false, className = "" }: { width?: number; dark?: boolean; className?: string }) {
  const art = size("logo", dark ? "wordmark-dark" : "wordmark");
  return (
    <img
      src={dark ? "/brand/wordmark-dark.webp" : "/brand/wordmark.webp"}
      alt="DeckSprout"
      {...art}
      loading="eager"
      className={`h-auto select-none ${className}`}
      style={{ width }}
      draggable={false}
    />
  );
}

/** The four element cards from the kit, for decorative fans where no real card belongs. */
export function ElementCard({ element, width = 96, className = "" }: { element: "fire" | "grass" | "water" | "spark" | "back"; width?: number; className?: string }) {
  return (
    <img
      src={`/brand/card/${element}.webp`}
      alt=""
      aria-hidden="true"
      width={width}
      height={Math.round(width * 1.4)}
      loading="lazy"
      className={`select-none ${className}`}
      style={{ width }}
      draggable={false}
    />
  );
}
