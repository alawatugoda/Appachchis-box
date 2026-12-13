"""Snowy Christmas characters for Appachchi's Box, in the same cartoon style as make_chars.py.
Feet at (0,0), about 300 units tall. Side views face right.
Export: python3 tools/xmas_chars.py js/xmas.js"""
import json, sys
import make_chars as M
import side_chars as SC
from make_chars import S, S2, INK, SKIN, WHITE, RED, DRED, GOLD, GOLD2, HAIR, WOOD, head, body, arm, shadow

COAL = '#2b2b2b'; SNOW = '#ffffff'; SNOW2 = '#dfeaf5'; PINE = '#2e7d4f'; PINE2 = '#1f5e3a'
FUR = '#a0663a'; FUR2 = '#7a4a26'; FUR3 = '#e8c9a0'; CARROT = '#f28c28'


# ---------------- Santa ----------------
def santa_hat(y=-182, tip=(58, -250)):
    tx, ty = tip
    s = f'<path d="M-42 {y-18} Q-30 {y-80} 10 {y-84} Q40 {y-84} {tx} {ty}" fill="none"/>'
    s += f'<path d="M-40 {y-20} Q-34 {y-82} 6 {y-86} Q36 {y-88} {tx} {ty} Q34 {y-62} 40 {y-20}Z" fill="{RED}" {S}/>'
    s += f'<path d="M-46 {y-26} Q0 {y-44} 46 {y-26} L46 {y-10} Q0 {y-28} -46 {y-10}Z" fill="{SNOW}" {S}/>'
    s += f'<circle cx="{tx}" cy="{ty}" r="13" fill="{SNOW}" {S}/>'
    return s


def santa(laugh=False):
    s = shadow()
    # the sack over his left shoulder, behind him
    s += f'<path d="M-40 -150 Q-96 -170 -92 -110 Q-90 -72 -52 -76 Q-40 -110 -40 -150Z" fill="#b5651d" {S}/>'
    s += f'<path d="M-46 -150 Q-60 -168 -44 -176" stroke="{INK}" stroke-width="4" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-82 -128 Q-74 -114 -78 -96" stroke="#8a4a14" stroke-width="2.5" fill="none"/>'
    s += body(top=RED, sash=COAL, cloth=RED, border=SNOW, skin=COAL)
    s += f'<path d="M0 -146 L0 -44" stroke="{SNOW}" stroke-width="9"/><path d="M0 -146 L0 -44" stroke="#e8e8e8" stroke-width="2"/>'
    s += f'<rect x="-11" y="-106" width="22" height="16" rx="3" fill="none" stroke="{GOLD}" stroke-width="4"/>'
    s += arm('M-32 -134 Q-50 -150 -46 -168', RED, (-46, -170), '#ffffff')
    s += arm('M32 -134 Q56 -120 54 -100', RED, (54, -98), '#ffffff')
    s += f'<path d="M46 -110 L62 -110" stroke="{SNOW}" stroke-width="9" stroke-linecap="round"/>'
    s += head(eyes='happy' if laugh else 'open', mouth='grin' if laugh else 'smile', mustache=SNOW, beard=True, earrings=False)
    s += santa_hat()
    return s


