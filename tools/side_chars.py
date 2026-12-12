"""Side-view (walking, facing right) versions of the cartoon characters.
Same proportions as make_chars.py: feet at y=0, head centre near (4,-182)."""
import math
import make_chars as M
from make_chars import S, S2, INK, SKIN, SKIN2, WHITE, CREAM, RED, DRED, GOLD, GOLD2, PINK, HAIR, WOOD, BROWN, SILVER, arm

SAF, SAF2 = '#e8891c', '#c96f0e'
Y = -182
SHOULDER = 'M4 -136'


def shadow():
    return '<ellipse cx="2" cy="0" rx="52" ry="9" fill="rgba(58,31,18,.16)"/>'


# ---------------- head in profile ----------------
def side_head(eyes='open', mouth='smile', mustache=HAIR, beard=None, goatee=None, earring=True, skin=SKIN):
    s = f'<circle cx="46" cy="{Y+5}" r="8" fill="{skin}" {S}/>'                      # nose (half hidden by the head)
    s += f'<ellipse cx="4" cy="{Y}" rx="42" ry="42" fill="{skin}" {S}/>'
    s += f'<circle cx="-10" cy="{Y+4}" r="9" fill="{skin}" {S}/><path d="M-13 {Y} q4 4 0 8" stroke="{SKIN2}" stroke-width="2" fill="none"/>'
    if earring:
        s += f'<circle cx="-10" cy="{Y+14}" r="3.5" fill="{GOLD}"/>'
    s += f'<circle cx="20" cy="{Y+14}" r="7" fill="#f08a80" opacity=".55"/>'
    if eyes == 'open':
        s += f'<ellipse cx="27" cy="{Y-4}" rx="5.5" ry="8" fill="{INK}"/><circle cx="29" cy="{Y-7}" r="2.2" fill="#fff"/>'
    elif eyes == 'calm':  # lowered eyelids, as in meditation
        s += f'<path d="M20 {Y-4} Q27 {Y+3} 34 {Y-4}" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    else:  # 'happy'
        s += f'<path d="M20 {Y-2} Q27 {Y-11} 34 {Y-2}" stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M18 {Y-20} Q27 {Y-26} 36 {Y-19}" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    if mouth == 'smile':
        s += f'<path d="M28 {Y+21} Q36 {Y+27} 42 {Y+19}" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    elif mouth == 'grin':
        s += f'<path d="M26 {Y+18} Q36 {Y+34} 44 {Y+17}Z" fill="#7a1f12" {S2}/>'
    elif mouth == 'blow':
        s += f'<circle cx="44" cy="{Y+22}" r="5" fill="#7a1f12" {S2}/>'
    if mustache:
        s += f'<path d="M30 {Y+14} Q42 {Y+8} 50 {Y+15} Q56 {Y+21} 48 {Y+22} Q40 {Y+18} 30 {Y+19}Z" fill="{mustache}" {S2}/>'
    if beard:
        s += f'<path d="M-4 {Y+14} Q0 {Y+52} 34 {Y+46} Q50 {Y+38} 46 {Y+22} Q30 {Y+30} 18 {Y+26} Q4 {Y+24} -4 {Y+14}Z" fill="{beard}" {S2}/>'
    if goatee:
        s += f'<path d="M32 {Y+30} Q44 {Y+30} 42 {Y+60} Q32 {Y+46} 30 {Y+31}Z" fill="{goatee}" {S2}/>'
    return s


def side_konde(color=HAIR, comb=True):
    s = f'<circle cx="-32" cy="{Y-28}" r="17" fill="{color}" {S}/>'
    s += f'<path d="M-36 {Y+2} Q-44 {Y-44} 6 {Y-44} Q40 {Y-44} 46 {Y-14} Q24 {Y-26} 6 {Y-22} Q-10 {Y-16} -18 {Y-2} Q-28 {Y+8} -36 {Y+2}Z" fill="{color}" {S}/>'
    if comb:
        s += f'<path d="M-44 {Y-40} Q-30 {Y-62} -14 {Y-44}" stroke="#9a6224" stroke-width="6" fill="none" stroke-linecap="round"/>'
        s += f'<circle cx="-30" cy="{Y-52}" r="2.6" fill="{GOLD}"/>'
    return s


def side_headcloth():
    s = f'<ellipse cx="-36" cy="{Y-22}" rx="12" ry="11" fill="{WHITE}" {S}/>'
    s += f'<path d="M-38 {Y-2} Q-46 {Y-62} 6 {Y-62} Q50 {Y-60} 46 {Y-12} Q12 {Y-30} -38 {Y-2}Z" fill="{WHITE}" {S}/>'
    s += f'<path d="M-36 {Y-24} Q6 {Y-48} 44 {Y-30} M-30 {Y-42} Q6 {Y-58} 36 {Y-48}" stroke="#ddd0b8" stroke-width="2.5" fill="none"/>'
    s += f'<path d="M-38 {Y-8} Q10 {Y-30} 46 {Y-16}" stroke="{RED}" stroke-width="5" fill="none"/>'
    return s


