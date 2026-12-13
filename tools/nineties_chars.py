"""90s imagination walkers for Appachchi's Box: kids with roller skates, a yo-yo, a paper kite and a paper plane.
Same cartoon style as make_chars.py; feet at (0,0), about 300 tall. Run: python3 tools/nineties_chars.py js/nineties.js"""
import json, sys
from make_chars import S, S2, INK, SKIN, head, body, arm, shadow
import side_chars as SC

PURPLE = '#563fa4'; PINK = '#f35f9a'; CYAN = '#31c5d4'; YELLOW = '#ffd84a'; CREAM = '#fff7dc'; LIME = '#9ccc65'
SKIN_T = '#c68642'; SKIN_D = '#8d5524'


def cap(y=-182, c=PINK, back=True):
    """a baseball cap, worn backwards the 90s way"""
    s = f'<path d="M-42 {y-14} Q-42 {y-58} 0 {y-60} Q42 {y-58} 42 {y-14} Q0 {y-28} -42 {y-14}Z" fill="{c}" {S}/>'
    peak = f'<path d="M{-40 if back else 20} {y-16} Q{-70 if back else 64} {y-14} {-66 if back else 60} {y-4} Q{-50 if back else 44} {y-6} {-36 if back else 30} {y-10}Z" fill="{c}" {S}/>'
    return s + peak + f'<circle cx="0" cy="{y-60}" r="4" fill="{YELLOW}" {S2}/>'


def bob(y=-182, c='#3e2723'):
    return f'<path d="M-46 {y+16} Q-52 {y-58} 0 {y-58} Q52 {y-58} 46 {y+16} Q40 {y-26} 0 {y-30} Q-40 {y-26} -46 {y+16}Z" fill="{c}" {S}/>'


def jacket(top, stripe):
    return f'<path d="M-32 -130 L32 -130" stroke="{stripe}" stroke-width="7"/><path d="M-30 -112 L30 -112" stroke="{YELLOW}" stroke-width="5"/>'


def skates():
    s = ''
    for x in (-17, 17):
        s += f'<path d="M{x-16} -16 L{x-14} -34 L{x+10} -34 L{x+18} -16Z" fill="{CYAN}" {S}/><path d="M{x-16} -14 L{x+18} -14" stroke="{INK}" stroke-width="4"/>'
        s += ''.join(f'<circle cx="{x+dx}" cy="-6" r="6" fill="{YELLOW}" {S2}/>' for dx in (-10, 10))
    return s


def yoyo(x, y, string_to):
    sx, sy = string_to
    return f'<path d="M{sx} {sy} L{x} {y}" stroke="{INK}" stroke-width="1.6"/><circle cx="{x}" cy="{y}" r="11" fill="{PINK}" {S}/><circle cx="{x}" cy="{y}" r="4" fill="{CREAM}"/>'


def kite(x, y, hand):
    hx, hy = hand
    s = f'<path d="M{hx} {hy} Q{(hx + x) / 2 + 20} {(hy + y) / 2 + 40} {x} {y + 30}" stroke="{INK}" stroke-width="1.5" fill="none"/>'
    s += f'<path d="M{x} {y - 34} L{x + 26} {y} L{x} {y + 30} L{x - 26} {y}Z" fill="{YELLOW}" {S}/><path d="M{x} {y - 34} L{x} {y + 30} M{x - 26} {y} L{x + 26} {y}" stroke="{INK}" stroke-width="1.6"/>'
    s += f'<path d="M{x} {y - 34} L{x + 26} {y} L{x} {y}Z" fill="{PINK}"/>'
    s += f'<path d="M{x} {y + 30} q-8 12 0 22 q8 10 0 22" stroke="{CYAN}" stroke-width="3" fill="none"/>' + ''.join(f'<path d="M{x - 6} {y + 42 + i * 14} l12 0" stroke="{PINK}" stroke-width="4"/>' for i in range(2))
    return s


def plane(x=0, y=0, k=1):
    return (f'<g transform="translate({x} {y}) scale({k})"><path d="M-40 6 L44 -16 L-14 22Z" fill="#fff" {S}/><path d="M-14 22 L-4 2 L44 -16Z" fill="{CREAM}" {S}/>'
            f'<path d="M-40 6 L-4 2" stroke="{CYAN}" stroke-width="2"/></g>')


