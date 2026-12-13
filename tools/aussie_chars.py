"""Aussie Summer Christmas: concept drawings for Appachchi's Box, in the same cartoon style as make_chars.py.
Feet at (0,0), about 300 units tall. Run: python3 tools/aussie_chars.py  → writes /home/claude/aussie_sheet.html"""
import make_chars as M
from costumes import appachchi_in
from make_chars import S, S2, INK, SKIN, WHITE, RED, DRED, GOLD, GOLD2, HAIR, WOOD, head, body, arm, shadow

SAND = '#f3d9a4'; SAND2 = '#e2bf7c'; SEA = '#29b6d8'; SEA2 = '#0f8fb5'; SKY = '#bfeaff'
GUM = '#7fa37a'; GUM2 = '#5b8257'; ROO = '#c8834a'; ROO2 = '#a4643a'; ROO3 = '#f1d3ae'
KOALA = '#9aa3ab'; KOALA2 = '#7d868f'; KOALA3 = '#e9eef2'; WOM = '#8a6a4f'; WOM2 = '#6e523b'
YELLOW = '#ffd54f'; TEAL = '#26a69a'; COAL = '#2b2b2b'; ORANGE = '#ff8f00'


def santa_hat(y=-182, tip=(58, -250)):
    tx, ty = tip
    s = f'<path d="M-40 {y-20} Q-34 {y-82} 6 {y-86} Q36 {y-88} {tx} {ty} Q34 {y-62} 40 {y-20}Z" fill="{RED}" {S}/>'
    s += f'<path d="M-46 {y-26} Q0 {y-44} 46 {y-26} L46 {y-10} Q0 {y-28} -46 {y-10}Z" fill="#fff" {S}/>'
    return s + f'<circle cx="{tx}" cy="{ty}" r="13" fill="#fff" {S}/>'


def sunnies(y=-184, frame='#263238', lens='#1e88e5'):
    return (f'<path d="M-30 {y-6} L30 {y-6}" stroke="{frame}" stroke-width="4"/>'
            f'<rect x="-31" y="{y-10}" width="26" height="18" rx="8" fill="{lens}" stroke="{frame}" stroke-width="3.5"/>'
            f'<rect x="5" y="{y-10}" width="26" height="18" rx="8" fill="{lens}" stroke="{frame}" stroke-width="3.5"/>'
            f'<path d="M-25 {y-5} L-17 {y-5} M11 {y-5} L19 {y-5}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>')


def surfboard(x, y, h=230, c1=YELLOW, c2=TEAL, tilt=0):
    return (f'<g transform="translate({x} {y}) rotate({tilt})"><path d="M0 {-h} Q30 {-h*0.7} 26 -20 Q0 6 -26 -20 Q-30 {-h*0.7} 0 {-h}Z" fill="{c1}" {S}/>'
            f'<path d="M-24 {-h*0.45} Q0 {-h*0.5} 24 {-h*0.45} L22 {-h*0.38} Q0 {-h*0.43} -22 {-h*0.38}Z" fill="{c2}"/>'
            f'<path d="M0 {-h+14} L0 -10" stroke="{c2}" stroke-width="3" opacity=".6"/></g>')


# ---------------- surfing Santa ----------------
def surf_santa(laugh=False):
    s = shadow()
    s += surfboard(-62, 0, 250, tilt=-6)
    s += body(top=RED, sash=None, cloth=RED, border='#fff', skin=SKIN)
    # a white singlet trim and hibiscus print on the board shorts
    s += f'<path d="M-30 -140 Q0 -120 30 -140" stroke="#fff" stroke-width="7" fill="none"/>'
    for (fx, fy) in ((-20, -70), (18, -58), (-2, -82)):
        s += ''.join(f'<ellipse cx="{fx}" cy="{fy-6}" rx="4" ry="7" fill="{YELLOW}" transform="rotate({a} {fx} {fy})"/>' for a in (0, 72, 144, 216, 288)) + f'<circle cx="{fx}" cy="{fy}" r="3" fill="{ORANGE}"/>'
    s += arm('M-32 -134 Q-52 -140 -58 -170', SKIN, (-58, -172))
    s += arm('M32 -134 Q60 -150 66 -184', SKIN, (66, -186))
    s += head(eyes='happy' if laugh else 'open', mouth='grin' if laugh else 'smile', mustache='#fff', beard=True, earrings=False)
    s += sunnies()
    s += santa_hat()
    return s


