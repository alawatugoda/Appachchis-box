"""Starry magic maze garden: concept drawings for Appachchi's Box (our own characters, nothing copied).
Run: python3 tools/magic_chars.py  → writes /home/claude/magic_sheet.html"""
import math, random
from make_chars import S, S2, INK, SKIN, head, body, arm, shadow
from costumes import appachchi_in

NIGHT = '#241a4f'; NIGHT2 = '#4a2f8a'; HEDGE = '#2f7d5b'; HEDGE2 = '#1f5c42'; GLOW = '#b9f6ca'; GOLD = '#ffd54f'; PINK = '#f48fb1'; LILAC = '#b39ddb'; SKIN_T = '#c68642'


def star(x, y, r=8, c=GOLD, k=''):
    pts = ' '.join(f'{x + (r if i % 2 == 0 else r * 0.45) * math.cos(-math.pi / 2 + i * math.pi / 5):.1f},{y + (r if i % 2 == 0 else r * 0.45) * math.sin(-math.pi / 2 + i * math.pi / 5):.1f}' for i in range(10))
    return f'<polygon points="{pts}" fill="{c}" {k}/>'


def owl(flap=False):
    s = '<ellipse cx="0" cy="0" rx="40" ry="7" fill="rgba(0,0,0,.18)"/>'
    s += f'<path d="M-16 -4 L-22 -16 M16 -4 L22 -16" stroke="#ffb300" stroke-width="5" stroke-linecap="round"/>'
    s += f'<ellipse cx="0" cy="-70" rx="46" ry="62" fill="#8d6e63" {S}/><ellipse cx="0" cy="-52" rx="30" ry="40" fill="#efe3cf"/>'
    s += ''.join(f'<path d="M{x-5} {y} q5 5 10 0" stroke="#a1887f" stroke-width="2" fill="none"/>' for x in (-10, 6) for y in (-62, -46, -30))
    wing = 'M-44 -96 Q-70 -60 -44 -30Z M44 -96 Q70 -60 44 -30Z' if not flap else 'M-44 -96 Q-100 -130 -96 -80 Q-70 -70 -44 -60Z M44 -96 Q100 -130 96 -80 Q70 -70 44 -60Z'
    s += f'<path d="{wing}" fill="#6d4c41" {S}/>'
    s += f'<path d="M-40 -120 L-30 -142 L-18 -124Z M40 -120 L30 -142 L18 -124Z" fill="#8d6e63" {S}/>'
    for x in (-18, 18):
        s += f'<circle cx="{x}" cy="-104" r="16" fill="#fff" {S}/><circle cx="{x}" cy="-104" r="8" fill="{INK}"/><circle cx="{x + 3}" cy="-108" r="3" fill="#fff"/>'
    s += f'<path d="M-36 -104 L36 -104" stroke="{INK}" stroke-width="0"/><circle cx="-18" cy="-104" r="19" fill="none" stroke="{GOLD}" stroke-width="3"/><circle cx="18" cy="-104" r="19" fill="none" stroke="{GOLD}" stroke-width="3"/><path d="M-1 -104 L1 -104" stroke="{GOLD}" stroke-width="3"/>'
    s += f'<path d="M-6 -88 L0 -76 L6 -88Z" fill="#ffb300" {S2}/>'
    return s