# ---------------- snowman ----------------
def snowman():
    s = '<ellipse cx="0" cy="0" rx="70" ry="11" fill="rgba(40,60,90,.18)"/>'
    s += f'<circle cx="0" cy="-58" r="62" fill="{SNOW}" {S}/><path d="M-40 -30 Q-10 -6 36 -24" stroke="{SNOW2}" stroke-width="7" fill="none"/>'
    # stick arms that wave
    s += ('<g class="arm armL" style="transform-box:view-box;transform-origin:-38px -150px">'
          f'<path d="M-38 -150 L-96 -186 M-78 -175 L-86 -200 M-70 -170 L-98 -166" stroke="{WOOD}" stroke-width="7" stroke-linecap="round" fill="none"/></g>')
    s += ('<g class="arm armR" style="transform-box:view-box;transform-origin:38px -150px">'
          f'<path d="M38 -150 L96 -186 M78 -175 L86 -200 M70 -170 L98 -166" stroke="{WOOD}" stroke-width="7" stroke-linecap="round" fill="none"/></g>')
    s += f'<circle cx="0" cy="-150" r="46" fill="{SNOW}" {S}/><path d="M-30 -130 Q-6 -112 26 -128" stroke="{SNOW2}" stroke-width="6" fill="none"/>'
    for y in (-170, -148, -126):
        s += f'<circle cx="0" cy="{y}" r="6" fill="{COAL}"/>'
    s += f'<circle cx="0" cy="-222" r="38" fill="{SNOW}" {S}/>'
    # scarf
    s += f'<path d="M-34 -196 Q0 -180 34 -196 L36 -184 Q0 -166 -36 -184Z" fill="{RED}" {S2}/>'
    s += f'<path d="M18 -186 L34 -140 L20 -138 L8 -182Z" fill="{RED}" {S2}/><path d="M22 -146 L32 -146" stroke="{GOLD}" stroke-width="3"/>'
    # face: coal eyes, carrot nose, coal smile
    s += f'<circle cx="-13" cy="-232" r="5.5" fill="{COAL}"/><circle cx="13" cy="-232" r="5.5" fill="{COAL}"/>'
    s += f'<circle cx="-11" cy="-234" r="1.8" fill="#fff"/><circle cx="15" cy="-234" r="1.8" fill="#fff"/>'
    s += f'<path d="M0 -222 L36 -214 L0 -214Z" fill="{CARROT}" {S2}/>'
    s += ''.join(f'<circle cx="{x}" cy="{-203 + abs(x) * -0.12:.1f}" r="3" fill="{COAL}"/>' for x in (-14, -7, 0, 7, 14))
    s += f'<circle cx="-24" cy="-216" r="6" fill="#f08a80" opacity=".45"/><circle cx="24" cy="-216" r="6" fill="#f08a80" opacity=".45"/>'
    # top hat with a holly sprig
    s += f'<g class="hat"><rect x="-40" y="-262" width="80" height="10" rx="4" fill="{COAL}" {S2}/>'
    s += f'<rect x="-26" y="-314" width="52" height="54" rx="4" fill="{COAL}" {S2}/><rect x="-26" y="-276" width="52" height="10" fill="{RED}"/>'
    s += f'<path d="M14 -276 q8 -10 16 -2 q-8 2 -16 2Z M14 -276 q4 -12 14 -12 q-4 8 -14 12Z" fill="{PINE}"/><circle cx="14" cy="-274" r="4" fill="{RED}" {S2}/></g>'
    return s


# ---------------- carol singers ----------------
def beanie(color, pom, y=-182):
    s = f'<path d="M-44 {y-6} Q-46 {y-62} 0 {y-62} Q46 {y-62} 44 {y-6}Z" fill="{color}" {S}/>'
    s += f'<path d="M-46 {y-14} Q0 {y-30} 46 {y-14} L46 {y-2} Q0 {y-18} -46 {y-2}Z" fill="{SNOW}" {S2}/>'
    s += ''.join(f'<path d="M{x} {y-56} L{x} {y-24}" stroke="rgba(0,0,0,.12)" stroke-width="3"/>' for x in (-24, -8, 8, 24))
    s += f'<circle cx="0" cy="{y-66}" r="13" fill="{pom}" {S2}/>'
    return s