# ---------------- kangaroo (with a joey) ----------------
def kangaroo():
    s = '<ellipse cx="10" cy="0" rx="78" ry="10" fill="rgba(58,31,18,.16)"/>'
    s += f'<path d="M-30 -40 Q-90 -30 -120 -4 Q-92 -6 -24 -14Z" fill="{ROO2}" {S}/>'   # the big tail
    s += f'<ellipse cx="-22" cy="-6" rx="34" ry="9" fill="{ROO2}" {S}/><ellipse cx="34" cy="-6" rx="34" ry="9" fill="{ROO2}" {S}/>'   # long feet
    s += f'<path d="M-40 -30 Q-52 -110 -16 -160 Q10 -180 34 -160 Q66 -110 52 -30 Q8 -10 -40 -30Z" fill="{ROO}" {S}/>'
    s += f'<path d="M-18 -40 Q-26 -100 6 -128 Q36 -100 30 -40 Q6 -30 -18 -40Z" fill="{ROO3}"/>'
    # the pouch with a little joey peeking out
    s += f'<path d="M-16 -86 Q6 -72 30 -86 Q30 -50 6 -46 Q-16 -50 -16 -86Z" fill="{ROO3}" {S2}/>'
    s += f'<ellipse cx="7" cy="-92" rx="15" ry="13" fill="{ROO}" {S2}/><path d="M-4 -102 L-8 -118 L2 -106Z M14 -104 L20 -120 L22 -104Z" fill="{ROO}" {S2}/>'
    s += f'<circle cx="2" cy="-94" r="2.6" fill="{INK}"/><circle cx="12" cy="-94" r="2.6" fill="{INK}"/><ellipse cx="7" cy="-86" rx="3" ry="2" fill="{INK}"/>'
    s += f'<path d="M-24 -128 Q-44 -110 -34 -96" stroke="{INK}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M-24 -128 Q-44 -110 -34 -96" stroke="{ROO}" stroke-width="9" stroke-linecap="round" fill="none"/>'
    s += f'<path d="M40 -128 Q60 -112 50 -98" stroke="{INK}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M40 -128 Q60 -112 50 -98" stroke="{ROO}" stroke-width="9" stroke-linecap="round" fill="none"/>'
    # head with tall ears
    s += f'<path d="M-6 -214 Q-22 -262 -6 -270 Q8 -250 6 -212Z M22 -212 Q30 -262 46 -264 Q50 -240 34 -208Z" fill="{ROO}" {S}/>'
    s += f'<path d="M-4 -222 Q-12 -250 -6 -258 Q2 -244 2 -222Z M26 -220 Q32 -248 40 -252 Q42 -236 32 -218Z" fill="#f2a7b0"/>'
    s += f'<ellipse cx="14" cy="-186" rx="34" ry="30" fill="{ROO}" {S}/><ellipse cx="26" cy="-174" rx="20" ry="14" fill="{ROO3}" {S2}/>'
    s += f'<ellipse cx="34" cy="-180" rx="5" ry="4" fill="{INK}"/>'
    for x in (2, 24):
        s += f'<ellipse cx="{x}" cy="-196" rx="5.5" ry="7" fill="{INK}"/><circle cx="{x+2}" cy="-199" r="2" fill="#fff"/>'
    s += f'<path d="M18 -168 Q26 -162 34 -168" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="-8" cy="-180" r="6" fill="#f08a80" opacity=".5"/>'
    # a little Santa hat between the ears
    s += f'<path d="M-6 -212 Q6 -236 30 -234 Q44 -230 50 -214 Q22 -206 -6 -212Z" fill="{RED}" {S2}/><path d="M-10 -212 Q20 -202 52 -214 L52 -206 Q20 -194 -10 -204Z" fill="#fff" {S2}/>'
    return s


# ---------------- koala (with a gum leaf) ----------------
def koala():
    s = shadow()
    s += f'<ellipse cx="-20" cy="-8" rx="20" ry="10" fill="{KOALA2}" {S}/><ellipse cx="20" cy="-8" rx="20" ry="10" fill="{KOALA2}" {S}/>'
    s += f'<ellipse cx="0" cy="-66" rx="52" ry="60" fill="{KOALA}" {S}/><ellipse cx="0" cy="-58" rx="32" ry="40" fill="{KOALA3}"/>'
    # paws holding a gum leaf and a little parcel
    s += f'<path d="M-10 -96 Q14 -130 40 -112 Q22 -88 -10 -96Z" fill="{GUM}" {S2}/><path d="M-6 -98 Q16 -110 34 -110" stroke="{GUM2}" stroke-width="2" fill="none"/>'
    s += f'<ellipse cx="-30" cy="-92" rx="14" ry="11" fill="{KOALA2}" {S}/><ellipse cx="30" cy="-92" rx="14" ry="11" fill="{KOALA2}" {S}/>'
    # big fluffy ears, round head, the big black nose
    for x in (-50, 50):
        s += f'<circle cx="{x}" cy="-190" r="32" fill="{KOALA}" {S}/><circle cx="{x}" cy="-190" r="18" fill="{KOALA3}"/>'
    s += f'<ellipse cx="0" cy="-168" rx="54" ry="48" fill="{KOALA}" {S}/>'
    s += f'<path d="M-12 -176 Q-14 -140 0 -136 Q14 -140 12 -176 Q0 -184 -12 -176Z" fill="#37393d" {S2}/><path d="M-6 -170 Q-4 -160 -6 -152" stroke="#fff" stroke-width="2.5" opacity=".5" fill="none"/>'
    for x in (-24, 24):
        s += f'<ellipse cx="{x}" cy="-180" rx="5.5" ry="7" fill="{INK}"/><circle cx="{x+2}" cy="-183" r="2" fill="#fff"/>'
    s += f'<path d="M-8 -126 Q0 -120 8 -126" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    s += f'<circle cx="-34" cy="-158" r="7" fill="#f08a80" opacity=".5"/><circle cx="34" cy="-158" r="7" fill="#f08a80" opacity=".5"/>'
    return s