def dragon(puff=False):
    s = '<ellipse cx="0" cy="0" rx="60" ry="8" fill="rgba(0,0,0,.18)"/>'
    s += f'<path d="M30 -30 Q80 -20 92 -50 Q96 -62 86 -60 Q80 -40 40 -46Z" fill="#7e57c2" {S}/><path d="M86 -60 L98 -72 L94 -54Z" fill="{PINK}" {S2}/>'
    s += ''.join(f'<rect x="{x - 9}" y="-34" width="18" height="32" rx="8" fill="#7e57c2" {S}/>' for x in (-22, 22))
    s += f'<ellipse cx="0" cy="-60" rx="46" ry="40" fill="#9575cd" {S}/><ellipse cx="0" cy="-50" rx="28" ry="26" fill="#ede7f6"/>'
    s += ''.join(f'<path d="M-20 {y} L20 {y}" stroke="#d1c4e9" stroke-width="2"/>' for y in (-60, -48, -36))
    s += f'<path d="M-40 -90 Q-80 -130 -70 -70 Q-58 -80 -40 -70Z M40 -90 Q80 -130 70 -70 Q58 -80 40 -70Z" fill="{PINK}" {S}/>'
    s += f'<circle cx="0" cy="-122" r="40" fill="#9575cd" {S}/>'
    s += f'<path d="M-26 -152 L-34 -176 L-14 -158Z M26 -152 L34 -176 L14 -158Z" fill="{GOLD}" {S2}/>'
    s += ''.join(f'<path d="M{x} -162 l6 -10 l6 10Z" fill="{PINK}" {S2}/>' for x in (-6,))
    for x in (-15, 15):
        s += f'<ellipse cx="{x}" cy="-126" rx="7" ry="9" fill="{INK}"/><circle cx="{x + 2}" cy="-130" r="2.6" fill="#fff"/>'
    s += f'<ellipse cx="0" cy="-104" rx="20" ry="12" fill="#b39ddb" {S2}/><circle cx="-6" cy="-106" r="2.2" fill="{INK}"/><circle cx="6" cy="-106" r="2.2" fill="{INK}"/>'
    s += f'<circle cx="-28" cy="-112" r="6" fill="#f48fb1" opacity=".6"/><circle cx="28" cy="-112" r="6" fill="#f48fb1" opacity=".6"/>'
    if puff:
        s += ''.join(star(x, y, r, c) for x, y, r, c in ((30, -100, 9, GOLD), (52, -116, 7, PINK), (60, -92, 6, GLOW), (78, -110, 8, GOLD)))
    return s


def unicorn():
    s = '<ellipse cx="0" cy="0" rx="80" ry="9" fill="rgba(0,0,0,.18)"/>'
    for li, x in ((1, -46), (2, -26), (3, 30), (4, 50)):
        s += f'<g class="leg l{li}"><rect x="{x - 8}" y="-70" width="16" height="66" rx="7" fill="#fff" {S}/><rect x="{x - 9}" y="-12" width="18" height="10" rx="3" fill="{LILAC}"/></g>'
    s += f'<path d="M-66 -96 Q-110 -90 -104 -40 Q-94 -60 -84 -64 Q-96 -40 -86 -24 Q-80 -60 -66 -80Z" fill="url(#rainbow)" {S2}/>'
    s += f'<ellipse cx="0" cy="-88" rx="70" ry="32" fill="#fff" {S}/>'
    s += f'<path d="M44 -104 Q60 -144 76 -160 L100 -146 Q86 -116 72 -80Z" fill="#fff" {S}/>'
    s += f'<ellipse cx="96" cy="-164" rx="28" ry="20" fill="#fff" {S}/><ellipse cx="116" cy="-156" rx="9" ry="8" fill="#fce4ec" {S2}/>'
    s += f'<path d="M86 -182 L92 -228 L100 -180Z" fill="{GOLD}" {S2}/><path d="M88 -194 L98 -198 M89 -208 L96 -211" stroke="#f9a825" stroke-width="2"/>'
    s += f'<path d="M80 -184 L74 -196 L88 -186Z" fill="#fff" {S2}/>'
    s += f'<ellipse cx="96" cy="-168" rx="4" ry="5.5" fill="{INK}"/><circle cx="97.5" cy="-170" r="1.6" fill="#fff"/><circle cx="104" cy="-156" r="5" fill="#f48fb1" opacity=".5"/>'
    s += f'<path d="M72 -176 Q52 -150 50 -110 Q60 -130 64 -126 Q60 -110 66 -96 Q70 -130 82 -160Z" fill="url(#rainbow)" {S2}/>'
    return s


