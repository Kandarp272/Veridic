"""
Build every Veridic brand asset from the single 4K logo source.

The source (veridic_4k.png) is a 3840x2160 render: a chrome "V" mark, a hairline
divider, the lowercase "veridic" wordmark, and a horizon glow, all on black.

Everything here treats luminance as alpha, so each asset is the artwork with the
black field removed and can be placed on any dark ground. Nothing is hotlinked:
the output lands in /public and is served from our own origin.

Run: python scripts/build-brand-assets.py
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import random

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "veridic_4k.png"
BRAND = ROOT / "public" / "brand"
APP = ROOT / "app"
PUBLIC = ROOT / "public"

# Measured from the source at full resolution.
MARK_BOX = (683, 788, 1524, 1258)
WORD_BOX = (1778, 864, 3103, 1182)
LOCKUP_BOX = (683, 788, 3103, 1258)

FONT_LIGHT = "C:/Windows/Fonts/segoeuil.ttf"
FONT_REGULAR = "C:/Windows/Fonts/segoeui.ttf"


def luminance_alpha(image: Image.Image, color: tuple = (243, 244, 246, 255)) -> Image.Image:
    """Black background becomes transparent; brightness becomes opacity."""
    grey = image.convert("L")
    # Flatten the near-black field to true zero, then lift mid-tones slightly so
    # the chrome gradient keeps its shape at small sizes.
    alpha = grey.point(lambda v: 0 if v < 10 else min(255, int(((v - 10) / 245) ** 0.85 * 255)))
    tint = Image.new("RGBA", image.size, color)
    tint.putalpha(alpha)
    return tint


def trim(image: Image.Image, pad: int = 0) -> Image.Image:
    box = image.getbbox()
    if box is None:
        return image
    x0, y0, x1, y1 = box
    return image.crop((max(0, x0 - pad), max(0, y0 - pad), x1 + pad, y1 + pad))


def render_grain(size: int = 128, strength: int = 26) -> Image.Image:
    """Self-hosted film grain. Replaces the third-party noise.svg that 402s."""
    random.seed(11)
    tile = Image.new("LA", (size, size))
    px = tile.load()
    for y in range(size):
        for x in range(size):
            # Mostly dark specks with a few bright ones, like film grain.
            r = random.random()
            a = int(strength * (r ** 2.2))
            px[x, y] = (255, a)
    return tile.convert("RGBA")


def horizon_layer(w: int, h: int, top: float = 0.78) -> Image.Image:
    """The arc of light from the logo, rebuilt as a soft radial band."""
    layer = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(layer)
    # A very wide, very shallow ellipse whose top arc sits near the bottom edge.
    ry = int(h * 2.6)
    y0 = int(h * top)
    arc_box = (int(-w * 0.5), y0, int(w * 1.5), y0 + ry * 2)
    draw.arc(arc_box, start=200, end=340, fill=255, width=max(3, h // 120))
    layer = layer.filter(ImageFilter.GaussianBlur(6))

    # Fade the band out towards both edges so it reads as an infinite horizon.
    fade = Image.new("L", (w, h), 0)
    fx = fade.load()
    for x in range(w):
        d = abs(x / w - 0.5) * 2  # 0 centre, 1 edges
        v = int(255 * max(0.0, 1 - d ** 1.7))
        for y in range(h):
            fx[x, y] = v
    from PIL import ImageChops

    return ImageChops.multiply(layer, fade)


def build_og(lockup: Image.Image) -> None:
    W, H = 1200, 630
    card = Image.new("RGB", (W, H), (0, 0, 0))

    glow = horizon_layer(W, H)
    card = Image.composite(Image.new("RGB", (W, H), (150, 156, 168)), card, glow.point(lambda v: int(v * 0.8)))

    # Subtle vignette so the black does not look flat.
    vig = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(vig)
    d.ellipse((-W * 0.45, -H * 0.75, W * 1.45, H * 1.25), fill=110)
    vig = vig.filter(ImageFilter.GaussianBlur(140))
    card = Image.composite(Image.new("RGB", (W, H), (11, 11, 13)), card, vig)

    # No grain here: per-pixel noise is incompressible and pushed this PNG past
    # 500 KB. The horizon and vignette carry the texture instead.

    # Lockup, optically centred slightly above the middle.
    target_w = int(W * 0.56)
    scale = target_w / lockup.width
    lk = lockup.resize((target_w, int(lockup.height * scale)), Image.LANCZOS)
    card.paste(lk, ((W - lk.width) // 2, int(H * 0.34)), lk)

    draw = ImageDraw.Draw(card)

    def tracked(text: str, font, y: int, fill, tracking: int) -> None:
        widths = [draw.textlength(ch, font=font) for ch in text]
        total = sum(widths) + tracking * (len(text) - 1)
        x = (W - total) / 2
        for ch, cw in zip(text, widths):
            draw.text((x, y), ch, font=font, fill=fill)
            x += cw + tracking

    if Path(FONT_REGULAR).exists():
        label = ImageFont_load(FONT_REGULAR, 15)
        tracked("APPLIED AI RESEARCH  ·  AHMEDABAD, INDIA", label, int(H * 0.14), (150, 155, 165), 4)

    card.save(PUBLIC / "og.png", optimize=True)


def ImageFont_load(path: str, size: int):
    from PIL import ImageFont

    return ImageFont.truetype(path, size)


def build_icon(mark: Image.Image, size: int) -> Image.Image:
    """Black tile with the chrome mark — legible on light and dark tab bars."""
    S = size * 4  # supersample for clean edges
    tile = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    radius = int(S * 0.22)
    ImageDraw.Draw(tile).rounded_rectangle((0, 0, S - 1, S - 1), radius=radius, fill=(7, 7, 8, 255))

    # Hairline edge so the tile does not melt into a dark browser chrome.
    edge = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(edge).rounded_rectangle(
        (1, 1, S - 2, S - 2), radius=radius, outline=(255, 255, 255, 26), width=max(2, S // 200)
    )
    tile = Image.alpha_composite(tile, edge)

    inner = int(S * 0.62)
    scale = inner / mark.width
    m = mark.resize((inner, int(mark.height * scale)), Image.LANCZOS)
    tile.alpha_composite(m, ((S - m.width) // 2, (S - m.height) // 2))
    return tile.resize((size, size), Image.LANCZOS)


def main() -> None:
    BRAND.mkdir(parents=True, exist_ok=True)
    APP.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)

    src = Image.open(SOURCE).convert("RGB")

    mark = trim(luminance_alpha(src.crop(MARK_BOX)), pad=2)
    word = trim(luminance_alpha(src.crop(WORD_BOX)), pad=2)
    lockup = trim(luminance_alpha(src.crop(LOCKUP_BOX)), pad=6)

    mark.save(BRAND / "veridic-mark.png", optimize=True)
    word.save(BRAND / "veridic-wordmark.png", optimize=True)
    lockup.save(BRAND / "veridic-lockup.png", optimize=True)

    # Ink versions for light/cream paper backgrounds (#211B14)
    INK_COLOR = (33, 27, 20, 255)
    mark_ink = trim(luminance_alpha(src.crop(MARK_BOX), INK_COLOR), pad=2)
    word_ink = trim(luminance_alpha(src.crop(WORD_BOX), INK_COLOR), pad=2)
    lockup_ink = trim(luminance_alpha(src.crop(LOCKUP_BOX), INK_COLOR), pad=6)

    mark_ink.save(BRAND / "veridic-mark-ink.png", optimize=True)
    word_ink.save(BRAND / "veridic-wordmark-ink.png", optimize=True)
    lockup_ink.save(BRAND / "veridic-lockup-ink.png", optimize=True)

    # Next.js app icons.
    icon = build_icon(mark, 512)
    icon.save(APP / "icon.png", optimize=True)
    icon.resize((180, 180), Image.LANCZOS).save(APP / "apple-icon.png", optimize=True)

    # Legacy favicon for browsers and crawlers that still ask for /favicon.ico.
    ico = build_icon(mark, 64)
    ico.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])

    render_grain(128, 26).save(PUBLIC / "grain.png", optimize=True)

    build_og(lockup)

    for p in [
        BRAND / "veridic-mark.png",
        BRAND / "veridic-wordmark.png",
        BRAND / "veridic-lockup.png",
        APP / "icon.png",
        APP / "apple-icon.png",
        PUBLIC / "favicon.ico",
        PUBLIC / "grain.png",
        PUBLIC / "og.png",
    ]:
        im = Image.open(p)
        print(f"{p.relative_to(ROOT)}  {im.size[0]}x{im.size[1]}  {p.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
