/**
 * Deck60 design tokens: "The Card Shop Case".
 * Plain values (hex strings, unitless numbers in px) so the same object feeds
 * web CSS custom properties (scripts/build-css.ts) and a future React Native app.
 */

/**
 * Brand palette pinned by the user (2026-11-26): light bronze, desert sand,
 * powder petal, ash grey, dry sage, dusty olive. Roles below map that palette
 * onto the Card Shop Case: warm counter ground, olive ink, sage trim, and the
 * palette's vivid orange (powder petal 300) as the one price/action sticker.
 */
export const palette = {
  lightBronze: { 100: "#2f1d13", 200: "#5f3a26", 300: "#8e5739", 400: "#b97550", 500: "#cb997e", 600: "#d6ae99", 700: "#e0c3b2", 800: "#ebd7cc", 900: "#f5ebe5" },
  desertSand: { 100: "#372316", 200: "#6f472c", 300: "#a66a42", 400: "#c69270", 500: "#ddbea9", 600: "#e3cab9", 700: "#ead7ca", 800: "#f1e4dc", 900: "#f8f2ed" },
  powderPetal: { 100: "#5e2900", 200: "#bc5100", 300: "#ff7e1b", 400: "#ffb378", 500: "#ffe8d6", 600: "#ffedde", 700: "#fff1e7", 800: "#fff6ef", 900: "#fffaf7" },
  ashGrey: { 100: "#27271f", 200: "#4e4e3d", 300: "#75755c", 400: "#99997d", 500: "#b7b7a4", 600: "#c6c6b6", 700: "#d4d4c8", 800: "#e2e2da", 900: "#f1f1ed" },
  drySage: { 100: "#22221b", 200: "#454536", 300: "#676751", 400: "#89896c", 500: "#a5a58d", 600: "#b7b7a4", 700: "#c9c9ba", 800: "#dbdbd1", 900: "#edede8" },
  dustyOlive: { 100: "#151612", 200: "#2b2d25", 300: "#404337", 400: "#565a49", 500: "#6b705c", 600: "#8b9178", 700: "#a8ac9a", 800: "#c5c8bc", 900: "#e2e3dd" },
} as const;

export const color = {
  /** Counter ground: the page. */
  glass: palette.desertSand[900],
  glassDeep: palette.desertSand[800],
  /** Toploader interior / raised surfaces. */
  shelf: palette.powderPetal[900],
  /** Ink: text and frames. */
  ink: palette.dustyOlive[200],
  inkSoft: palette.dustyOlive[300],
  inkMuted: palette.dustyOlive[400],
  /** Trim: shelf edges and borders. */
  trim: palette.ashGrey[600],
  trimLight: palette.ashGrey[800],
  trimDark: palette.drySage[400],
  rule: palette.ashGrey[700],
  /** Price sticker / primary action. Ink text on it. */
  sticker: palette.powderPetal[300],
  stickerDeep: palette.powderPetal[400],
  stickerSoft: palette.powderPetal[600],
  /** Owned / just changed. Ink text on it. */
  owned: palette.dustyOlive[700],
  ownedDeep: palette.dustyOlive[600],
  ownedSoft: palette.ashGrey[800],
  /** Warm accent for brand moments (wordmark ring, case header). */
  bronze: palette.lightBronze[400],
  bronzeSoft: palette.lightBronze[800],
  danger: "#9F2A1C",
  dangerSoft: "#F6E1DA",
} as const;

/** Muted print colours for the type band on card slips. */
export const typeBand = {
  Grass: "#4F8F33",
  Fire: "#D04A24",
  Water: "#2D74B3",
  Lightning: "#D9A80F",
  Psychic: "#8E4FAE",
  Fighting: "#A05A26",
  Darkness: "#2C363C",
  Metal: "#7D8A90",
  Dragon: "#8A7323",
  Colorless: "#A7A196",
  Fairy: "#C9578C",
  Item: "#3A6A99",
  Supporter: "#B8611F",
  Stadium: "#467F54",
  Tool: "#6F5596",
  Energy: "#56636E",
} as const;

export const font = {
  family: "Archivo",
  /** Width axis values (Archivo wdth 62–125). */
  width: { condensed: 72, semi: 86, normal: 100 },
  weight: { regular: 400, medium: 500, semibold: 600, bold: 700, heavy: 800 },
} as const;

/** Type scale in px (web converts to rem). */
export const size = {
  xs: 12,
  sm: 14,
  base: 16,
  md: 18,
  lg: 22,
  xl: 28,
  "2xl": 36,
  "3xl": 48,
  display: 72,
} as const;

export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64, 20: 80, 24: 96 } as const;

export const radius = { slip: 6, control: 10, case: 14, sticker: 999 } as const;

export const shadow = {
  slip: "0 1px 2px rgba(43,45,37,0.10), 0 8px 18px -10px rgba(43,45,37,0.35)",
  lifted: "0 2px 4px rgba(43,45,37,0.12), 0 16px 28px -14px rgba(43,45,37,0.45)",
  sticker: "0 1px 1px rgba(43,45,37,0.18), 0 3px 6px -2px rgba(43,45,37,0.25)",
  case: "inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 0 rgba(43,45,37,0.06)",
} as const;

export const motion = {
  easeOut: "cubic-bezier(0.16, 1, 0.3, 1)",
  fast: 160,
  base: 280,
  slow: 480,
} as const;

export const touch = { minTarget: 44 } as const;

export const tokens = { palette, color, typeBand, font, size, space, radius, shadow, motion, touch } as const;
export default tokens;