def side_hat(color, trim):
    return f'<g transform="translate(4 0) scale(.92 1)">{M.nilame_hat(color, trim)}</g>'


def side_crown():
    s = f'<path d="M-36 {Y-34} L-44 {Y-80} L-26 {Y-58} L-14 {Y-94} L-2 {Y-62} L8 {Y-100} L18 {Y-62} L30 {Y-94} L38 {Y-58} L50 {Y-78} L44 {Y-30}Z" fill="{SILVER}" {S}/>'
    s += f'<path d="M-38 {Y-36} Q4 {Y-50} 46 {Y-32}" stroke="{RED}" stroke-width="6" fill="none"/>'
    for x, y in ((-14, -94), (8, -100), (30, -94)):
        s += f'<circle cx="{x}" cy="{Y+y}" r="5" fill="{RED}" {S2}/>'
    s += f'<ellipse cx="-10" cy="{Y+4}" rx="10" ry="18" fill="{SILVER}" {S}/><circle cx="-10" cy="{Y+4}" r="4" fill="{RED}"/>'
    return s


# ---------------- body in profile ----------------
def side_legs(skin=SKIN, legs=True, foot=None):
    foot = foot or skin
    s = ''
    for cls, dx, fill, ffill in (('legR', -12, SKIN2 if skin == SKIN else skin, foot if foot != SKIN else SKIN2), ('legL', 2, skin, foot)):
        s += f'<g class="leg {cls}">'
        if legs:
            s += f'<rect x="{dx-8}" y="-50" width="17" height="46" rx="8" fill="{fill}" {S}/>'
        s += f'<ellipse cx="{dx+8}" cy="-4" rx="15" ry="7" fill="{ffill}" {S}/></g>'
    return s


def side_body(top=SKIN, cloth=WHITE, border=RED, sash=RED, long=False, beads=False, fan=None, foot=None):
    s = side_legs(legs=not long, foot=foot)
    if long:
        s += f'<path d="M-26 -100 L28 -100 Q38 -54 40 -12 Q4 -6 -32 -12 Q-34 -54 -26 -100Z" fill="{cloth}" {S}/>'
        s += f'<path d="M-8 -96 Q-10 -50 -14 -14 M10 -96 Q14 -50 18 -12" stroke="rgba(0,0,0,.14)" stroke-width="2.5" fill="none"/>'
        if border:
            s += f'<path d="M-31 -18 Q4 -12 39 -18" stroke="{border}" stroke-width="5" fill="none"/>'
        if fan:  # the pleated front fold of a thuppottiya
            s += f'<path d="M26 -96 L34 -96 L52 -14 L36 -12Z" fill="{fan}" {S2}/>'
            s += ''.join(f'<path d="M{29 + i * 2} -92 L{38 + i * 4} -14" stroke="rgba(0,0,0,.2)" stroke-width="1.6"/>' for i in range(3))
    else:
        s += f'<path d="M-26 -100 L28 -100 L36 -42 L-30 -42Z" fill="{cloth}" {S}/>'
        s += f'<path d="M6 -96 Q14 -70 16 -44" stroke="#ddd0b8" stroke-width="2.5" fill="none"/>'
        if border:
            s += f'<path d="M-29 -48 L35 -48" stroke="{border}" stroke-width="6"/>'
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -98 L-26 -98Z" fill="{top}" {S}/>'
    if beads:
        s += f'<path d="M10 -148 Q22 -130 30 -132" stroke="{SILVER}" stroke-width="5" fill="none"/>'
        s += ''.join(f'<circle cx="{12 + i * 5}" cy="{-144 + i * 3}" r="3" fill="{RED}" {S2}/>' for i in range(4))
    if sash:
        s += f'<path d="M-27 -106 L31 -106 L31 -94 L-27 -94Z" fill="{sash}" {S}/><path d="M24 -94 L36 -70 L20 -72Z" fill="{sash}" {S2}/>'
    return s


def pole(x, y_top):
    return (f'<path d="M{x} {y_top} L{x} -8" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
            f'<path d="M{x} {y_top} L{x} -8" stroke="{WOOD}" stroke-width="5" stroke-linecap="round"/>')


HOLD = 'M4 -136 Q26 -128 36 -112'   # arm reaching forward to a pole at x=40
PX = 40


# ---------------- people ----------------
def s_soldier():
    s = shadow()
    # shield on the far arm, seen behind the body
    s += f'<circle cx="-30" cy="-112" r="28" fill="{DRED}" {S}/><circle cx="-30" cy="-112" r="19" fill="none" stroke="{GOLD}" stroke-width="3"/><circle cx="-30" cy="-112" r="7" fill="{GOLD}" {S2}/>'
    s += side_body(top=SKIN, border=RED, sash=RED)
    s += f'<path d="M-10 -146 Q10 -126 28 -144" stroke="{GOLD}" stroke-width="4" fill="none"/>'
    s += '<g class="spear">' + pole(PX, -262)
    s += f'<path d="M{PX} -300 L{PX+10} -262 L{PX-10} -262Z" fill="{SILVER}" {S}/><circle cx="{PX}" cy="-260" r="5" fill="{GOLD}" {S2}/>'
    s += f'<path d="M{PX+2} -254 L{PX+30} -246 L{PX+2} -236Z" fill="{RED}" {S2}/></g>'
    s += arm(HOLD, SKIN, (PX, -112))
    s += side_head() + side_konde()
    return s


