#!/usr/bin/env python3
"""Ikoner för Budgetkollen: en plånbok med ett mynt på appens gröna platta.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

GRÖN = (46, 107, 87)
PAPPER = (251, 247, 239)
GULD = (232, 185, 74)
GULDMÖRK = (199, 154, 46)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), GRÖN)
    d = ImageDraw.Draw(im)
    cx, cy = S // 2, int(S * 0.56)
    w = S * 0.66          # plånbokens bredd
    h = S * 0.40
    # mynt ovanför plånboken
    r = S * 0.105
    d.ellipse([cx + w * 0.18 - r, cy - h * 0.95 - r, cx + w * 0.18 + r, cy - h * 0.95 + r], fill=GULD)
    # plånbok
    d.rounded_rectangle([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2], radius=S * 0.055, fill=PAPPER)
    # lock överst
    d.rounded_rectangle([cx - w / 2, cy - h / 2, cx + w / 2, cy - h / 2 + h * 0.22],
                        radius=S * 0.045, fill=(230, 240, 234))
    # spänne
    d.rounded_rectangle([cx + w * 0.02, cy + h * 0.02, cx + w * 0.30, cy + h * 0.02 + h * 0.30],
                        radius=S * 0.022, fill=GULDMÖRK)
    if not maskable:
        dq = int(S * 0.07)
        d.ellipse([S * .80 - dq, S * .20 - dq, S * .80 + dq, S * .20 + dq], fill=GULD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), GRÖN)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Budgetkollen">
<rect width="512" height="512" rx="96" fill="#2E6B57"/>
<circle cx="300" cy="150" r="54" fill="#E8B94A"/>
<rect x="87" y="184" width="338" height="205" rx="28" fill="#FBF7EF"/>
<rect x="87" y="184" width="338" height="45" rx="22" fill="#E6F0EA"/>
<rect x="300" y="265" width="95" height="62" rx="14" fill="#C79A2E"/>
</svg>
'''
    with open(os.path.join(PUB, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(svg)


if __name__ == "__main__":
    main()