def caroler(coat, coat2, hat, pom, scarf, sing=False):
    s = shadow()
    s += body(top=coat, sash=None, cloth=coat, border=coat2, skin='#5d4037')
    s += ''.join(f'<circle cx="0" cy="{y}" r="3.5" fill="{coat2}" {S2}/>' for y in (-128, -112, -96, -80))
    s += f'<path d="M-30 -146 Q0 -130 30 -146 L32 -134 Q0 -118 -32 -134Z" fill="{scarf}" {S2}/><path d="M-20 -136 L-26 -100 L-14 -100 L-10 -134Z" fill="{scarf}" {S2}/>'
    # both hands hold a little carol book open
    s += arm('M-32 -132 Q-40 -112 -20 -108', coat, (-18, -108))
    s += arm('M32 -132 Q40 -112 20 -108', coat, (18, -108))
    s += f'<path d="M-30 -132 L0 -124 L30 -132 L30 -104 L0 -96 L-30 -104Z" fill="{DRED}" {S2}/>'
    s += f'<path d="M-26 -128 L0 -121 L26 -128 L26 -108 L0 -101 L-26 -108Z" fill="#fffaf0"/><path d="M0 -121 L0 -101" stroke="{INK}" stroke-width="1.5"/>'
    s += ''.join(f'<path d="M{a} {b} L{a + 18} {b + 4}" stroke="#bbb" stroke-width="1.5"/>' for a, b in ((-23, -124), (-23, -117), (-23, -110)))
    s += head(eyes='happy' if sing else 'open', mouth='blow' if sing else 'smile', earrings=False)
    s += beanie(hat, pom)
    if sing:
        s += f'<g fill="{INK}"><path d="M54 -236 l0 -24 l12 4 l0 6 l-10 -3 l0 17Z"/><ellipse cx="51" cy="-236" rx="5" ry="4"/></g>'
    return s


# ---------------- a wooden toy soldier ----------------
def toy_soldier():
    s = shadow()
    BLUE, BLUE2 = '#1f3f8a', '#142b61'
    s += body(top=RED, sash=WHITE, cloth=RED, border=GOLD, skin=BLUE)
    s += f'<path d="M-30 -142 L30 -100 M30 -142 L-30 -100" stroke="{WHITE}" stroke-width="7"/><circle cx="0" cy="-121" r="5" fill="{GOLD}" {S2}/>'
    s += arm('M-32 -134 Q-46 -114 -40 -94', RED, (-40, -92), SKIN)
    s += arm('M32 -134 Q46 -114 40 -94', RED, (40, -92), SKIN)
    s += f'<path d="M-38 -138 L-26 -144 M38 -138 L26 -144" stroke="{GOLD}" stroke-width="8" stroke-linecap="round"/>'
    s += head(mouth='smile', mustache=HAIR, earrings=False)
    # tall black hat with a gold plate and chin strap
    s += f'<path d="M-36 -206 L-34 -290 Q0 -304 34 -290 L36 -206Z" fill="{COAL}" {S}/>'
    s += f'<path d="M-36 -212 L36 -212" stroke="{GOLD}" stroke-width="6"/><path d="M-12 -262 L12 -262 L8 -236 L0 -230 L-8 -236Z" fill="{GOLD}" {S2}/>'
    s += f'<path d="M24 -292 L28 -318" stroke="{RED}" stroke-width="7" stroke-linecap="round"/>'
    return s


