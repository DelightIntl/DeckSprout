import type { CardId } from "@/lib/cards";
import type { VideoKey } from "@/lib/videos";

/**
 * Topic hubs: one page per thing families do together with the cards.
 * Plain data so the app can reuse it. `body` and `answer` strings may use
 * **bold**. Every number in a prompt is printed on the cards it shows:
 *
 *   Pikachu 151 025 — 60 HP, Pika Punch 50 (cost: Lightning, Lightning, Colorless), Weakness Fighting
 *   Squirtle 151 007 — 60 HP, Skull Bash 20, Weakness Lightning ×2
 *   Charmander 151 004 — 70 HP, Steady Firebreathing 30, Weakness Water ×2
 *   Charmeleon 151 005 — 100 HP, Fire Blast 90
 *   Bulbasaur 151 001 — 70 HP, Leech Seed 20, Weakness Fire ×2
 *   Damage counters are worth 10 each.
 */

export interface Prompt {
  cards: CardId[];
  title: string;
  body: string;
  answer?: string;
}

export interface PromptLevel {
  label: string;
  prompts: Prompt[];
}

export interface Activity {
  name: string;
  ages: string;
  time: string;
  need: string;
  steps: string[];
  teaches?: string;
  official?: boolean;
}

export interface Resource {
  label: string;
  href: string;
  note: string;
}

export interface Hub {
  slug: string;
  word: string;
  title: string;
  /** <title> for search. */
  seoTitle: string;
  description: string;
  intro: string;
  chips: string[];
  bg: string;
  fg: string;
  soft: string;
  hero: CardId[];
  deckTitle?: string;
  levels?: PromptLevel[];
  checklist?: { title: string; items: string[] };
  picker?: boolean;
  activities: Activity[];
  guides: string[];
  videos?: VideoKey[];
  resources: Resource[];
}

const STEP = (n: number) => ({
  bg: `var(--color-step-${n})`,
  soft: `var(--color-step-${n}-soft)`,
});

