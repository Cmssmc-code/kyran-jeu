"""Illustration de l'article « Calendrier de l'Avent KYRAN » (sans texte ni logo, 1920x1080).

Usage : python calendrier-avent-2026.py  (écrit calendrier-avent-kyran-concours.svg à côté du script).
"""
import math
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kyran_art import *  # noqa: E402,F401,F403

HERE = os.path.dirname(os.path.abspath(__file__))


def star(x, y, s, fill=CREAM, op=1):
    pts = []
    for i in range(10):
        r = s if i % 2 == 0 else s * .42
        a = -math.pi / 2 + math.pi * i / 5
        pts.append(f'{x + r * math.cos(a):.1f},{y + r * math.sin(a):.1f}')
    return f'<polygon points="{" ".join(pts)}" fill="{fill}" opacity="{op}"/>'


def calendrier():
    rnd = random.Random(12)
    b = f'<rect width="1920" height="1080" fill="{TERRA}"/>'
    b += arcs(960, 540, 120, 1100, 70, stroke=CREAM, sw=3, op=.12)
    # panneau du calendrier : 4 lignes x 6 colonnes de portes
    x0, y0, w, h, gap = 360, 120, 1200, 840, 22
    b += f'<rect x="{x0 - 30}" y="{y0 - 30}" width="{w + 60}" height="{h + 60}" rx="26" fill="{INK}"/>'
    b += f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="14" fill="{SAF}"/>'
    cw = (w - gap * 7) / 6
    ch = (h - gap * 5) / 4
    colors = [GREEN, BLUE, VIOLET, RED, ORANGE, TERRA]
    n = 0
    for r in range(4):
        for c in range(6):
            x = x0 + gap + c * (cw + gap)
            y = y0 + gap + r * (ch + gap)
            n += 1
            if (r, c) == (1, 2):
                # case ouverte : une main de cartes
                b += f'<rect x="{x}" y="{y}" width="{cw}" height="{ch}" rx="12" fill="{INK}"/>'
                for i, a in enumerate((-18, 0, 18)):
                    b += f'<g transform="translate({x + cw / 2 + a * 2.6:.1f},{y + ch / 2 + 14}) rotate({a})">{card_face_spade(96, 140) if i == 1 else card_back(96, 140, [RED, BLUE][i // 2])}</g>'
                continue
            col = colors[(r * 2 + c) % len(colors)]
            b += f'<rect x="{x}" y="{y}" width="{cw}" height="{ch}" rx="12" fill="{col}" stroke="{INK}" stroke-width="4"/>'
            b += f'<rect x="{x + 12}" y="{y + 12}" width="{cw - 24}" height="{ch - 24}" rx="8" fill="none" stroke="{CREAM}" stroke-width="3" stroke-dasharray="8 7"/>'
            # n points de repère (1 à 3) pour évoquer un numéro sans texte
            k = n % 3 + 1
            for i in range(k):
                b += f'<circle cx="{x + cw / 2 + (i - (k - 1) / 2) * 30:.1f}" cy="{y + ch / 2:.1f}" r="9" fill="{CREAM}"/>'
            b += f'<circle cx="{x + cw - 22}" cy="{y + ch / 2}" r="6" fill="{INK}"/>'
    # cartes tombées et étoiles
    for x, yy, rot, c in [(150, 900, -22, GREEN), (1780, 880, 20, VIOLET), (210, 250, 14, BLUE)]:
        b += f'<g transform="translate({x},{yy}) rotate({rot})">{card_back(130, 190, c)}</g>'
    for sx, sy, sz in [(170, 540, 40), (1760, 420, 46), (250, 780, 24), (1700, 700, 30), (900, 60, 26), (1300, 50, 24)]:
        b += star(sx, sy, sz, CREAM if rnd.random() < .5 else SAFH, .95)
    return svg(b, seed=21)


if __name__ == '__main__':
    with open(os.path.join(HERE, 'calendrier-avent-kyran-concours.svg'), 'w', encoding='utf-8') as f:
        f.write(calendrier())
    print('écrit calendrier-avent-kyran-concours.svg')
