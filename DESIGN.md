# Design System: DeckSprout

<!-- impeccable:design-schema 1 -->

## Overview

**"Warm Binder"** — a binder open on a kitchen table. Linen page, soft card slips, gold foil on
the keepers, a sage tick on what is safe to trade, coral only when something needs stopping.

The design problem is that two users with opposite needs share one device. A parent wants calm,
legible, grown-up. A six-year-old wants bright, chunky and rewarding. An eleven-year-old wants
neither: they want density and real information, and they will leave for an adult tool if they
do not get it.

The resolution is **one palette, four densities**: a restrained Parent View, and three Kid Mode
tiers that scale capability as well as scale. Both draw the same five hues. Nothing is
re-skinned; the *intensity* and the *information density* change.

## Colors

### Primary

`honey_bronze` — the single accent. Action, the Vault, gold foil, reward.
`#f2a11f` (400) for actions · `#f6bd60` (500) for the Vault and foil · `#c27c0b` (300) pressed
and for warning text · `#fbe4bf` (800) tinted · `#fdf2df` (900) palest.

### Secondary

`muted_teal` — trust, "safe", "fair", and the **entire ink ramp**. Text is never pure black.
`#192220` (100) ink · `#324440` (200) ink-soft · `#4b665f` (300) ink-muted · `#84a59d` (500)
safe fill · `#b5c8c4` (700) rule-strong · `#cedbd7` (800) hairline · `#e6edeb` (900) cool sunk.

### Tertiary

`light_coral` — flag, stop, fake, lopsided trade. `#f28482` (500) fill · `#87100e` (200) text ·
`#fce6e6` (900) soft.
`cotton_rose` — Kid Mode ground and warmth only. `#f5cac3` (500) · `#fdf4f3` (900).

### Neutral

`linen` — the page. `#f7ede2` (500) ground · `#fdfbf9` (900) surface · `#fcf8f4` (800).
There is no grey in this system. Every neutral is warm linen or cool teal.

### Type Bands

Muted print tones, so ten can sit in one binder grid without the screen vibrating. Swapped per
game — Lorcana inks drop into the same slots.

Grass `#4F8F33` · Fire `#D04A24` · Water `#2D74B3` · Lightning `#D9A80F` · Psychic `#8E4FAE` ·
Fighting `#A05A26` · Darkness `#2C363C` · Metal `#6E7B8B` · Dragon `#7A6A2F` ·
Colorless `#9A9486`

### Named Rules

1. **Colour encodes data; it never decorates a container.** This is the system's first law. A
   chart segment, a type band, a vault rim and a verdict chip are data. A tinted panel
   background is decoration, and on Parent View it is banned.
2. **Parent View is linen and ink, with exactly one honey element per screen** — the primary
   action. A semantic state on a parent surface appears as text, a 10px dot, a hairline border,
   or a chart segment; never as a filled panel. Four tinted cards stacked down a screen is the
   failure mode this rule exists to prevent.
3. **Kid Mode spends colour freely**, because a six-year-old navigates by colour before words.
   Tier Pro pulls back toward Parent View as the child grows.
4. **The mid-tones are fills that carry dark ink.** Honey, coral, rose and teal never carry
   white text and never appear as body text on the light ground.
5. **The vault rim is the only decorative glow in the system** — 2px honey stroke plus a soft
   gold bloom, on Vault cards and reward moments. That exclusivity is what makes it read as foil.
6. **Never colour alone.** Every state carries an icon and a word. The core users are
   overwhelmingly boys aged 7–11, and roughly 1 in 12 has a colour-vision deficiency.
7. **A chart belongs on the screen that is about the chart.** Elsewhere, state the finding in
   a sentence and link to it. A summary slot gets prose and one number, never a legend.
8. **Count the hues on the finished screen.** Parent View allows **four**: ink, linen, one honey
   accent, and at most one semantic hue — plus type bands, which belong to the cards. If a
   screen needs a legend to be read, it has too many.
9. **No dark theme in Kid Mode.** Dark UI is the visual signature of the adult market-trackers
   this product is differentiated against, and it reads as "serious money" to a parent looking
   over a shoulder. Parent-only dark mode is a later nicety.

## Typography

**Fraunces** (variable, low `SOFT`, slight `WONK`) — parent display, page titles, the digest
sentence. A soft serif reads warm and human rather than fintech-cold, and it is the strongest
single signal that this is not another scanner app.
**Instrument Sans** — all UI, body, labels, tables, both modes. Real tabular figures for money,
HP and quantities.
**Baloo 2** — Kid Mode display, HP and reward text, at tiers Guided and Explorer only.