def fairy_kid(top='#f48fb1', skin=SKIN, cheer=False):
    s = shadow()
    s += f'<path d="M-30 -140 Q-80 -190 -74 -120 Q-60 -110 -30 -120Z M30 -140 Q80 -190 74 -120 Q60 -110 30 -120Z" fill="{GLOW}" opacity=".75" {S2}/>'
    s += body(top=top, sash=None, cloth=LILAC, border=GOLD, skin=skin)
    wand = f'<path d="M60 -186 L70 -226" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>' + star(72, -234, 11, GOLD, S2)
    if cheer:
        s += arm('M-32 -134 Q-56 -150 -60 -184', top, (-60, -186), skin) + arm('M32 -134 Q56 -150 60 -184', top, (60, -186), skin, wand)
        s += ''.join(star(x, y, r, c) for x, y, r, c in ((90, -250, 6, PINK), (100, -224, 5, GLOW), (54, -258, 5, GOLD)))
    else:
        s += arm('M-32 -134 Q-52 -120 -54 -98', top, (-54, -96), skin) + arm('M32 -134 Q56 -150 60 -184', top, (60, -186), skin, wand)
    s += head(skin=skin, eyes='happy' if cheer else 'open', mouth='grin' if cheer else 'smile', earrings=False)
    y = -182
    s += f'<path d="M-40 {y-30} Q0 {y-46} 40 {y-30}" stroke="{GOLD}" stroke-width="5" fill="none"/>' + star(0, y - 44, 9, GOLD, S2)
    return s


def moon_rabbit():
    s = f'<circle cx="0" cy="0" r="70" fill="#fff8e1" {S}/><circle cx="-30" cy="-20" r="9" fill="#efe3c0"/><circle cx="26" cy="30" r="7" fill="#efe3c0"/><circle cx="34" cy="-30" r="5" fill="#efe3c0"/>'
    s += f'<g transform="translate(0 30)"><ellipse cx="0" cy="-26" rx="24" ry="20" fill="#fff" {S2}/><circle cx="0" cy="-54" r="16" fill="#fff" {S2}/>'
    s += f'<ellipse cx="-7" cy="-82" rx="5" ry="15" fill="#fff" {S2}/><ellipse cx="7" cy="-82" rx="5" ry="15" fill="#fff" {S2}/><ellipse cx="-7" cy="-82" rx="2" ry="10" fill="#f8bbd0"/><ellipse cx="7" cy="-82" rx="2" ry="10" fill="#f8bbd0"/>'
    s += f'<circle cx="-5" cy="-56" r="2" fill="{INK}"/><circle cx="5" cy="-56" r="2" fill="{INK}"/><path d="M-3 -49 Q0 -46 3 -49" stroke="{INK}" stroke-width="1.6" fill="none"/>'
    s += f'<path d="M18 -40 Q30 -52 26 -64" stroke="{INK}" stroke-width="4" stroke-linecap="round" fill="none"/></g>'
    return s