# ---------------- wombat ----------------
def wombat():
    s = '<ellipse cx="0" cy="0" rx="76" ry="10" fill="rgba(58,31,18,.16)"/>'
    for li, x in ((1, -46), (2, -24), (3, 26), (4, 48)):
        s += f'<g class="leg l{li}"><rect x="{x-11}" y="-34" width="22" height="32" rx="10" fill="{WOM2}" {S}/></g>'
    s += f'<ellipse cx="0" cy="-58" rx="72" ry="46" fill="{WOM}" {S}/><ellipse cx="-6" cy="-40" rx="46" ry="14" fill="#a3826a" opacity=".6"/>'
    s += f'<ellipse cx="68" cy="-74" rx="36" ry="32" fill="{WOM}" {S}/>'
    s += f'<path d="M50 -104 Q46 -122 58 -120 Q62 -110 60 -102Z M76 -104 Q80 -122 90 -116 Q88 -106 82 -100Z" fill="{WOM2}" {S2}/>'
    s += f'<ellipse cx="96" cy="-68" rx="12" ry="10" fill="#3b2c22" {S2}/>'
    s += f'<ellipse cx="72" cy="-82" rx="5" ry="6.5" fill="{INK}"/><circle cx="74" cy="-85" r="2" fill="#fff"/><circle cx="78" cy="-64" r="6" fill="#f08a80" opacity=".5"/>'
    s += f'<path d="M84 -54 Q92 -50 98 -54" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    # tinsel round its neck
    s += f'<path d="M40 -96 Q48 -60 42 -34" stroke="{GOLD}" stroke-width="9" fill="none" stroke-dasharray="4 3"/>'
    return s


# ---------------- surf lifesaver kid and the BBQ uncle ----------------
def lifesaver():
    s = shadow()
    s += body(top=YELLOW, sash=None, cloth=RED, border=None, skin='#c68642')
    s += f'<path d="M-32 -126 L32 -126" stroke="{RED}" stroke-width="6"/>'
    s += arm('M-32 -134 Q-52 -120 -54 -98', YELLOW, (-54, -96), '#c68642')
    s += arm('M32 -134 Q58 -150 60 -176', YELLOW, (60, -178), '#c68642', f'<path d="M60 -178 L60 -246" stroke="{INK}" stroke-width="4"/><path d="M60 -246 L104 -232 L60 -214Z" fill="{RED}" {S2}/><path d="M60 -246 L104 -232 L60 -230Z" fill="{YELLOW}"/>')
    s += head(skin='#c68642', eyes='open', mouth='smile', earrings=False)
    # the red and yellow quartered cap
    s += f'<path d="M-44 -190 Q-44 -236 0 -238 Q44 -236 44 -190 Q0 -206 -44 -190Z" fill="{RED}" {S}/><path d="M0 -238 Q22 -236 44 -190 Q22 -198 0 -200Z M-44 -190 Q-22 -198 0 -200 L0 -238 Q-22 -236 -44 -190Z" fill="{YELLOW}" opacity="0"/>'
    s += f'<path d="M0 -238 Q-24 -236 -42 -204 Q-22 -206 0 -204Z" fill="{YELLOW}"/><path d="M0 -204 Q22 -206 42 -204 Q36 -192 24 -194 L0 -196Z" fill="{YELLOW}"/>'
    s += f'<path d="M-44 -190 Q-44 -236 0 -238 Q44 -236 44 -190" fill="none" {S}/><path d="M-6 -196 Q18 -186 52 -194" stroke="{INK}" stroke-width="3" fill="none"/>'
    s += f'<path d="M-14 -168 L-8 -164 M8 -164 L14 -168" stroke="#fff" stroke-width="3" opacity=".7"/>'   # zinc on the nose
    s += f'<path d="M-6 -178 Q0 -172 6 -178" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
    return s