def kid(kind, cheer=False):
    tops = {'skater': (PURPLE, PINK, SKIN), 'yoyo': (CYAN, PURPLE, SKIN_T), 'kite': (LIME, PINK, SKIN_D), 'plane': (PINK, CYAN, SKIN)}
    top, cloth, skin = tops[kind]
    s = shadow()
    s += body(top=top, sash=None, cloth=cloth if kind != 'kite' else '#5c6bc0', border=None, skin=skin)
    s += jacket(top, PINK if kind != 'plane' else PURPLE)
    if kind == 'skater':
        s += skates()
    if cheer:
        s += arm('M-32 -134 Q-56 -150 -60 -184', top, (-60, -186), skin) + arm('M32 -134 Q56 -150 60 -184', top, (60, -186), skin)
    elif kind == 'yoyo':
        s += arm('M-32 -134 Q-52 -120 -54 -98', top, (-54, -96), skin) + arm('M32 -134 Q52 -122 56 -104', top, (56, -102), skin, yoyo(58, -40, (56, -98)))
    elif kind == 'kite':
        s += arm('M-32 -134 Q-52 -120 -54 -98', top, (-54, -96), skin) + arm('M32 -134 Q58 -150 62 -178', top, (62, -180), skin)
    elif kind == 'plane':
        s += arm('M-32 -134 Q-52 -120 -54 -98', top, (-54, -96), skin) + arm('M32 -134 Q58 -150 62 -178', top, (62, -180), skin, plane(70, -196, 0.55))
    else:
        s += arm('M-32 -134 Q-52 -120 -54 -98', top, (-54, -96), skin) + arm('M32 -134 Q52 -120 54 -98', top, (54, -96), skin)
    if cheer and kind == 'yoyo':
        s += yoyo(64, -150, (60, -186))
    s += head(skin=skin, eyes='happy' if cheer else 'open', mouth='grin' if cheer else 'smile', earrings=False)
    s += cap(c=YELLOW if kind == 'skater' else PINK) if kind in ('skater', 'plane') else bob(c='#3e2723' if kind == 'yoyo' else '#1b1b1b')
    if kind == 'kite' and not cheer:
        s += kite(150, -290, (62, -180))
    return s


def side(kind):
    tops = {'skater': (PURPLE, PINK, SKIN), 'yoyo': (CYAN, PURPLE, SKIN_T), 'kite': (LIME, '#5c6bc0', SKIN_D), 'plane': (PINK, CYAN, SKIN)}
    top, cloth, skin = tops[kind]
    s = SC.shadow()
    s += SC.side_legs(skin=skin, foot=CYAN if kind == 'skater' else '#fff')
    if kind == 'skater':
        s += ''.join(f'<circle cx="{x}" cy="-4" r="5" fill="{YELLOW}" {S2}/>' for x in (-14, 0, 14, 28))
    s += f'<path d="M-26 -100 L28 -100 L32 -48 L-28 -48Z" fill="{cloth}" {S}/>'
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -98 L-26 -98Z" fill="{top}" {S}/><path d="M-24 -128 L30 -128" stroke="{PINK if kind != "plane" else PURPLE}" stroke-width="6"/>'
    if kind == 'yoyo':
        s += arm('M4 -136 Q24 -118 30 -102', top, (32, -100), skin, yoyo(34, -48, (32, -96)))
    elif kind == 'kite':
        s += arm('M4 -136 Q26 -150 34 -176', top, (36, -178), skin, kite(-90, -300, (36, -178)))
    elif kind == 'plane':
        s += arm('M4 -136 Q26 -150 34 -176', top, (36, -178), skin, plane(46, -194, 0.5))
    else:
        s += arm('M4 -136 Q24 -116 20 -94', top, (20, -92), skin)
    s += SC.side_head(mustache=None, earring=False, skin=skin)
    y = -182
    if kind in ('skater', 'plane'):
        c = YELLOW if kind == 'skater' else PINK
        s += f'<path d="M-36 {y-14} Q-36 {y-60} 6 {y-62} Q44 {y-58} 44 {y-14}Z" fill="{c}" {S}/><path d="M-34 {y-18} Q-60 {y-16} -58 {y-6} Q-44 {y-8} -32 {y-10}Z" fill="{c}" {S}/>'
    else:
        hc = '#3e2723' if kind == 'yoyo' else '#1b1b1b'
        s += f'<path d="M-40 {y+14} Q-46 {y-58} 6 {y-58} Q46 {y-56} 46 {y-16} Q26 {y-36} 6 {y-34} Q-16 {y-28} -24 {y+10}Z" fill="{hc}" {S}/>'
    return s


def flying_plane(flap=False):
    return plane(0, -60 + (6 if flap else 0), 1.3) + ('<path d="M-60 -50 q-14 -4 -24 4 M-62 -40 q-12 0 -20 8" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>' if flap else '')


NN = {}
for k in ('skater', 'yoyo', 'kite', 'plane'):
    NN[f'n_{k}'] = (lambda k=k: kid(k))
    NN[f'n_{k}_cheer'] = (lambda k=k: kid(k, True))
    NN[f's_n_{k}'] = (lambda k=k: side(k))
NN['s_n_paper'] = flying_plane
NN['s_n_paper2'] = lambda: flying_plane(True)


if __name__ == '__main__':
    out = sys.argv[1]
    data = {k: f() for k, f in NN.items()}
    js = ('/* 90s imagination walkers. Generated by tools/nineties_chars.py (python3 tools/nineties_chars.py js/nineties.js); feet at (0,0), about 300 units tall. */\n'
          '(function (g) {\n  g.Chibi = Object.assign(g.Chibi || {}, ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ');\n})(window);\n')
    open(out, 'w', encoding='utf-8').write(js)
    print('nineties.js', len(js) // 1024, 'KB')