def _bearer(top, hat, item, item_top):
    s = shadow() + side_body(top=top, beads=(top == SKIN), sash=RED, border=RED)
    s += pole(PX, item_top) + item
    s += arm(HOLD, top if top != SKIN else SKIN, (PX, -112))
    s += side_head() + (side_konde() if hat == 'konde' else side_headcloth())
    return s


def s_torch():
    item = (f'<path d="M{PX-18} -248 L{PX+18} -248 L{PX+12} -230 L{PX-12} -230Z" fill="#5a5a5a" {S}/>'
            f'<g class="flame"><path d="M{PX} -316 C{PX+28} -282 {PX+26} -260 {PX} -250 C{PX-26} -260 {PX-28} -282 {PX} -316Z" fill="#ff9800" {S2}/>'
            f'<path d="M{PX} -290 C{PX+10} -274 {PX+10} -262 {PX} -256 C{PX-10} -262 {PX-10} -274 {PX} -290Z" fill="#fff3b0"/></g>')
    return _bearer(SKIN, 'konde', item, -236)


def s_flag():
    item = (f'<circle cx="{PX}" cy="-294" r="6" fill="{GOLD}" {S2}/>'
            f'<g class="flag"><path d="M{PX+2} -284 L{PX+88} -276 L{PX+72} -252 L{PX+88} -226 L{PX+2} -232Z" fill="#f08c00" {S}/>'
            f'<circle cx="{PX+38}" cy="-256" r="12" fill="{WHITE}" {S2}/><circle cx="{PX+38}" cy="-256" r="5" fill="{RED}"/></g>')
    return _bearer(WHITE, 'cloth', item, -290)


def s_sesath():
    c = -292
    item = '<g class="sesath">'
    for i in range(16):
        t = i / 16 * 6.283
        item += f'<path d="M{PX} {c} L{PX + 14 * math.cos(t):.1f} {c + 44 * math.sin(t):.1f}" stroke="{GOLD2}" stroke-width="3"/>'
    # seen edge-on: a narrow ellipse
    item += f'<ellipse cx="{PX}" cy="{c}" rx="11" ry="34" fill="{GOLD}" {S}/><ellipse cx="{PX}" cy="{c}" rx="6" ry="24" fill="{RED}" {S2}/></g>'
    return _bearer(WHITE, 'cloth', item, -262)


def s_kuda():
    fr = f'M{PX-66} -282 ' + ' '.join(f'Q{PX - 66 + i * 12 + 6} -268 {PX - 66 + (i + 1) * 12} -282' for i in range(11))
    item = (f'<g class="kuda"><path d="M{PX-66} -282 Q{PX} -350 {PX+66} -282Z" fill="{WHITE}" {S}/>'
            f'<path d="{fr}" stroke="{RED}" stroke-width="5" fill="none"/><circle cx="{PX}" cy="-324" r="7" fill="{GOLD}" {S2}/></g>')
    return _bearer(WHITE, 'cloth', item, -300)


def s_whip():
    s = shadow() + side_body(top=SKIN, beads=True)
    rope = 'M44 -206 Q100 -276 150 -222 Q178 -186 142 -158'
    s += arm('M4 -136 Q30 -160 34 -188', SKIN, (34, -190), extra=(
        f'<path d="M34 -190 L44 -208" stroke="{WOOD}" stroke-width="9" stroke-linecap="round"/>'
        f'<g class="rope"><path d="{rope}" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/>'
        f'<path d="{rope}" stroke="{WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/></g>'))
    s += side_head(mouth='grin') + side_headcloth()
    return s


def s_geta():
    s = shadow() + side_body(top=SKIN, beads=True)
    # geta bera across the waist: from the side we see its round head
    s += f'<path d="M-30 -112 L10 -112 L10 -66 L-30 -66Z" fill="{RED}" {S}/>'
    s += f'<path d="M-24 -112 L-14 -66 L-4 -112 L6 -66" stroke="{WHITE}" stroke-width="2.5" fill="none"/>'
    s += f'<ellipse cx="12" cy="-89" rx="14" ry="25" fill="{WHITE}" {S}/><path d="M12 -114 L12 -64" stroke="{INK}" stroke-width="2"/>'
    s += arm('M4 -136 Q30 -122 24 -96', SKIN, (24, -94))
    s += side_head() + side_headcloth()
    return s


