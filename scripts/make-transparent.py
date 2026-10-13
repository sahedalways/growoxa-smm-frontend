#!/usr/bin/env python3
"""Knock out a flat or gradient gray backdrop from a generated PNG.

Usage: python3 scripts/make-transparent.py <src.png> <out.png> [thresh|neutral] [desmudge]

Mode "thresh N" (default N=30): edge-seeded colour flood-fill, for flat backdrops.
Mode "neutral": keys out neutral-gray pixels (low channel spread, luminance
140-228) that are connected to the frame border, for gradient/vignette
backdrops and soft contact shadows. Enclosed neutral pixels (white cards,
receipts, envelopes) stay opaque because they are not border-connected.

Both modes then erode + feather the silhouette ~1px to remove the anti-aliased
halo, trim empty margins and save an RGBA PNG.
"""
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter

src, out = sys.argv[1], sys.argv[2]
mode = sys.argv[3] if len(sys.argv) > 3 else "30"

orig = Image.open(src).convert("RGB")
w, h = orig.size
SENT = (255, 0, 255)

if mode == "neutral":
    r, g, b = orig.split()
    lum = orig.convert("L")
    lighter = ImageChops.lighter(ImageChops.lighter(r, g), b)
    darker = ImageChops.darker(ImageChops.darker(r, g), b)
    spread = ImageChops.subtract(lighter, darker)
    cand_spread = spread.point(lambda v: 255 if v < 14 else 0)
    cand_lum = lum.point(lambda v: 255 if 140 <= v <= 228 else 0)
    cand = ImageChops.multiply(cand_spread, cand_lum)  # 255 = backdrop candidate
    seeds = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1),
             (w // 2, 0), (w // 2, h - 1), (0, h // 2), (w - 1, h // 2),
             (w // 4, h - 1), (3 * w // 4, h - 1), (w // 2, h // 2)]
    for seed in seeds:
        if cand.getpixel(seed) == 255:
            ImageDraw.floodfill(cand, seed, 128, thresh=0)
    alpha = cand.point(lambda v: 0 if v == 128 else 255)
else:
    work = orig.copy()
    thresh = int(mode)
    seeds = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1),
             (w // 2, 0), (w // 2, h - 1), (0, h // 2), (w - 1, h // 2)]
    for seed in seeds:
        if work.getpixel(seed) != SENT:
            ImageDraw.floodfill(work, seed, SENT, thresh=thresh)
    r, g, b = work.split()
    m_r = r.point(lambda v: 255 if v == SENT[0] else 0)
    m_g = g.point(lambda v: 255 if v == SENT[1] else 0)
    m_b = b.point(lambda v: 255 if v == SENT[2] else 0)
    sent_mask = ImageChops.multiply(ImageChops.multiply(m_r, m_g), m_b)
    alpha = ImageChops.invert(sent_mask)

# Drop enclosed backdrop pockets: opaque neutral-gray components whose tone
# matches the backdrop (e.g. background trapped between two touching elements)
# are unreachable by the border flood-fill, so remove them by component stats.
bg_lum = sum(orig.getpixel((0, 0))) / 3
rgb_px = orig.load()
seen = set()
pockets = 0
for y0 in range(h):
    for x0 in range(w):
        if (x0, y0) in seen or alpha.getpixel((x0, y0)) == 0:
            continue
        r, g, b = rgb_px[x0, y0]
        if max(r, g, b) - min(r, g, b) >= 25 or abs((r + g + b) / 3 - bg_lum) > 14:
            continue
        stack, comp = [(x0, y0)], []
        seen.add((x0, y0))
        while stack:
            x, y = stack.pop()
            comp.append((x, y))
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < w and 0 <= ny < h and (nx, ny) not in seen and alpha.getpixel((nx, ny)) > 0:
                    rr, gg, bb = rgb_px[nx, ny]
                    if max(rr, gg, bb) - min(rr, gg, bb) < 25 and abs((rr + gg + bb) / 3 - bg_lum) <= 14:
                        seen.add((nx, ny))
                        stack.append((nx, ny))
        if len(comp) < 0.02 * w * h:  # small trapped pocket, not a real surface
            for x, y in comp:
                alpha.putpixel((x, y), 0)
            pockets += 1
print(f"enclosed pockets removed: {pockets}")

# Optional 4th arg "desmudge": key out leftover neutral-gray ground shadow in
# the bottom band (safe when footwear/soles are saturated or near-white).
if len(sys.argv) > 4 and sys.argv[4] == "desmudge":
    smudged = 0
    for y in range(int(h * 0.82), h):
        for x in range(w):
            if alpha.getpixel((x, y)) == 0:
                continue
            r, g, b = rgb_px[x, y]
            if max(r, g, b) - min(r, g, b) < 28 and 120 <= (r + g + b) / 3 <= 215:
                alpha.putpixel((x, y), 0)
                smudged += 1
    print(f"smudge pixels removed: {smudged}")

# Shrink the silhouette 1px to drop the backdrop halo, then feather the edge.
alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))

result = orig.convert("RGBA")
result.putalpha(alpha)
result = result.crop(alpha.getbbox())
result.save(out, optimize=True)
print(f"{src} -> {out}: {result.size[0]}x{result.size[1]} RGBA ({'neutral' if mode == 'neutral' else 'thresh ' + mode})")
