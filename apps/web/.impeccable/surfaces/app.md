---
version: 1
slug: "app"
primary_target: "app"
related_targets: []
---

Scope: Deck60 web app phase 1 (home, planner, card/deck/rotation tool pages, guides). Visitor mode: Operate (planner, tools); guides are Read inside the same world.

Audience/job: returning and budget players on a phone deciding what to buy next for one deck. Action: pick deck, tick owned, set budget, copy the ranked list. Proof: the live case itself, on real data (TCGdex cards and prices, Limitless online top-16 decklists), with sources named in the footer and on /about.

## Direction contract

THESIS: The planner is a lit singles case at the card shop: missing cards wait behind glass with sticker prices and the budget decides what comes out. Refuses the dark-gamer/neon deckbuilder and the white spreadsheet table.

OWN-WORLD: User-pinned warm palette translated onto the case: desert-sand counter ground (#f8f2ed), dusty-olive ink (#2b2d25), powder-petal toploader interiors (#fffaf7) with ash-grey/dry-sage trim, light-bronze brand bands, vivid orange dot price stickers (#ff7e1b = buy/action), sage-olive (#a8ac9a) = owned/changed, shelf-talker tags in condensed Archivo. Cards are real card scans from TCGdex inside toploaders (user request, 2026-11-26; art © The Pokémon Company, credited in the footer), with a typographic slip fallback. Rotated cards print grayscale.

STORY: Visitor sees what fits their money, believes the ranking because every row says why, copies the list.

FIRST VIEWPORT: Phone: condensed headline top-left; a live three-slip case below with a draggable budget rule; orange "Plan a deck" button under it; legality quick-check field after. Desktop: headline 5 cols left, live case 7 cols right.

FORM: Card Shop Case, position 4 of 7 on the ordered list, seed: unverified (the roll ran on launcher v4.3.1, which printed a short key, not a seed reference; provenance cannot be checked). Raises: in-place rerank with changed rows lit until seen (gate board); one budget slider drives the case (type specimen); grayscale rotated cards (character catalog); guide words in long list heads (lexicon). Signature interaction: dragging the budget rule relights the case and reranks rows in place.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Unresolved: commercial-use terms for Limitless decklists and TCGdex price data, email provider, final brand name.