def s_nettuwa():
    s = shadow()
    for cls, dx, fill in (('legR', -12, SKIN2), ('legL', 2, SKIN)):
        s += f'<g class="leg {cls}"><rect x="{dx-8}" y="-50" width="17" height="46" rx="8" fill="{fill}" {S}/>'
        s += f'<path d="M{dx-8} -16 L{dx+9} -16" stroke="{SILVER}" stroke-width="7"/><circle cx="{dx-2}" cy="-16" r="2.6" fill="{GOLD}"/><circle cx="{dx+5}" cy="-16" r="2.6" fill="{GOLD}"/>'
        s += f'<ellipse cx="{dx+8}" cy="-4" rx="15" ry="7" fill="{fill}" {S}/></g>'
    s += f'<path d="M-24 -104 L30 -104 L52 -48 L-46 -48Z" fill="{WHITE}" {S}/>'
    s += f'<path d="M-34 -80 L40 -80 L54 -44 L-48 -44Z" fill="{RED}" {S}/>'
    sc = 'M-48 -44 ' + ' '.join(f'Q{-48 + i * 12 + 6} -36 {-48 + (i + 1) * 12} -44' for i in range(9))
    s += f'<path d="{sc}" stroke="{GOLD}" stroke-width="4" fill="none"/>'
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -100 L-26 -100Z" fill="{SKIN}" {S}/>'
    s += f'<path d="M-20 -144 Q6 -150 26 -142 L28 -108 L-22 -108Z" fill="{SILVER}" {S2}/>'
    s += ''.join(f'<circle cx="{-14 + c * 8 + (4 if r % 2 else 0)}" cy="{-136 + r * 7}" r="2.2" fill="{RED}"/>' for r in range(4) for c in range(5))
    s += f'<path d="M-28 -108 L32 -108 L32 -100 L-28 -100Z" fill="{GOLD}" {S}/>'
    s += arm('M4 -136 Q34 -156 34 -194', SKIN, (34, -196), extra=f'<path d="M28 -178 L42 -174" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>')
    s += side_head(eyes='happy', mouth='grin') + side_crown()
    return s


def s_nilame(J=RED, J2=DRED, pray=False):
    s = shadow() + side_body(top=J, cloth=WHITE, border=GOLD, sash=None, long=True, fan=GOLD, foot=GOLD)
    # the white puff of the mul anduma at the hips, seen from the side
    s += f'<path d="M-28 -116 Q-52 -112 -48 -88 Q-44 -66 -20 -70 Q6 -62 32 -70 Q52 -70 50 -92 Q50 -114 30 -116Z" fill="{WHITE}" {S}/>'
    s += f'<path d="M-44 -86 Q-30 -78 -16 -86 Q0 -78 16 -86 Q32 -78 46 -86" stroke="{GOLD}" stroke-width="3" fill="none"/>'
    s += f'<path d="M-40 -102 Q-24 -94 -8 -102 Q8 -94 24 -102 Q36 -96 44 -102" stroke="#ddd0b8" stroke-width="2.5" fill="none"/>'
    s += f'<path d="M-24 -148 Q4 -158 28 -148 L30 -112 L-26 -112Z" fill="{J}" {S}/><path d="M-26 -114 L30 -114" stroke="{GOLD}" stroke-width="5"/>'
    s += f'<path d="M14 -152 Q24 -140 30 -146 L28 -152Z" fill="{GOLD}" {S2}/>'     # lace collar
    s += f'<ellipse cx="0" cy="-140" rx="22" ry="19" fill="{J}" {S}/>'
    s += f'<path d="M-12 -152 Q0 -160 12 -152" stroke="{GOLD}" stroke-width="3" fill="none"/>' + ''.join(f'<circle cx="{x}" cy="-140" r="2.4" fill="{GOLD}"/>' for x in (-10, 0, 10))
    if pray:   # hands together in front of the chest: ayubowan
        fore = 'M8 -104 Q20 -104 30 -116'
        s += arm('M2 -128 Q4 -114 8 -104', J, None, extra=(
            f'<path d="{fore}" stroke="{INK}" stroke-width="17" stroke-linecap="round" fill="none"/>'
            f'<path d="{fore}" stroke="{SKIN}" stroke-width="11" stroke-linecap="round" fill="none"/>'
            f'<path d="M0 -108 L14 -102" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M0 -108 L14 -102" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>'
            f'<path d="M30 -114 Q28 -136 40 -148 Q46 -134 40 -114Z" fill="{SKIN}" {S}/>'))
    else:
        fore = 'M8 -110 Q11 -102 10 -96'
        s += arm('M2 -128 Q6 -118 8 -110', J, None, extra=(
            f'<path d="{fore}" stroke="{INK}" stroke-width="17" stroke-linecap="round" fill="none"/>'
            f'<path d="{fore}" stroke="{SKIN}" stroke-width="11" stroke-linecap="round" fill="none"/>'
            f'<path d="M0 -112 L16 -110" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M0 -112 L16 -110" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>'
            f'<circle cx="10" cy="-92" r="9" fill="{SKIN}" {S}/>'))
    s += side_head(eyes='open', mouth=None, mustache=None, earring=False)
    # full beard from the sideburn, along the jaw and round the chin
    s += (f'<path d="M0 {Y-14} Q-8 {Y+14} 0 {Y+38} Q12 {Y+58} 32 {Y+58} Q50 {Y+56} 52 {Y+40} Q52 {Y+32} 48 {Y+28} '
          f'Q40 {Y+30} 30 {Y+30} Q18 {Y+28} 12 {Y+16} Q8 {Y+4} 8 {Y-12}Z" fill="{HAIR}" {S}/>')
    s += f'<path d="M10 {Y+36} Q18 {Y+48} 32 {Y+50}" stroke="#4a3a30" stroke-width="2" fill="none"/>'
    s += f'<path d="M30 {Y+23} Q36 {Y+27} 42 {Y+22}" stroke="#7a1f12" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M30 {Y+14} Q42 {Y+8} 50 {Y+15} Q56 {Y+21} 48 {Y+22} Q40 {Y+18} 30 {Y+19}Z" fill="{HAIR}" {S2}/>'
    s += f'<path d="M48 {Y+18} Q56 {Y+16} 58 {Y+8}" stroke="{HAIR}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += side_hat(J, GOLD)
    return s