### Hierarchy

```
display-xl   clamp(2.5rem, 5vw, 4rem)      Fraunces 600    marketing hero only
display      clamp(1.75rem, 3.2vw, 2.5rem) Fraunces 600    page titles
title        1.5rem / 1.2                  Fraunces 600    section and card titles
heading      1.125rem / 1.3                Instrument 600
body         1rem / 1.55                   Instrument 400   measure 65–75ch
body-sm      0.875rem / 1.5                Instrument 400
label        0.8125rem / 1.2  +0.02em       Instrument 600
numeral      tabular-nums                  Instrument 600   money, HP, counts — always tabular

kid-display  Baloo 2 800 · 40px Guided · 30px Explorer · (Pro uses Instrument 600 22px)
kid-body     Instrument 500 · 18px Guided · 16px Explorer · 15px Pro
```

### Named Rules

1. **No eyebrow or kicker above a heading.** The heading carries its own weight.
2. Money and counts are always tabular and right-aligned in a column.
3. A child never sees a price without a word saying what it means — and below tier Pro, never
   sees one at all.
4. Card rules text is revealed in stages matching the child's Sprout Path stage: below Stage 4
   only the numeric damage, because ignoring all attack text until "Beyond Stage 2" is The
   Pokémon Company's own published pedagogy.
5. Headings get `text-wrap: balance`; display type never exceeds 6rem; tracking floor −0.04em.

## Layout

**The frame never moves.** Screens differ in content, never in structure.

```
Nav       Home · Chat · Kids · Budget · More   (Chat is the Coach and Ask in one surface)
Regions   HEADER 56 (mobile) / 64 (desktop) · CONTENT scrolls · NAV 72 + safe-area (mobile only)
          Desktop replaces NAV with a 264px sidebar.
          Kid Mode: HEADER 72 · no nav (home tiles are the navigation)
Grid      12 columns · 24px gutter · content max 1120 · marketing max 1200
Margins   16 (phone) · 24 (tablet) · 32 (desktop)
Spacing   4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96     Kid: ×1.25 Explorer, ×1.5 Guided
Rhythm    section gap 32 mobile / 48 desktop · section title→body 16 · list gap 12 · card pad 16
Targets   44px parent · 44 Pro · 56 Explorer · 72 Guided · never within 8px of another target
```

**The margin rule, which does most of the work:** components carry **no outer margin, ever**.
A component owns its padding and nothing else; all space between things is the holding layout's
`gap`. This removes the whole class of collapsing- and double-margin bugs and keeps a screen's
rhythm readable in one place.

Six primitives everything composes from: `Screen` · `Section` · `Stack(gap)` · `Row(gap,wrap)` ·
`Grid(cols,gap)` · `CardSlot`. A layout the primitives cannot express means the layout is wrong.

### Breakpoints are use scenes, not device classes

| Width | Scene | What it is for |
| --- | --- | --- |
| **390–430** iPhone | In the moment: a shop counter, the school gate. One hand, 30 seconds, bright light. | Scan · trade check · fake check · budget glance · digest |
| **834–1024** iPad | At the table, propped between two people, both looking. Longer sessions. | Kid Mode play station · lessons · family games · deck building |
| **1280–1440** Desktop | At a desk. The admin and reading session. | Collection management · the month's budget · library · settings · exports |

A surface is designed for the scene it is actually used in, not for all three equally. The
collection manager is a desktop surface that survives a phone; the scanner is a phone surface
that expands onto a tablet.

## Elevation & Depth

### Shadow Vocabulary

```
--lift-1     0 1px 2px rgba(25,34,32,.06), 0 2px 8px rgba(25,34,32,.05)
--lift-2     0 2px 4px rgba(25,34,32,.07), 0 8px 24px rgba(25,34,32,.07)
--lift-gold  0 0 0 2px var(--vault), 0 6px 20px rgba(246,189,96,.35)
--key-edge   0 6px 0 var(--honey-300), 0 9px 16px rgba(25,34,32,.14)   /* Kid tiers only */
```

### Named Rules