def bbq_uncle():
    s = shadow()
    s += body(top='#4fc3f7', sash=None, cloth='#37474f', border=None, skin=SKIN)
    s += f'<path d="M-26 -146 L26 -146 L30 -46 L-30 -46Z" fill="#fff" {S}/><path d="M-26 -146 Q0 -168 26 -146" stroke="{INK}" stroke-width="3" fill="none"/>'
    s += f'<path d="M0 -76 C-22 -92 -14 -114 0 -100 C14 -114 22 -92 0 -76Z" fill="{RED}" {S2}/>'   # a heart on the apron
    s += arm('M-32 -134 Q-56 -124 -58 -100', '#4fc3f7', (-58, -98))
    s += arm('M32 -134 Q60 -140 72 -160', '#4fc3f7', (72, -162), extra=f'<path d="M72 -162 L118 -196 M76 -158 L122 -190" stroke="#90a4ae" stroke-width="5" stroke-linecap="round"/>')
    s += head(eyes='happy', mouth='grin', mustache=HAIR, earrings=False)
    s += f'<path d="M-46 -196 Q-48 -232 0 -234 Q48 -232 46 -196 Q0 -212 -46 -196Z" fill="#f5e6c8" {S}/><path d="M-62 -196 Q0 -186 62 -196 Q60 -204 46 -206 Q0 -214 -46 -206 Q-60 -204 -62 -196Z" fill="#f5e6c8" {S}/>'
    s += f'<path d="M-44 -206 Q0 -216 44 -206" stroke="{RED}" stroke-width="5" fill="none"/>'
    return s


def bbq():
    s = '<ellipse cx="0" cy="0" rx="80" ry="10" fill="rgba(58,31,18,.16)"/>'
    s += f'<path d="M-50 -2 L-40 -70 M50 -2 L40 -70" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>'
    s += f'<path d="M-70 -70 L70 -70 Q66 -110 0 -112 Q-66 -110 -70 -70Z" fill="#37474f" {S}/>'
    s += f'<rect x="-76" y="-78" width="152" height="12" rx="5" fill="#546e7a" {S2}/>'
    for i, x in enumerate((-44, -14, 16, 46)):
        s += f'<rect x="{x-14}" y="-90" width="28" height="12" rx="6" fill="#a1502a" {S2}/><path d="M{x-8} -84 L{x+8} -84" stroke="#6d2f14" stroke-width="2"/>'
    for i, x in enumerate((-30, 6, 40)):
        s += f'<path d="M{x} -100 Q{x-10} -120 {x} -138 Q{x+10} -156 {x} -172" stroke="#cfd8dc" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>'
    return s


# ---------------- the skin: Esky box, starfish reward, icons ----------------
def esky(open_=False):
    s = '<ellipse cx="0" cy="0" rx="92" ry="10" fill="rgba(58,31,18,.16)"/>'
    s += f'<rect x="-84" y="-108" width="168" height="104" rx="16" fill="#1e88e5" {S}/>'
    s += f'<rect x="-84" y="-40" width="168" height="36" rx="12" fill="#fff" {S}/>'
    s += f'<path d="M-50 -74 L50 -74" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'
    s += f'<rect x="-100" y="-86" width="16" height="30" rx="5" fill="#fff" {S2}/><rect x="84" y="-86" width="16" height="30" rx="5" fill="#fff" {S2}/>'
    if open_:
        s += f'<g opacity=".95">' + ''.join(f'<path d="M0 -118 L{dx} -230" stroke="{YELLOW}" stroke-width="7" stroke-linecap="round"/>' for dx in (-100, -50, 0, 50, 100)) + '</g>'
    lift = -40 if open_ else 0
    s += f'<g transform="translate({-14 if open_ else 0} {lift}) rotate({-12 if open_ else 0} -90 -128)"><rect x="-90" y="-128" width="180" height="26" rx="12" fill="#fff" {S}/>'
    s += f'<rect x="-40" y="-142" width="80" height="16" rx="8" fill="#1e88e5" {S2}/></g>'
    # tinsel and a Christmas bow on the side
    s += f'<path d="M-84 -100 Q-40 -86 0 -100 Q40 -86 84 -100" stroke="{GOLD}" stroke-width="6" fill="none" stroke-dasharray="5 3"/>'
    s += f'<path d="M58 -64 q16 -14 22 4 q-14 4 -22 -4Z M58 -64 q-16 -14 -22 4 q14 4 22 -4Z" fill="{RED}" {S2}/><circle cx="58" cy="-64" r="5" fill="{RED}" {S2}/>'
    return s


def starfish(lit=True, cy=-36):
    import math
    o = cy + 36
    c = '#ff8a65' if lit else '#d7ccc8'
    pts = []
    for i in range(10):
        r = 34 if i % 2 == 0 else 15
        a = -math.pi / 2 + i * math.pi / 5
        pts.append(f'{r*math.cos(a):.1f},{r*math.sin(a)+cy:.1f}')
    s = f'<polygon points="{" ".join(pts)}" fill="{c}" {S}/>'
    s += ''.join(f'<circle cx="{14*math.cos(-math.pi/2+i*2*math.pi/5):.1f}" cy="{14*math.sin(-math.pi/2+i*2*math.pi/5)+cy:.1f}" r="2.6" fill="#fff" opacity=".7"/>' for i in range(5))
    if lit:
        s += f'<ellipse cx="-6" cy="{cy-4}" rx="3.5" ry="4.5" fill="{INK}"/><ellipse cx="6" cy="{cy-4}" rx="3.5" ry="4.5" fill="{INK}"/><path d="M-5 {cy+5} Q0 {cy+9} 5 {cy+5}" stroke="{INK}" stroke-width="2" fill="none" stroke-linecap="round"/>'
        s += f'<path d="M-44 {cy-34} L-36 {cy-26} M44 {cy-34} L36 {cy-26} M0 {cy-50} L0 {cy-40}" stroke="{YELLOW}" stroke-width="4" stroke-linecap="round"/>'
    return s