def s_monk():
    """walking meditation (sakman), side-on. We see the bare right shoulder and arm;
    the robe crosses the chest from the far (left) shoulder, and has no sleeves."""
    ROBE, ROBE2, ROBE3 = '#c2651a', '#9a4d12', '#d98033'
    s = shadow() + side_body(top=SKIN, cloth=ROBE, border=None, sash=None, long=True)
    s += f'<path d="M-6 -60 Q-6 -34 -10 -14 M16 -60 Q20 -34 22 -14" stroke="{ROBE2}" stroke-width="2.2" fill="none"/>'
    # the robe over the far shoulder (behind the neck) and across the chest, under the near arm
    s += f'<path d="M-26 -150 Q-10 -158 14 -152 Q24 -150 30 -144 L30 -98 L-26 -98 Q-28 -126 -26 -150Z" fill="{ROBE}" {S}/>'
    s += f'<path d="M-24 -148 Q-8 -146 0 -138 Q8 -128 30 -126" stroke="none" fill="none"/>'
    s += f'<path d="M-6 -134 Q8 -132 30 -128 L30 -146 Q20 -152 6 -150 Q-4 -144 -6 -134Z" fill="{SKIN}" {S}/>'   # bare near shoulder
    s += f'<path d="M-20 -146 Q-12 -120 -14 -100 M2 -126 Q12 -116 26 -110" stroke="{ROBE2}" stroke-width="2.2" fill="none"/>'
    s += f'<path d="M-28 -150 L-14 -152 L-14 -104 L-28 -102Z" fill="{ROBE3}" {S}/>'   # the folded sangala hanging at the back
    s += arm('M6 -136 Q10 -108 28 -102', SKIN, None, extra=f'<ellipse cx="33" cy="-102" rx="11" ry="8" fill="{SKIN}" {S}/>')
    s += side_head(eyes='calm', mouth=None, mustache=None, earring=False)
    s += f'<path d="M30 {Y+20} Q36 {Y+24} 40 {Y+19}" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-36 {Y+2} Q-44 {Y-42} 6 {Y-42} Q42 {Y-42} 46 {Y-14} Q24 {Y-26} 6 {Y-26} Q-14 {Y-24} -36 {Y+2}Z" fill="#6d5a4a" opacity=".22"/>'
    return s


def s_andare(laugh=False):
    s = shadow() + side_body(top=SKIN, cloth=WHITE, border=GOLD, sash=None, long=True, fan=WHITE)
    s += f'<path d="M-27 -106 L31 -106 L31 -96 L-27 -96Z" fill="{RED}" {S}/>'
    s += arm('M4 -136 Q30 -150 34 -180', SKIN, (34, -182), extra=(
        f'<g transform="translate(36 -196) rotate(-20)"><path d="M-6 0 Q20 -22 50 -4 Q20 16 -6 0Z" fill="#7fb3d5" {S}/>'
        f'<path d="M-6 0 L-22 -12 L-20 12Z" fill="#7fb3d5" {S}/><circle cx="38" cy="-6" r="3.5" fill="{INK}"/></g>'))
    s += side_head(mouth='grin', goatee=HAIR) + side_hat(WHITE, GOLD)
    return s


def s_gamarala():
    s = shadow() + side_body(top=SKIN, cloth=WHITE, border=None, sash=None, long=True)
    s += f'<path d="M-30 -104 L-14 -104 L-12 -80 L-32 -80Z" fill="#c8a165" {S2}/>'
    s += f'<path d="M42 -100 L48 -2" stroke="{WOOD}" stroke-width="8" stroke-linecap="round"/><path d="M42 -100 Q48 -114 58 -104" stroke="{WOOD}" stroke-width="8" fill="none" stroke-linecap="round"/>'
    s += arm('M4 -136 Q30 -122 40 -102', SKIN, (42, -100))
    s += side_head(eyes='happy', beard=HAIR) + side_konde(comb=False)
    return s