# ---------------- side views, facing right ----------------
def reindeer():
    s = '<ellipse cx="0" cy="0" rx="84" ry="10" fill="rgba(40,60,90,.16)"/>'
    for li, x in ((1, -52), (2, -28), (3, 30), (4, 54)):
        s += f'<g class="leg l{li}"><rect x="{x-9}" y="-66" width="18" height="62" rx="8" fill="{FUR2 if li in (2, 3) else FUR}" {S}/><rect x="{x-10}" y="-12" width="20" height="10" rx="3" fill="{COAL}"/></g>'
    s += f'<path d="M-70 -92 Q-90 -100 -86 -116 Q-74 -110 -66 -100Z" fill="{FUR3}" {S2}/>'
    s += f'<ellipse cx="0" cy="-86" rx="76" ry="36" fill="{FUR}" {S}/><ellipse cx="4" cy="-70" rx="54" ry="16" fill="{FUR3}" opacity=".7"/>'
    # a harness strap with little bells
    s += f'<path d="M30 -118 Q36 -84 30 -54" stroke="{RED}" stroke-width="9" fill="none"/>'
    s += ''.join(f'<circle cx="{32 + (i % 2) * 2}" cy="{-108 + i * 14}" r="5" fill="{GOLD}" {S2}/>' for i in range(4))
    # neck and head
    s += f'<path d="M44 -104 Q60 -150 74 -168 L98 -150 Q80 -120 70 -86Z" fill="{FUR}" {S}/>'
    s += f'<ellipse cx="96" cy="-170" rx="30" ry="24" fill="{FUR}" {S}/><ellipse cx="120" cy="-160" rx="16" ry="12" fill="{FUR3}" {S2}/>'
    s += f'<circle cx="132" cy="-162" r="6" fill="{COAL}"/>'
    s += f'<ellipse cx="100" cy="-176" rx="5" ry="7" fill="{INK}"/><circle cx="102" cy="-179" r="2" fill="#fff"/><circle cx="104" cy="-160" r="6" fill="#f08a80" opacity=".5"/>'
    s += f'<path d="M116 -150 Q124 -146 130 -150" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M78 -186 Q64 -196 62 -184 Q70 -178 80 -180Z" fill="{FUR2}" {S2}/>'
    # antlers
    s += (f'<path d="M86 -190 Q80 -224 64 -236 M80 -214 Q66 -214 58 -222 M74 -226 Q74 -244 82 -252 '
          f'M98 -192 Q104 -226 120 -238 M104 -216 Q116 -212 126 -220 M112 -230 Q112 -246 104 -256" '
          f'stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/>')
    s += (f'<path d="M86 -190 Q80 -224 64 -236 M80 -214 Q66 -214 58 -222 M74 -226 Q74 -244 82 -252 '
          f'M98 -192 Q104 -226 120 -238 M104 -216 Q116 -212 126 -220 M112 -230 Q112 -246 104 -256" '
          f'stroke="#d9b98a" stroke-width="4.5" fill="none" stroke-linecap="round"/>')
    return s


def penguin():
    s = SC.shadow()
    s += f'<g class="leg legL"><ellipse cx="-6" cy="-5" rx="16" ry="7" fill="{CARROT}" {S2}/></g><g class="leg legR"><ellipse cx="18" cy="-5" rx="16" ry="7" fill="{CARROT}" {S2}/></g>'
    s += f'<path d="M-30 -20 Q-46 -110 -12 -168 Q10 -196 34 -170 Q60 -120 44 -20 Q8 -6 -30 -20Z" fill="#263238" {S}/>'
    s += f'<path d="M0 -30 Q-10 -100 14 -150 Q40 -110 36 -32 Q18 -22 0 -30Z" fill="{SNOW}"/>'
    s += f'<path d="M-20 -116 Q-44 -84 -36 -58 Q-24 -80 -12 -96Z" fill="#37474f" {S2}/>'
    s += f'<circle cx="20" cy="-160" r="6" fill="{INK}"/><circle cx="22" cy="-162" r="2" fill="#fff"/><circle cx="26" cy="-146" r="5" fill="#f08a80" opacity=".55"/>'
    s += f'<path d="M34 -158 L56 -150 L34 -144Z" fill="{CARROT}" {S2}/>'
    s += f'<path d="M-14 -138 Q14 -124 40 -136 L40 -124 Q14 -112 -14 -126Z" fill="{RED}" {S2}/><path d="M-6 -128 L-18 -96 L-6 -94 L4 -124Z" fill="{RED}" {S2}/>'
    return s