def thongs():   # the sound / celebration icon: a pair of thongs (flip-flops)
    s = ''
    for x, c in ((-22, '#ec407a'), (22, '#29b6f6')):
        s += f'<ellipse cx="{x}" cy="-50" rx="18" ry="44" fill="{c}" {S}/><path d="M{x} -72 L{x-12} -48 M{x} -72 L{x+12} -48" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="{x}" cy="-72" r="4" fill="#fff"/>'
    return s


def sun_hat():   # the sun in a Santa hat
    s = ''.join(f'<path d="M0 -60 L0 -118" stroke="{ORANGE}" stroke-width="8" stroke-linecap="round" transform="rotate({a} 0 -60)"/>' for a in range(0, 360, 30))
    s += f'<circle cx="0" cy="-60" r="40" fill="{YELLOW}" {S}/>'
    s += sunnies(-64, lens='#263238').replace('-30 ', '-30 ')
    s += f'<path d="M-12 -40 Q0 -32 12 -40" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-36 -86 Q-10 -140 30 -128 Q48 -122 56 -104 Q10 -108 -36 -86Z" fill="{RED}" {S2}/><path d="M-40 -84 Q0 -104 40 -96 L40 -86 Q0 -94 -40 -74Z" fill="#fff" {S2}/><circle cx="58" cy="-102" r="9" fill="#fff" {S2}/>'
    return s


def sand_tree():   # a Christmas tree made of sand, with shells
    s = '<ellipse cx="0" cy="0" rx="70" ry="9" fill="rgba(58,31,18,.14)"/>'
    s += f'<path d="M-64 -4 L0 -170 L64 -4Z" fill="{SAND}" {S}/><path d="M-40 -60 L40 -60 M-24 -104 L24 -104" stroke="{SAND2}" stroke-width="5"/>'
    for (x, y, c) in ((-30, -24, '#f48fb1'), (18, -44, '#fff'), (-8, -80, '#ffcc80'), (16, -118, '#f48fb1'), (34, -18, '#fff')):
        s += f'<path d="M{x-7} {y} Q{x} {y-12} {x+7} {y} Z" fill="{c}" {S2}/>'
    s += f'<g transform="translate(0 -170) scale(.8)">' + starfish(True, 0) + '</g>'
    return s


def gum_tree(x, y, k=1):
    return (f'<g transform="translate({x} {y}) scale({k})"><path d="M-10 0 Q-6 -120 -30 -220 M-6 -110 Q30 -170 60 -200" stroke="#e8dccb" stroke-width="22" fill="none" stroke-linecap="round"/>'
            f'<path d="M-10 0 Q-6 -120 -30 -220 M-6 -110 Q30 -170 60 -200" stroke="#cdbba3" stroke-width="6" fill="none" stroke-dasharray="10 18" stroke-linecap="round"/>'
            + ''.join(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{c}" {S2}/>' for cx, cy, rx, ry, c in
                      ((-40, -240, 70, 40, GUM2), (40, -230, 74, 42, GUM), (-6, -276, 64, 40, GUM), (70, -200, 46, 30, GUM2))) + '</g>')


def umbrella(x, y):
    s = f'<g transform="translate({x} {y})"><path d="M0 0 L0 -170" stroke="{INK}" stroke-width="6"/>'
    cols = [RED, '#fff', RED, '#fff', RED, '#fff']
    for i in range(6):
        a0 = -110 + i * 36.7; a1 = a0 + 36.7
        s += f'<path d="M0 -170 L{a0} -120 Q{(a0+a1)/2} -134 {a1} -120Z" fill="{cols[i]}" {S2}/>'
    return s + '</g>'


def flags(x, y):
    return (f'<g transform="translate({x} {y})"><path d="M0 0 L0 -150" stroke="{INK}" stroke-width="5"/><rect x="0" y="-150" width="56" height="38" fill="{RED}" {S2}/>'
            f'<path d="M0 -131 L56 -131 L56 -112 L0 -112Z" fill="{YELLOW}"/><rect x="0" y="-150" width="56" height="38" fill="none" {S2}/></g>')


def place(svg, x, y, k=1, flip=False):
    sx = -k if flip else k
    return f'<g transform="translate({x} {y}) scale({sx} {k})">{svg}</g>'