# ---------------- elephants ----------------
def s_aliya(karaduwa=False):
    G, G2 = '#a9afb8', '#8f96a0'
    s = '<ellipse cx="10" cy="0" rx="120" ry="12" fill="rgba(58,31,18,.16)"/>'
    s += f'<path d="M-100 -96 Q-122 -70 -112 -40" stroke="{INK}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-100 -96 Q-122 -70 -112 -40" stroke="{G}" stroke-width="4" fill="none" stroke-linecap="round"/>'
    # far legs (darker), body, near legs
    for li, x in ((2, -54), (4, 58)):
        s += f'<g class="leg l{li}"><rect x="{x-14}" y="-60" width="30" height="58" rx="12" fill="{G2}" {S}/><path d="M{x-14} -18 L{x+16} -18" stroke="{GOLD2}" stroke-width="5"/></g>'
    s += f'<ellipse cx="0" cy="-90" rx="104" ry="58" fill="{G}" {S}/>'
    for li, x in ((1, -76), (3, 36)):
        s += f'<g class="leg l{li}"><rect x="{x-15}" y="-62" width="32" height="60" rx="12" fill="{G}" {S}/><path d="M{x-15} -18 L{x+17} -18" stroke="{GOLD}" stroke-width="5"/>'
        s += f'<path d="M{x-8} -2 q4 -5 8 0 q4 -5 8 0" stroke="{INK}" stroke-width="2" fill="none"/></g>'
    # decorated cloth over the back
    s += f'<path d="M-82 -130 Q-10 -164 64 -132 L70 -62 Q-6 -46 -86 -62Z" fill="{RED}" stroke="{GOLD}" stroke-width="5"/>'
    s += f'<path d="M-72 -124 Q-10 -150 56 -124" stroke="{GOLD}" stroke-width="3" fill="none" stroke-dasharray="6 5"/>'
    s += ''.join(f'<circle cx="{-74 + i * 18}" cy="{-64 + abs(-74 + i * 18 + 6) * 0.03:.1f}" r="5" fill="#fff59d" {S2}/>' for i in range(9))
    # head, ear, eye, tusk, trunk
    s += f'<ellipse cx="96" cy="-124" rx="48" ry="50" fill="{G}" {S}/>'
    s += f'<path d="M58 -150 Q34 -150 36 -112 Q40 -78 70 -84 Q84 -100 80 -140Z" fill="{G2}" {S}/>'
    s += f'<path d="M58 -140 Q44 -138 46 -112 Q50 -92 68 -94" fill="#e9b3b8" opacity=".55"/>'
    s += f'<path d="M80 -170 Q108 -186 132 -160 L124 -142 Q102 -160 82 -150Z" fill="{GOLD}" stroke="{RED}" stroke-width="4"/>'
    s += f'<circle cx="108" cy="-162" r="6" fill="{RED}" {S2}/>'
    s += f'<ellipse cx="112" cy="-128" rx="6" ry="8" fill="{INK}"/><circle cx="114" cy="-131" r="2.4" fill="#fff"/>'
    s += f'<circle cx="112" cy="-108" r="7" fill="#f08a80" opacity=".5"/>'
    s += '<g class="trunk" style="transform-box:view-box;transform-origin:130px -110px">'
    tr = 'M130 -110 Q150 -76 142 -40 Q138 -22 152 -20'
    s += f'<path d="{tr}" stroke="{INK}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="{tr}" stroke="{G}" stroke-width="20" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M138 -80 L150 -80 M138 -60 L150 -58" stroke="{G2}" stroke-width="2.5"/></g>'
    s += f'<path d="M118 -92 Q136 -80 150 -86" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M118 -92 Q136 -80 150 -86" stroke="#fffaf0" stroke-width="6" fill="none" stroke-linecap="round"/>'
    if karaduwa:
        s += f'<path d="M-40 -146 L-40 -236 M36 -146 L36 -236" stroke="{INK}" stroke-width="8"/><path d="M-40 -146 L-40 -236 M36 -146 L36 -236" stroke="{GOLD}" stroke-width="4"/>'
        s += f'<path d="M-66 -234 Q-2 -278 62 -234 L54 -222 L-58 -222Z" fill="{RED}" stroke="{GOLD}" stroke-width="4"/>'
        fr = 'M-58 -222 ' + ' '.join(f'Q{-58 + i * 12 + 6} -212 {-58 + (i + 1) * 12} -222' for i in range(9))
        s += f'<path d="{fr}" stroke="{GOLD}" stroke-width="4" fill="none"/>'
        s += f'<path d="M-12 -256 L-2 -282 L8 -256Z" fill="{GOLD}" {S2}/><circle cx="-2" cy="-284" r="4" fill="{GOLD}" {S2}/>'
    return s


