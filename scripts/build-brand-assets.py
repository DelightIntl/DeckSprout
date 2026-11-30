#!/usr/bin/env python3
"""Derive the shipped brand assets from the raw kit in brand-kit/.

The raw kit (`brand-kit/DeckSprout_Brand_Kit_Final`, ~390 MB once the frame sequences
are unzipped beside it) is the source of truth. It is not committed and never deployed.
This script cuts it down to the handful of files the website and the Expo app load:

    DeckSprout/public/brand/...        logos, mascot poses, heads, element cards
    DeckSprout/public/*.ico|png        favicons, PWA icons and the Open Graph card
    DeckSproutApp/assets/brand/...     the same mascot set, sized for the app
    DeckSproutApp/assets/images/...    app icon (light/dark/tinted), splash, Android foreground

Run it after regenerating the kit:

    python3 -m pip install pillow
    python3 scripts/build-brand-assets.py
"""

from __future__ import annotations

import json
import shutil
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:  # pragma: no cover - guidance only
    sys.exit("Pillow is needed: python3 -m pip install pillow")

WEB = Path(__file__).resolve().parent.parent
APP = WEB.parent / "DeckSproutApp"
KIT = WEB / "brand-kit" / "DeckSprout_Brand_Kit_Final"

CREAM = (251, 246, 236, 255)  # Cream #FBF6EC


def load(rel: str) -> Image.Image:
    return Image.open(KIT / rel).convert("RGBA")


def fit(img: Image.Image, longest: int) -> Image.Image:
    """Scale so the longest side is `longest`, keeping the aspect ratio."""
    scale = longest / max(img.size)
    if scale >= 1:
        return img.copy()
    return img.resize((max(1, round(img.width * scale)), max(1, round(img.height * scale))), Image.LANCZOS)


Box = tuple[int, int, int, int]


def grow(box: Box | None, add: Box | None) -> Box | None:
    """The smallest box holding both."""
    if add is None:
        return box
    if box is None:
        return add
    return (min(box[0], add[0]), min(box[1], add[1]), max(box[2], add[2]), max(box[3], add[3]))


def bbox_of(path: Path, frac: float = 0.06) -> Box | None:
    """Where the character is, ignoring anything scattered around it.

    A plain alpha bounding box is no good for the mascot: `celebrate` throws confetti right to
    the edges of its frame, so its box comes out twice as wide as the character and, used as a
    shared canvas, would shrink every other pose to half size. The dots are small but opaque,
    so a brightness threshold does not separate them either.

    What does separate them is how much ink a row or column carries. Averaging the alpha down
    to a single row and a single column costs one resize each, and the character's columns then
    carry far more than a stray dot's. The span above a fraction of the heaviest is the
    character. Confetti outside it still gets drawn — it just runs off the edge of the canvas.
    """
    with Image.open(path) as im:
        a = im.convert("RGBA").getchannel("A")
    w, h = a.size
    cols = a.resize((w, 1), Image.BOX).tobytes()
    rows = a.resize((1, h), Image.BOX).tobytes()

    def span(v: bytes) -> tuple[int, int] | None:
        limit = max(v) * frac
        on = [i for i, x in enumerate(v) if x > limit]
        return (on[0], on[-1] + 1) if on else None

    x, y = span(cols), span(rows)
    return (x[0], y[0], x[1], y[1]) if x and y else None


def padded(box: Box, size: tuple[int, int], pad: float = 0.01) -> Box:
    """A little breathing room for the drop shadow, clamped to the source."""
    m = round(max(size) * pad)
    return (max(0, box[0] - m), max(0, box[1] - m), min(size[0], box[2] + m), min(size[1], box[3] + m))


def trim(img: Image.Image, pad: float = 0.01) -> Image.Image:
    """Crop the transparent margin away so the file is the art, not a square around it.

    Used for the logos, which stand alone. The mascot does NOT use this: see `frame_of`.
    """
    box = img.getbbox()
    if not box:
        return img.copy()
    return img.crop(padded(box, img.size, pad))


def union_of(files: list[Path]) -> Box | None:
    """One box holding every frame of one member, so an animation never jitters inside it."""
    box: Box | None = None
    for f in files:
        box = grow(box, bbox_of(f))
    return box