export const HUBS: Hub[] = [
  {
    slug: "pokemon-game-night",
    word: "Game night",
    title: "Plan a Pokémon game night",
    seoTitle: "Pokémon card game night with your kids: a simple plan",
    description:
      "Everything for a first family game night with Pokémon cards: the setup, three ways to play from easiest to the real game, and turn-by-turn questions to ask at the table.",
    intro:
      "One evening, one table, two decks. Start with the easiest way to play and step up only when it feels easy. The goal is a game they ask to play again tomorrow.",
    chips: ["Ages 6+", "2 players", "30–45 min"],
    ...STEP(2),
    fg: "var(--color-ink)",
    hero: ["sv03.5-025", "sv03.5-001"],
    deckTitle: "Ask these at the table",
    levels: [
      {
        label: "First game",
        prompts: [
          {
            cards: ["sv03.5-025", "sv03.5-001"],
            title: "Your turn!",
            body: "Pikachu uses **Pika Punch** for **50**. Bulbasaur has **70 HP**. Will it survive?",
            answer: "Yes, just. It has **20 HP** left.",
          },
          {
            cards: ["sv03.5-001", "sv03.5-025"],
            title: "Bulbasaur hits back",
            body: "Bulbasaur uses **Leech Seed** for **20**. Pikachu has **60 HP**. How many Leech Seeds to knock it out?",
            answer: "**3**. 20 + 20 + 20 = 60.",
          },
        ],
      },
      {
        label: "Real game",
        prompts: [
          {
            cards: ["sv03.5-025"],
            title: "Can Pikachu attack yet?",
            body: "Pika Punch needs **three Energy**: two Lightning and one of any type. Pikachu has two Lightning Energy attached. Can it attack?",
            answer: "**Not yet.** Attach one more Energy of any type next turn, then it can.",
          },
          {
            cards: ["sv03.5-004", "sv03.5-005"],
            title: "Evolve or wait?",
            body: "You just put Charmander down **this turn**. You have Charmeleon in your hand. Can you evolve now?",
            answer: "**No.** A Pokémon can't evolve on the turn it's played. Next turn, yes.",
          },
        ],
      },
    ],
    checklist: {
      title: "Before you start",
      items: [
        "Two decks (a beginner box has them ready)",
        "A clear table and 45 minutes",
        "Damage counters or a dice for each player",
        "A coin to see who goes first",
        "Phones away, snacks out",
      ],
    },
    activities: [
      {
        name: "Basic Battle (six cards, no deck)",
        ages: "6 and up",
        time: "10 min",
        need: "6 Pokémon cards",
        official: true,
        steps: [
          "Each player takes three Pokémon: one in front, two behind.",
          "Take turns attacking. Only the damage number counts; ignore the text.",
          "When damage reaches a Pokémon's HP, it's knocked out. Knock out all three to win.",
        ],
        teaches: "Active and Benched Pokémon, damage and HP.",
      },
      {
        name: "The real game, with help",
        ages: "7 and up",
        time: "30 min",
        need: "Two 60-card decks",
        steps: [
          "Set up together: seven cards each, six Prize cards, a Basic Pokémon in front.",
          "Play with your hands face up for the first game, and talk through each turn.",
          "From the second game, hands are secret.",
        ],
      },
    ],
    guides: ["how-to-play-pokemon-cards-with-your-kid", "how-to-set-up-a-pokemon-card-game", "which-pokemon-box-to-buy-first"],
    videos: ["setup", "turn", "attack", "winning"],
    resources: [
      { label: "Battle Academy", href: "https://tcg.pokemon.com/en-us/battleacademy/", note: "The official 'Start Here' box with tutorial guides." },
      { label: "Pokémon TCG Live", href: "https://tcg.pokemon.com/en-us/tcgl/", note: "Official app with an interactive rules tutorial." },
    ],
  },

  {
    slug: "pokemon-maths",
    word: "Maths time",
    title: "Maths with Pokémon cards",
    seoTitle: "Pokémon maths: real card questions for kids aged 4 to 11",
    description:
      "Counting, tens, subtraction, times two, money and chance, all with real Pokémon cards. Questions by age with answers, plus games that hide the maths.",
    intro:
      "Every attack is a sum. Pick your child's level, ask a question, and let them work it out before you tap for the answer. Keep going while it's fun.",
    chips: ["Ages 4–11", "No worksheets", "Real cards"],
    ...STEP(5),
    fg: "#fff",
    hero: ["sv03.5-007", "sv03.5-004"],
    deckTitle: "Questions by age",
    levels: [
      {
        label: "Ages 4–5",
        prompts: [
          {
            cards: ["sv03.5-025"],
            title: "Count the symbols",
            body: "Look at **Pika Punch**. How many Energy symbols does it need?",
            answer: "**3**: two Lightning and one star (any type).",
          },
          {
            cards: ["sv03.5-007", "sv03.5-004"],
            title: "Which is bigger?",
            body: "Squirtle has **60 HP**. Charmander has **70 HP**. Which one is tougher?",
            answer: "**Charmander.** 70 is more than 60.",
          },
        ],
      },
      {
        label: "Ages 6–7",
        prompts: [
          {
            cards: ["sv03.5-001"],
            title: "Counting damage counters",
            body: "Bulbasaur has **70 HP** and **3 damage counters**. Each counter is 10. How many more until it's knocked out?",
            answer: "3 counters = 30. 70 − 30 = 40 left, so **4 more counters**.",
          },
          {
            cards: ["sv03.5-001", "sv03.5-025"],
            title: "How many hits?",
            body: "Leech Seed does **20**. Pikachu has **60 HP**. How many Leech Seeds to knock it out?",
            answer: "**3**. 20 + 20 + 20 = 60.",
          },
        ],
      },
      {
        label: "Ages 8–9",
        prompts: [
          {
            cards: ["sv03.5-007", "sv03.5-004"],
            title: "Squirtle attacks Charmander",
            body: "Skull Bash does **20**. Charmander is weak to Water, so the damage is **×2**. It has **70 HP**. How much is left?",
            answer: "20 × 2 = 40 damage. 70 − 40 = **30 HP left**.",
          },
          {
            cards: ["sv03.5-025", "sv03.5-007"],
            title: "Pikachu attacks Squirtle",
            body: "Pika Punch does **50**. Squirtle is weak to Lightning, so it's **×2**. Squirtle has **60 HP**. Is it knocked out?",
            answer: "50 × 2 = 100. 100 is more than 60, so **yes**.",
          },
          {
            cards: ["sv03.5-005", "sv03.5-001"],
            title: "A big attack",
            body: "Charmeleon's **Fire Blast** does **90**. Bulbasaur is weak to Fire (**×2**) and has **70 HP**. How much damage, and how much too much?",
            answer: "90 × 2 = **180** damage. 180 − 70 = **110** more than it needed.",
          },
        ],
      },
      {
        label: "Ages 10+",
        prompts: [
          {
            cards: ["me06-014", "me06-029", "me06-033"],
            title: "Packs or singles?",
            body: "These three cards cost about **$0.41**, **$0.59** and **$0.52** to buy on their own. A pack costs about **$4.50**. How much cheaper is buying all three?",
            answer: "0.41 + 0.59 + 0.52 = **$1.52**. $4.50 − $1.52 = **$2.98 cheaper**.",
          },
          {
            cards: ["sv03.5-025"],
            title: "Heads or tails?",
            body: "Some attacks say 'flip a coin'. If you flip **10 times**, how many heads do you expect? Now try it and tally.",
            answer: "**About 5**, but real flips wobble: 3, 6 or 7 are all normal.",
          },
        ],
      },
    ],
    activities: [
      {
        name: "Damage Dash",
        ages: "6 and up",
        time: "10 min",
        need: "2 Pokémon + a dice",
        steps: [
          "Each player picks a Pokémon and notes its HP.",
          "Roll the dice: each spot is 10 damage.",
          "Subtract out loud. First to zero is knocked out.",
        ],
        teaches: "Counting in tens and subtraction.",
      },
      {
        name: "HP Showdown",
        ages: "4 and up",
        time: "5 min",
        need: "Any Pokémon cards",
        steps: ["Deal the pile face down.", "Flip together. Highest HP wins the cards.", "Most cards at the end wins."],
        teaches: "Comparing two- and three-digit numbers.",
      },
      {
        name: "Type tally",
        ages: "8 and up",
        time: "15 min",
        need: "Their whole collection",
        steps: ["Sort the collection by type.", "Count each pile and tally it.", "Draw a bar chart. Which type do they collect most?"],
        teaches: "Tallying, bar charts and data.",
      },
    ],
    guides: ["teach-maths-with-pokemon-cards", "are-pokemon-booster-packs-worth-it", "how-much-to-spend-on-pokemon-cards-monthly"],
    videos: ["damage", "weakness", "hp"],
    resources: [
      { label: "Pokémon Club", href: "https://play.pokemon.com/en-us/pokemon-club", note: "The official programme that uses the game for maths and reading." },
    ],
  },

  {
    slug: "pokemon-story-time",
    word: "Story time",
    title: "Story time with Pokémon cards",
    seoTitle: "Pokémon story starters and reading games for early learners",
    description:
      "Story starters built from real cards, reading and sorting games for ages 3 to 8, and the official 'draw your own card' printable.",
    intro:
      "A card is a tiny, very motivating page of text. Use the cards to start a story, sound out names, and design your own Pokémon.",
    chips: ["Ages 3–8", "Reading and speaking", "10 minutes"],
    ...STEP(3),
    fg: "#fff",
    hero: ["sv03.5-001", "sv03.5-025", "sv03.5-007"],
    deckTitle: "Story starters",
    levels: [
      {
        label: "Adventures",
        prompts: [
          {
            cards: ["sv03.5-001", "sv03.5-025", "sv03.5-007"],
            title: "The glowing egg",
            body: "Bulbasaur, Pikachu and Squirtle find a glowing egg by the river. Who picks it up first, and what hatches?",
          },
          {
            cards: ["sv08-057", "sv03.5-133"],
            title: "The big day",
            body: "Eevee is nervous about the big tournament. Pikachu ex has a plan to help. What is it?",
          },
        ],
      },
      {
        label: "Growing up",
        prompts: [
          {
            cards: ["sv03.5-004", "sv03.5-005", "sv03.5-006"],
            title: "How did it grow?",
            body: "Charmander wants to become Charizard one day. Tell the story in three parts, one for each card.",
          },
          {
            cards: ["me06-012", "me06-013", "me06-014"],
            title: "Sprigatito's secret",
            body: "Sprigatito grows into Floragato, then Meowscarada. What secret did it learn at each step?",
          },
        ],
      },
      {
        label: "Read it",
        prompts: [
          {
            cards: ["sv03.5-004"],
            title: "Sound it out",
            body: "Read the attack name **Steady Firebreathing** together. Can you find another card with a long attack name?",
          },
          {
            cards: ["sv03.5-007"],
            title: "Find the word",
            body: "Squirtle has an attack with the word **Bash** in it. Can you find it? What do you think it does?",
            answer: "**Skull Bash**, for 20 damage.",
          },
        ],
      },
    ],
    activities: [
      {
        name: "Card of the day",
        ages: "4 and up",
        time: "5 min",
        need: "One card",
        steps: ["Your child picks a card at breakfast.", "Read everything on it together.", "At dinner, they tell the family about it."],
        teaches: "Reading, speaking, confidence.",
      },
      {
        name: "Three-card story",
        ages: "5 and up",
        time: "10 min",
        need: "Three random cards",
        steps: ["Deal three cards face down.", "Flip one at a time: beginning, middle, end.", "Tell the story as you go, then swap tellers."],
        teaches: "Sequencing and storytelling.",
      },
      {
        name: "Colour and shape sort",
        ages: "3 and up",
        time: "10 min",
        need: "Any pile",
        steps: ["Sort by the coloured type symbol.", "Then sort Pokémon, Trainer and Energy cards.", "Count each pile."],
        teaches: "Classification before reading.",
      },
    ],
    guides: ["reading-and-sorting-with-pokemon-cards", "what-do-the-symbols-on-a-pokemon-card-mean"],
    resources: [
      {
        label: "Draw your own card (Eevee)",
        href: "https://assets.pokemon.com/assets/cms2/pdf/play-pokemon/pokemon-club/draw-your-own-card/draw-your-own-card-eevee.pdf",
        note: "Official printable: design a card with its own name, HP and attacks.",
      },
      { label: "All official printables", href: "https://www.pokemon.com/us/printable-activities/", note: "Colouring, headbands and more." },
      { label: "Pokémon Club", href: "https://play.pokemon.com/en-us/pokemon-club", note: "Official clubs that build reading and maths." },
    ],
  },

  {
    slug: "pokemon-family-games",
    word: "Family time",
    title: "Pokémon card games for the whole family",
    seoTitle: "Easy Pokémon card games for families, by age and number of players",
    description:
      "Find a game for your table in two taps: official easy modes like Poké Catch and Raid Battle, plus simple house games for little ones and grandparents.",
    intro:
      "Not everyone needs the full rules. Tell us who's playing and we'll pick a game. Every game here uses cards you already have.",
    chips: ["Ages 3+", "2–4 players", "Cards you own"],
    ...STEP(4),
    fg: "var(--color-ink)",
    hero: ["sv03.5-001", "sv03.5-004", "sv03.5-007"],
    picker: true,
    activities: [
      {
        name: "Poké Catch",
        ages: "Pre-readers up",
        time: "Short",
        need: "Pokémon + Energy cards",
        official: true,
        steps: [
          "Make a stack of Pokémon (at least five per player, three or more types) and a stack of matching Energy.",
          "Give a Pokémon enough Energy to use its strongest move, and you catch it.",
          "First to catch three Pokémon of different types wins.",
        ],
        teaches: "Colour matching and counting symbols.",
      },
      {
        name: "Raid Battle",
        ages: "Mixed ages",
        time: "One sitting",
        need: "2 Pokémon each + printables",
        official: true,
        steps: [
          "Four players team up against one Boss Pokémon.",
          "Each brings two Pokémon cards. The Boss attacks from its own small deck.",
          "Use the printable materials or the Digital Raid Battle Assistant to run the Boss.",
        ],
        teaches: "Teamwork: everyone wins or loses together.",
      },
      {
        name: "Type Snap",
        ages: "3 and up",
        time: "5 min",
        need: "Any Pokémon cards",
        steps: ["Flip cards onto one pile in turn.", "Two of the same type in a row? Shout 'Snap!'", "First to shout wins the pile."],
        teaches: "Symbol matching.",
      },
      {
        name: "Evolution Memory",
        ages: "5 and up",
        time: "10 min",
        need: "6–10 evolution pairs",
        steps: ["Lay the pairs face down.", "Turn two over. A Basic and what it evolves into is a match.", "Most pairs wins."],
        teaches: "Memory and how evolution works.",
      },
      {
        name: "HP Showdown",
        ages: "4 and up",
        time: "5 min",
        need: "Any Pokémon cards",
        steps: ["Deal the pile face down.", "Flip together. Highest HP wins the cards.", "Most cards at the end wins."],
        teaches: "Comparing numbers.",
      },
      {
        name: "Damage Dash",
        ages: "6 and up",
        time: "10 min",
        need: "2 Pokémon + a dice",
        steps: ["Pick a Pokémon each and note its HP.", "Roll: each spot is 10 damage.", "First to zero is knocked out."],
        teaches: "Tens and subtraction.",
      },
    ],
    guides: ["family-games-with-pokemon-cards", "poke-catch-easy-pokemon-game-for-young-kids", "how-to-play-pokemon-cards-with-your-kid"],
    resources: [
      { label: "Poké Catch rules", href: "https://tcg.pokemon.com/en-us/pokecatch/", note: "The official one-page instructions." },
      { label: "Raid Battle kit", href: "https://tcg.pokemon.com/en-us/raid-battle/", note: "Printable materials and the Digital Raid Battle Assistant." },
      { label: "Official printables", href: "https://www.pokemon.com/us/printable-activities/", note: "For a rainy afternoon." },
    ],
  },

  {
    slug: "pokemon-league-night",
    word: "Saturday fun",
    title: "Your first Pokémon League night",
    seoTitle: "First Pokémon League night: are they ready, and what to bring",
    description:
      "A readiness check, a packing list you can tick off, and what actually happens at a Pokémon League night at a local card shop.",
    intro:
      "A League is a friendly play night at a local card shop, usually with no entry fee or a small cost. Tick through the check below and you'll both walk in ready.",
    chips: ["Ages 6+", "No entry fee or a few dollars", "Local card shop"],
    ...STEP(1),
    fg: "var(--color-ink)",
    hero: ["sv08-057"],
    checklist: {
      title: "Ready for League? Tick what's true",
      items: [
        "They can play a whole game with you, start to finish",
        "They can set up alone: seven cards, a Basic in front, six Prizes",
        "Their deck is exactly 60 cards",
        "The deck is in sleeves, in a deck box",
        "Damage counters or a dice, and a coin",
        "A Play! Pokémon player ID, if you'll play tournaments",
        "Valuable cards stay at home",
        "A drink and a snack",
      ],
    },
    activities: [
      {
        name: "Practise at home first",
        ages: "6 and up",
        time: "A week",
        need: "Their deck",
        steps: [
          "Play three full games with their League deck.",
          "Let them set up and shuffle on their own.",
          "Practise saying 'good game' and shaking hands, win or lose.",
        ],
      },
      {
        name: "The trading rule",
        ages: "Any",
        time: "1 minute",
        need: "A conversation",
        steps: [
          "Agree before you go: no trades at the shop without checking with you first.",
          "Bring a few spare duplicates if they want to swap.",
          "Keep anything special at home.",
        ],
      },
    ],
    guides: ["what-happens-at-a-pokemon-league", "how-to-set-up-a-pokemon-card-game", "should-my-kid-take-pokemon-cards-to-school"],
    videos: ["setup", "winning"],
    resources: [
      { label: "Play! Pokémon", href: "https://play.pokemon.com/en-us/", note: "The official organised play programme." },
      { label: "Play! Pokémon for parents", href: "https://play.pokemon.com/en-us/parents/", note: "The official parents' guide to events." },
      {
        label: "Prerelease tournaments",
        href: "https://www.pokemon.com/us/play-pokemon/pokemon-events/pre-release-tournaments/",
        note: "Play with new cards before release; cards are provided.",
      },
    ],
  },
];

export function getHub(slug: string): Hub | undefined {
  return HUBS.find((h) => h.slug === slug);
}