# ---------------- the concept sheet ----------------
def scene():
    W, H = 1400, 760
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'
    s += f'<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd3ff"/><stop offset="1" stop-color="{SKY}"/></linearGradient></defs>'
    s += f'<rect width="{W}" height="{H}" fill="url(#sky)"/>'
    s += place(sun_hat(), 1200, 200, 1.1)
    for cx, cy in ((260, 110), (640, 70), (900, 130)):
        s += f'<g fill="#fff" opacity=".9"><ellipse cx="{cx}" cy="{cy}" rx="60" ry="20"/><ellipse cx="{cx+30}" cy="{cy-14}" rx="36" ry="20"/></g>'
    # sea with waves
    s += f'<path d="M0 330 L{W} 330 L{W} 470 L0 470Z" fill="{SEA}"/>'
    s += ''.join(f'<path d="M{x} {y} q20 -12 40 0 q20 12 40 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>' for x in range(20, W, 170) for y in (360, 410))
    s += f'<path d="M0 450 Q350 420 700 450 T{W} 446 L{W} {H} L0 {H}Z" fill="{SAND}"/>'
    s += f'<path d="M0 452 Q350 422 700 452 T{W} 448" stroke="#fff" stroke-width="8" fill="none" opacity=".8"/>'
    s += gum_tree(80, 520, 0.9) + gum_tree(1330, 520, 0.8)
    s += umbrella(1020, 600) + flags(1240, 600)
    s += place(sand_tree(), 300, 650, 0.9)
    s += place(bbq(), 1250, 690, 0.8) + place(bbq_uncle(), 1120, 700, 0.75)
    s += place(appachchi_in('aussie'), 700, 600, 0.95)   # Appachchi always stands behind the box, in the theme's clothes
    s += place(surf_santa(True), 960, 500, 0.5)   # Santa comes up from the surf
    s += place(esky(False), 700, 680, 0.95)
    s += place(kangaroo(), 480, 700, 0.8) + place(koala(), 900, 700, 0.75) + place(wombat(), 140, 720, 0.7)
    s += place(lifesaver(), 560, 470, 0.45)
    s += place(surfboard(0, 0, 170, '#ec407a', '#fff', 8), 420, 520, 1)
    return s + '</svg>'


def card(title, svg_inner, view, note):
    return (f'<figure><svg viewBox="{view}" width="200" height="220">{svg_inner}</svg>'
            f'<figcaption><b>{title}</b><br><span>{note}</span></figcaption></figure>')


def sheet():
    chars = [
        ('Surfing Santa', surf_santa(), '-130 -280 260 300', 'Board shorts, sunnies, surfboard. Stands at the Esky.'),
        ('Kangaroo + joey', kangaroo(), '-130 -290 260 310', 'Hops past; a joey peeks from the pouch.'),
        ('Koala', koala(), '-120 -240 240 260', 'Sleepy, hugs a gum leaf. Laughs when tapped.'),
        ('Wombat', wombat(), '-90 -150 220 170', 'Waddles by in tinsel.'),
        ('Lifesaver kid', lifesaver(), '-110 -270 240 290', 'Red-yellow cap, waves the beach flag.'),
        ('BBQ uncle', bbq_uncle(), '-100 -260 240 280', 'Apron and tongs at the barbie.'),
    ]
    skin = [
        ('The box: an Esky', esky(), '-120 -170 240 190', 'Blue cooler with tinsel and a bow.'),
        ('Box opening', esky(True), '-120 -250 240 270', 'Lid pops, sun rays burst out.'),
        ('Reward: starfish', starfish(True), '-60 -100 120 110', 'One per card. "3 more starfish!"'),
        ('Not yet lit', starfish(False), '-60 -100 120 110', 'Grey until earned.'),
        ('Sun in a Santa hat', sun_hat(), '-130 -200 260 220', 'Rises in the reveal.'),
        ('Sand Christmas tree', sand_tree(), '-90 -230 180 250', 'With shells and a starfish on top.'),
        ('Icon: thongs', thongs(), '-60 -110 120 120', 'Celebration icon.'),
    ]
    html = '''<!DOCTYPE html><html><head><meta charset="utf-8"><title>Aussie Summer Christmas: concept</title><style>
body{font-family:Inter,Arial,sans-serif;background:#fff8ec;color:#3a1f12;margin:0;padding:28px 34px}
h1{margin:0 0 4px;font-size:34px}h2{margin:28px 0 8px;font-size:22px}p.lead{margin:0 0 18px;color:#7a5a48;font-size:16px}
.scene{border-radius:22px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.15);width:1400px}
.row{display:flex;flex-wrap:wrap;gap:14px}figure{margin:0;background:#fff;border-radius:18px;padding:10px;width:200px;box-shadow:0 4px 12px rgba(0,0,0,.08);text-align:center}
figcaption{font-size:14px;line-height:1.35}figcaption span{color:#7a5a48;font-size:13px}
.gate{display:flex;gap:24px;align-items:center}.gc{background:linear-gradient(#fff,#fff6e0);border-top:8px solid #29b6d8;border-radius:24px;padding:20px 26px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.gc .ayu{font-size:32px;font-weight:800;color:#0f8fb5;margin-bottom:12px}.gc .b{background:#ff8f00;color:#fff;font-weight:800;font-size:20px;border-radius:999px;padding:14px 26px;box-shadow:0 5px 0 #c66a00}
.note{background:#fff;border-radius:16px;padding:14px 18px;max-width:640px;font-size:15px;line-height:1.5;box-shadow:0 4px 12px rgba(0,0,0,.06)}
</style></head><body>
<h1>☀️ Aussie Summer Christmas</h1><p class="lead">Concept sheet for a new kids' world in Appachchi's Box: Christmas the way the kids live it in Australia, at the beach in the sun.</p>
<div class="scene">''' + scene() + '''</div>
<h2>Characters</h2><div class="row">''' + ''.join(card(*c) for c in chars) + '''</div>
<h2>The theme's things (skin)</h2><div class="row">''' + ''.join(card(*c) for c in skin) + '''</div>
<h2>Gate and colours</h2><div class="gate"><div class="gc"><div class="ayu">G'day! Merry Christmas! ☀️</div><span class="b">Tap to start your surprise</span></div>
<div class="note"><b>Colours:</b> ocean blue, sand, sunny orange buttons. <b>Reveal:</b> waves roll in, the sun in a Santa hat rises, Santa surfs across. <b>Music:</b> Jingle Bells played on ukulele and steel drum, with waves and seagulls. <b>Walkers:</b> kangaroo, wombat, lifesaver kids, surfers carrying boards. <b>Finale:</b> everyone gathers at the Esky, the koala wakes up, the BBQ sizzles.</div></div>
</body></html>'''
    return html


