---
name: Deck60
description: Budget Pokémon TCG deck planner, built as a lit singles case at the card shop.
colors:
  glass: "#f8f2ed"
  glass-deep: "#f1e4dc"
  shelf: "#fffaf7"
  ink: "#2b2d25"
  ink-soft: "#404337"
  ink-muted: "#565a49"
  trim: "#c6c6b6"
  trim-light: "#e2e2da"
  trim-dark: "#89896c"
  rule: "#d4d4c8"
  sticker: "#ff7e1b"
  sticker-deep: "#ffb378"
  sticker-soft: "#ffedde"
  owned: "#a8ac9a"
  owned-deep: "#8b9178"
  owned-soft: "#e2e2da"
  bronze: "#b97550"
  bronze-soft: "#ebd7cc"
  danger: "#9F2A1C"
  danger-soft: "#F6E1DA"
  type-grass: "#4F8F33"
  type-fire: "#D04A24"
  type-water: "#2D74B3"
  type-lightning: "#D9A80F"
  type-psychic: "#8E4FAE"
  type-fighting: "#A05A26"
  type-darkness: "#2C363C"
  type-metal: "#7D8A90"
  type-dragon: "#8A7323"
  type-colorless: "#A7A196"
  type-fairy: "#C9578C"
  type-item: "#3A6A99"
  type-supporter: "#B8611F"
  type-stadium: "#467F54"
  type-tool: "#6F5596"
  type-energy: "#56636E"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 8vw, 5rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 76"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 76"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.015em"
    fontVariation: "\"wdth\" 76"
  title-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.15
    fontVariation: "\"wdth\" 72"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  body-lg:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.2
    fontVariation: "\"wdth\" 86"
  price:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1
    fontFeature: "\"tnum\", \"lnum\""
    fontVariation: "\"wdth\" 72"
  tag:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
    fontVariation: "\"wdth\" 72"
rounded:
  tag: "2px"
  slip: "6px"
  toploader: "8px"
  control: "10px"
  case: "14px"
  sticker: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
components:
  button-primary:
    backgroundColor: "{colors.sticker}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.sticker-deep}"
    textColor: "{colors.ink}"
  button-quiet:
    backgroundColor: "{colors.shelf}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-quiet-hover:
    backgroundColor: "{colors.glass}"
  field:
    backgroundColor: "{colors.shelf}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "48px"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.shelf}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "44px"
  sticker-buy:
    backgroundColor: "{colors.sticker}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticker}"
    size: "50px"
  sticker-owned:
    backgroundColor: "{colors.owned}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sticker}"
    size: "40px"
  sticker-off:
    backgroundColor: "{colors.trim-light}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.sticker}"
    size: "50px"
  tag-plain:
    backgroundColor: "{colors.shelf}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.tag}"
    padding: "4px 10px 4px 20px"
    height: "28px"
  tag-alert:
    backgroundColor: "{colors.sticker-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.tag}"
  tag-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.shelf}"
    typography: "{typography.tag}"
    rounded: "{rounded.tag}"
  tag-owned:
    backgroundColor: "{colors.owned}"
    textColor: "{colors.ink}"
    typography: "{typography.tag}"
    rounded: "{rounded.tag}"
  case:
    backgroundColor: "{colors.glass-deep}"
    rounded: "{rounded.case}"
  panel:
    backgroundColor: "{colors.shelf}"
    rounded: "{rounded.case}"
    padding: "20px"
  slip-toploader:
    backgroundColor: "{colors.shelf}"
    rounded: "{rounded.toploader}"
    padding: "5px"
    width: "116px"
---

# Design System: Deck60

## Overview

**Creative North Star: "The Card Shop Case"**

Every surface is a lit singles case on a card-shop counter. The page is the warm desert-sand counter under shop light; content sits behind glass in aluminium-framed cases with a fluorescent wash across the top; each card is a real scan (or a printed slip) held in a clear toploader; prices are round orange dot stickers stuck on at a slight angle; status lives on square-cornered shelf-talker tags clipped to the shelf. The budget is the shopkeeper's hand: drag it and cards that fit lift off the shelf, the rest stay behind the glass.

The world is light only. It was chosen from the use scene: a player on a phone at home or at a lit card-shop counter, deciding what to buy next. Density is medium and list-driven; one condensed Archivo family carries everything from the headline to the sticker price, with width (not a second typeface) doing the work of hierarchy. Colour is spent sparingly: olive ink and sand ground carry the page, orange means a price or a decision to buy, sage means owned or just changed.