1. Shadows are warm and teal-tinted. Never neutral grey, never black.
2. At most two elevation levels on a screen.
3. `--key-edge` is the chunky pressable key for Kid Mode tiles and primary buttons — a physical
   object derived from the same world as the binder and the card slip, not a decorative offset
   shadow. It pairs the solid base edge with a real blurred shadow, and it appears nowhere in
   Parent View or tier Pro.
4. The gold bloom is reserved: Vault cards and reward moments only.

## Shapes

```
radius   sm 8 · md 12 · lg 16 · xl 20 · 2xl 28 · pill 999
         Parent 12–16 · Pro 14 · Explorer 20 · Guided 28
card     aspect-ratio: 5/7  (exact, from 2.5 × 3.5in) · border-radius: 5.5% (a true 3.5mm
         corner on a 63mm card, so it stays right at every size)
```

## Components

### The card slip — the atom

Five sizes of one box: `xs 56` (trade lines, digest chips) · `sm 96` (binder on phone, deck
buckets) · `md 160` (binder on desktop, wishlist) · `lg 280` (the reveal, fake-card comparison) ·
`hero` (lesson pages, card anatomy).

Anatomy, which teaches the real card while using it: **name bar** (name left, stat chip right) ·
**art window** (the child's own scan photo first, catalogue art hot-linked second) · **info
strip** (set · collector number, energy pips) · **type band**, a 4–6px stripe on the slip's left
edge in the card's type colour. The type band is card trade dress derived from the physical
object, and it is the only place a card's accent colour appears — it exists so a binder reads as
colour-sorted at a glance. It is never applied to a non-card container.

States: **Vault** (gold rim + bloom) · **Trade Binder** (sage tick) · **Bulk** (flat, cool,
stacked by count) · **Empty slot** (dashed card-shaped outline) · **Card back** (our own
pattern — binder rings, a sprout, a foil arc — for loading and face-down) · **Holo sheen** (an
angular gradient following the pointer on web and device tilt on iOS, never on a common).

### Derived components

- **Binder page** — a 3×3 grid of slots with visible ring holes down the left margin. The object
  the parent is holding in their other hand.
- **Empty slot** — missing deck cards, incomplete evolution lines and set gaps render as
  *shape*, so "51 of 60" is also nine visible holes. Progress without a percentage.
- **Balance beam** (Fair Trade Scale) — card pans on a beam that tilts proportionally to the
  value gap. Must read correctly to a seven-year-old with every word removed.
- **Budget rail** — the month as a track segmented by spend kind, with the allowance notch and a
  second thinner bar beneath showing value actually pulled from packs. The gap between the two
  bars is the product's whole argument, so the component exists to make it impossible to miss.
- **Digest note** — the one sentence that matters, in Fraunces, on plain surface with a hairline.
- **Check step** — one fake-card check per screen: genuine reference beside the parent's photo,
  the single thing to look at, a plain-language why, three answers, a running tally.
- **Deck bucket** — labelled slots: 1 star · its line · helpers · trainers · energy.
- **Key tile** — the Kid Mode home tile. `--key-edge`, one icon, one word, tier-scaled.
- **PIN pad** — the parental gate. Deliberately plain, cool and adult: a door, not a game.
- **Reveal** — the scan payoff and the one hero animation in the product.
- **Chat message** — a thread row that renders one of the assistant's components (`card`,
  `deck`, `trade.verdict`, `budget`, `reading`, `game`, `lesson`, `match`, `compare`). The
  component is the citation, so a message never needs a footnote.
- **Handicap dial** — the Even Match notch ladder: which constraints the parent is playing
  under, shown openly to the child from Explorer up.
- **Card Trainer step** — one card, its real printed text, the plain-English version, what it
  is for, and three taps.

## Modes

### Parent View

Linen ground, teal ink, hairline rules, one honey action. Fraunces for titles, Instrument for
everything else. 150–200ms ease-out motion, minimal. Sound off by default. At most 5 blocks per
screen, 1 primary action, 3 type sizes, 2 elevations, 1 accent.

### Kid Mode — three tiers

The tier **defaults from the child's Sprout Path stage** and the parent can override it per
child in Settings. It changes capability, not just scale, because an eleven-year-old leaves for
an adult tool if the interface treats them like a six-year-old.