def magic_box(open_=False):
    s = '<ellipse cx="0" cy="0" rx="94" ry="10" fill="rgba(0,0,0,.2)"/>'
    if open_:
        s += ''.join(f'<path d="M0 -118 L{dx} -232" stroke="{GOLD}" stroke-width="6" stroke-linecap="round"/>' for dx in (-100, -50, 0, 50, 100))
        s += ''.join(star(x, y, r, c) for x, y, r, c in ((-80, -210, 9, PINK), (70, -220, 10, GLOW), (0, -250, 12, GOLD), (-30, -190, 7, GLOW), (40, -186, 7, PINK)))
    s += f'<rect x="-86" y="-104" width="172" height="100" rx="12" fill="#3949ab" {S}/>'
    s += ''.join(star(x, y, r, GOLD) for x, y, r in ((-56, -70, 9), (-20, -40, 6), (20, -76, 7), (58, -36, 9), (0, -24, 5)))
    s += f'<path d="M-86 -60 L86 -60" stroke="{GOLD}" stroke-width="5"/><circle cx="0" cy="-60" r="13" fill="{GOLD}" {S2}/>' + star(0, -60, 7, '#3949ab')
    lift = -46 if open_ else 0
    s += f'<g transform="translate({-12 if open_ else 0} {lift}) rotate({-12 if open_ else 0} -90 -104)"><path d="M-92 -104 L92 -104 L92 -124 Q0 -150 -92 -124Z" fill="#283593" {S}/>'
    s += f'<path d="M-92 -114 Q0 -138 92 -114" stroke="{GOLD}" stroke-width="4" fill="none"/></g>'
    return s


def wand_icon():
    return f'<path d="M8 40 L32 16" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>' + star(36, 12, 10, GOLD, S2) + star(14, 12, 4, PINK) + star(42, 34, 4, GLOW)


def bell_icon():
    return f'<path d="M14 34 Q14 14 24 12 Q34 14 34 34 L38 38 L10 38Z" fill="{GOLD}" {S2}/><circle cx="24" cy="42" r="4" fill="{GOLD}" {S2}/><path d="M24 8 L24 12" stroke="{INK}" stroke-width="2"/>' + star(40, 10, 4, PINK)


def meet_icon():   # a paper star kite flying past the moon
    return f'<circle cx="34" cy="14" r="9" fill="#fff8e1" {S2}/>' + star(16, 26, 11, PINK, S2) + f'<path d="M16 37 q-4 6 0 10 q4 4 -2 8" stroke="{LILAC}" stroke-width="2.4" fill="none"/>'