The world refuses the dark, neon gamer deckbuilder and the white spreadsheet table. It is a physical shop, not a dashboard.

**Key Characteristics:**
- Warm, user-pinned palette: light bronze, desert sand, powder petal, ash grey, dry sage, dusty olive.
- One family (Archivo) with a variable width axis; condensed for headlines, prices and tags.
- Real TCGdex card scans inside toploader slips, with a typographic slip as the fallback.
- Orange dot stickers for prices and actions only; sage for owned and changed.
- Soft, warm-olive ambient shadows; cases are lit, not lifted.
- Light theme only.

## Colors

A warm, low-chroma shop palette with one loud orange.

### Primary
- **Price Sticker Orange** (powder petal 300): the dot price sticker, the primary button, the budget rail fill and thumb, the 2px underline on in-text links, and the "your budget ends here" rule in the buy list. Always with olive ink text on it, never white.
- **Sticker Peach** (`sticker-deep`, powder petal 400): hover state of the primary button and the text caret colour.
- **Sticker Blush** (`sticker-soft`): background of the alert shelf-talker ("Rotating soon", "Your $X ends here").

### Secondary
- **Owned Sage** (`owned`, dusty olive 700): owned stickers, full-count chips in the planner, the owned shelf-talker, text selection.
- **Deep Sage** (`owned-deep`): the owned-progress bar fill.
- **Lit Row Sage** (`owned-soft`): background of a row that changed with the last budget move, until the player looks at it; also part-owned count chips.

### Tertiary
- **Light Bronze** (`bronze`) and **Bronze Wash** (`bronze-soft`): brand bands only. The wash fills the deck tab strip at the top of the live case. Bronze is not used for actions or status.

### Neutral
- **Counter Sand** (`glass`): the page ground, sticky header and planner bottom bar (with backdrop blur), and the theme-color.
- **Case Sand** (`glass-deep`): the case interior under its top light wash, the footer, shelf headings, the over-budget section.
- **Toploader Petal** (`shelf`): raised panels, inputs, quiet buttons, dropdowns, the typographic slip face.
- **Olive Ink** (`ink`): text, focus outlines, selected tabs, the ink shelf-talker.
- **Soft Olive** (`ink-soft`): body copy and secondary text.
- **Muted Olive** (`ink-muted`): metadata, placeholders, rank numbers, fine print.
- **Ash Trim** (`trim`), **Ash Light** (`trim-light`), **Sage Trim** (`trim-dark`): case borders, the aluminium shelf lip gradient, control borders, the "off" sticker.
- **Rule** (`rule`): list dividers between rows.
- **Danger Brick** (`danger`) on **Danger Wash** (`danger-soft`): errors only.

### Type Bands
Muted print colours keyed to Pokémon types and trainer kinds (`type-*`). They appear only as the 7px band across the top of a typographic slip and as the 6px bar beside a planner tick row. They are data, never decoration.

### Named Rules
**The One Sticker Rule.** Orange means a price or a decision to buy. It is never a background wash, never a heading colour, never a decorative accent.

**The Sage Means Mine Rule.** Sage marks what the player owns or what just changed. It never marks an action.

**The Pinned Palette Rule.** New colours come from the six pinned scales in `packages/tokens`. Add a role, not a new hex.

## Typography

**Display Font:** Archivo (variable, width axis 62–125), with ui-sans-serif, system-ui fallback
**Body Font:** Archivo at normal width
**Label/Mono Font:** Archivo condensed with tabular lining numerals for prices and counts

**Character:** A single grotesque used the way a shop prints its own signage: condensed and heavy for headlines, prices and tags; normal width for reading. Hierarchy comes from width and weight, not from a second family.

### Hierarchy
- **Display** (800, clamp 2.75–5rem, line-height 1.04, width 76): the one page headline.
- **Headline** (800, clamp 2–2.75rem): section heads on home, tool and deck pages.
- **Title** (800, 1.75rem): panel heads and guide h2.
- **Title Small** (800, 1.375rem, width 72): deck names in lists, guide titles, sticky planner group heads; shelf heads in the buy list run at 1.25rem.
- **Body** (400, 1rem, line-height 1.55): everything read; guides run 1.0625rem at 68ch max.
- **Body Large** (400, 1.125rem): the hero lede.
- **Label** (700, 0.9375rem, width 86): buttons, field labels, tabs, nav.
- **Price** (800, width 72, tabular): budget output (1.5–1.75rem), sticker prices (30% of sticker diameter).
- **Tag** (700, 0.75rem, uppercase, 0.06em, width 72): shelf-talkers only.