if __name__ == '__main__' and len(__import__('sys').argv) == 1:
    open('/home/claude/aussie_sheet.html', 'w').write(sheet())
    print('ok')


# ================= for the app: front views, cheering variants and side views (walkers) =================
import json
import sys
import side_chars as SC

KIDS = [('#ffd54f', RED, '#c68642'), ('#4fc3f7', '#1565c0', SKIN), ('#f48fb1', '#6a1b9a', '#8d5524')]


def beach_kid(top, shorts, skin, cheer=False, cap=True):
    """a kid at the beach in a rash shirt and board shorts; cheering = both arms up"""
    s = shadow()
    s += body(top=top, sash=None, cloth=shorts, border=None, skin=skin)
    if cheer:
        s += arm('M-32 -134 Q-56 -150 -60 -184', top, (-60, -186), skin)
        s += arm('M32 -134 Q56 -150 60 -184', top, (60, -186), skin)
    else:
        s += arm('M-32 -134 Q-52 -120 -54 -98', top, (-54, -96), skin)
        s += arm('M32 -134 Q52 -120 54 -98', top, (54, -96), skin)
    s += head(skin=skin, eyes='happy' if cheer else 'open', mouth='grin' if cheer else 'smile', earrings=False)
    if cap:   # a bucket hat against the sun
        y = -182
        s += f'<path d="M-40 {y-20} Q-40 {y-60} 0 {y-62} Q40 {y-60} 40 {y-20}Z" fill="{shorts}" {S}/><path d="M-58 {y-16} Q0 {y-34} 58 {y-16} Q54 {y-6} 40 {y-10} Q0 {y-24} -40 {y-10} Q-54 {y-6} -58 {y-16}Z" fill="{shorts}" {S}/>'
    return s


def gull(flap=False):
    """a seagull in profile, facing right"""
    s = f'<ellipse cx="0" cy="-60" rx="34" ry="16" fill="#fff" {S}/><path d="M-30 -62 L-50 -70 L-46 -56Z" fill="#cfd8dc" {S2}/>'
    s += f'<circle cx="30" cy="-72" r="13" fill="#fff" {S}/><path d="M42 -72 L58 -68 L42 -64Z" fill="#ffb300" {S2}/><circle cx="34" cy="-75" r="2.6" fill="{INK}"/>'
    wing = 'M-6 -66 Q-20 -110 -44 -104 Q-24 -84 -10 -60Z' if not flap else 'M-6 -60 Q-24 -30 -46 -34 Q-26 -50 -12 -64Z'
    s += f'<path d="{wing}" fill="#b0bec5" {S2}/><path d="M-4 -46 L-4 -36 M6 -46 L6 -36" stroke="#ffb300" stroke-width="3"/>'
    return s