| | **Guided** | **Explorer** | **Pro** |
| --- | --- | --- | --- |
| Defaults from stage | 0–1 | 2–3 | 4 |
| Typical age | 5–7 | 8–9 | 10–12 |
| Ground | rose + honey radial | rose, flat | linen |
| Home | 2 key tiles + 1 strip | 4 key tiles + strip | toolbar + list/grid |
| Touch target floor | 72px | 56px | 44px |
| Display face | Baloo 2 800 @ 40 | Baloo 2 700 @ 30 | Instrument 600 @ 22 |
| Space scale | ×1.5 | ×1.25 | ×1.0 |
| Radius | 28 | 20 | 14 |
| Numbers shown | HP only | HP · counts · set % | HP · counts · deck ratios · legality |
| Card text | damage number only | damage + simplified effect | full text, plain-English toggle |
| Prices | never | never | only if the parent enables it |
| Reveal | sparkles + fanfare, 600ms | sparkles, 420ms | sheen only, sound off |
| Surfaces | Scan · Binder | + Decks · Play · Trade check | + search & filter · deck ratios · trade history · wishlist editing |

Every tier: no typing, no outbound links, no open AI input, PIN to leave, and no third-party
analytics while Kid Mode is active.

## Motion, sound and haptics

Named events in `packages/feedback`, declared once so web and native are the same product. A
screen never writes an animation inline; it emits `feedback.emit('card.reveal.rare')`.

`card.flip` · `card.reveal.common|rare|ultra` · `vault.lock` · `binder.place` ·
`trade.verdict.fair|uneven` · `stage.complete` · `pin.key`

Web uses the Web Animations API, `Audio` with a preloaded sprite, and the Vibration API where
present; native uses Reanimated, `expo-av` and `expo-haptics`. Clips under 300ms, mixed quiet.
Sounds are paper, a latch, a soft chime — never arcade coins, and **never a sound that rewards
spending money**. Sound on by default in Kid Mode, off in Parent View, iOS silent switch
respected. Sparkles are earned: rare and above only. `prefers-reduced-motion` and iOS Reduce
Motion drop motion and particles while every state still reads as a static frame.

**One authored moment:** the reveal. Everything else is quiet.

## Do's and Don'ts

### Do:

- Use real card data everywhere, including in mockups — real names, sets, collector numbers, HP
  and prices from the synced catalogue.
- Theme the surfaces you did not draw: selection, caret, scrollbars, focus rings, underline
  offset, tabular numerals.
- Let the type band and the 5:7 slip do the identity work. The product looks like the object
  it is about.
- Show the child's own scan photo in preference to catalogue art.
- Design each surface for the scene it is used in, then make it survive the other two widths.
- Put every semantic state in an icon and a word as well as a colour.

### Don't:

- **No eyebrow or kicker above a heading.** Hard ban.
- **No tinted panel backgrounds on Parent View.** Colour encodes data only.
- **No same-size icon-plus-heading-plus-text cards as a page's structure.** Vary hierarchy, or
  use a list with real information in it.
- No portfolio value, price charts, or "your collection is up 4%" — anywhere, for anyone.
- No price, ever, on a Guided or Explorer surface.
- **No open text input for anyone under 13.** Tap-to-ask carries a card id and a question id.
- No chart, bar or legend in a summary slot. One sentence and one number.
- No streaks, badge counts, urgency, or "you haven't opened this in 5 days".
- No grey. Neutrals are warm linen or cool teal.
- No white text on honey, coral, rose or teal.
- No gradient text, no glass-as-decoration, no emoji standing in for icons.
- No Pokémon art, logos or trade dress in marketing, ads or App Store screenshots.
- No `--key-edge` outside Kid Mode tiers Guided and Explorer.

## The app on the site (2026-11-28)

The site now leads with the free DeckSprout app, and borrows the app's own design language:

- **One call to action: get the free app.** The header button, every page's closing panel (`AppDownload`) and the heroes use `StoreButtons` / `GetAppButton` (components/site/AppCta.tsx). There is no free-guide popup any more. Until store links are set (`NEXT_PUBLIC_APP_STORE_URL`, `NEXT_PUBLIC_PLAY_STORE_URL`), the buttons say "Coming soon" and lead to `/app#download`, where the launch list (JoinFlow) waits.
- **Real screenshots only.** iPhone and iPad shots from the app live in `public/app/` (webp, status bar cropped on iPad) and sit in plain frames (`Phone`, `Tablet` in Device.tsx). No drawn mock-ups, no store or device brand marks.
- **Rooms and patterns from the app.** Sections take the app's room washes (`bg-room-explorer`, `bg-room-collector`, …) with the matching quiet pattern (`pattern-leaves`, `pattern-dots`, `pattern-stars`, `pattern-stars-night`), drawn in the room's deep tone at about 8% opacity. Kids' content uses Explorer green, parent content Collector blue, the closing panel the app's warm night (`bg-night-guided`).
- **Copy matches the app.** Children add cards only by scanning and sort them into binders; parents get the Parent hub (what they love, where to start, gift ideas, birthdays, prices, guides). Never describe browsing a catalogue or hearting cards in the kids' space.