### Named Rules
**The Width Not Weight Rule.** Reach for the width axis before adding a size step: condensed for things a shop prints (prices, tags, deck names), semi for controls, normal for reading.

**The Tabular Price Rule.** Every price, count and rank uses tabular lining numerals so columns of money line up.

## Layout

Mobile-first, phone width at the counter. Content sits in a 72rem (`max-w-6xl`) container with 16px side gutters (24px from 640px). Reading and operating surfaces narrow further: the planner and tool pages to 48rem, guide prose to 68ch.

The home hero is a 12-column grid from 768px: headline, lede and actions in five columns on the left, the live case in seven on the right. On a phone it stacks: headline, case, buttons, then the legality search. Sections are separated by 80px; inner rhythm runs on the 4px space scale (12, 16, 20, 24 most used).

The planner is a single column with a sticky step bar at top (under the 64px sticky header) and a sticky bottom bar holding the compact budget rail, so the budget is always in reach of the thumb. Lists, not tables: rows are a three-column grid (slip, text, sticker or count) with 1px rule dividers. Every interactive target is at least 44px; primary controls are 48px.

## Elevation & Depth

Depth is physical and warm. Shadows are always tinted with olive ink (rgb 43 45 37), never neutral black, and they are soft and ambient: a hairline contact shadow plus a long, negatively spread fall-off. Cases are not lifted; they are lit, with a white inset top highlight and a white-to-clear gradient across their first 72px, like a fluorescent tube behind the glass. Shelves get a brushed-aluminium lip (trim-light to trim-dark gradient) with its own short drop shadow.

### Shadow Vocabulary
- **Slip** (`0 1px 2px rgba(43,45,37,0.10), 0 8px 18px -10px rgba(43,45,37,0.35)`): a toploader resting on the shelf.
- **Lifted** (`0 2px 4px rgba(43,45,37,0.12), 0 16px 28px -14px rgba(43,45,37,0.45)`): a slip the budget reaches (with a 4px rise), dropdowns, the mobile menu, search results.
- **Sticker** (`0 1px 1px rgba(43,45,37,0.18), 0 3px 6px -2px rgba(43,45,37,0.25)`): dot stickers, the primary button, the rail thumb, the wordmark dot.
- **Case** (`inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 0 rgba(43,45,37,0.06)`): the lit case frame.

### Named Rules
**The Lit Not Lifted Rule.** Containers are lit from inside (inset highlight, top wash), not floated with big drop shadows. Only objects that move off the shelf, and overlays, get the lifted shadow.

## Shapes

Shapes follow the objects they stand for. Toploaders are 63:88 card ratio with 8px corners, a 5px clear margin and a small thumb notch at the top; the card inside rounds at 4px. Controls round at 10px; cases and panels at 14px. Stickers are perfect circles set at a small tilt (between about -8 and +5 degrees), and price pills in lists take a -4 degree tilt. Shelf-talker tags are the one square shape (2px corners) with a punched hole on the left. Borders are 1px trim; the strongest line in the system is the 2px ink rule over guide entries and sticky planner group heads.

## Components

### Buttons
Tactile shop hardware: big, warm, and pressed rather than glowing.
- **Shape:** gently rounded (10px), 48px tall, 20px side padding.
- **Primary:** sticker orange with olive ink text in semi-condensed 700, sticker shadow. Labels name the action ("Plan a deck", "Open the planner") with a stroked arrow.
- **Hover / Focus / Active:** hover moves to sticker peach over 160ms on the case ease; press nudges down 1px; focus is a 2px olive ink outline offset 2px; disabled drops to 50% opacity.
- **Quiet:** toploader petal with a 1px sage trim border; hover drops to counter sand.
- **Text link action:** bold ink text with a 2px orange underline and an arrow, at least 44px tall.

### Price Stickers
- **Style:** round dot, condensed 800 tabular numerals, olive ink text, sticker shadow, slight rotation.
- **Tones:** orange "buy" for a price the budget reaches; sage "owned" with a check for cards already owned; ash "off" with muted text for a price behind the glass. Tone changes animate over 300ms.