def maze(cols, rows, seed=4):
    """a perfect maze by depth-first search: returns the open walls and the path from the gate (bottom-left) to the centre"""
    random.seed(seed)
    seen = {(0, rows - 1)}; stack = [(0, rows - 1)]; links = set()
    while stack:
        x, y = stack[-1]
        nb = [(x + dx, y + dy) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= x + dx < cols and 0 <= y + dy < rows and (x + dx, y + dy) not in seen]
        if not nb: stack.pop(); continue
        n = random.choice(nb); links.add(frozenset(((x, y), n))); seen.add(n); stack.append(n)
    # path from the gate to the centre (BFS)
    goal = (cols // 2, rows // 2); prev = {(0, rows - 1): None}; q = [(0, rows - 1)]
    while q:
        c = q.pop(0)
        if c == goal: break
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n = (c[0] + dx, c[1] + dy)
            if n not in prev and frozenset((c, n)) in links: prev[n] = c; q.append(n)
    path = []; c = goal
    while c: path.append(c); c = prev[c]
    return links, path[::-1]


def scene():
    W, H = 1400, 820
    cols, rows = 11, 5
    X0, Y0, CW, CH = 70, 300, 116, 98
    links, path = maze(cols, rows)
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>'
    s += f'<linearGradient id="nsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{NIGHT}"/><stop offset="1" stop-color="{NIGHT2}"/></linearGradient>'
    s += '<linearGradient id="rainbow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f48fb1"/><stop offset=".33" stop-color="#ffd54f"/><stop offset=".66" stop-color="#80deea"/><stop offset="1" stop-color="#b39ddb"/></linearGradient>'
    s += '<radialGradient id="glw"><stop offset="0" stop-color="#fff59d" stop-opacity=".7"/><stop offset="1" stop-color="#fff59d" stop-opacity="0"/></radialGradient>'
    s += '<filter id="soft"><feGaussianBlur stdDeviation="3"/></filter></defs>'
    s += f'<rect width="{W}" height="{H}" fill="url(#nsk)"/>'
    random.seed(9)
    s += ''.join(f'<circle cx="{random.randint(0, W)}" cy="{random.randint(0, 260)}" r="{random.choice((1.2, 1.8, 2.4))}" fill="#fff" opacity="{random.choice((.5, .8, 1))}"/>' for _ in range(110))
    s += f'<g transform="translate(1220 130) scale(.9)">{moon_rabbit()}</g>'
    s += f'<g transform="translate(180 140)"><path d="M0 0 Q60 -60 140 -20" stroke="url(#rainbow)" stroke-width="14" fill="none" opacity=".75" stroke-linecap="round"/></g>'
    # the garden floor and the maze
    s += f'<rect x="{X0 - 30}" y="{Y0 - 30}" width="{cols * CW + 60}" height="{rows * CH + 60}" rx="30" fill="#3e8e6b"/>'
    s += f'<rect x="{X0}" y="{Y0}" width="{cols * CW}" height="{rows * CH}" fill="#5aa77f"/>'
    walls = []
    for x in range(cols):
        for y in range(rows):
            if x < cols - 1 and frozenset(((x, y), (x + 1, y))) not in links: walls.append(((x + 1) * CW, y * CH, (x + 1) * CW, (y + 1) * CH))
            if y < rows - 1 and frozenset(((x, y), (x, y + 1))) not in links: walls.append((x * CW, (y + 1) * CH, (x + 1) * CW, (y + 1) * CH))
    walls += [(0, 0, cols * CW, 0), (cols * CW, 0, cols * CW, rows * CH), (CW, rows * CH, cols * CW, rows * CH), (0, 0, 0, rows * CH)]
    for col, w in ((HEDGE2, 34), (HEDGE, 26)):
        s += ''.join(f'<path d="M{X0 + a} {Y0 + b} L{X0 + c} {Y0 + d}" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>' for a, b, c, d in walls)
    s += ''.join(f'<path d="M{X0 + a} {Y0 + b} L{X0 + c} {Y0 + d}" stroke="{GLOW}" stroke-width="3" stroke-linecap="round" opacity=".55" stroke-dasharray="2 14"/>' for a, b, c, d in walls)
    # the firefly path from the owl at the gate to the box in the middle
    pts = [(X0 + (x + .5) * CW, Y0 + (y + .5) * CH) for x, y in path]
    s += f'<polyline points="{" ".join(f"{a:.0f},{b:.0f}" for a, b in pts)}" fill="none" stroke="#fff59d" stroke-width="6" stroke-dasharray="1 18" stroke-linecap="round" opacity=".9"/>'
    s += ''.join(f'<circle cx="{a:.0f}" cy="{b:.0f}" r="20" fill="url(#glw)"/>' for a, b in pts[::3])
    # glowing mushrooms, hidden stars and a magic gate
    for (x, y), c in zip(((2, 1), (8, 3), (4, 3), (9, 0), (1, 2)), (PINK, '#80deea', GOLD, PINK, '#80deea')):
        cx, cy = X0 + (x + .5) * CW, Y0 + (y + .5) * CH + 20
        s += f'<circle cx="{cx}" cy="{cy - 14}" r="26" fill="{c}" opacity=".25" filter="url(#soft)"/><rect x="{cx - 5}" y="{cy - 14}" width="10" height="16" rx="4" fill="#fff8e1" {S2}/><path d="M{cx - 18} {cy - 12} Q{cx} {cy - 38} {cx + 18} {cy - 12}Z" fill="{c}" {S2}/>'
        s += ''.join(f'<circle cx="{cx + dx}" cy="{cy - 22}" r="3" fill="#fff"/>' for dx in (-7, 6))
    for x, y in ((10, 4), (3, 0), (7, 1)):
        cx, cy = X0 + (x + .5) * CW, Y0 + (y + .5) * CH
        s += f'<circle cx="{cx}" cy="{cy}" r="24" fill="url(#glw)"/>' + star(cx, cy, 13, GOLD, S2)
    s += f'<g transform="translate({X0 + 0.5 * CW} {Y0 + rows * CH + 34})"><path d="M-44 0 L-44 -60 Q0 -96 44 -60 L44 0" fill="none" stroke="{GOLD}" stroke-width="7"/>' + star(0, -84, 12, GOLD, S2) + '</g>'
    # the box in the middle, Appachchi in his wizard robe behind it, the owl ready at the gate
    bx, by = X0 + (cols // 2 + .5) * CW, Y0 + (rows // 2 + .5) * CH
    s += f'<circle cx="{bx}" cy="{by - 20}" r="90" fill="url(#glw)"/>'
    s += f'<g transform="translate({bx} {by + 10}) scale(.42)">{appachchi_in("magic")}</g><g transform="translate({bx} {by + 40}) scale(.42)">{magic_box()}</g>'
    s += f'<g transform="translate({X0 + 0.5 * CW} {Y0 + (rows - .5) * CH + 34}) scale(.42)">{owl()}</g>'
    # friends around the garden
    s += f'<g transform="translate(130 300) scale(.55)">{dragon(True)}</g>'
    s += f'<g transform="translate(1180 300) scale(.5) scale(-1 1)">{unicorn()}</g>'
    s += f'<g transform="translate(560 288) scale(.42)">{fairy_kid("#f48fb1")}</g><g transform="translate(840 288) scale(.42)">{fairy_kid("#4dd0e1", SKIN_T, True)}</g>'
    s += ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="#fff59d"/><circle cx="{x}" cy="{y}" r="9" fill="#fff59d" opacity=".25"/>' for x, y in ((300, 250), (420, 220), (980, 240), (700, 210), (1060, 270), (240, 780), (1300, 760)))
    return s + '</svg>'


def card(title, inner, view, note, w=200, h=220):
    return f'<figure><svg viewBox="{view}" width="{w}" height="{h}"><defs><linearGradient id="rainbow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f48fb1"/><stop offset=".33" stop-color="#ffd54f"/><stop offset=".66" stop-color="#80deea"/><stop offset="1" stop-color="#b39ddb"/></linearGradient></defs>{inner}</svg><figcaption><b>{title}</b><br><span>{note}</span></figcaption></figure>'


def sheet():
    chars = [
        ('Appachchi the wizard', appachchi_in('magic'), '-110 -340 240 360', 'Starry robe, pointed hat and a star wand. Stands behind the box.'),
        ('Wise owl', owl(), '-80 -160 160 170', 'Waits at the maze gate. Kids drag her to the box.'),
        ('Little dragon', dragon(True), '-90 -190 200 200', 'Puffs sparkly stars, not fire.'),
        ('Rainbow unicorn', unicorn(), '-120 -240 260 250', 'Leaves a rainbow behind as it walks.'),
        ('Fairy kids', fairy_kid('#f48fb1'), '-90 -280 200 300', 'Wings and star wands.'),
        ('Fairy kids, cheering', fairy_kid('#4dd0e1', SKIN_T, True), '-90 -280 210 300', 'Tap one and the wand sparkles.'),
        ('Moon rabbit', moon_rabbit(), '-80 -80 160 160', 'From the Sri Lankan folk tale: waves from the moon.'),
    ]
    skin = [
        ('The box', magic_box(), '-110 -160 220 180', 'Deep blue, gold stars and a star clasp.'),
        ('Box opening', magic_box(True), '-120 -270 240 290', 'The lid lifts, stars burst out.'),
        ('Reward: magic star', f'<g transform="translate(0 -40)">{star(0, 0, 36, GOLD, S)}<circle cx="-9" cy="-4" r="3.5" fill="{INK}"/><circle cx="9" cy="-4" r="3.5" fill="{INK}"/><path d="M-6 8 Q0 13 6 8" stroke="{INK}" stroke-width="2.5" fill="none"/></g>', '-60 -100 120 110', '"3 more magic stars to light!"'),
        ('Not yet lit', f'<g transform="translate(0 -40)">{star(0, 0, 36, "#cfd8dc", S)}</g>', '-60 -100 120 110', 'Grey until earned.'),
        ('Prize icon: wand', wand_icon(), '0 0 48 48', 'The prize.'),
        ('Sound icon: bell', bell_icon(), '0 0 48 48', 'Music and sounds.'),
        ('Meeting day: star kite', meet_icon(), '0 0 48 48', 'Flying past the moon.'),
    ]
    return '''<!DOCTYPE html><html><head><meta charset="utf-8"><title>Starry magic maze garden: concept</title><style>
body{font-family:Inter,Arial,sans-serif;background:#f6f1ff;color:#2b2150;margin:0;padding:28px 34px}h1{margin:0 0 4px;font-size:34px}h2{margin:26px 0 8px;font-size:22px}p.lead{margin:0 0 18px;color:#5e5480}
.scene{border-radius:22px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.25);width:1400px}.row{display:flex;flex-wrap:wrap;gap:14px}
figure{margin:0;background:#fff;border-radius:18px;padding:10px;width:200px;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.08)}figcaption{font-size:14px;line-height:1.35}figcaption span{color:#5e5480;font-size:13px}
.gate{display:flex;gap:24px;align-items:center}.gc{background:linear-gradient(#fff,#efe7ff);border-top:8px solid #7e57c2;border-radius:24px;padding:20px 26px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.gc .ayu{font-size:32px;font-weight:800;color:#5e35b1;margin-bottom:12px}.gc .b{background:#7e57c2;color:#fff;font-weight:800;font-size:20px;border-radius:999px;padding:14px 26px;box-shadow:0 5px 0 #4527a0}
.note{background:#fff;border-radius:16px;padding:14px 18px;max-width:700px;font-size:15px;line-height:1.5;box-shadow:0 4px 12px rgba(0,0,0,.06)}</style></head><body>
<h1>✨ Starry magic maze garden</h1><p class="lead">Concept sheet: a glowing hedge maze at night with Appachchi's magic box in the middle. Kids guide the owl along the firefly path, find hidden stars, and tap the mushrooms.</p>
<div class="scene">''' + scene() + '''</div>
<h2>Characters</h2><div class="row">''' + ''.join(card(*c) for c in chars) + '''</div>
<h2>The theme's things (skin)</h2><div class="row">''' + ''.join(card(*c) for c in skin) + '''</div>
<h2>Gate and how it plays</h2><div class="gate"><div class="gc"><div class="ayu">✨ Abracadabra!</div><span class="b">Tap to start your surprise</span></div>
<div class="note"><b>Reveal:</b> hedges grow up out of the ground and a line of fireflies lights the way to the box. <b>The maze:</b> drag the owl from the gate to the box; she giggles and stops at a wall; three hidden stars ring a bell when found; tapping the box always works too. <b>A new maze each reveal.</b> <b>Music:</b> harp and celesta twinkles with soft night sounds. <b>Care:</b> nothing scary, no religious or occult symbols, nothing from films.</div></div>
</body></html>'''


if __name__ == '__main__' and len(__import__('sys').argv) == 1:
    open('/home/claude/magic_sheet.html', 'w').write(sheet())
    print('ok')


# ================= for the app: front views, cheering variants and side views (walkers) =================
import json, sys
import side_chars as SC

FAIRIES = [('#f48fb1', SKIN), ('#4dd0e1', SKIN_T), ('#ffd54f', '#8d5524')]


def side_fairy(top, skin):
    s = SC.shadow()
    s += f'<path d="M-20 -140 Q-74 -186 -70 -116 Q-52 -108 -20 -118Z" fill="{GLOW}" opacity=".75" {S2}/>'
    s += SC.side_legs(skin=skin, foot=LILAC)
    s += f'<path d="M-26 -100 L28 -100 L36 -48 L-32 -48Z" fill="{LILAC}" {S}/><path d="M-32 -52 L36 -52" stroke="{GOLD}" stroke-width="4"/>'
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -98 L-26 -98Z" fill="{top}" {S}/>'
    s += arm('M4 -136 Q26 -150 34 -176', top, (36, -178), skin, f'<path d="M36 -178 L46 -214" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>' + star(48, -222, 10, GOLD, S2))
    s += SC.side_head(mustache=None, earring=False, skin=skin)
    y = -182
    s += f'<path d="M-36 {y-30} Q4 {y-48} 40 {y-30}" stroke="{GOLD}" stroke-width="5" fill="none"/>' + star(4, y - 46, 9, GOLD, S2)
    return s


def owl_fly(flap=False):
    """the owl flying across the night sky, facing right"""
    s = f'<ellipse cx="0" cy="-60" rx="34" ry="22" fill="#8d6e63" {S}/><ellipse cx="6" cy="-56" rx="18" ry="14" fill="#efe3cf"/>'
    s += f'<circle cx="30" cy="-72" r="18" fill="#8d6e63" {S}/><circle cx="36" cy="-74" r="8" fill="#fff" {S2}/><circle cx="37" cy="-74" r="4" fill="{INK}"/><path d="M46 -70 L52 -64 L44 -64Z" fill="#ffb300"/>'
    wing = 'M-6 -70 Q-20 -120 -50 -112 Q-30 -88 -14 -62Z' if not flap else 'M-6 -56 Q-24 -16 -54 -22 Q-32 -42 -16 -62Z'
    return s + f'<path d="{wing}" fill="#6d4c41" {S2}/><path d="M-34 -56 L-50 -50 L-46 -62Z" fill="#6d4c41" {S2}/>'


def comet():
    return f'<path d="M-90 -40 Q-40 -54 0 -60" stroke="url(#rainbow)" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>' + star(6, -60, 16, GOLD, S2)


MG = {
    'mg_owl': owl, 'mg_owl_flap': lambda: owl(True), 's_mg_owl': owl_fly, 's_mg_owl2': lambda: owl_fly(True),
    'mg_dragon': dragon, 'mg_dragon_puff': lambda: dragon(True), 'mg_unicorn': unicorn, 'mg_rabbit': moon_rabbit,
    'mg_box': magic_box, 'mg_comet': comet,
    'dad_magic': lambda: appachchi_in('magic'),
}
for i, (top, skin) in enumerate(FAIRIES):
    MG[f'mg_fairy{i+1}'] = (lambda top=top, skin=skin: fairy_kid(top, skin))
    MG[f'mg_fairy{i+1}_cheer'] = (lambda top=top, skin=skin: fairy_kid(top, skin, True))
    MG[f's_mg_fairy{i+1}'] = (lambda top=top, skin=skin: side_fairy(top, skin))


if __name__ == '__main__' and len(sys.argv) > 1:
    RB = '<defs><linearGradient id="rainbow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f48fb1"/><stop offset=".33" stop-color="#ffd54f"/><stop offset=".66" stop-color="#80deea"/><stop offset="1" stop-color="#b39ddb"/></linearGradient></defs>'
    data = {k: (RB + f() if 'url(#rainbow)' in f() else f()) for k, f in MG.items()}   # carries its own rainbow, so it draws anywhere
    js = ('/* Starry magic maze garden characters. Generated by tools/magic_chars.py (python3 tools/magic_chars.py js/magic.js); feet at (0,0), about 300 units tall.\n'
          ' */\n'
          '(function (g) {\n  g.Chibi = Object.assign(g.Chibi || {}, ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ');\n})(window);\n')
    open(sys.argv[1], 'w', encoding='utf-8').write(js)
    print('magic.js', len(js) // 1024, 'KB')