def sleigh():
    """Santa in his sleigh, side view facing right; the runners are at y=0."""
    s = ''
    # gifts sack behind
    s += f'<path d="M-110 -110 Q-130 -170 -84 -176 Q-50 -170 -58 -110Z" fill="#b5651d" {S}/>'
    s += f'<rect x="-104" y="-196" width="34" height="30" rx="3" fill="#1f7a4a" {S2}/><path d="M-87 -196 L-87 -166" stroke="{GOLD}" stroke-width="4"/>'
    s += f'<rect x="-74" y="-188" width="28" height="24" rx="3" fill="#1f5fae" {S2}/><path d="M-60 -188 L-60 -164" stroke="{GOLD}" stroke-width="4"/>'
    # Santa (head and shoulders above the sleigh)
    s += f'<path d="M-40 -100 Q-40 -150 0 -152 Q40 -150 40 -100Z" fill="{RED}" {S}/>'
    s += f'<g transform="translate(0 -6) scale(.8)">{SC.side_head(eyes="happy", mouth="grin", mustache=SNOW, beard=SNOW, earring=False)}{santa_hat_side()}</g>'
    s += arm('M30 -132 Q60 -126 84 -136', RED, (86, -136), COAL)
    s += f'<path d="M88 -136 Q150 -150 210 -130" stroke="{INK}" stroke-width="3" fill="none"/>'
    # the sleigh body
    s += f'<path d="M-130 -110 Q-140 -30 -80 -26 L70 -26 Q110 -26 118 -70 Q124 -104 150 -110 Q128 -132 104 -104 Q92 -84 60 -84 L-60 -84 Q-70 -110 -130 -110Z" fill="{RED}" {S}/>'
    s += f'<path d="M-124 -92 Q-120 -42 -80 -40 L70 -40 Q100 -42 108 -70" stroke="{GOLD}" stroke-width="5" fill="none"/>'
    s += ''.join(f'<circle cx="{x}" cy="-56" r="5" fill="{GOLD}" {S2}/>' for x in (-90, -50, -10, 30, 70))
    # runners
    s += f'<path d="M-100 -26 L-96 -6 M80 -26 L84 -6" stroke="{GOLD2}" stroke-width="6"/>'
    s += f'<path d="M-130 -4 L130 -4 Q170 -4 168 -30 Q166 -44 150 -40" stroke="{INK}" stroke-width="11" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-130 -4 L130 -4 Q170 -4 168 -30 Q166 -44 150 -40" stroke="{GOLD}" stroke-width="6" fill="none" stroke-linecap="round"/>'
    return s


def santa_hat_side():
    y = -182
    return (f'<path d="M-40 {y-14} Q-36 {y-70} 10 {y-72} Q30 {y-74} 4 {y-110} Q-30 {y-96} -46 {y-60} Q-48 {y-30} -40 {y-14}Z" fill="{RED}" {S}/>'
            f'<path d="M-44 {y-20} Q4 {y-42} 48 {y-22} L48 {y-8} Q4 {y-28} -44 {y-6}Z" fill="{SNOW}" {S}/>'
            f'<circle cx="2" cy="{y-112}" r="12" fill="{SNOW}" {S}/>')


# ---------------- side views for the walkers on the card pages and the finale ----------------
def side_body2(top, cloth, border, sash, leg):
    s = SC.side_legs(skin=leg)
    s += f'<path d="M-26 -100 L28 -100 L36 -42 L-30 -42Z" fill="{cloth}" {S}/>'
    if border:
        s += f'<path d="M-29 -48 L35 -48" stroke="{border}" stroke-width="7"/>'
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -98 L-26 -98Z" fill="{top}" {S}/>'
    if sash:
        s += f'<path d="M-27 -106 L31 -106 L31 -94 L-27 -94Z" fill="{sash}" {S}/>'
    return s


def side_beanie(color, pom):
    Y = -182
    s = f'<path d="M-38 {Y-4} Q-42 {Y-62} 6 {Y-62} Q50 {Y-60} 46 {Y-10}Z" fill="{color}" {S}/>'
    s += f'<path d="M-40 {Y-14} Q6 {Y-34} 48 {Y-18} L48 {Y-6} Q6 {Y-22} -40 {Y-2}Z" fill="{SNOW}" {S2}/>'
    s += f'<circle cx="-6" cy="{Y-66}" r="12" fill="{pom}" {S2}/>'
    return s


def s_santa():
    s = SC.shadow()
    s += f'<path d="M-24 -150 Q-74 -164 -70 -104 Q-66 -70 -26 -78Z" fill="#b5651d" {S}/>'
    s += side_body2(RED, RED, SNOW, COAL, COAL)
    s += f'<rect x="-2" y="-106" width="18" height="14" rx="3" fill="none" stroke="{GOLD}" stroke-width="4"/>'
    s += arm('M4 -136 Q26 -124 34 -104', RED, (36, -102), '#ffffff')
    s += SC.side_head(eyes='happy', mouth='smile', mustache=SNOW, beard=SNOW, earring=False)
    s += santa_hat_side()
    return s