# ---------------- the hewisi band, walking ----------------
def s_dawula():
    s = shadow() + side_body(top=SKIN, beads=True)
    s += f'<path d="M-24 -118 L16 -118 L16 -64 L-24 -64Z" fill="{WOOD}" {S}/><path d="M-24 -106 L16 -106 M-24 -76 L16 -76" stroke="{GOLD}" stroke-width="4"/>'
    s += f'<ellipse cx="18" cy="-91" rx="13" ry="29" fill="{CREAM}" {S}/>'
    stick = 'M34 -180 Q62 -198 66 -152 Q66 -130 52 -120'
    s += arm('M4 -136 Q30 -150 34 -176', SKIN, (34, -178), extra=(
        f'<path d="{stick}" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/>'
        f'<path d="{stick}" stroke="{WOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>'))
    s += side_head(mouth='grin') + side_headcloth()
    return s


def s_horanewa():
    s = shadow() + side_body(top=SKIN, beads=True)
    s += f'<path d="M48 -160 L120 -112" stroke="{INK}" stroke-width="13" stroke-linecap="round"/><path d="M48 -160 L120 -112" stroke="{BROWN}" stroke-width="8" stroke-linecap="round"/>'
    s += f'<path d="M112 -124 L140 -104 L126 -86 L106 -110Z" fill="{GOLD}" {S}/>'
    s += arm('M4 -136 Q34 -126 72 -142', SKIN, (74, -143))
    s += side_head(eyes='happy', mouth='blow') + side_headcloth()
    return s


def s_thammettama():
    s = shadow() + side_body(top=SKIN)
    s += f'<path d="M-20 -146 L30 -96" stroke="{RED}" stroke-width="7"/>'
    s += f'<path d="M6 -100 Q6 -60 34 -60 Q62 -60 62 -100Z" fill="{BROWN}" {S}/><path d="M9 -82 L59 -82" stroke="{GOLD}" stroke-width="3.5"/>'
    s += f'<ellipse cx="34" cy="-100" rx="28" ry="8" fill="{CREAM}" {S}/>'
    s += arm('M4 -136 Q34 -160 40 -180', SKIN, (40, -182), extra=f'<path d="M40 -184 L60 -222" stroke="{WOOD}" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="-224" r="5" fill="{WOOD}"/>')
    s += side_head(mouth='grin') + side_headcloth()
    return s


def s_udekki():
    s = shadow() + side_body(top=SKIN, beads=True)
    s += f'<path d="M40 -166 L76 -166 L66 -140 L76 -114 L40 -114 L50 -140Z" fill="{RED}" {S}/>'
    s += f'<path d="M42 -164 L74 -116 M74 -164 L42 -116" stroke="{WHITE}" stroke-width="1.8"/>'
    s += arm('M4 -136 Q28 -128 44 -124', SKIN, (46, -124))
    s += side_head(eyes='happy', mouth='grin') + side_headcloth()
    return s


def s_raban():
    s = shadow() + side_body(top=SKIN, beads=True)
    s += f'<ellipse cx="46" cy="-112" rx="14" ry="54" fill="#f6e7c1" stroke="{BROWN}" stroke-width="8"/><ellipse cx="46" cy="-112" rx="14" ry="54" fill="none" {S}/>'
    s += arm('M4 -136 Q30 -132 38 -112', SKIN, (40, -110))
    s += side_head(eyes='happy', mouth='grin') + side_headcloth()
    return s


# ---------------- Balal Rala and Balu Rala, walking ----------------
def _animal_body(fur, cloth, stripe, top, tail):
    s = shadow() + tail + side_legs(skin=fur)
    s += f'<path d="M-26 -100 L28 -100 L34 -14 L-30 -14Z" fill="{cloth}" {S}/>'
    s += ''.join(f'<path d="M{-26 + i * 10} -98 L{-30 + i * 11} -16" stroke="{stripe}" stroke-width="4" opacity=".7"/>' for i in range(6))
    s += ''.join(f'<path d="M-28 {y} L32 {y}" stroke="{stripe}" stroke-width="4" opacity=".7"/>' for y in (-80, -56, -32))
    s += f'<path d="M-24 -146 Q4 -156 28 -146 L30 -96 L-26 -96Z" fill="{top}" {S}/>'
    return s


def s_balal():
    FUR, FUR2 = '#f0a040', '#d9822b'
    tail = f'<path d="M-24 -40 Q-80 -40 -74 -110 Q-72 -130 -86 -134" stroke="{INK}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-24 -40 Q-80 -40 -74 -110 Q-72 -130 -86 -134" stroke="{FUR}" stroke-width="12" fill="none" stroke-linecap="round"/>'
    s = _animal_body(FUR, '#a32626', '#e57373', WHITE, tail)
    s += arm(SHOULDER + ' Q24 -116 18 -98', FUR, (18, -96), FUR)
    s += f'<path d="M-8 {Y-28} L-2 {Y-72} L22 {Y-40}Z M14 {Y-36} L30 {Y-76} L40 {Y-34}Z" fill="{FUR}" {S}/>'
    s += f'<path d="M20 {Y-42} L29 {Y-64} L35 {Y-40}Z" fill="{PINK}"/>'
    s += f'<ellipse cx="4" cy="{Y}" rx="42" ry="38" fill="{FUR}" {S}/>'
    s += f'<path d="M-10 {Y-36} L-8 {Y-22} M0 {Y-38} L0 {Y-24}" stroke="{FUR2}" stroke-width="4" stroke-linecap="round"/>'
    s += f'<ellipse cx="34" cy="{Y+14}" rx="18" ry="13" fill="#fff4e0" {S2}/>'
    s += f'<path d="M46 {Y+6} L54 {Y+8} L48 {Y+14}Z" fill="#f48fb1" {S2}/>'
    s += f'<ellipse cx="24" cy="{Y-4}" rx="6" ry="8.5" fill="#5a8f3c" {S2}/><ellipse cx="25" cy="{Y-4}" rx="2.2" ry="7" fill="{INK}"/><circle cx="26" cy="{Y-7}" r="1.8" fill="#fff"/>'
    s += f'<path d="M42 {Y+18} Q38 {Y+24} 32 {Y+20}" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M40 {Y+12} L72 {Y+4} M40 {Y+16} L72 {Y+18}" stroke="{INK}" stroke-width="1.8"/>'
    s += f'<circle cx="14" cy="{Y+14}" r="6" fill="#f08a80" opacity=".5"/>'
    return s