def side_kid(top, shorts, skin, board=None):
    s = SC.shadow()
    s += SC.side_legs(skin=skin, foot=skin)
    s += f'<path d="M-26 -100 L28 -100 L32 -48 L-28 -48Z" fill="{shorts}" {S}/>'
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -98 L-26 -98Z" fill="{top}" {S}/>'
    if board:
        s += f'<g transform="translate(-6 -66) rotate(-90)"><path d="M0 -110 Q16 -80 14 0 Q0 14 -14 0 Q-16 -80 0 -110Z" fill="{board}" {S}/><path d="M-12 -40 L12 -40" stroke="#fff" stroke-width="5"/></g>'
        s += arm('M4 -136 Q14 -104 2 -92', top, (2, -90), skin)
    else:
        s += arm('M4 -136 Q22 -116 18 -96', top, (18, -94), skin)
    s += SC.side_head(mustache=None, earring=False, skin=skin)
    y = -182
    s += f'<path d="M-36 {y-18} Q-36 {y-60} 6 {y-62} Q44 {y-58} 44 {y-18}Z" fill="{shorts}" {S}/><path d="M-50 {y-12} Q6 {y-32} 62 {y-14} Q58 {y-4} 44 {y-8} Q6 {y-22} -36 {y-8} Q-48 {y-4} -50 {y-12}Z" fill="{shorts}" {S}/>'
    return s


def side_santa():
    """Santa walking up from the surf, board under his arm"""
    s = SC.shadow()
    s += SC.side_legs()
    s += f'<path d="M-26 -100 L28 -100 L32 -48 L-28 -48Z" fill="{RED}" {S}/><path d="M-28 -54 L32 -54" stroke="#fff" stroke-width="5"/>'
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -98 L-26 -98Z" fill="{RED}" {S}/><path d="M-22 -146 Q4 -130 28 -146" stroke="#fff" stroke-width="6" fill="none"/>'
    s += f'<g transform="translate(-4 -70) rotate(-90)"><path d="M0 -120 Q18 -86 16 0 Q0 14 -16 0 Q-18 -86 0 -120Z" fill="{YELLOW}" {S}/><path d="M-14 -46 L14 -46" stroke="{TEAL}" stroke-width="6"/></g>'
    s += arm('M4 -136 Q14 -104 2 -92', SKIN, (2, -90))
    s += SC.side_head(mustache='#fff', beard='#fff', earring=False)
    y = -182
    s += f'<rect x="20" y="{y-12}" width="24" height="16" rx="7" fill="#1e88e5" stroke="#263238" stroke-width="3.5"/>'
    s += f'<path d="M-36 {y-20} Q-30 {y-80} 10 {y-84} Q44 {y-84} 56 {y-50} Q34 {y-60} 40 {y-20}Z" fill="{RED}" {S}/><path d="M-42 {y-26} Q6 {y-44} 48 {y-26} L48 {y-12} Q6 {y-30} -42 {y-12}Z" fill="#fff" {S}/><circle cx="58" cy="{y-48}" r="12" fill="#fff" {S}/>'
    return s


def koala_laugh():
    return koala().replace('<path d="M-8 -126 Q0 -120 8 -126"', '<path d="M-10 -128 Q0 -112 10 -128Z" fill="#7a1f12"/><path d="M-8 -126 Q0 -120 8 -126"')


def roo_hop():
    return f'<g transform="translate(0 -40) rotate(-8)">{kangaroo()}</g>'


AU = {
    'au_santa': surf_santa, 'au_santa_laugh': lambda: surf_santa(True), 's_au_santa': side_santa,
    'au_roo': kangaroo, 'au_roo_hop': roo_hop, 'au_koala': koala, 'au_koala_laugh': koala_laugh, 'au_wombat': wombat,
    'au_uncle': bbq_uncle, 'au_bbq': bbq, 'au_sandtree': sand_tree, 'au_esky': esky, 'au_sun': sun_hat, 'au_thongs': thongs,
    'au_star': lambda: starfish(True), 'au_star_dim': lambda: starfish(False),
    'au_life': lifesaver,
    's_gull': gull, 's_gull_flap': lambda: gull(True),
    's_au_kid1': lambda: side_kid(*KIDS[0], board='#ec407a'), 's_au_kid2': lambda: side_kid(*KIDS[1]), 's_au_kid3': lambda: side_kid(*KIDS[2], board=YELLOW),
    'dad_aussie': lambda: appachchi_in('aussie'),
}
for i, k in enumerate(KIDS):
    AU[f'au_kid{i+1}'] = (lambda k=k: beach_kid(*k))
    AU[f'au_kid{i+1}_cheer'] = (lambda k=k: beach_kid(*k, cheer=True))


def export(out):
    data = {k: f() for k, f in AU.items()}
    js = ('/* Aussie Summer Christmas characters. Generated by tools/aussie_chars.py (python3 tools/aussie_chars.py js/aussie.js); feet at (0,0), about 300 units tall. */\n'
          '(function (g) {\n  g.Chibi = Object.assign(g.Chibi || {}, ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ');\n})(window);\n')
    open(out, 'w', encoding='utf-8').write(js)
    print('aussie.js', len(js) // 1024, 'KB')


if __name__ == '__main__' and len(sys.argv) > 1:
    export(sys.argv[1])