class Family:
    """One canvas for a whole family of mascot art — every pose and every loop.

    Three problems have to be solved together, or Sprout misbehaves the moment it changes mood:

    1. **Shape.** Cropping each mood to its own outline gives every file a different shape, so
       a fixed width yields a different height and the row jumps as a reaction settles.
    2. **Scale.** The kit draws the loops at a different size from the stills, and on a smaller
       canvas (512 px against 1024), so a loop placed naively comes out far smaller than its
       own still.
    3. **Position.** Centring each mood in a shared box makes the character land somewhere
       different for every mood, so no single offset puts its feet where you want them.

    So each member is measured on its own and expressed as a multiple of one reference mood —
    `idle`, which exists as both a still and a loop — which cancels the resolution difference.
    The canvas is then sized to hold the largest, and every member is drawn on it centred
    across and standing on the floor. A width means one height, every mood is the same size,
    and `bottom` always lands on Sprout's feet.
    """

    def __init__(self, stills: dict[str, list[Path]], loops: dict[str, list[Path]], ref: str = "idle", pad: float = 0.015):
        self.pad = pad
        self.boxes = {("still", k): union_of(v) for k, v in stills.items()}
        self.boxes.update({("loop", k): union_of(v) for k, v in loops.items()})
        # One "unit" per kind: the reference mood's own height in that kind's own pixels.
        self.unit = {
            kind: (self.boxes[(kind, ref)] or (0, 0, 1, 1))[3] - (self.boxes[(kind, ref)] or (0, 0, 0, 1))[1]
            for kind in ("still", "loop")
            if (kind, ref) in self.boxes
        }
        rel = [
            ((b[2] - b[0]) / self.unit[kind], (b[3] - b[1]) / self.unit[kind])
            for (kind, _), b in self.boxes.items()
            if b and kind in self.unit
        ]
        self.rel = (max(r[0] for r in rel) * (1 + 2 * pad), max(r[1] for r in rel) * (1 + 2 * pad))

    def box(self, kind: str, key: str) -> Box:
        return self.boxes[(kind, key)] or (0, 0, 1, 1)

    def canvas(self, kind: str) -> tuple[int, int]:
        u = self.unit[kind]
        return (round(self.rel[0] * u), round(self.rel[1] * u))

    def place(self, img: Image.Image, kind: str, key: str) -> Image.Image:
        """Stand this mood on the family canvas: centred across, feet on the floor.

        The whole frame is drawn, offset so the character lands where it should; anything
        further out than the canvas (confetti, mostly) simply runs off the edge.
        """
        own = self.box(kind, key)
        cw, ch = self.canvas(kind)
        out = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        floor = round(self.unit[kind] * self.pad)
        dx = (cw - (own[2] - own[0])) // 2 - own[0]
        dy = ch - floor - (own[3] - own[1]) - own[1]
        # The overlap of the frame with the canvas, so a negative offset clips instead of failing.
        sx0, sy0 = max(0, -dx), max(0, -dy)
        sx1, sy1 = min(img.width, cw - dx), min(img.height, ch - dy)
        if sx1 > sx0 and sy1 > sy0:
            out.alpha_composite(img.crop((sx0, sy0, sx1, sy1)), (dx + sx0, dy + sy0))
        return out


def webp(src: Image.Image, dest: Path, longest: int, quality: int = 86) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    fit(src, longest).save(dest, "WEBP", quality=quality, method=6, exact=False)


def png(src: Image.Image, dest: Path, longest: int) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    fit(src, longest).save(dest, "PNG", optimize=True)


