/**
 * The Pokémon Company's own "How to Play" video series
 * (tcg.pokemon.com/en-us/faq-video-series/), by YouTube id. Guides embed these
 * rather than re-explaining what the official videos already show well.
 */
export const OFFICIAL_VIDEOS = {
  setup: { id: "PBUEU5z2oTY", title: "How to set up your first game" },
  mulligans: { id: "-YrjsH539iY", title: "Mulligans (no Basic Pokémon in your hand)" },
  turn: { id: "ILjFBuBuSWs", title: "How does a turn work?" },
  firstTurn: { id: "UVXikvmSlTI", title: "Taking your first turn" },
  activeBench: { id: "4MRYLzZRCHw", title: "Active vs. Benched Pokémon" },
  trainers: { id: "qHss0VYl0Qs", title: "How to use Trainer cards" },
  evolve: { id: "p4MfAnzUSdo", title: "How to evolve a Pokémon" },
  energy: { id: "dtksnny0cgE", title: "How to use Energy" },
  attack: { id: "Wjap1pjZV4A", title: "How to attack" },
  damage: { id: "CEqb6JZVnjc", title: "How to do damage" },
  hp: { id: "JFroET-aY-U", title: "What are Hit Points?" },
  prizes: { id: "hhMrACE01iQ", title: "How to earn Prize cards" },
  winning: { id: "ARzAUbeeIJw", title: "Winning your first game" },
  retreat: { id: "l338v4KoX0g", title: "Retreating" },
  types: { id: "BMxbS9jhRyw", title: "Pokémon types" },
  conditions: { id: "F_VJ_GvC4Hg", title: "Special Conditions" },
  weakness: { id: "V2J7MHg-_So", title: "Weakness and Resistance" },
} as const;

export type VideoKey = keyof typeof OFFICIAL_VIDEOS;
export const VIDEO_SERIES_URL = "https://tcg.pokemon.com/en-us/faq-video-series/";