def s_caroler(coat, coat2, hat, pom, scarf):
    s = SC.shadow()
    s += side_body2(coat, coat, coat2, None, '#5d4037')
    s += f'<path d="M-20 -150 Q6 -136 30 -148 L30 -136 Q6 -124 -20 -138Z" fill="{scarf}" {S2}/>'
    s += f'<path d="M30 -128 L56 -120 L54 -98 L28 -104Z" fill="{DRED}" {S2}/><path d="M33 -124 L52 -118 L50 -101 L31 -106Z" fill="#fffaf0"/>'
    s += arm('M4 -136 Q22 -116 34 -110', coat, (36, -110))
    s += SC.side_head(eyes='happy', mouth='blow', mustache=None, earring=False) + side_beanie(hat, pom)
    return s


def s_toy_soldier():
    BLUE = '#1f3f8a'
    s = SC.shadow() + side_body2(RED, RED, GOLD, WHITE, BLUE)
    s += arm('M4 -136 Q14 -116 10 -96', RED, (10, -94))
    s += SC.side_head(mustache=HAIR, earring=False)
    s += f'<path d="M-32 -206 L-30 -290 Q6 -304 40 -290 L42 -206Z" fill="{COAL}" {S}/><path d="M-32 -212 L42 -212" stroke="{GOLD}" stroke-width="6"/>'
    s += f'<path d="M10 -262 L30 -262 L26 -236 L20 -230 L14 -236Z" fill="{GOLD}" {S2}/><path d="M30 -292 L34 -318" stroke="{RED}" stroke-width="7" stroke-linecap="round"/>'
    return s


XMAS = {
    'x_santa': santa, 'x_santa_laugh': lambda: santa(True),
    'x_snowman': snowman,
    'x_carol_red': lambda: caroler('#c62828', '#8e1b1b', '#1f6f4a', SNOW, '#f2b705'),
    'x_carol_red_sing': lambda: caroler('#c62828', '#8e1b1b', '#1f6f4a', SNOW, '#f2b705', True),
    'x_carol_green': lambda: caroler('#2e7d4f', '#1f5e3a', '#c62828', SNOW, '#ffffff'),
    'x_carol_green_sing': lambda: caroler('#2e7d4f', '#1f5e3a', '#c62828', SNOW, '#ffffff', True),
    'x_carol_blue': lambda: caroler('#1f5fae', '#163f75', '#f2b705', '#c62828', '#c62828'),
    'x_carol_blue_sing': lambda: caroler('#1f5fae', '#163f75', '#f2b705', '#c62828', '#c62828', True),
    'x_toy_soldier': toy_soldier,
    's_reindeer': reindeer, 's_penguin': penguin, 's_sleigh': sleigh,
    'x_santa_hat': lambda: santa_hat(),
    's_santa': s_santa, 's_toy_soldier': s_toy_soldier,
    's_carol_red': lambda: s_caroler('#c62828', '#8e1b1b', '#1f6f4a', SNOW, '#f2b705'),
    's_carol_green': lambda: s_caroler('#2e7d4f', '#1f5e3a', '#c62828', SNOW, '#ffffff'),
    's_carol_blue': lambda: s_caroler('#1f5fae', '#163f75', '#f2b705', '#c62828', '#c62828'),
}

from costumes import appachchi_in
XMAS['dad_christmas'] = lambda: appachchi_in('christmas')   # Appachchi in his Santa coat, behind the box

if __name__ == '__main__':
    out = sys.argv[1]
    data = {k: f() for k, f in XMAS.items()}
    js = ('/* Snowy Christmas characters. Generated by tools/xmas_chars.py (python3 tools/xmas_chars.py js/xmas.js); feet at (0,0), about 300 units tall. */\n'
          '(function (g) {\n  g.Chibi = Object.assign(g.Chibi || {}, ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ');\n})(window);\n')
    open(out, 'w', encoding='utf-8').write(js)
    print('xmas.js', len(js) // 1024, 'KB')