def centred(img: Image.Image, size: int, inset: float, bg: tuple[int, int, int, int]) -> Image.Image:
    """`img` scaled to `inset` of a square canvas and centred on it."""
    canvas = Image.new("RGBA", (size, size), bg)
    art = fit(img, round(size * inset))
    canvas.alpha_composite(art, ((size - art.width) // 2, (size - art.height) // 2))
    return canvas


def animation(src_dir: Path, family: "Family", key: str, dests: dict[Path, int], step: int = 2, fps: int = 30, quality: int = 50) -> list[int]:
    """Encode one 30 fps PNG sequence as a looping animated WebP at each width in `dests`.

    The frames are stood on the family canvas, so every mood comes out the same shape. `step` drops
    frames: 2 halves the file for a gentle loop nobody reads frame by frame. Returns
    `[width, height, ms]` — the size and how long one cycle lasts. The app needs the duration
    to know when a one-shot reaction has finished and Sprout should settle back into its idle
    loop, because an image view cannot say "the animation ended".
    """
    frames = sorted(src_dir.glob("*.png"))[::step]
    duration = round(1000 * step / fps)

    out_size: list[int] = []

    for dest, longest in dests.items():
        shots = []
        for f in frames:
            with Image.open(f) as im:
                shots.append(fit(family.place(im.convert("RGBA"), "loop", key), longest))
        dest.parent.mkdir(parents=True, exist_ok=True)
        shots[0].save(
            dest,
            "WEBP",
            save_all=True,
            append_images=shots[1:],
            duration=duration,
            loop=0,
            quality=quality,
            alpha_quality=85,
            method=4,
            minimize_size=True,
            allow_mixed=True,
        )
        out_size = [*shots[0].size, duration * len(shots)]
    return out_size


def main() -> None:
    if not KIT.is_dir():
        sys.exit(f"Missing {KIT} — unpack the brand kit there first.")

    out_web = WEB / "public" / "brand"
    out_app = APP / "assets" / "brand"

    print("→ logos")
    logos = {
        "logo": "brand/logo_horizontal@4x.png",
        "logo-dark": "brand/logo_horizontal_dark@4x.png",
        "wordmark": "brand/wordmark@4x.png",
        "wordmark-dark": "brand/wordmark_dark@4x.png",
        "mascot": "brand/mascot_mark@4x.png",
    }
    web_widths = {"logo": 1200, "logo-dark": 1200, "wordmark": 900, "wordmark-dark": 900, "mascot": 512}
    app_widths = {"logo": 900, "logo-dark": 900, "wordmark": 720, "wordmark-dark": 720, "mascot": 384}
    logo_sizes: dict[str, list[int]] = {}
    for name, rel in logos.items():
        art = trim(load(rel), pad=0.004)
        logo_sizes[name] = list(fit(art, web_widths[name]).size)
        webp(art, out_web / f"{name}.webp", web_widths[name])
        webp(art, out_app / f"{name}.webp", app_widths[name])

    # Sizes of the art, so a page can reserve the right box before it loads.
    ratios: dict[str, dict[str, list[int]]] = {"logo": logo_sizes, "sprout": {}, "head": {}}

    seqs = KIT.parent / "DeckSprout_PNG_Sequences_and_WebP" / "png_sequence_30fps"
    animated = seqs.is_dir()

    # Which frame sequences belong to which family. The card loops (flip, shine, fan, collect)
    # are not Sprout — the app shows real card art instead. "card_reveal" IS a Sprout pose,
    # despite the name.
    def sequences(group: str) -> list[Path]:
        if not animated:
            return []
        return sorted(
            d
            for d in seqs.iterdir()
            if d.is_dir()
            and not d.name.startswith(("card_flip", "card_shine", "card_collect", "card_fan", "mini_"))
            and d.name.startswith("head_") == (group == "head")
        )

    pose_files = sorted((KIT / "poses").glob("sprout_*.png"))
    head_files = sorted((KIT / "stickers").glob("sprout_head_*.png"))

    # One frame per family, measured across the stills and every frame of every loop, so each
    # mood comes out the same shape and nothing resizes when Sprout changes what it is doing.
    print("→ measuring the canvas for each family")
    stills = {
        "sprout": {f.stem.removeprefix("sprout_").replace("_", "-"): [f] for f in pose_files},
        "head": {f.stem.removeprefix("sprout_head_").replace("_", "-"): [f] for f in head_files},
    }
    loops = {
        g: {
            (d.name.removeprefix("head_") if g == "head" else d.name.replace("_", "-")): sorted(d.glob("*.png"))[::2]
            for d in sequences(g)
        }
        for g in ("sprout", "head")
    }
    FAMILY = {g: Family(stills[g], loops[g]) for g in ("sprout", "head")}
    for g, fam in FAMILY.items():
        print(f"   {g}: still canvas {fam.canvas('still')}" + (f", loop canvas {fam.canvas('loop')}" if "loop" in fam.unit else ""))

    print("→ mascot poses")
    for src in pose_files:
        name = src.stem.removeprefix("sprout_").replace("_", "-")
        art = FAMILY["sprout"].place(Image.open(src).convert("RGBA"), "still", name)
        ratios["sprout"][name] = list(fit(art, 640).size)
        webp(art, out_web / "sprout" / f"{name}.webp", 640)
        webp(art, out_app / "sprout" / f"{name}.webp", 512)

    print("→ head stickers")
    for src in head_files:
        name = src.stem.removeprefix("sprout_head_").replace("_", "-")
        art = FAMILY["head"].place(Image.open(src).convert("RGBA"), "still", name)
        ratios["head"][name] = list(fit(art, 320).size)
        webp(art, out_web / "head" / f"{name}.webp", 320)
        webp(art, out_app / "head" / f"{name}.webp", 256)

    # Animated WebP, from the 30 fps frame sequences, played by expo-image — nothing needs
    # Lottie. The stills above stay as the Reduce Motion fallback. Animations are for the app
    # only: it bundles them, so they cost one download and then nothing, whereas on the website
    # the same loop would be hundreds of kilobytes over a parent's mobile data for a decoration.
    if animated:
        print("→ animated poses (a few minutes)")
        for group, px in (("sprout", 300), ("head", 180)):
            for src in sequences(group):
                key = src.name.removeprefix("head_") if group == "head" else src.name.replace("_", "-")
                size = animation(src, FAMILY[group], key, {out_app / group / f"{key}.anim.webp": px})
                ratios.setdefault(f"{group}-anim", {})[key] = size
                print(f"   {group}/{key}")
    else:
        print("→ skipping animations: DeckSprout_PNG_Sequences_and_WebP is not unpacked")

    # Every mood in a family now shares one shape. Record it once, explicitly, so the apps can
    # reserve a box from the family rather than from whichever mood happens to be showing — a
    # per-mood lookup would quietly come back if a file were ever rebuilt on its own.
    ratios["frame"] = {g: v[next(iter(v))][:2] for g, v in ratios.items() if g != "logo" and v}

    # How much of that canvas the narrowest mood actually fills, as a percentage of the width.
    # A screen laying out beside Sprout needs it: the canvas is sized for the widest pose, so
    # without this a caller would leave a gap for arms that most moods never spread.
    ratios["fill"] = {
        g: [round(100 * min((fam.box(kind, k)[2] - fam.box(kind, k)[0]) / fam.canvas(kind)[0] for k in keys))]
        for g, fam, kind, keys in (
            ("sprout", FAMILY["sprout"], "still", stills["sprout"]),
            ("head", FAMILY["head"], "still", stills["head"]),
        )
    }

    for dest in (WEB / "lib" / "brand-art.json", APP / "src" / "lib" / "brand-art.json"):
        dest.write_text(json.dumps(ratios, indent=2, sort_keys=True) + "\n")

    print("→ element cards and badges")
    for src in sorted((KIT / "cards" / "large").glob("card_*.png")):
        if src.stem.endswith("@2x"):
            continue
        name = src.stem.removeprefix("card_").replace("_", "-")
        webp(Image.open(src).convert("RGBA"), out_web / "card" / f"{name}.webp", 480)
    for src in sorted((KIT / "cards" / "badges").glob("badge_*.svg")):
        (out_web / "card").mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, out_web / "card" / src.name.replace("badge_", "badge-"))

    print("→ favicons and PWA icons")
    for name in (
        "favicon.ico",
        "favicon-16x16.png",
        "favicon-32x32.png",
        "apple-touch-icon.png",
        "android-chrome-192x192.png",
        "android-chrome-512x512.png",
        "maskable-512x512.png",
    ):
        shutil.copy2(KIT / "favicon" / name, WEB / "public" / name)

    print("→ Open Graph card (1200×630)")
    og = Image.new("RGBA", (1200, 630), CREAM)
    logo = fit(load("brand/logo_horizontal@4x.png"), 860)
    og.alpha_composite(logo, ((1200 - logo.width) // 2, (630 - logo.height) // 2))
    og.convert("RGB").save(WEB / "public" / "og.png", "PNG", optimize=True)

    print("→ app icon, splash and Android foreground")
    images = APP / "assets" / "images"
    png(load("brand/AppIcon-1024.png"), images / "icon.png", 1024)
    png(load("brand/AppIcon-Dark-1024.png"), images / "icon-dark.png", 1024)
    png(load("brand/AppIcon-Tinted-1024.png"), images / "icon-tinted.png", 1024)
    png(Image.open(KIT / "favicon" / "favicon-48x48.png").convert("RGBA"), images / "favicon.png", 48)
    # Android adaptive icons crop to a circle: the mark sits in the 66% safe zone, on transparency.
    centred(load("brand/mascot_mark@4x.png"), 1024, 0.62, (0, 0, 0, 0)).save(
        images / "android-icon-foreground.png", "PNG", optimize=True
    )
    # Splash: the mark alone, on the linen ground that app.json paints behind it.
    png(load("brand/mascot_mark@4x.png"), images / "splash-icon.png", 512)

    print("\nDone.")


if __name__ == "__main__":
    main()
