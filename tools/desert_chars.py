"""Abu Dhabi Winter Camping: concept drawings for Appachchi's Box, in the same cartoon style as make_chars.py.
Feet at (0,0), about 300 units tall. Run: python3 tools/desert_chars.py  → writes /home/claude/desert_sheet.html"""
import math
from costumes import appachchi_in
from make_chars import S, S2, INK, SKIN, WHITE, RED, DRED, GOLD, GOLD2, HAIR, WOOD, head, body, arm, shadow

DUNE = '#e9b46a'; DUNE2 = '#d89a4e'; DUNE3 = '#f4cc8a'; NIGHT = '#1d2557'; NIGHT2 = '#3b3f8f'
CAMEL = '#c99a5b'; CAMEL2 = '#a97c43'; ORYX = '#f4efe6'; FOX = '#d98a4a'
SADU_R = '#b3261e'; SADU_K = '#2b2b2b'; SADU_W = '#f3e6d0'; SADU_G = '#2e7d4f'
BRASS = '#e0a92e'; TEAK = '#8b4a1c'; TEAK2 = '#6d3a1a'; FIRE = '#ff9800'; FIRE2 = '#ffd54f'
SKIN_T = '#c68642'


def sadu(x, y, w, h, pid):
    """a strip of Sadu weaving: red, black and cream triangles (the Bedouin pattern)"""
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{SADU_R}"/>'
    n = max(2, int(w // (h * 0.9)))
    tw = w / n
    for i in range(n):
        x0 = x + i * tw
        s += f'<path d="M{x0:.1f} {y+h} L{x0+tw/2:.1f} {y+h*0.2:.1f} L{x0+tw:.1f} {y+h}Z" fill="{SADU_K}"/>'
        s += f'<path d="M{x0+tw*0.3:.1f} {y+h} L{x0+tw/2:.1f} {y+h*0.6:.1f} L{x0+tw*0.7:.1f} {y+h}Z" fill="{SADU_W}"/>'
    s += f'<path d="M{x} {y+2} L{x+w} {y+2}" stroke="{SADU_W}" stroke-width="3"/>'
    return s


# ---------------- Jiddo (grandpa) pouring Arabic coffee ----------------
def ghutra_back(color='#ffffff'):
    """the part of the ghutra behind the head and down over the shoulders"""
    y = -182
    return f'<path d="M-54 {y+10} Q-60 {y-58} 0 {y-60} Q60 {y-58} 54 {y+10} L62 {y+96} L-62 {y+96}Z" fill="{color}" {S}/>'


def ghutra(color='#ffffff', agal='#222'):
    """the front: the cloth framing the face, with the black agal rings on top"""
    y = -182
    s = f'<path d="M-50 {y+40} Q-58 {y-58} 0 {y-60} Q58 {y-58} 50 {y+40} L40 {y+44} Q44 {y-14} 0 {y-30} Q-44 {y-14} -40 {y+44}Z" fill="{color}" {S}/>'
    s += f'<path d="M-46 {y-26} Q0 {y-46} 46 {y-26} L46 {y-17} Q0 {y-37} -46 {y-17}Z" fill="{agal}"/>'
    s += f'<path d="M-44 {y-38} Q0 {y-58} 44 {y-38} L44 {y-30} Q0 {y-50} -44 {y-30}Z" fill="{agal}"/>'
    return s


def dallah(x, y, k=1):
    """the Arabic coffee pot (our own simple drawing)"""
    return (f'<g transform="translate({x} {y}) scale({k})">'
            f'<path d="M-16 0 Q-22 -26 -10 -36 L10 -36 Q22 -26 16 0Z" fill="{BRASS}" {S2}/>'
            f'<path d="M-10 -36 L-6 -50 L6 -50 L10 -36Z" fill="{BRASS}" {S2}/><path d="M-4 -50 Q0 -62 4 -50Z" fill="{BRASS}" {S2}/>'
            f'<path d="M14 -30 Q34 -40 36 -58" stroke="{INK}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 -30 Q34 -40 36 -58" stroke="{BRASS}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
            f'<path d="M-14 -28 Q-30 -20 -16 -6" stroke="{INK}" stroke-width="4" fill="none"/></g>')


def jiddo():
    s = shadow()
    s += ghutra_back()
    s += body(top=WHITE, sash=None, cloth=WHITE, border=None, long=True, skin=SKIN_T)
    s += f'<path d="M0 -140 L0 -100" stroke="#d9cfbf" stroke-width="3"/><path d="M-4 -138 Q0 -112 4 -94" stroke="#e0d6c6" stroke-width="2" fill="none"/>'
    s += f'<path d="M-6 -136 L-6 -100" stroke="#cdbfa8" stroke-width="5" stroke-linecap="round"/>'   # the tarboosha tassel
    s += arm('M-32 -134 Q-56 -118 -58 -96', WHITE, (-58, -94), SKIN_T, f'<path d="M-68 -96 L-48 -96 L-50 -82 L-66 -82Z" fill="#fff" {S2}/>')   # a little finjan cup
    s += arm('M32 -134 Q60 -146 62 -168', WHITE, (62, -170), SKIN_T, dallah(66, -166, 0.9))
    s += head(skin=SKIN_T, eyes='happy', mouth='smile', mustache='#9e9e9e', beard=True, beard_color='#bdbdbd', earrings=False)
    s += ghutra()
    return s


# ---------------- a mum with a tray of dates and luqaimat ----------------
def mama():
    s = shadow()
    s += body(top='#263238', sash=None, cloth='#263238', border=GOLD, long=True, skin=SKIN_T)
    s += f'<path d="M-30 -140 Q0 -150 30 -140 L22 -100 Q0 -92 -22 -100Z" fill="#37474f" opacity=".6"/>'
    s += arm('M-32 -134 Q-46 -118 -30 -108', '#263238', (-28, -108), SKIN_T)
    s += arm('M32 -134 Q46 -118 30 -108', '#263238', (28, -108), SKIN_T)
    s += f'<ellipse cx="0" cy="-114" rx="52" ry="11" fill="{BRASS}" {S2}/>'
    s += ''.join(f'<ellipse cx="{x}" cy="-120" rx="7" ry="5" fill="#5d3415" {S2}/>' for x in (-30, -18, -6))
    s += ''.join(f'<circle cx="{x}" cy="-122" r="7" fill="#e6a93d" {S2}/>' for x in (8, 20, 32))
    s += head(skin=SKIN_T, eyes='open', mouth='smile', earrings=False)
    # the shayla scarf framing the face
    y = -182
    s += f'<path d="M-50 {y+40} Q-58 {y-56} 0 {y-58} Q58 {y-56} 50 {y+40} L36 {y+46} Q42 {y-20} 0 {y-34} Q-42 {y-20} -36 {y+46}Z" fill="#37474f" {S}/>'
    return s


# ---------------- a kid in a hoodie toasting a marshmallow ----------------
def camp_kid(hoodie='#7e57c2', skin=SKIN):
    s = shadow()
    s += body(top=hoodie, sash=None, cloth='#455a64', border=None, skin=skin)
    s += f'<path d="M-14 -120 L14 -120 L12 -104 L-12 -104Z" fill="rgba(0,0,0,.15)"/>'
    s += arm('M-32 -134 Q-52 -120 -54 -98', hoodie, (-54, -96), skin)
    s += arm('M32 -134 Q60 -138 70 -150', hoodie, (70, -152), skin,
             f'<path d="M70 -152 L130 -186" stroke="{TEAK}" stroke-width="4" stroke-linecap="round"/><rect x="124" y="-198" width="16" height="16" rx="5" fill="#fff8e1" {S2} transform="rotate(-30 132 -190)"/>')
    s += head(skin=skin, eyes='open', mouth='grin', earrings=False)
    s += f'<path d="M-50 -170 Q-56 -238 0 -240 Q56 -238 50 -170 Q46 -224 0 -226 Q-46 -224 -50 -170Z" fill="{hoodie}" {S}/>'   # the hood
    return s


# ---------------- camel with a Sadu saddle cloth ----------------
def camel():
    s = '<ellipse cx="0" cy="0" rx="96" ry="11" fill="rgba(58,31,18,.16)"/>'
    for li, x in ((1, -58), (2, -36), (3, 38), (4, 60)):
        s += f'<g class="leg l{li}"><rect x="{x-9}" y="-96" width="18" height="92" rx="8" fill="{CAMEL2 if li in (2, 3) else CAMEL}" {S}/><ellipse cx="{x}" cy="-4" rx="13" ry="6" fill="{CAMEL2}" {S2}/></g>'
    s += f'<path d="M-78 -112 Q-96 -120 -92 -138 Q-80 -132 -72 -120Z" fill="{CAMEL2}" {S2}/>'
    s += f'<path d="M-80 -100 Q-90 -150 -40 -170 Q-20 -210 6 -176 Q30 -150 60 -150 Q90 -140 86 -100 Q0 -80 -80 -100Z" fill="{CAMEL}" {S}/>'
    s += f'<g><path d="M-40 -168 Q-8 -190 22 -164 L28 -128 L-46 -130Z" fill="{SADU_R}" {S2}/>' + sadu(-46, -142, 74, 14, 'c') + '</g>'
    s += f'<path d="M-40 -168 Q-8 -190 22 -164 L28 -128 L-46 -130Z" fill="none" {S2}/>'
    s += ''.join(f'<path d="M{x} -128 L{x} -112" stroke="{SADU_W}" stroke-width="3"/>' for x in range(-42, 28, 8))   # tassels
    # long neck and head
    s += f'<path d="M64 -144 Q96 -170 100 -222 L126 -224 Q124 -170 90 -110Z" fill="{CAMEL}" {S}/>'
    s += f'<ellipse cx="128" cy="-232" rx="34" ry="20" fill="{CAMEL}" {S}/><ellipse cx="156" cy="-226" rx="14" ry="13" fill="#d8b07a" {S2}/>'
    s += f'<path d="M160 -232 L166 -230" stroke="{INK}" stroke-width="3" stroke-linecap="round"/><path d="M146 -216 Q156 -212 164 -216" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M124 -246 Q128 -238 138 -242" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M122 -248 L124 -254 M130 -248 L132 -254 M138 -246 L141 -251" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>'
    s += f'<circle cx="136" cy="-226" r="6" fill="#f08a80" opacity=".5"/><path d="M106 -248 Q100 -262 112 -258Z" fill="{CAMEL2}" {S2}/>'
    s += f'<path d="M100 -218 Q114 -200 126 -214" stroke="{SADU_R}" stroke-width="5" fill="none"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="3" fill="{GOLD}"/>' for x, y in ((104, -212), (114, -206), (122, -210)))
    return s


# ---------------- falcon on its perch ----------------
def falcon():
    s = '<ellipse cx="0" cy="0" rx="50" ry="8" fill="rgba(58,31,18,.16)"/>'
    s += f'<path d="M0 0 L0 -70" stroke="{TEAK}" stroke-width="8"/><ellipse cx="0" cy="-74" rx="24" ry="10" fill="#4e7d5b" {S2}/>'   # the wakr perch
    s += f'<path d="M-16 -80 L-24 -96 M16 -80 L24 -96" stroke="#f2b705" stroke-width="5" stroke-linecap="round"/>'
    s += f'<path d="M-30 -96 Q-40 -170 0 -196 Q40 -170 30 -96 Q0 -82 -30 -96Z" fill="#8d6e63" {S}/>'
    s += f'<path d="M-16 -100 Q-22 -150 0 -168 Q22 -150 16 -100 Q0 -94 -16 -100Z" fill="#efe3cf"/>'
    s += ''.join(f'<path d="M{x-4} {y} q4 4 8 0" stroke="#8d6e63" stroke-width="2" fill="none"/>' for x in (-6, 6) for y in (-150, -136, -122))
    s += f'<path d="M-30 -150 Q-48 -110 -30 -90 Q-26 -120 -20 -140Z M30 -150 Q48 -110 30 -90 Q26 -120 20 -140Z" fill="#6d4c41" {S2}/>'
    s += f'<path d="M-10 -98 L-14 -70 L0 -78 L14 -70 L10 -98Z" fill="#6d4c41" {S2}/>'
    # head wearing the leather hood (burqa) with a little plume
    s += f'<circle cx="0" cy="-212" r="26" fill="#8d6e63" {S}/>'
    s += f'<path d="M-24 -218 Q-24 -244 0 -246 Q24 -244 24 -218 Q12 -204 0 -206 Q-12 -204 -24 -218Z" fill="{TEAK2}" {S2}/><path d="M-14 -222 Q0 -228 14 -222" stroke="{BRASS}" stroke-width="3" fill="none"/>'
    s += f'<path d="M0 -246 Q-6 -262 4 -268 Q8 -258 2 -246Z" fill="{SADU_R}" {S2}/>'
    s += f'<path d="M-6 -204 L0 -190 L6 -204Z" fill="#ffca28" {S2}/>'
    return s


# ---------------- Arabian oryx ----------------
def oryx():
    s = '<ellipse cx="0" cy="0" rx="84" ry="10" fill="rgba(58,31,18,.16)"/>'
    for li, x in ((1, -50), (2, -28), (3, 30), (4, 52)):
        s += f'<g class="leg l{li}"><rect x="{x-8}" y="-74" width="16" height="70" rx="7" fill="{ORYX}" {S}/><rect x="{x-9}" y="-30" width="18" height="12" fill="#4e342e"/><rect x="{x-9}" y="-12" width="18" height="10" rx="3" fill="#3e2723"/></g>'
    s += f'<path d="M-70 -96 Q-86 -96 -88 -70 Q-78 -78 -70 -86Z" fill="#4e342e" {S2}/>'
    s += f'<ellipse cx="0" cy="-92" rx="74" ry="32" fill="{ORYX}" {S}/>'
    s += f'<path d="M48 -110 Q66 -150 80 -168 L102 -152 Q86 -122 72 -86Z" fill="{ORYX}" {S}/>'
    s += f'<ellipse cx="98" cy="-172" rx="26" ry="20" fill="{ORYX}" {S}/><ellipse cx="118" cy="-164" rx="12" ry="10" fill="#4e342e" {S2}/>'
    s += f'<path d="M82 -186 Q92 -178 102 -186 L96 -164 Q90 -168 84 -164Z" fill="#4e342e"/>'   # the dark face mask
    s += f'<ellipse cx="96" cy="-176" rx="4.5" ry="6" fill="#fff"/><ellipse cx="96" cy="-176" rx="3" ry="4.5" fill="{INK}"/>'
    s += f'<path d="M80 -190 Q70 -200 66 -190 Q72 -184 82 -184Z" fill="{ORYX}" {S2}/>'
    # the long straight horns
    s += f'<path d="M88 -190 L62 -296 M100 -190 L84 -298" stroke="{INK}" stroke-width="9" stroke-linecap="round"/><path d="M88 -190 L62 -296 M100 -190 L84 -298" stroke="#5d4037" stroke-width="5" stroke-linecap="round"/>'
    s += ''.join(f'<path d="M{88-26*t-4:.0f} {-190-106*t:.0f} l8 -2 M{100-16*t-4:.0f} {-190-108*t:.0f} l8 -2" stroke="#3e2723" stroke-width="2"/>' for t in (0.15, 0.3, 0.45))
    return s


# ---------------- Arabian red fox ----------------
def fox():
    s = '<ellipse cx="0" cy="0" rx="56" ry="8" fill="rgba(58,31,18,.16)"/>'
    s += f'<path d="M-30 -30 Q-80 -40 -86 -10 Q-60 -2 -26 -14Z" fill="{FOX}" {S}/><path d="M-80 -16 Q-86 -10 -80 -6 Q-70 -6 -66 -12Z" fill="#fff"/>'
    s += ''.join(f'<rect x="{x-6}" y="-30" width="12" height="28" rx="5" fill="#5d4037" {S2}/>' for x in (-16, 0, 22, 34))
    s += f'<ellipse cx="8" cy="-44" rx="40" ry="22" fill="{FOX}" {S}/><ellipse cx="14" cy="-36" rx="24" ry="9" fill="#fff3e0"/>'
    s += f'<path d="M26 -84 L20 -128 L42 -96Z M52 -84 L62 -128 L66 -90Z" fill="{FOX}" {S}/><path d="M28 -92 L24 -118 L38 -98Z M54 -92 L60 -118 L62 -94Z" fill="#ffcdd2"/>'
    s += f'<ellipse cx="46" cy="-74" rx="28" ry="22" fill="{FOX}" {S}/><path d="M46 -66 Q60 -54 78 -62 Q66 -76 46 -66Z" fill="#fff3e0" {S2}/>'
    s += f'<circle cx="78" cy="-62" r="4" fill="{INK}"/><ellipse cx="44" cy="-80" rx="4" ry="5.5" fill="{INK}"/><ellipse cx="58" cy="-80" rx="4" ry="5.5" fill="{INK}"/>'
    return s


# ---------------- the skin: the mandoos chest, the lantern reward, icons ----------------
def mandoos(open_=False):
    """the Emirati wooden chest with brass studs and corners: the box Appachchi's gifts arrive in"""
    s = '<ellipse cx="0" cy="0" rx="94" ry="10" fill="rgba(58,31,18,.16)"/>'
    if open_:
        s += '<g opacity=".95">' + ''.join(f'<path d="M0 -118 L{dx} -232" stroke="{FIRE2}" stroke-width="7" stroke-linecap="round"/>' for dx in (-100, -50, 0, 50, 100)) + '</g>'
    s += f'<rect x="-86" y="-104" width="172" height="100" rx="8" fill="{TEAK}" {S}/>'
    s += f'<rect x="-74" y="-92" width="148" height="76" rx="4" fill="{TEAK2}" opacity=".35"/>'
    s += f'<path d="M-86 -60 L86 -60" stroke="{BRASS}" stroke-width="6"/><path d="M-30 -104 L-30 -4 M30 -104 L30 -4" stroke="{BRASS}" stroke-width="5"/>'
    s += ''.join(f'<circle cx="{x}" cy="{y}" r="4" fill="{BRASS}" {S2}/>' for x in (-60, 0, 60) for y in (-82, -36))
    for cx, cy in ((-86, -104), (86, -104), (-86, -4), (86, -4)):
        s += f'<path d="M{cx} {cy} m{-8 if cx < 0 else 8} 0 l{20 if cx < 0 else -20} 0 l0 {14 if cy < -50 else -14}Z" fill="{BRASS}" {S2}/>'
    s += f'<path d="M-10 -72 L10 -72 L10 -52 Q0 -44 -10 -52Z" fill="{BRASS}" {S2}/><circle cx="0" cy="-62" r="3" fill="{INK}"/>'
    lift = -46 if open_ else 0
    s += f'<g transform="translate({-12 if open_ else 0} {lift}) rotate({-12 if open_ else 0} -90 -104)">'
    s += f'<path d="M-92 -104 L92 -104 L92 -126 Q0 -150 -92 -126Z" fill="{TEAK}" {S}/>'
    s += f'<path d="M-92 -114 Q0 -136 92 -114" stroke="{BRASS}" stroke-width="5" fill="none"/>'
    s += ''.join(f'<circle cx="{x}" cy="{-118 - (1 - (x/92)**2) * 10:.1f}" r="3.5" fill="{BRASS}" {S2}/>' for x in (-66, -33, 0, 33, 66)) + '</g>'
    return s


def lantern(lit=True):
    glow = f'<circle cx="0" cy="-46" r="40" fill="{FIRE2}" opacity=".35"/>' if lit else ''
    s = glow
    s += f'<path d="M-6 -96 Q0 -108 6 -96" stroke="{INK}" stroke-width="4" fill="none"/>'
    s += f'<path d="M-20 -90 L20 -90 L14 -80 L-14 -80Z" fill="{BRASS}" {S2}/>'
    s += f'<path d="M-18 -80 L18 -80 L22 -20 L-22 -20Z" fill="{"#fff3c4" if lit else "#cfd8dc"}" {S2}/>'
    s += ''.join(f'<path d="M{x} -80 L{x*1.2:.0f} -20" stroke="{BRASS}" stroke-width="3"/>' for x in (-9, 0, 9))
    s += f'<path d="M-24 -20 L24 -20 L18 -10 L-18 -10Z" fill="{BRASS}" {S2}/>'
    if lit:
        s += f'<path d="M0 -36 Q-8 -48 0 -64 Q8 -48 0 -36Z" fill="{FIRE}"/><path d="M0 -40 Q-3 -48 0 -56 Q3 -48 0 -40Z" fill="#fff"/>'
    return s


def campfire():
    s = '<ellipse cx="0" cy="0" rx="70" ry="10" fill="rgba(58,31,18,.2)"/>'
    s += ''.join(f'<ellipse cx="{x}" cy="-6" rx="12" ry="8" fill="#9e9e9e" {S2}/>' for x in (-50, -26, 26, 50))
    s += f'<path d="M-44 -10 L40 -30 M44 -10 L-40 -30" stroke="{INK}" stroke-width="15" stroke-linecap="round"/><path d="M-44 -10 L40 -30 M44 -10 L-40 -30" stroke="{TEAK}" stroke-width="10" stroke-linecap="round"/>'
    s += f'<path d="M-34 -24 Q-44 -70 -10 -110 Q-14 -80 0 -70 Q6 -100 26 -124 Q24 -84 40 -60 Q44 -36 34 -24Z" fill="{FIRE}" {S2}/>'
    s += f'<path d="M-16 -26 Q-22 -56 -2 -80 Q0 -60 10 -54 Q16 -70 24 -84 Q26 -52 22 -26Z" fill="{FIRE2}"/>'
    return s


def tent():
    """a Bedouin-style tent (bait al-sha'ar) with a Sadu band and cushions inside: the family majlis"""
    s = f'<path d="M-200 0 L-170 -150 Q-90 -180 0 -160 Q90 -180 170 -150 L200 0Z" fill="#3e2c23" {S}/>'
    s += f'<path d="M-140 0 L-128 -120 L128 -120 L140 0Z" fill="#5d3f30"/>'
    s += f'<path d="M-178 -140 Q-90 -170 0 -150 Q90 -170 178 -140 L174 -124 Q90 -152 0 -132 Q-90 -152 -174 -124Z" fill="{SADU_R}"/>'
    s += sadu(-128, -116, 256, 22, 't')
    s += f'<rect x="-120" y="-40" width="240" height="40" rx="10" fill="{SADU_R}" {S2}/>' + sadu(-120, -40, 240, 16, 't2')
    s += ''.join(f'<rect x="{x-20}" y="-70" width="40" height="34" rx="10" fill="{c}" {S2}/>' for x, c in ((-90, SADU_G), (-36, GOLD), (36, SADU_G), (90, GOLD)))
    s += f'<path d="M-170 -150 L-200 0 M170 -150 L200 0" stroke="{INK}" stroke-width="3"/><path d="M0 -160 L0 -186" stroke="{INK}" stroke-width="5"/>'
    return s


def car4x4():   # a plain, made-up 4x4 (no real brand)
    s = '<ellipse cx="0" cy="0" rx="120" ry="10" fill="rgba(58,31,18,.18)"/>'
    s += f'<path d="M-110 -30 L-110 -70 L-70 -74 L-46 -114 L60 -114 L84 -74 L112 -70 L112 -30Z" fill="#eceff1" {S}/>'
    s += f'<path d="M-40 -106 L-2 -106 L-2 -76 L-60 -76Z M6 -106 L54 -106 L72 -76 L6 -76Z" fill="#90caf9" {S2}/>'
    s += f'<rect x="-50" y="-128" width="104" height="12" rx="4" fill="#546e7a" {S2}/><rect x="-40" y="-150" width="60" height="22" rx="6" fill="{SADU_G}" {S2}/>'
    s += ''.join(f'<circle cx="{x}" cy="-24" r="24" fill="#263238" {S}/><circle cx="{x}" cy="-24" r="10" fill="#b0bec5"/>' for x in (-66, 70))
    s += f'<circle cx="104" cy="-60" r="7" fill="{FIRE2}" {S2}/>'
    return s


def dunes(W, H):
    s = f'<path d="M0 {H*0.62} Q{W*0.18} {H*0.48} {W*0.36} {H*0.6} T{W*0.72} {H*0.56} T{W} {H*0.6} L{W} {H} L0 {H}Z" fill="{DUNE2}"/>'
    s += f'<path d="M0 {H*0.7} Q{W*0.22} {H*0.6} {W*0.48} {H*0.7} T{W} {H*0.66} L{W} {H} L0 {H}Z" fill="{DUNE}"/>'
    s += f'<path d="M{W*0.1} {H*0.66} Q{W*0.22} {H*0.6} {W*0.34} {H*0.68}" stroke="{DUNE3}" stroke-width="5" fill="none" opacity=".7"/>'
    return s


def place(svg, x, y, k=1, flip=False):
    sx = -k if flip else k
    return f'<g transform="translate({x} {y}) scale({sx} {k})">{svg}</g>'


def scene():
    W, H = 1400, 760
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'
    s += f'<defs><linearGradient id="dsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{NIGHT}"/><stop offset=".7" stop-color="{NIGHT2}"/><stop offset="1" stop-color="#c46a5a"/></linearGradient>'
    s += f'<radialGradient id="glow"><stop offset="0" stop-color="{FIRE2}" stop-opacity=".55"/><stop offset="1" stop-color="{FIRE2}" stop-opacity="0"/></radialGradient></defs>'
    s += f'<rect width="{W}" height="{H}" fill="url(#dsk)"/>'
    import random
    random.seed(7)
    for _ in range(90):
        x, y, r = random.randint(0, W), random.randint(0, int(H * 0.45)), random.choice((1.2, 1.6, 2.2))
        s += f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff" opacity="{random.choice((.5, .8, 1))}"/>'
    s += f'<circle cx="1180" cy="110" r="44" fill="#fff8e1"/><circle cx="1166" cy="100" r="7" fill="#efe3c0"/><circle cx="1196" cy="124" r="5" fill="#efe3c0"/>'   # a full moon
    # a far-away city skyline (generic towers, not a real building)
    s += ''.join(f'<rect x="{x}" y="{430-h}" width="{w}" height="{h}" fill="#2a2e6a"/>' for x, w, h in ((60, 26, 90), (92, 18, 130), (116, 30, 70), (152, 20, 110), (180, 34, 60)))
    s += dunes(W, H)
    s += place(tent(), 360, 560, 1.15)
    s += place(car4x4(), 1180, 560, 0.8)
    s += f'<ellipse cx="700" cy="640" rx="260" ry="120" fill="url(#glow)"/>'
    # a string of lanterns from the tent pole
    s += f'<path d="M560 380 Q760 430 960 400" stroke="{INK}" stroke-width="2" fill="none"/>' + ''.join(place(lantern(True), x, y + 60, 0.45) for x, y in ((620, 392), (700, 408), (780, 414), (860, 410), (930, 402)))
    s += place(campfire(), 700, 660, 0.9)
    s += place(appachchi_in('desert'), 520, 650, 0.9)   # Appachchi always stands behind the box, in the theme's clothes
    s += place(mandoos(False), 520, 700, 0.85)
    s += place(camp_kid(), 820, 700, 0.62) + place(camp_kid('#ef5350', SKIN_T), 900, 712, 0.55, flip=True)
    s += place(mama(), 620, 712, 0.62, flip=True) + place(jiddo(), 760, 560, 0.5)   # Jiddo pours coffee by the tent
    s += place(camel(), 1020, 690, 0.85, flip=True)
    s += place(falcon(), 220, 700, 0.75) + place(oryx(), 1280, 720, 0.6, flip=True) + place(fox(), 120, 730, 0.8)
    return s + '</svg>'


def card(title, svg_inner, view, note):
    return (f'<figure><svg viewBox="{view}" width="200" height="220">{svg_inner}</svg>'
            f'<figcaption><b>{title}</b><br><span>{note}</span></figcaption></figure>')


def sheet():
    chars = [
        ('Jiddo (grandpa)', jiddo(), '-110 -270 240 290', 'Kandura and ghutra, pours gahwa from the dallah. Stands at the chest.'),
        ('Mama with a tray', mama(), '-110 -260 220 280', 'Dates and luqaimat for everyone.'),
        ('Camp kid', camp_kid(), '-80 -260 240 280', 'Hoodie for the cold desert night, toasting a marshmallow.'),
        ('Camel', camel(), '-110 -270 300 290', 'Sadu saddle cloth with tassels. Strolls past.'),
        ('Falcon', falcon(), '-70 -280 140 300', 'Hooded, on its perch. Flaps when tapped.'),
        ('Arabian oryx', oryx(), '-100 -310 240 330', 'Walks along the dune.'),
        ('Arabian fox', fox(), '-100 -140 200 160', 'Peeks out at night.'),
    ]
    skin = [
        ('The box: a mandoos', mandoos(), '-110 -160 220 180', 'Wooden chest with brass studs.'),
        ('Box opening', mandoos(True), '-120 -250 240 270', 'Lid lifts, warm light bursts out.'),
        ('Reward: lantern', lantern(True), '-60 -110 120 120', 'One per card. "3 more lanterns!"'),
        ('Not yet lit', lantern(False), '-60 -110 120 120', 'Unlit until earned.'),
        ('Campfire', campfire(), '-90 -140 180 160', 'Crackles in the middle of the scene.'),
        ('Bedouin tent', tent(), '-210 -200 420 220', 'Sadu bands and cushions: the family majlis.'),
        ('Icon: dallah', dallah(0, 0, 1.6), '-60 -110 130 120', 'Celebration icon.'),
        ('A 4x4 for dune trips', car4x4(), '-130 -160 260 180', 'Made-up car, no real brand.'),
    ]
    return '''<!DOCTYPE html><html><head><meta charset="utf-8"><title>Abu Dhabi Winter Camping: concept</title><style>
body{font-family:Inter,Arial,sans-serif;background:#fbf3e6;color:#3a1f12;margin:0;padding:28px 34px}
h1{margin:0 0 4px;font-size:34px}h2{margin:28px 0 8px;font-size:22px}p.lead{margin:0 0 18px;color:#7a5a48;font-size:16px}
.scene{border-radius:22px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.2);width:1400px}
.row{display:flex;flex-wrap:wrap;gap:14px}figure{margin:0;background:#fff;border-radius:18px;padding:10px;width:200px;box-shadow:0 4px 12px rgba(0,0,0,.08);text-align:center}
figcaption{font-size:14px;line-height:1.35}figcaption span{color:#7a5a48;font-size:13px}
.gate{display:flex;gap:24px;align-items:center}.gc{background:linear-gradient(#fffaf0,#f7e7cc);border-top:8px solid #b3261e;border-radius:24px;padding:20px 26px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.gc .ayu{font-size:32px;font-weight:800;color:#8b4a1c;margin-bottom:12px}.gc .b{background:#c0732a;color:#fff;font-weight:800;font-size:20px;border-radius:999px;padding:14px 26px;box-shadow:0 5px 0 #8b4a1c}
.note{background:#fff;border-radius:16px;padding:14px 18px;max-width:660px;font-size:15px;line-height:1.5;box-shadow:0 4px 12px rgba(0,0,0,.06)}
</style></head><body>
<h1>🏕️ Abu Dhabi Winter Camping</h1><p class="lead">Concept sheet for a new kids' world in Appachchi's Box: a cool winter night in the desert, around the fire with the family.</p>
<div class="scene">''' + scene() + '''</div>
<h2>Characters</h2><div class="row">''' + ''.join(card(*c) for c in chars) + '''</div>
<h2>The theme's things (skin)</h2><div class="row">''' + ''.join(card(*c) for c in skin) + '''</div>
<h2>Gate and colours</h2><div class="gate"><div class="gc"><div class="ayu">Marhaba! <span lang="ar">مرحبا</span> 🏕️</div><span class="b">Tap to start your surprise</span></div>
<div class="note"><b>Colours:</b> night blue sky, golden sand, warm teak and brass, Sadu red. <b>Reveal:</b> the sun sets behind the dunes, stars come out one by one, the campfire lights up. <b>Music:</b> soft oud-style plucking with a gentle drum, the crackle of the fire and a far-off camel. <b>Walkers:</b> camel, oryx, a fox, kids with marshmallows. <b>Finale:</b> everyone sits round the fire, Jiddo pours coffee, the falcon spreads its wings.</div></div>
</body></html>'''


if __name__ == '__main__' and len(__import__('sys').argv) == 1:
    open('/home/claude/desert_sheet.html', 'w').write(sheet())
    print('ok')


# ================= for the app: front views, cheering variants and side views (walkers) =================
import json
import sys
import side_chars as SC

DKIDS = [('#7e57c2', SKIN), ('#ef5350', SKIN_T), ('#26a69a', '#8d5524')]


def lantern_kid(hoodie, skin, cheer=False):
    """a kid in a hoodie holding up a little lantern; cheering = lantern held high"""
    s = shadow()
    s += body(top=hoodie, sash=None, cloth='#455a64', border=None, skin=skin)
    s += arm('M-32 -134 Q-52 -120 -54 -98', hoodie, (-54, -96), skin)
    if cheer:
        s += arm('M32 -134 Q56 -150 60 -184', hoodie, (60, -186), skin, f'<g transform="translate(60 -150) scale(.55)">{lantern(True)}</g>')
    else:
        s += arm('M32 -134 Q52 -120 54 -100', hoodie, (54, -98), skin, f'<g transform="translate(54 -36) scale(.55)">{lantern(True)}</g>')
    s += head(skin=skin, eyes='happy' if cheer else 'open', mouth='grin' if cheer else 'smile', earrings=False)
    s += f'<path d="M-50 -170 Q-56 -238 0 -240 Q56 -238 50 -170 Q46 -224 0 -226 Q-46 -224 -50 -170Z" fill="{hoodie}" {S}/>'
    return s


def side_dkid(hoodie, skin):
    s = SC.shadow()
    s += SC.side_legs(skin=skin, foot='#5d4037')
    s += f'<path d="M-26 -100 L28 -100 L32 -48 L-28 -48Z" fill="#455a64" {S}/>'
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -98 L-26 -98Z" fill="{hoodie}" {S}/>'
    s += arm('M4 -136 Q26 -118 34 -104', hoodie, (36, -102), skin, f'<g transform="translate(38 -40) scale(.5)">{lantern(True)}</g>')
    s += SC.side_head(mustache=None, earring=False, skin=skin)
    y = -182
    s += f'<path d="M-40 {y+16} Q-48 {y-58} 6 {y-58} Q46 {y-56} 46 {y-16} Q26 {y-36} 6 {y-34} Q-16 {y-28} -24 {y+12}Z" fill="{hoodie}" {S}/>'
    return s


def side_camel():
    return camel()


def falcon_fly(flap=False):
    """the falcon flying across the night sky, facing right"""
    s = f'<ellipse cx="0" cy="-60" rx="36" ry="14" fill="#8d6e63" {S}/><path d="M-32 -62 L-56 -72 L-52 -52Z" fill="#6d4c41" {S2}/>'
    s += f'<circle cx="34" cy="-68" r="13" fill="#8d6e63" {S}/><path d="M44 -68 L54 -62 L44 -60Z" fill="#ffca28" {S2}/><circle cx="38" cy="-71" r="2.6" fill="{INK}"/>'
    wing = 'M-8 -66 Q-16 -116 -50 -112 Q-28 -88 -14 -60Z' if not flap else 'M-8 -58 Q-20 -24 -52 -26 Q-30 -46 -16 -64Z'
    return s + f'<path d="{wing}" fill="#6d4c41" {S2}/>'


def falcon_flap():
    return falcon().replace('Q-48 -110 -30 -90 Q-26 -120 -20 -140Z M30 -150 Q48 -110 30 -90 Q26 -120 20 -140Z', 'Q-90 -190 -100 -150 Q-60 -150 -20 -140Z M30 -150 Q90 -190 100 -150 Q60 -150 20 -140Z')


def palm(h=260):
    s = f'<path d="M0 0 Q-8 {-h*0.5} 10 {-h}" stroke="#7a5a3a" stroke-width="16" fill="none" stroke-linecap="round"/>'
    s += ''.join(f'<path d="M0 {-h*0.12*i} q-4 -6 4 -10" stroke="#5d4037" stroke-width="3" fill="none" transform="translate({-2 + i*1.2:.0f} 0)"/>' for i in range(1, 8))
    for a in (-160, -125, -90, -55, -20, 15):
        r = math.radians(a)
        s += f'<path d="M10 {-h} q{math.cos(r)*50:.0f} {math.sin(r)*30-10:.0f} {math.cos(r)*95:.0f} {math.sin(r)*40+30:.0f}" stroke="#2e7d32" stroke-width="12" fill="none" stroke-linecap="round"/>'
    s += ''.join(f'<circle cx="{10+dx}" cy="{-h+18+dy}" r="7" fill="#a1572a" {S2}/>' for dx, dy in ((-8, 0), (6, 4), (-2, 12), (10, 14)))
    return s


DE = {
    'de_jiddo': jiddo, 'de_mama': mama, 'de_camel': camel, 's_camel': side_camel, 'de_falcon': falcon, 'de_falcon_flap': falcon_flap,
    'de_oryx': oryx, 's_oryx': oryx, 'de_fox': fox, 's_fox': fox, 'de_tent': tent, 'de_fire': campfire, 'de_car': car4x4,
    'de_mandoos': mandoos, 'de_lantern': lambda: lantern(True), 'de_lantern_dim': lambda: lantern(False), 'de_dallah': lambda: dallah(0, 0, 1.6),
    'de_palm': palm, 's_falcon': falcon_fly, 's_falcon_flap': lambda: falcon_fly(True),
    'dad_desert': lambda: appachchi_in('desert'),
}
for i, k in enumerate(DKIDS):
    DE[f'de_kid{i+1}'] = (lambda k=k: lantern_kid(*k))
    DE[f'de_kid{i+1}_cheer'] = (lambda k=k: lantern_kid(*k, cheer=True))
    DE[f's_de_kid{i+1}'] = (lambda k=k: side_dkid(*k))


def export(out):
    data = {k: f() for k, f in DE.items()}
    js = ('/* Abu Dhabi Winter Camping characters. Generated by tools/desert_chars.py (python3 tools/desert_chars.py js/desert.js); feet at (0,0), about 300 units tall. */\n'
          '(function (g) {\n  g.Chibi = Object.assign(g.Chibi || {}, ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ');\n})(window);\n')
    open(out, 'w', encoding='utf-8').write(js)
    print('desert.js', len(js) // 1024, 'KB')


if __name__ == '__main__' and len(sys.argv) > 1:
    export(sys.argv[1])