def s_balu():
    FUR, EAR, MUZ = '#c08a5a', '#7a4f2e', '#f3dfc3'
    tail = f'<path d="M-24 -40 Q-64 -50 -66 -86" stroke="{INK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-24 -40 Q-64 -50 -66 -86" stroke="{FUR}" stroke-width="10" fill="none" stroke-linecap="round"/>'
    s = _animal_body(FUR, '#2e6b3a', '#7fbf7f', '#fffaf0', tail)
    s += arm(SHOULDER + ' Q30 -124 54 -128', '#fffaf0', None, FUR, extra=(
        f'<g transform="translate(66 -146) rotate(-60)"><rect x="-18" y="-5" width="36" height="10" rx="5" fill="#fffaf0" {S2}/>'
        f'<circle cx="-18" cy="-5" r="6.5" fill="#fffaf0" {S2}/><circle cx="-18" cy="5" r="6.5" fill="#fffaf0" {S2}/><circle cx="18" cy="-5" r="6.5" fill="#fffaf0" {S2}/><circle cx="18" cy="5" r="6.5" fill="#fffaf0" {S2}/>'
        f'<rect x="-16" y="-4" width="32" height="8" fill="#fffaf0"/></g><circle cx="58" cy="-130" r="10" fill="{FUR}" {S}/>'))
    s += f'<ellipse cx="4" cy="{Y}" rx="42" ry="38" fill="{FUR}" {S}/>'
    s += f'<ellipse cx="40" cy="{Y+12}" rx="24" ry="16" fill="{MUZ}" {S2}/>'
    s += f'<ellipse cx="62" cy="{Y+4}" rx="9" ry="7" fill="{INK}"/><circle cx="60" cy="{Y+2}" r="2" fill="#fff"/>'
    s += f'<ellipse cx="24" cy="{Y-8}" rx="6" ry="8" fill="{INK}"/><circle cx="26" cy="{Y-11}" r="2.4" fill="#fff"/>'
    s += f'<path d="M58 {Y+16} Q46 {Y+28} 34 {Y+20}" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M44 {Y+22} Q48 {Y+36} 54 {Y+22}Z" fill="#f48fb1" {S2}/>'
    s += f'<path d="M-6 {Y-30} Q-30 {Y-26} -26 {Y+16} Q-22 {Y+30} -10 {Y+16} Q-6 {Y-6} 4 {Y-22}Z" fill="{EAR}" {S}/>'
    s += f'<circle cx="14" cy="{Y+16}" r="6" fill="#f08a80" opacity=".5"/>'
    return s


SIDE = {
    's_soldier': s_soldier, 's_torch': s_torch, 's_flag': s_flag, 's_sesath': s_sesath, 's_kuda': s_kuda,
    's_whip': s_whip, 's_geta': s_geta, 's_nettuwa': s_nettuwa,
    's_nilame': s_nilame, 's_nilame_blue': lambda: s_nilame('#1f3f73', '#132a52'),
    's_monk': s_monk, 's_andare': s_andare, 's_gamarala': s_gamarala,
    's_aliya': s_aliya, 's_aliya_karaduwa': lambda: s_aliya(True),
    's_nilame_pray': lambda: s_nilame(pray=True), 's_nilame_blue_pray': lambda: s_nilame('#1f3f73', '#132a52', pray=True),
    's_dawula': s_dawula, 's_horanewa': s_horanewa, 's_thammettama': s_thammettama, 's_udekki': s_udekki, 's_raban': s_raban,
    's_balal': s_balal, 's_balu': s_balu,
}

if __name__ == '__main__':
    cards = ''.join(f'<div style="display:inline-block;text-align:center;margin:4px"><svg viewBox="-150 -350 320 370" width="230" height="266">{f()}</svg><div>{k}</div></div>' for k, f in SIDE.items())
    open('/tmp/side_preview.html', 'w').write(f'<body style="background:#f6ecd6;font-family:sans-serif;width:1200px">{cards}</body>')