### Shelf-talker Tags
- **Style:** square-cornered (2px) printed tag, 1px border, punched hole on the left, condensed uppercase 12px.
- **Tones:** plain (petal, "Legal"), alert (blush with peach border, "Rotating soon", budget line), ink ("Not legal"), owned (sage, "Now in budget", "Moved out").
- Tags carry status and verdicts; stickers stay reserved for prices.

### Cases / Containers
- **Corner Style:** 14px.
- **Background:** case sand with a white top wash over the first 72px; plain panels use toploader petal.
- **Shadow Strategy:** the case shadow (inset highlight). See Elevation & Depth.
- **Border:** 1px ash trim.
- **Internal Padding:** 16–24px; shelf heads inside cases sit on case sand above an aluminium lip.

### Card Slip (signature)
A card in a toploader. When TCGdex has a scan, the real card image fills the toploader (low-res webp at small sizes, high-res at large), loaded lazily. When it does not, a typographic slip prints what a player reads at a glance: a type band, stage and HP, the name in condensed 800, up to three attacks with damage, and the set code. Sizes run 64px (planner rows), 92px, 116px and 148px. States: resting (slip shadow), in budget (rises 4px with lifted shadow), over budget (50% opacity, 40% saturation), rotated or not legal (grayscale, with an ink "Rotated" tag). The card art belongs to The Pokémon Company; it is shown for fan use under the site's fan-made disclaimer.

### Inputs / Fields
- **Style:** 48px, toploader petal, 1px sage trim border, 10px corners; the search field carries a stroked search icon and 17px text.
- **Focus:** 2px olive ink outline, 1px offset.
- **Results:** a petal dropdown at 14px corners with the lifted shadow; each 48px row pairs the card name with a legality tag; the active row is counter sand.
- **Error:** brick text below the field in plain language.

### Budget Rail (signature)
A real range input styled as a brushed aluminium rail: a 10px pill track with an ash gradient and a sage trim border, orange fill up to the budget, and a 30px orange sticker thumb with a petal ring. The amount reads beside it in condensed 800 tabular numerals. A compact one-line version (label, rail, amount) sits in the planner's sticky bottom bar. Dragging it reranks the buy list in place: rows slide to their new position (420ms, case ease) and rows that crossed the budget line light sage until the player hovers or focuses them.

### Navigation
- **Header:** sticky, 64px, counter sand at 90% with backdrop blur and a trim bottom border. The wordmark is a tilted orange dot sticker with an ink ring beside the condensed name.
- **Desktop links:** semi-condensed 600, soft olive; hover fills case sand and turns ink.
- **Mobile:** an orange "Plan a deck" button plus a 44px menu button opening a petal panel with the lifted shadow.
- **Deck tabs:** a bronze-wash strip of 44px tabs; the selected tab is solid olive ink with petal text.
- **Footer:** case sand, with the fan-made disclaimer and the named data sources.

### Icons
One stroke family: 24px grid drawn at 20px, 1.75px stroke, round caps and joins, currentColor.

## Do's and Don'ts

### Do:
- **Do** use sticker orange only for prices, the primary action, the budget rail and link underlines, always with olive ink text.
- **Do** show real TCGdex card scans inside toploader slips, fall back to the typographic slip when no image exists, and keep the fan-made disclaimer ("Fan-made tool. Not affiliated with The Pokémon Company or Nintendo.") on every page.
- **Do** print rotated or illegal cards in grayscale with an ink "Rotated" tag.
- **Do** tint every shadow with olive ink (rgb 43 45 37) and keep cases lit with the inset highlight and top wash.
- **Do** use tabular numerals for every price, count and rank.
- **Do** keep touch targets at 44px or more and primary controls at 48px.
- **Do** take new colours from the six pinned palette scales in `packages/tokens`, which also feed the React Native app.

### Don't:
- **Don't** build a dark theme or a neon gamer deckbuilder look; the world is light only, chosen for the shop counter.
- **Don't** present buy lists as a white spreadsheet table; use rows on shelves inside cases.
- **Don't** put white text on sticker orange or sage.
- **Don't** use orange for status; status goes on shelf-talker tags.
- **Don't** use neutral black or grey shadows, or large drop shadows on containers.
- **Don't** add a second typeface; vary Archivo's width and weight instead.
- **Don't** use type band colours outside slips and tick rows.
