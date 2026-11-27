"""Regenerate lib/cards.ts from TCGdex. Usage: python3 scripts/gen-cards.py lib/cards.ts <tcgdex-id> ...
Pass every id you want to keep; the file is rewritten whole."""
import json, urllib.request, sys
ids = sys.argv[2:]
out = []
for i in ids:
    d = json.load(urllib.request.urlopen(f"https://api.tcgdex.net/v2/en/cards/{i}"))
    tp = (d.get("pricing") or {}).get("tcgplayer") or {}
    prices = {k: v.get("marketPrice") for k, v in tp.items() if isinstance(v, dict) and v.get("marketPrice")}
    price = max(prices.values()) if prices else None
    if "normal" in prices: price = prices["normal"]
    elif "holofoil" in prices: price = prices["holofoil"]
    out.append(dict(id=d["id"], name=d["name"], set=d["set"]["name"], number=f'{d["localId"]}/{d["set"]["cardCount"]["official"]}',
        hp=d.get("hp"), type=(d.get("types") or ["Colorless"])[0].lower(), category=d.get("category"), stage=d.get("stage"),
        rarity=d.get("rarity"), mark=d.get("regulationMark"), image=d["image"], price=price))
ts = ["/* Generated from TCGdex (api.tcgdex.net) on 2026-11-27 by a one-off script.",
" * Real prints, real numbers, TCGplayer market prices as of that date.",
" * Prices move daily: anything stating a price on the site says \"about\". */",
"", "export type SlipType = \"grass\" | \"fire\" | \"water\" | \"lightning\" | \"psychic\" | \"colorless\";", "",
"export interface RealCard {", "  id: string;", "  name: string;", "  set: string;", "  /** As printed, e.g. 014/103. */", "  number: string;",
"  hp?: number;", "  type: SlipType;", "  category: string;", "  stage?: string;", "  rarity: string;", "  /** Regulation mark, when TCGdex has it. */", "  mark?: string;",
"  /** TCGdex asset base: append /low.webp or /high.webp. */", "  image: string;", "  /** TCGplayer market price, USD. */", "  price?: number;", "}", "",
"export const PRICES_AS_OF = \"2026-11-27\";", "",
"export const CARDS = {"]
known = {"grass","fire","water","lightning","psychic","colorless"}
for c in out:
    t = c["type"] if c["type"] in known else "colorless"
    fields = [f'id: "{c["id"]}"', f'name: {json.dumps(c["name"], ensure_ascii=False)}', f'set: "{c["set"]}"', f'number: "{c["number"]}"']
    if c["hp"]: fields.append(f'hp: {c["hp"]}')
    fields += [f'type: "{t}"', f'category: "{c["category"]}"']
    if c["stage"]: fields.append(f'stage: "{c["stage"]}"')
    fields.append(f'rarity: "{c["rarity"]}"')
    if c["mark"]: fields.append(f'mark: "{c["mark"]}"')
    fields.append(f'image: "{c["image"]}"')
    if c["price"]: fields.append(f'price: {c["price"]}')
    ts.append(f'  "{c["id"]}": {{ ' + ", ".join(fields) + " },")
ts += ["} as const satisfies Record<string, RealCard>;", "", "export type CardId = keyof typeof CARDS;", "",
"export function card(id: CardId): RealCard {", "  return CARDS[id];", "}", "",
"/** Card scans are served from /public/cards so pages never depend on a third-party image host. */", "export function cardImage(c: RealCard, size: \"low\" | \"high\" = \"low\"): string {", "  return `/cards/${c.id}-${size}.webp`;", "}", ""]
open(sys.argv[1], "w").write("\n".join(ts))
print("\n".join(ts[30:]))

# Copy each scan locally so the site never hotlinks the CDN.
import os
os.makedirs("public/cards", exist_ok=True)
for c in out:
    for size in ("low", "high"):
        urllib.request.urlretrieve(f"{c['image']}/{size}.webp", f"public/cards/{c['id']}-{size}.webp")
