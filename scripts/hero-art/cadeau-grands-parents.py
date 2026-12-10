"""Illustration de l'article « Cadeau grands-parents : jeu de cartes » (sans texte ni logo, 1920x1080).

Usage : python cadeau-grands-parents.py  (écrit le SVG à côté du script ; rendu JPG/WebP 1200x675
avec Chromium puis PIL, comme les autres images de blog/images/).
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kyran_art import *  # noqa: E402,F401,F403

HERE = os.path.dirname(os.path.abspath(__file__))


def personne(x, y, s, peau, cheveux, pull, lunettes=False, canne=False):
    b = f'<ellipse cx="{x}" cy="{y + 330*s}" rx="{150*s}" ry="{190*s}" fill="{pull}" stroke="{INK}" stroke-width="7"/>'
    b += f'<circle cx="{x}" cy="{y}" r="{95*s}" fill="{peau}" stroke="{INK}" stroke-width="7"/>'
    b += f'<path d="M{x-95*s},{y-10*s} Q{x},{y-150*s} {x+95*s},{y-10*s} Q{x},{y-70*s} {x-95*s},{y-10*s}Z" fill="{cheveux}" stroke="{INK}" stroke-width="6"/>'
    b += f'<circle cx="{x-32*s}" cy="{y+5*s}" r="{7*s}" fill="{INK}"/><circle cx="{x+32*s}" cy="{y+5*s}" r="{7*s}" fill="{INK}"/>'
    b += f'<path d="M{x-35*s},{y+42*s} Q{x},{y+70*s} {x+35*s},{y+42*s}" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    if lunettes:
        b += (f'<circle cx="{x-32*s}" cy="{y+5*s}" r="{24*s}" fill="none" stroke="{INK}" stroke-width="5"/>'
              f'<circle cx="{x+32*s}" cy="{y+5*s}" r="{24*s}" fill="none" stroke="{INK}" stroke-width="5"/>'
              f'<line x1="{x-8*s}" y1="{y+5*s}" x2="{x+8*s}" y2="{y+5*s}" stroke="{INK}" stroke-width="5"/>')
    return b


def scene():
    b = f'<rect width="1920" height="1080" fill="{TERRA}"/>'
    b += arcs(960, 560, 150, 1100, 80, stroke=CREAM, sw=3, op=.22)
    # fenêtre et lampe
    b += f'<rect x="1380" y="130" width="360" height="400" fill="#BFE3F2" stroke="{INK}" stroke-width="9"/>'
    b += f'<line x1="1560" y1="130" x2="1560" y2="530" stroke="{INK}" stroke-width="8"/><line x1="1380" y1="330" x2="1740" y2="330" stroke="{INK}" stroke-width="8"/>'
    b += f'<polygon points="210,300 330,300 360,200 180,200" fill="{SAFH}" stroke="{INK}" stroke-width="7"/><rect x="262" y="300" width="16" height="330" fill="{INK}"/>'
    # personnes
    b += personne(560, 430, 1.0, '#F1C9A5', '#D9D9D9', GREEN, lunettes=True)
    b += personne(1030, 400, 1.0, '#E3B48D', '#EDEDED', BLUE)
    b += personne(1480, 610, 0.62, '#F1C9A5', '#6B3E26', ORANGE)
    # table
    b += f'<rect x="150" y="760" width="1620" height="60" fill="{CREAM}" stroke="{INK}" stroke-width="8"/>'
    b += f'<rect x="120" y="820" width="1680" height="260" fill="{SAF}" stroke="{INK}" stroke-width="8"/>'
    b += zig(960, 950, 1500, 1350, 40, fill='none', stroke=TERRA, sw=3)
    # cartes en éventail dans les mains, jeu posé, cadeau
    b += fan(560, 800, -20, 5, 11, 170, 120, 175, GREEN)
    b += fan(1030, 790, 0, 5, 11, 170, 120, 175, TERRA)
    b += f'<g transform="translate(790,760) rotate(-8)">{card_face_spade(130, 190)}</g>'
    b += f'<rect x="1560" y="690" width="170" height="110" fill="{RED}" stroke="{INK}" stroke-width="7"/>'
    b += f'<rect x="1630" y="690" width="26" height="110" fill="{SAFH}"/><rect x="1560" y="732" width="170" height="26" fill="{SAFH}"/>'
    return svg(b, seed=52)


if __name__ == '__main__':
    with open(os.path.join(HERE, 'cadeau-grands-parents.svg'), 'w', encoding='utf-8') as f:
        f.write(scene())
    print('écrit cadeau-grands-parents.svg')