## The brand kit and Sprout (2026-11-29)

The logo, the app icon and Sprout — the green mascot — come from the brand kit. The kit itself
(`brand-kit/DeckSprout_Brand_Kit_Final`, with the frame sequences beside it) is the source of
truth, is about 390 MB, and is **not** committed or deployed. `scripts/build-brand-assets.py`
cuts it down to what the site and the app actually load:

| Shipped | What |
| --- | --- |
| `public/brand/logo*.webp`, `wordmark*.webp`, `mascot.webp` | the marks |
| `public/brand/sprout/<pose>.webp` | 11 full-body poses, still |
| `public/brand/head/<mood>.webp` | 8 head stickers, still |
| `public/brand/card/` | the kit's four element cards and badges |
| `public/favicon.ico`, `apple-touch-icon.png`, `android-chrome-*`, `maskable-*`, `og.png` | icons and the share card |
| `lib/brand-art.json` | each file's trimmed pixel size |
| `../DeckSproutApp/assets/` | the same set for the app, plus the app icon, splash and Android foreground |

Re-run it after regenerating the kit: `python3 scripts/build-brand-assets.py` (needs Pillow).

**Rules**

- **Use `components/site/Brand.tsx`**, never a raw `<img>` at a brand file. It carries the alt
  text, the trimmed size (so nothing shifts as the art loads) and the dark variants.
- **No transparent margin is baked in**, so a width is the art's own width. Sprout is drawn
  small — about the size of a card beside the thing it reacts to — and never becomes a hero
  illustration surrounded by empty space.
- **Sprout and the heads share one canvas per family.** Each mood is measured on its own, the
  canvas is sized to hold the largest, and every mood is stood on it centred with its feet on
  the bottom edge. So one width always gives one height, the character never changes size
  between moods, and a position means the same thing whatever Sprout is doing. The canvas
  follows the character's ink rather than its alpha, so `celebrate`'s confetti does not define
  it; every mood fills 83–97% of the box. The body canvas is about 0.63 wide to 1 tall, the
  heads about 0.86. `lib/brand-art.json` records the canvas under `frame`; `Brand.tsx` reads it from
  there. The logos are trimmed to themselves, since they never swap for one another.
- **Sprout reacts to the page it is on.** `wave` welcomes, `excited` is a card scanned,
  `reading` is a guide, `thinking` is the hub working something out, `sad` is a 404 or nothing
  found, `celebrate` is the one moment that earns it (the list signup's thank-you).
- **Sprout is decorative.** The art is `aria-hidden` unless `labelled` is passed; the words
  beside it carry the meaning. Real card art stays the loudest thing on any screen.
- **The site uses stills only.** The kit also has a looping version of every pose, and the app
  bundles all of them, but one loop is roughly 400 KB — nothing on a device that downloaded it
  once, real money over a parent's mobile data for a decoration on a page. `build-brand-assets.py`
  therefore writes the animations to the app and only the stills here. Keep it that way: if a
  page ever needs movement, it should come from CSS on the still, not from a second asset.
- **Dark panels take the `-dark` lettering**, where "Deck" reads cream instead of forest green.
  The ink footer and the night download panel use it.
- Orange stays the action colour. The kit's own orange (`#F7891F`) and the site's sticker
  orange (`#FF7E1B`) are near-identical; the site keeps its token, the art keeps the kit's.

## The main nav (2026-11-29)

Three places and one button: **The path**, **Together**, **The app**, then "Get the family
app". The five topic hubs used to sit in the bar as five more links, which read as a list of
topics rather than a way around the site; they now live behind the "Together" menu
(`components/site/NavMenu.tsx`), which is what they all are. The menu is DeckSprout's own, not
a browser `<select>`: it opens on hover with a pointer and on click or Enter from the keyboard,
and closes on Escape, on a click outside, and on every route change. The phone sheet
(`MobileMenu`) shows the same links with "Together" and "Tools" as headings.
