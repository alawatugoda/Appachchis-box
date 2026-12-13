import re
"""Cartoon (chibi) character sheet for Appachchi's Box - drawn as SVG in code."""
INK = '#3a1f12'; SKIN = '#e3ab7c'; SKIN2 = '#d4976a'; WHITE = '#fffaf0'; CREAM = '#f3e6d0'
RED = '#c62828'; DRED = '#7f1914'; GOLD = '#f2b705'; GOLD2 = '#d99a00'; PINK = '#f2a7b0'
HAIR = '#221712'; WOOD = '#8b4a1c'; BROWN = '#6d3a1a'; SILVER = '#dfe4ea'
S = f'stroke="{INK}" stroke-width="3" stroke-linejoin="round"'
S2 = f'stroke="{INK}" stroke-width="2" stroke-linejoin="round"'


def head(skin=SKIN, eyes='open', mouth='smile', mustache=None, beard=False, cheeks_big=False, beard_color=WHITE, goatee=None, brows=INK, earrings=True):
    y = -182
    s = f'<circle cx="-43" cy="{y+4}" r="9" fill="{skin}" {S}/><circle cx="43" cy="{y+4}" r="9" fill="{skin}" {S}/>'
    if earrings:
        s += f'<circle cx="-43" cy="{y+13}" r="3.5" fill="{GOLD}"/><circle cx="43" cy="{y+13}" r="3.5" fill="{GOLD}"/>'
    s += f'<ellipse cx="0" cy="{y}" rx="44" ry="42" fill="{skin}" {S}/>'
    cr = 9 if cheeks_big else 7
    s += f'<circle cx="-24" cy="{y+12}" r="{cr}" fill="#f08a80" opacity=".55"/><circle cx="24" cy="{y+12}" r="{cr}" fill="#f08a80" opacity=".55"/>'
    if eyes == 'open':
        for x in (-15, 15):
            s += f'<ellipse cx="{x}" cy="{y-2}" rx="6.5" ry="8.5" fill="{INK}"/><circle cx="{x+2.5}" cy="{y-5}" r="2.6" fill="#fff"/>'
        s += f'<path d="M-24 {y-16} Q-15 {y-22} -7 {y-16} M7 {y-16} Q15 {y-22} 24 {y-16}" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    elif eyes == 'happy':
        s += f'<path d="M-23 {y} Q-15 {y-10} -7 {y} M7 {y} Q15 {y-10} 23 {y}" stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
        s += f'<path d="M-24 {y-16} Q-15 {y-21} -7 {y-16} M7 {y-16} Q15 {y-21} 24 {y-16}" stroke="{brows}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    elif eyes == 'wink':
        s += f'<ellipse cx="-15" cy="{y-2}" rx="6.5" ry="8.5" fill="{INK}"/><circle cx="-12.5" cy="{y-5}" r="2.6" fill="#fff"/>'
        s += f'<path d="M7 {y} Q15 {y-9} 23 {y}" stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
        s += f'<path d="M-25 {y-20} Q-15 {y-28} -6 {y-18} M7 {y-16} Q15 {y-20} 24 {y-17}" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-3 {y+6} Q0 {y+9} 3 {y+6}" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    if mouth == 'smile':
        s += f'<path d="M-11 {y+16} Q0 {y+26} 11 {y+16}" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    elif mouth == 'grin':
        s += f'<path d="M-15 {y+14} Q0 {y+34} 15 {y+14} Z" fill="#7a1f12" {S2}/><path d="M-12 {y+15} L12 {y+15} L11 {y+19} L-11 {y+19}Z" fill="#fff"/><path d="M-6 {y+26} Q0 {y+30} 6 {y+26}" fill="#e57373"/>'
    elif mouth == 'blow':
        s += f'<circle cx="0" cy="{y+20}" r="5" fill="#7a1f12" {S2}/>'
    if mustache:
        s += (f'<path d="M0 {y+13} Q-10 {y+6} -20 {y+12} Q-27 {y+16} -28 {y+8} Q-30 {y+18} -20 {y+18} Q-9 {y+17} 0 {y+15} '
              f'Q9 {y+17} 20 {y+18} Q30 {y+18} 28 {y+8} Q27 {y+16} 20 {y+12} Q10 {y+6} 0 {y+13}Z" fill="{mustache}" {S2}/>')
    if beard:
        s += f'<path d="M-36 {y+6} Q-34 {y+58} 0 {y+66} Q34 {y+58} 36 {y+6} Q24 {y+30} 12 {y+26} Q0 {y+36} -12 {y+26} Q-24 {y+30} -36 {y+6}Z" fill="{beard_color}" {S}/>'
        s += f'<path d="M-14 {y+40} Q-10 {y+52} -4 {y+56} M14 {y+40} Q10 {y+52} 4 {y+56}" stroke="{"#5a4a40" if beard_color != WHITE else "#d8cfc0"}" stroke-width="2" fill="none"/>'
    if goatee:
        s += f'<path d="M-12 {y+30} Q0 {y+40} 12 {y+30} Q10 {y+48} 0 {y+62} Q-10 {y+48} -12 {y+30}Z" fill="{goatee}" {S2}/>'
    return s


def hair_konde(color=HAIR, comb=True):
    y = -182
    s = f'<path d="M-44 {y-4} Q-46 {y-46} 0 {y-46} Q46 {y-46} 44 {y-4} Q34 {y-30} 0 {y-32} Q-34 {y-30} -44 {y-4}Z" fill="{color}" {S}/>'
    s += f'<circle cx="0" cy="{y-52}" r="16" fill="{color}" {S}/>'
    if comb:
        s += f'<path d="M-30 {y-38} Q0 {y-76} 30 {y-38} L24 {y-36} Q0 {y-66} -24 {y-36}Z" fill="#9a6224" stroke="{GOLD2}" stroke-width="2.5"/>'
        for x in (-12, 0, 12):
            s += f'<circle cx="{x}" cy="{y-56 if x == 0 else y-52}" r="2.5" fill="{GOLD}"/>'
    return s


def headcloth():
    y = -182
    s = f'<path d="M-46 {y-2} Q-50 {y-62} 0 {y-62} Q50 {y-62} 46 {y-2} Q0 {y-24} -46 {y-2}Z" fill="{WHITE}" {S}/>'
    s += f'<path d="M-42 {y-20} Q0 {y-38} 42 {y-20} M-36 {y-40} Q0 {y-54} 36 {y-40}" stroke="#ddd0b8" stroke-width="2.5" fill="none"/>'
    s += f'<path d="M-44 {y-8} Q0 {y-26} 44 {y-8}" stroke="{RED}" stroke-width="5" fill="none"/>'
    s += f'<ellipse cx="34" cy="{y-40}" rx="12" ry="10" fill="{WHITE}" {S}/>'
    return s


def thoppiya():
    y = -182
    s = f'<path d="M-36 {y-34} L36 {y-34} L48 {y-82} L-48 {y-82}Z" fill="{WHITE}" {S}/>'
    s += f'<path d="M-36 {y-36} L36 {y-36}" stroke="{GOLD}" stroke-width="7"/><path d="M-48 {y-80} L48 {y-80}" stroke="{GOLD}" stroke-width="7"/>'
    s += f'<path d="M-42 {y-58} L42 {y-58}" stroke="{PINK}" stroke-width="4" stroke-dasharray="6 5"/>'
    s += f'<path d="M-48 {y-82} L-58 {y-98} L-38 {y-84}Z M48 {y-82} L58 {y-98} L38 {y-84}Z" fill="{GOLD}" {S2}/>'
    s += f'<path d="M-14 {y-82} Q0 {y-102} 14 {y-82}Z" fill="{GOLD}" {S2}/><circle cx="0" cy="{y-100}" r="4" fill="{GOLD}" {S2}/>'
    s += f'<circle cx="0" cy="{y-58}" r="7" fill="{RED}" {S2}/><circle cx="-24" cy="{y-58}" r="4" fill="{GOLD}"/><circle cx="24" cy="{y-58}" r="4" fill="{GOLD}"/>'
    return s


def kerchief():
    y = -182
    s = f'<path d="M-46 {y-4} Q-50 {y-58} 0 {y-58} Q50 {y-58} 46 {y-4} Q0 {y-22} -46 {y-4}Z" fill="{RED}" {S}/>'
    for x, yy in ((-24, -40), (0, -48), (22, -38), (-8, -30), (14, -26)):
        s += f'<circle cx="{x}" cy="{y+yy}" r="3.5" fill="{WHITE}"/>'
    s += f'<path d="M40 {y-30} L66 {y-44} L62 {y-22}Z M40 {y-28} L64 {y-14} L50 {y-10}Z" fill="{RED}" {S2}/>'
    return s


def body(top=SKIN, sash=RED, cloth=WHITE, border=RED, long=False, beads=False, skin=SKIN, legs=True):
    s = ''
    hem = -8 if long else -40
    for cls, x, fx in (('legL', -24, -17), ('legR', 7, 17)):
        s += f'<g class="leg {cls}">'
        if legs and not long:
            s += f'<rect x="{x}" y="-48" width="17" height="44" rx="8" fill="{skin}" {S}/>'
        s += f'<ellipse cx="{fx}" cy="-4" rx="15" ry="7" fill="{skin}" {S}/></g>'
    s += f'<path d="M-36 -98 L36 -98 L{44 if not long else 42} {hem} L-{44 if not long else 42} {hem}Z" fill="{cloth}" {S}/>'
    s += f'<path d="M8 -96 Q22 -70 20 {hem+2} M-2 -96 Q6 -70 4 {hem+2}" stroke="#ddd0b8" stroke-width="2.5" fill="none"/>'
    if border:
        s += f'<path d="M-{43 if not long else 41} {hem-5} L{43 if not long else 41} {hem-5}" stroke="{border}" stroke-width="6"/>'
    s += f'<path d="M-32 -140 Q0 -150 32 -140 L34 -96 L-34 -96Z" fill="{top}" {S}/>'
    if beads:
        s += f'<path d="M-24 -142 Q0 -112 24 -142" stroke="{SILVER}" stroke-width="5" fill="none"/>'
        for i in range(7):
            x = -18 + i * 6
            s += f'<circle cx="{x}" cy="{-136 + abs(i-3)*-3 + 16}" r="3" fill="{RED}" {S2}/>'
    if sash:
        s += f'<path d="M-37 -104 L37 -104 L37 -92 L-37 -92Z" fill="{sash}" {S}/><path d="M22 -92 L30 -66 L16 -70Z" fill="{sash}" {S2}/>'
    return s


def arm(path, color, hand=None, skin=SKIN, extra=''):
    m = re.match(r'M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)', path)
    x0, y0 = float(m.group(1)), float(m.group(2))
    side = 'armL' if x0 < 0 else 'armR'
    s = f'<g class="arm {side}" style="transform-box:view-box;transform-origin:{x0:g}px {y0:g}px">'
    s += f'<path d="{path}" stroke="{INK}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    s += f'<path d="{path}" stroke="{color}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    if hand:
        s += f'<circle cx="{hand[0]}" cy="{hand[1]}" r="10" fill="{skin}" {S}/>'
    return s + extra + '</g>'


def shadow():
    return '<ellipse cx="0" cy="0" rx="62" ry="10" fill="rgba(58,31,18,.16)"/>'


# ---------------- the characters ----------------
def thuppottiya(cloth, border, fan=None, top_y=-100):
    """Kandyan thuppottiya: a long wrapped cloth to the ankles with a pleated fan hanging at the front."""
    fan = fan or border
    ft = GOLD if cloth != WHITE else SKIN
    s = f'<g class="leg legL"><ellipse cx="-17" cy="-4" rx="15" ry="7" fill="{ft}" {S}/></g><g class="leg legR"><ellipse cx="17" cy="-4" rx="15" ry="7" fill="{ft}" {S}/></g>'
    s += f'<path d="M-36 {top_y} L36 {top_y} Q44 -60 52 -14 Q0 -4 -52 -14 Q-44 -60 -36 {top_y}Z" fill="{cloth}" {S}/>'
    s += f'<path d="M-50 -20 Q0 -10 50 -20" stroke="{border}" stroke-width="5" fill="none"/>'
    s += f'<path d="M-24 {top_y+6} Q-30 -60 -34 -18 M24 {top_y+6} Q30 -60 34 -18" stroke="rgba(0,0,0,.14)" stroke-width="2.5" fill="none"/>'
    # front fan (the pleated fold)
    s += f'<path d="M-8 {top_y+2} L8 {top_y+2} L17 -10 Q0 -3 -17 -10Z" fill="{fan}" {S}/>'
    for x in (-12, -4, 4, 12):
        s += f'<path d="M{x*0.4:.1f} {top_y+6} L{x*1.5:.1f} -10" stroke="rgba(0,0,0,.22)" stroke-width="1.8"/>'
    return s


def nilame_hat(color=RED, trim=GOLD):
    """Kandyan thoppiya: a velvet crown with four peaked corners, gold embroidery
    and a golden tree-like ornament rising from the top."""
    y = -182
    s = ''
    # velvet body, wider at the top, with three of its four corners seen from the front
    s += (f'<path d="M-42 {y-24} L-52 {y-84} Q-26 {y-74} 0 {y-92} Q26 {y-74} 52 {y-84} L42 {y-24} Q0 {y-32} -42 {y-24}Z" fill="{color}" {S}/>')
    s += f'<path d="M-52 {y-84} Q-26 {y-74} 0 {y-92} Q26 {y-74} 52 {y-84}" stroke="{trim}" stroke-width="4" fill="none"/>'
    s += f'<path d="M-50 {y-80} L-41 {y-28} M0 {y-88} L0 {y-30} M50 {y-80} L41 {y-28}" stroke="{trim}" stroke-width="2.5"/>'
    # gold embroidery on each panel: a small flower and dots
    for cx in (-22, 22):
        s += ''.join(f'<ellipse cx="{cx}" cy="{y-55}" rx="3.2" ry="7" fill="{trim}" transform="rotate({r} {cx} {y-55})"/>' for r in (0, 60, 120))
        s += f'<circle cx="{cx}" cy="{y-55}" r="3" fill="{RED if color != RED else GOLD2}"/>'
        s += ''.join(f'<circle cx="{cx + dx}" cy="{y + dy}" r="1.8" fill="{trim}"/>' for dx, dy in ((-12, -38), (12, -38), (-12, -72), (12, -70)))
    # jewelled band across the forehead
    s += f'<path d="M-43 {y-26} Q0 {y-36} 43 {y-26} L43 {y-16} Q0 {y-26} -43 {y-16}Z" fill="{trim}" {S2}/>'
    s += ''.join(f'<circle cx="{x}" cy="{y-24 - (4 if abs(x) < 20 else 2)}" r="2.6" fill="{RED}"/>' for x in (-30, -15, 0, 15, 30))
    # little gold balls on the corners
    for x, yy in ((-52, -84), (52, -84)):
        s += f'<circle cx="{x}" cy="{y+yy-3}" r="4" fill="{trim}" {S2}/>'
    # the golden tree ornament from the top
    s += f'<path d="M0 {y-92} L0 {y-128}" stroke="{INK}" stroke-width="5"/><path d="M0 {y-92} L0 {y-128}" stroke="{trim}" stroke-width="2.6"/>'
    for i, yy in enumerate((y - 100, y - 110, y - 119)):
        w = 12 - i * 3
        s += f'<path d="M0 {yy} Q{-w} {yy-2} {-w-2} {yy+6} M0 {yy} Q{w} {yy-2} {w+2} {yy+6}" stroke="{INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
        s += f'<path d="M0 {yy} Q{-w} {yy-2} {-w-2} {yy+6} M0 {yy} Q{w} {yy-2} {w+2} {yy+6}" stroke="{trim}" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M0 {y-140} Q6 {y-132} 0 {y-126} Q-6 {y-132} 0 {y-140}Z" fill="{trim}" {S2}/>'
    return s


def mul_anduma_front(trim=GOLD):
    """the big white pleated puff of cloth around the hips"""
    s = f'<path d="M-34 -116 Q-74 -114 -68 -86 Q-64 -64 -36 -68 Q-18 -60 0 -66 Q18 -60 36 -68 Q64 -64 68 -86 Q74 -114 34 -116Z" fill="{WHITE}" {S}/>'
    s += f'<path d="M-60 -100 Q-46 -92 -32 -100 Q-16 -92 0 -100 Q16 -92 32 -100 Q46 -92 60 -100" stroke="#ddd0b8" stroke-width="2.5" fill="none"/>'
    s += f'<path d="M-64 -84 Q-48 -76 -34 -84 Q-17 -76 0 -84 Q17 -76 34 -84 Q48 -76 64 -84" stroke="{trim}" stroke-width="3" fill="none"/>'
    return s


def nilame(J=RED, J2=DRED):
    s = shadow()
    # white thuppottiya to the feet, with the gold-edged front fold, and the white puff at the hips
    s += thuppottiya(WHITE, GOLD, GOLD, top_y=-104)
    s += mul_anduma_front()
    # velvet jacket with gold lace and buttons
    s += f'<path d="M-34 -150 Q0 -160 34 -150 L36 -112 L-36 -112Z" fill="{J}" {S}/>'
    s += f'<path d="M-36 -114 L36 -114" stroke="{GOLD}" stroke-width="5"/>'
    s += f'<path d="M-20 -152 L-14 -114 M20 -152 L14 -114" stroke="{J2}" stroke-width="2.5"/>'
    # big puffed shoulders with gold embroidery
    for sx in (-1, 1):
        s += f'<ellipse cx="{sx*42}" cy="-142" rx="20" ry="18" fill="{J}" {S}/>'
        s += f'<path d="M{sx*30} -152 Q{sx*42} -160 {sx*54} -150" stroke="{GOLD}" stroke-width="3" fill="none"/>'
        s += ''.join(f'<circle cx="{sx*(34 + i*8)}" cy="{-140 + (2 if i == 1 else 0)}" r="2.4" fill="{GOLD}"/>' for i in range(3))
        s += f'<path d="M{sx*26} -130 Q{sx*42} -122 {sx*58} -132" stroke="{GOLD}" stroke-width="3.5" fill="none"/>'
    # lace collar and a gold pendant
    s += f'<path d="M-22 -152 Q0 -134 22 -152 L16 -156 Q0 -142 -16 -156Z" fill="{GOLD}" {S2}/>'
    s += ''.join(f'<circle cx="{x}" cy="{-146 + abs(x) * -0.25:.1f}" r="1.8" fill="{WHITE}"/>' for x in (-12, -6, 0, 6, 12))
    # hands joined at the chest (vandinawa)
    # sleeves reach only to the elbow; the forearms are bare, with gold lace at the elbow
    for sx in (-1, 1):
        fore = f'M{sx*38} -106 Q{sx*24} -104 {sx*12} -118'
        s += arm(f'M{sx*46} -128 Q{sx*45} -114 {sx*38} -106', J, None, extra=(
            f'<path d="{fore}" stroke="{INK}" stroke-width="17" stroke-linecap="round" fill="none"/>'
            f'<path d="{fore}" stroke="{SKIN}" stroke-width="11" stroke-linecap="round" fill="none"/>'
            f'<path d="M{sx*46} -112 L{sx*34} -102" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
            f'<path d="M{sx*46} -112 L{sx*34} -102" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>'))
    s += f'<ellipse cx="-7" cy="-120" rx="10" ry="13" fill="{SKIN}" {S}/><ellipse cx="7" cy="-120" rx="10" ry="13" fill="{SKIN}" {S}/>'
    s += f'<path d="M0 -132 L0 -108" stroke="{INK}" stroke-width="2"/>'
    # face: open eyes, a full beard from the sideburns round the chin, and a curled moustache
    s += head(eyes='open', mouth=None, mustache=None)
    y = -182
    s += (f'<path d="M-43 {y-10} Q-48 {y+34} -22 {y+52} Q0 {y+64} 22 {y+52} Q48 {y+34} 43 {y-10} '
          f'Q38 {y+8} 30 {y+14} Q18 {y+30} 0 {y+31} Q-18 {y+30} -30 {y+14} Q-38 {y+8} -43 {y-10}Z" fill="{HAIR}" {S}/>')
    s += f'<path d="M-30 {y+30} Q-26 {y+42} -16 {y+48} M30 {y+30} Q26 {y+42} 16 {y+48} M0 {y+40} L0 {y+54}" stroke="#4a3a30" stroke-width="2" fill="none"/>'
    s += f'<path d="M-10 {y+20} Q0 {y+28} 10 {y+20}" stroke="#7a1f12" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
    s += (f'<path d="M0 {y+13} Q-10 {y+6} -20 {y+12} Q-27 {y+16} -28 {y+8} Q-30 {y+18} -20 {y+18} Q-9 {y+17} 0 {y+15} '
          f'Q9 {y+17} 20 {y+18} Q30 {y+18} 28 {y+8} Q27 {y+16} 20 {y+12} Q10 {y+6} 0 {y+13}Z" fill="{HAIR}" {S2}/>')
    s += f'<path d="M-24 {y+12} Q-34 {y+8} -34 {y+0} M24 {y+12} Q34 {y+8} 34 {y+0}" stroke="{HAIR}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += nilame_hat(J)
    return s


def geta_drummer():
    s = shadow() + body(beads=True)
    s += arm('M-32 -134 Q-56 -112 -54 -92', SKIN, (-54, -90)) + arm('M32 -134 Q56 -112 54 -92', SKIN, (54, -90))
    # geta bera across the waist
    s += f'<path d="M-50 -110 Q0 -124 50 -110 L50 -70 Q0 -56 -50 -70Z" fill="{RED}" {S}/>'
    for x in (-26, 0, 26):
        s += f'<path d="M{x} -117 L{x} -61" stroke="{INK}" stroke-width="5"/>'
    zz = 'M-44 -112 ' + ' '.join(f'L{-44+i*8} {-66 if i % 2 else -112}' for i in range(1, 12))
    s += f'<path d="{zz}" stroke="{WHITE}" stroke-width="2.5" fill="none"/>'
    s += f'<ellipse cx="-52" cy="-90" rx="11" ry="22" fill="{WHITE}" {S}/><ellipse cx="52" cy="-90" rx="11" ry="22" fill="{WHITE}" {S}/>'
    s += f'<circle cx="-54" cy="-90" r="10" fill="{SKIN}" {S}/><circle cx="54" cy="-90" r="10" fill="{SKIN}" {S}/>'
    s += head(mustache=HAIR) + headcloth()
    return s


def horanewa_player():
    s = shadow() + body(beads=True)
    # pipe from the mouth, angled down to a brass bell
    s += f'<path d="M4 -160 L78 -112" stroke="{INK}" stroke-width="13" stroke-linecap="round"/><path d="M4 -160 L78 -112" stroke="{BROWN}" stroke-width="8" stroke-linecap="round"/>'
    for t in (0.35, 0.5, 0.65):
        x, y = 4 + 74 * t, -160 + 48 * t
        s += f'<circle cx="{x}" cy="{y}" r="2.6" fill="{GOLD}"/>'
    s += f'<path d="M70 -124 L98 -104 L84 -86 L64 -110Z" fill="{GOLD}" {S}/><path d="M74 -118 L90 -98" stroke="{GOLD2}" stroke-width="2"/>'
    s += f'<circle cx="4" cy="-160" r="6" fill="{GOLD}" {S2}/>'
    s += arm('M-32 -134 Q-10 -120 30 -142', SKIN, (32, -143)) + arm('M32 -134 Q46 -112 58 -124', SKIN, (60, -125))
    s += head(eyes='happy', mouth='blow', cheeks_big=True, mustache=HAIR) + headcloth()
    # tiny music notes
    s += f'<text x="70" y="-180" font-size="30" fill="{DRED}">♪</text><text x="96" y="-150" font-size="24" fill="{DRED}">♫</text>'
    return s


def thammettama_player():
    s = shadow() + body(beads=False)
    s += f'<path d="M-30 -140 L36 -96" stroke="{RED}" stroke-width="7"/><path d="M-30 -140 L36 -96" stroke="{GOLD}" stroke-width="2" stroke-dasharray="4 4"/>'
    # two kettle drums hung at the front
    for cx in (-28, 28):
        s += f'<path d="M{cx-27} -98 Q{cx-27} -58 {cx} -58 Q{cx+27} -58 {cx+27} -98Z" fill="{BROWN}" {S}/>'
        s += f'<path d="M{cx-24} -80 L{cx+24} -80" stroke="{GOLD}" stroke-width="3.5"/>'
        s += f'<ellipse cx="{cx}" cy="-98" rx="27" ry="8" fill="{CREAM}" {S}/>'
    # arms up with sticks
    st = lambda a, b: f'<path d="M{a} -180 L{b} -222" stroke="{WOOD}" stroke-width="6" stroke-linecap="round"/><circle cx="{b}" cy="-224" r="5" fill="{WOOD}"/>'
    s += arm('M-32 -134 Q-60 -150 -56 -176', SKIN, (-56, -178), extra=st(-56, -36)) + arm('M32 -134 Q60 -150 56 -176', SKIN, (56, -178), extra=st(56, 36))
    s += head(mouth='grin', mustache=HAIR) + headcloth()
    s += f'<path d="M-82 -200 l-10 -6 M-84 -188 l-12 0 M82 -200 l10 -6 M84 -188 l12 0" stroke="{GOLD2}" stroke-width="3" stroke-linecap="round"/>'
    return s


def udekki_player():
    s = shadow() + body(beads=True)
    # udekki held at the side of the chest, the other hand reaching across to play it
    s += arm('M-32 -134 Q-62 -128 -70 -104', SKIN, (-70, -102))
    s += f'<path d="M-92 -162 L-50 -162 L-62 -136 L-50 -110 L-92 -110 L-80 -136Z" fill="{RED}" {S}/>'
    s += f'<ellipse cx="-71" cy="-162" rx="21" ry="6" fill="{CREAM}" {S2}/><path d="M-90 -160 L-52 -112 M-52 -160 L-90 -112" stroke="{WHITE}" stroke-width="1.8"/>'
    s += f'<path d="M-71 -110 Q-64 -94 -74 -84" stroke="{GOLD}" stroke-width="3" fill="none"/>'
    s += arm('M32 -134 Q4 -116 -46 -158', SKIN, (-48, -160))
    s += head(eyes='happy', mouth='grin', mustache=HAIR) + headcloth()
    s += f'<path d="M-104 -176 q-8 -6 -14 0 M-96 -188 q-8 -6 -14 0" stroke="{GOLD2}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    return s


def andare(laugh=False):
    s = shadow() + thuppottiya(WHITE, GOLD, WHITE)
    s += f'<path d="M-32 -142 Q0 -152 32 -142 L34 -98 L-34 -98Z" fill="{SKIN}" {S}/>'
    s += f'<path d="M-37 -106 L37 -106 L37 -96 L-37 -96Z" fill="{RED}" {S}/>'
    s += arm('M-32 -134 Q-58 -118 -48 -96', SKIN, (-47, -94))
    # holding the king's fish up proudly
    s += arm('M32 -134 Q60 -150 62 -182', SKIN, (62, -184))
    s += (f'<g transform="translate(62 -196) rotate(-20)"><path d="M-6 0 Q20 -22 50 -4 Q20 16 -6 0Z" fill="#7fb3d5" {S}/>'
          f'<path d="M-6 0 L-22 -12 L-20 12Z" fill="#7fb3d5" {S}/><circle cx="38" cy="-6" r="3.5" fill="{INK}"/>'
          f'<path d="M10 -6 Q14 0 10 6 M20 -8 Q24 0 20 8" stroke="#4a86b4" stroke-width="2" fill="none"/></g>')
    s += head(eyes='happy' if laugh else 'wink', mouth='grin', mustache=HAIR, goatee=HAIR) + nilame_hat(WHITE, GOLD)
    return s


def gamarala(laugh=False):
    s = shadow() + body(cloth=WHITE, long=True, sash=None, border=None)
    s += arm('M-32 -134 Q-52 -114 -40 -98', SKIN, (-39, -96))
    s += arm('M32 -134 Q54 -116 58 -98', SKIN, (58, -96))
    s += f'<path d="M58 -96 L66 -2" stroke="{WOOD}" stroke-width="8" stroke-linecap="round"/><path d="M58 -96 Q66 -110 74 -98" stroke="{WOOD}" stroke-width="8" fill="none" stroke-linecap="round"/>'
    s += f'<circle cx="58" cy="-96" r="10" fill="{SKIN}" {S}/>'
    # small betel bag on the arm
    s += f'<path d="M-46 -100 L-30 -100 L-28 -74 L-48 -74Z" fill="#c8a165" {S2}/><path d="M-46 -100 Q-38 -116 -30 -100" stroke="{INK}" stroke-width="2" fill="none"/>'
    s += head(eyes='happy', mouth='grin' if laugh else 'smile', mustache=HAIR, beard=True, beard_color=HAIR) + hair_konde(color=HAIR, comb=False)
    return s


def soldier():
    s = shadow() + body(beads=False, sash=RED, border=RED)
    s += f'<path d="M-28 -140 Q0 -120 28 -140" stroke="{GOLD}" stroke-width="4" fill="none"/>'
    # round shield on the left arm
    s += arm('M-32 -134 Q-58 -120 -56 -100', SKIN, (-56, -98))
    s += f'<circle cx="-62" cy="-100" r="30" fill="{DRED}" {S}/><circle cx="-62" cy="-100" r="22" fill="none" stroke="{GOLD}" stroke-width="3"/>'
    s += ''.join(f'<circle cx="{-62 + 22*__import__("math").cos(t/8*6.283):.1f}" cy="{-100 + 22*__import__("math").sin(t/8*6.283):.1f}" r="3" fill="{GOLD}"/>' for t in range(8))
    s += f'<circle cx="-62" cy="-100" r="9" fill="{GOLD}" {S2}/><circle cx="-62" cy="-100" r="3.5" fill="{RED}"/>'
    # spear (hella) held upright
    s += '<g class="spear">'
    s += f'<path d="M62 -262 L62 -4" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><path d="M62 -262 L62 -4" stroke="{WOOD}" stroke-width="5" stroke-linecap="round"/>'
    s += f'<path d="M62 -300 L72 -262 L52 -262Z" fill="{SILVER}" {S}/><circle cx="62" cy="-260" r="5" fill="{GOLD}" {S2}/>'
    s += f'<path d="M64 -254 L92 -246 L64 -236Z" fill="{RED}" {S2}/></g>'
    s += arm('M32 -134 Q56 -126 60 -110', SKIN, (62, -110))
    s += head(mouth='smile', mustache=HAIR) + hair_konde()
    return s


def appachchi(gift=True):
    s = shadow()
    SHIRT, SHIRT2, PANTS = '#8ec5e8', '#6aa9d4', '#4a4f5c'
    # a checked sarama (sarong) and sandals
    s += f'<ellipse cx="-17" cy="-4" rx="15" ry="7" fill="{SKIN}" {S}/><ellipse cx="17" cy="-4" rx="15" ry="7" fill="{SKIN}" {S}/>'
    s += f'<path d="M-28 -6 L-6 -6 M6 -6 L28 -6" stroke="#6d3a1a" stroke-width="5" stroke-linecap="round"/>'
    s += '<defs><pattern id="checks" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#2f4f8a"/>'
    s += '<rect width="16" height="5" fill="#5f86c4" opacity=".8"/><rect width="5" height="16" fill="#5f86c4" opacity=".8"/>'
    s += '<rect x="10" width="2" height="16" fill="#c9d6ee" opacity=".7"/><rect y="10" width="16" height="2" fill="#c9d6ee" opacity=".7"/></pattern></defs>'
    s += f'<path d="M-34 -98 L34 -98 L40 -12 L-40 -12Z" fill="url(#checks)" {S}/>'
    s += f'<path d="M-34 -98 L34 -98 L34 -90 L-34 -90Z" fill="#26406f" {S2}/><path d="M6 -92 Q14 -60 10 -14" stroke="#1d3157" stroke-width="2.5" fill="none"/>'
    # shirt with collar and buttons
    s += f'<path d="M-34 -142 Q0 -152 34 -142 L32 -96 L-32 -96Z" fill="{SHIRT}" {S}/>'
    s += f'<path d="M-14 -146 L0 -130 L14 -146 L8 -150 L0 -140 L-8 -150Z" fill="#ffffff" {S2}/>'
    s += f'<path d="M0 -130 L0 -98" stroke="{SHIRT2}" stroke-width="2.5"/>' + ''.join(f'<circle cx="0" cy="{y}" r="2.4" fill="#ffffff" {S2}/>' for y in (-122, -110))
    s += f'<path d="M14 -136 L26 -136 L26 -124 L14 -124Z" fill="none" stroke="{SHIRT2}" stroke-width="2"/>'
    # waving arm
    s += f'<path d="M30 -140 Q46 -146 50 -134 L44 -124 Q36 -134 30 -128Z" fill="{SHIRT}" {S}/>'
    s += arm('M46 -132 Q70 -150 66 -186', SKIN, (66, -190))
    s += f'<path d="M84 -200 q6 4 4 12 M90 -186 q6 2 6 10" stroke="{GOLD2}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    if gift:
        # the gift box held under the other arm
        s += f'<path d="M-30 -140 Q-46 -146 -50 -134 L-44 -124 Q-36 -134 -30 -128Z" fill="{SHIRT}" {S}/>'
        s += arm('M-46 -132 Q-66 -118 -64 -100', SKIN)
        s += f'<g transform="translate(-74 -112)">'
        s += f'<rect x="-32" y="0" width="64" height="40" rx="4" fill="#9b1c1c" {S}/>'
        s += f'<rect x="-32" y="5" width="64" height="4" fill="{GOLD}"/><rect x="-32" y="32" width="64" height="4" fill="{GOLD}"/>'
        s += f'<rect x="-36" y="-12" width="72" height="14" rx="4" fill="{RED}" {S}/><path d="M-32 -5 L32 -5" stroke="{GOLD}" stroke-width="3"/>'
        s += f'<circle cx="0" cy="-16" r="4" fill="{GOLD}" {S2}/>'
        for ang in (-50, -25, 0, 25, 50):
            s += f'<ellipse cx="0" cy="17" rx="3.6" ry="8" fill="{PINK}" stroke="#e5739d" stroke-width="1" transform="rotate({ang} 0 25)"/>'
        s += f'<path d="M-9 26 Q0 30 9 26" stroke="{GOLD}" stroke-width="2" fill="none"/></g>'
        s += f'<circle cx="-50" cy="-96" r="10" fill="{SKIN}" {S}/>'
    else:
        s += f'<path d="M-30 -140 Q-46 -146 -50 -134 L-44 -124 Q-36 -134 -30 -128Z" fill="{SHIRT}" {S}/>'
        s += arm('M-44 -130 Q-56 -112 -50 -96', SKIN, (-50, -94))
    # head: a round face, thin short hair, a full beard, round glasses and a warm smile
    y = -182
    s += f'<circle cx="-44" cy="{y+4}" r="9" fill="{SKIN}" {S}/><circle cx="44" cy="{y+4}" r="9" fill="{SKIN}" {S}/>'
    s += f'<circle cx="0" cy="{y}" r="45" fill="{SKIN}" {S}/>'
    s += f'<circle cx="-24" cy="{y+12}" r="7" fill="#f08a80" opacity=".5"/><circle cx="24" cy="{y+12}" r="7" fill="#f08a80" opacity=".5"/>'
    for x in (-17, 17):
        s += f'<ellipse cx="{x}" cy="{y-3}" rx="5.5" ry="7" fill="{INK}"/><circle cx="{x+2}" cy="{y-6}" r="2.2" fill="#fff"/>'
    s += f'<path d="M-27 {y-19} Q-17 {y-24} -8 {y-19} M8 {y-19} Q17 {y-24} 27 {y-19}" stroke="{HAIR}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-3 {y+6} Q0 {y+9} 3 {y+6}" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    # full beard round the face, from the sideburns to the chin
    s += (f'<path d="M-44 {y-6} Q-48 {y+30} -24 {y+46} Q0 {y+58} 24 {y+46} Q48 {y+30} 44 {y-6} '
          f'Q40 {y+10} 30 {y+16} Q18 {y+30} 0 {y+31} Q-18 {y+30} -30 {y+16} Q-40 {y+10} -44 {y-6}Z" fill="{HAIR}" {S}/>')
    s += f'<path d="M-30 {y+30} Q-24 {y+40} -14 {y+44} M30 {y+30} Q24 {y+40} 14 {y+44}" stroke="#4a3a30" stroke-width="2" fill="none"/>'
    # smile and moustache
    s += f'<path d="M-13 {y+16} Q0 {y+31} 13 {y+16} Z" fill="#7a1f12" {S2}/><path d="M-10 {y+17} L10 {y+17} L9 {y+20} L-9 {y+20}Z" fill="#fff"/>'
    s += (f'<path d="M0 {y+13} Q-10 {y+6} -20 {y+12} Q-25 {y+15} -24 {y+10} Q-22 {y+17} -14 {y+16} Q-6 {y+16} 0 {y+15} '
          f'Q6 {y+16} 14 {y+16} Q22 {y+17} 24 {y+10} Q25 {y+15} 20 {y+12} Q10 {y+6} 0 {y+13}Z" fill="{HAIR}" {S2}/>')
    # round glasses
    for x in (-17, 17):
        s += f'<circle cx="{x}" cy="{y-3}" r="13" fill="rgba(255,255,255,.18)" stroke="#1a1a1a" stroke-width="4"/>'
    s += f'<path d="M-4 {y-5} Q0 {y-9} 4 {y-5} M-30 {y-6} L-44 {y-2} M30 {y-6} L44 {y-2}" stroke="#1a1a1a" stroke-width="3.6" fill="none" stroke-linecap="round"/>'
    # thin, short hair
    s += (f'<path d="M-42 {y-12} Q-42 {y-44} 0 {y-46} Q42 {y-44} 42 {y-12} Q38 {y-28} 26 {y-32} '
          f'Q10 {y-30} 0 {y-34} Q-12 {y-30} -26 {y-32} Q-38 {y-28} -42 {y-12}Z" fill="{HAIR}" opacity=".85" {S2}/>')
    s += ''.join(f'<path d="M{x} {y-34} q2 -6 6 -8" stroke="#4a3a30" stroke-width="1.6" fill="none"/>' for x in (-20, -6, 8, 20))
    return s


import math

def dawul_player():
    s = shadow() + body(beads=True)
    # left hand on the left head of the dawula
    s += arm('M-32 -134 Q-60 -118 -62 -96', SKIN)
    # the big wooden dawula across the waist
    s += f'<rect x="-66" y="-118" width="132" height="54" rx="10" fill="{WOOD}" {S}/>'
    for x in (-40, -14, 14, 40):
        s += f'<path d="M{x} -118 L{x} -64" stroke="#5d2e0c" stroke-width="3"/>'
    s += f'<path d="M-66 -106 L66 -106 M-66 -76 L66 -76" stroke="{GOLD}" stroke-width="4"/>'
    s += f'<ellipse cx="-66" cy="-91" rx="13" ry="29" fill="{CREAM}" {S}/><ellipse cx="66" cy="-91" rx="13" ry="29" fill="{CREAM}" {S}/>'
    s += f'<circle cx="-64" cy="-92" r="10" fill="{SKIN}" {S}/>'
    # right hand raised with the curved stick (kadippuwa)
    s += arm('M32 -134 Q58 -150 62 -176', SKIN, (62, -178), extra=(
        f'<path d="M62 -180 Q92 -196 96 -150 Q96 -128 82 -118" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/>'
        f'<path d="M62 -180 Q92 -196 96 -150 Q96 -128 82 -118" stroke="{WOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>'))
    s += head(mouth='grin', mustache=HAIR) + headcloth()
    s += f'<path d="M100 -112 l10 4 M98 -100 l12 -2" stroke="{GOLD2}" stroke-width="3" stroke-linecap="round"/>'
    return s


def nettuwa():
    s = shadow()
    for cls, x0 in (('legL', -24), ('legR', 7)):
        s += f'<g class="leg {cls}"><rect x="{x0}" y="-48" width="17" height="44" rx="8" fill="{SKIN}" {S}/>'
        s += f'<path d="M{x0} -14 L{x0+17} -14" stroke="{SILVER}" stroke-width="7"/>'
        s += ''.join(f'<circle cx="{x0+3+i*6}" cy="-14" r="2.6" fill="{GOLD}"/>' for i in range(3))
        s += f'<ellipse cx="{x0+7 if x0 < 0 else x0+10}" cy="-4" rx="15" ry="7" fill="{SKIN}" {S}/></g>'
    # layered dance skirt
    s += f'<path d="M-34 -102 L34 -102 L64 -46 L-64 -46Z" fill="{WHITE}" {S}/>'
    s += f'<path d="M-50 -78 L50 -78 L66 -42 L-66 -42Z" fill="{RED}" {S}/>'
    sc = 'M-66 -42 ' + ' '.join(f'Q{-66+i*12+6} -34 {-66+(i+1)*12} -42' for i in range(11))
    s += f'<path d="{sc}" stroke="{GOLD}" stroke-width="4" fill="none"/>'
    s += f'<path d="M-46 -90 L46 -90" stroke="{GOLD}" stroke-width="3" stroke-dasharray="5 4"/>'
    # silver bead chest net (ves)
    s += f'<path d="M-32 -142 Q0 -152 32 -142 L34 -100 L-34 -100Z" fill="{SKIN}" {S}/>'
    s += f'<path d="M-30 -140 Q0 -118 30 -140 L30 -104 L-30 -104Z" fill="{SILVER}" {S2}/>'
    for row in range(4):
        for col in range(7):
            x = -24 + col * 8 + (4 if row % 2 else 0); y = -128 + row * 7
            if abs(x) < 28: s += f'<circle cx="{x}" cy="{y}" r="2.2" fill="{RED}"/>'
    s += f'<path d="M-36 -104 L36 -104 L36 -96 L-36 -96Z" fill="{GOLD}" {S}/>'
    # arms up, dancing
    s += arm('M-32 -136 Q-66 -150 -70 -190', SKIN, (-70, -192)) + arm('M32 -136 Q66 -150 70 -190', SKIN, (70, -192))
    s += f'<path d="M-76 -174 L-62 -170 M62 -170 L76 -174" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/>'
    s += head(eyes='happy', mouth='grin', mustache=HAIR)
    y = -182
    # ves thattuwa: the silver crown with rays and ear plates
    s += f'<path d="M-40 {y-34} L-50 {y-84} L-30 {y-60} L-20 {y-98} L-8 {y-64} L0 {y-104} L8 {y-64} L20 {y-98} L30 {y-60} L50 {y-84} L40 {y-34}Z" fill="{SILVER}" {S}/>'
    s += f'<path d="M-42 {y-36} Q0 {y-50} 42 {y-36}" stroke="{RED}" stroke-width="6" fill="none"/>'
    for x in (-20, 0, 20):
        s += f'<circle cx="{x}" cy="{y-98 if x else y-104}" r="5" fill="{RED}" {S2}/>'
    s += f'<ellipse cx="-46" cy="{y+4}" rx="10" ry="18" fill="{SILVER}" {S}/><ellipse cx="46" cy="{y+4}" rx="10" ry="18" fill="{SILVER}" {S}/>'
    s += f'<circle cx="-46" cy="{y+4}" r="4" fill="{RED}"/><circle cx="46" cy="{y+4}" r="4" fill="{RED}"/>'
    return s


def aliya():
    G, G2 = '#a9afb8', '#8f96a0'
    s = '<ellipse cx="0" cy="0" rx="100" ry="12" fill="rgba(58,31,18,.16)"/>'
    # body and legs
    s += f'<ellipse cx="0" cy="-74" rx="96" ry="58" fill="{G}" {S}/>'
    for li, x in zip((1, 2, 3, 4), (-74, -36, 36, 74)):
        s += f'<g class="leg l{li}"><rect x="{x-15}" y="-56" width="30" height="54" rx="12" fill="{G}" {S}/><path d="M{x-15} -18 L{x+15} -18" stroke="{GOLD}" stroke-width="5"/>'
        s += f'<path d="M{x-10} -2 q4 -5 8 0 q4 -5 8 0" stroke="{INK}" stroke-width="2" fill="none"/></g>'
    # perahera cloth with little lights
    s += f'<path d="M-92 -96 Q0 -150 92 -96 L88 -50 Q0 -30 -88 -50Z" fill="{RED}" stroke="{GOLD}" stroke-width="5"/>'
    s += f'<path d="M-80 -88 Q0 -132 80 -88" stroke="{GOLD}" stroke-width="3" fill="none" stroke-dasharray="6 5"/>'
    for i in range(9):
        x = -72 + i * 18
        s += f'<circle cx="{x}" cy="{-52 + abs(x)*0.06}" r="5" fill="#fff59d" {S2}/>'
    # ears
    s += f'<ellipse cx="-74" cy="-150" rx="42" ry="52" fill="{G2}" {S}/><ellipse cx="74" cy="-150" rx="42" ry="52" fill="{G2}" {S}/>'
    s += f'<ellipse cx="-74" cy="-150" rx="28" ry="38" fill="#e9b3b8" opacity=".55"/><ellipse cx="74" cy="-150" rx="28" ry="38" fill="#e9b3b8" opacity=".55"/>'
    # head
    s += f'<ellipse cx="0" cy="-160" rx="56" ry="54" fill="{G}" {S}/>'
    # decorated head cloth
    s += f'<path d="M-42 -198 Q0 -226 42 -198 L34 -162 Q0 -150 -34 -162Z" fill="{GOLD}" stroke="{RED}" stroke-width="4"/>'
    s += f'<circle cx="0" cy="-186" r="10" fill="{RED}" {S2}/><circle cx="0" cy="-186" r="4" fill="#fff59d"/>'
    for x, y in ((-24, -180), (24, -180), (-14, -204), (14, -204)):
        s += f'<circle cx="{x}" cy="{y}" r="4" fill="#fff59d" {S2}/>'
    # eyes, cheeks
    for x in (-26, 26):
        s += f'<ellipse cx="{x}" cy="-140" rx="6.5" ry="8.5" fill="{INK}"/><circle cx="{x+2}" cy="-143" r="2.6" fill="#fff"/>'
        s += f'<circle cx="{x*1.35:.0f}" cy="-128" r="7" fill="#f08a80" opacity=".5"/>'
    # tusks and a happy trunk curled up
    s += f'<path d="M-20 -118 Q-30 -96 -44 -94" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-20 -118 Q-30 -96 -44 -94" stroke="#fffaf0" stroke-width="6" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M20 -118 Q30 -96 44 -94" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M20 -118 Q30 -96 44 -94" stroke="#fffaf0" stroke-width="6" fill="none" stroke-linecap="round"/>'
    s += '<g class="trunk" style="transform-box:view-box;transform-origin:0px -128px">'
    s += f'<path d="M0 -128 Q0 -96 18 -86 Q44 -76 54 -104 Q58 -118 46 -122" stroke="{INK}" stroke-width="26" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M0 -128 Q0 -96 18 -86 Q44 -76 54 -104 Q58 -118 46 -122" stroke="{G}" stroke-width="20" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-4 -110 L6 -110 M6 -96 L14 -90 M30 -84 L32 -74" stroke="{G2}" stroke-width="2.5"/></g>'
    s += f'<path d="M-10 -118 Q0 -112 10 -118" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    return s


def animal_body(fur, top, cloth_fill, tail=None):
    s = shadow()
    if tail: s += tail
    s += f'<g class="leg legL"><rect x="-24" y="-48" width="17" height="44" rx="8" fill="{fur}" {S}/><ellipse cx="-17" cy="-4" rx="15" ry="7" fill="{fur}" {S}/></g>'
    s += f'<g class="leg legR"><rect x="7" y="-48" width="17" height="44" rx="8" fill="{fur}" {S}/><ellipse cx="17" cy="-4" rx="15" ry="7" fill="{fur}" {S}/></g>'
    s += f'<path d="M-36 -98 L36 -98 L42 -14 L-42 -14Z" fill="{cloth_fill}" {S}/>'
    s += f'<path d="M-34 -98 L34 -98 L34 -90 L-34 -90Z" fill="rgba(0,0,0,.18)"/><path d="M6 -92 Q14 -60 10 -16" stroke="rgba(0,0,0,.25)" stroke-width="2.5" fill="none"/>'
    s += f'<path d="M-32 -142 Q0 -152 32 -142 L34 -96 L-34 -96Z" fill="{top}" {S}/>'
    return s


def checks(pid, base, line):
    return (f'<defs><pattern id="{pid}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="{base}"/>'
            f'<rect width="16" height="5" fill="{line}" opacity=".75"/><rect width="5" height="16" fill="{line}" opacity=".75"/>'
            f'<rect x="10" width="2" height="16" fill="#fff" opacity=".5"/><rect y="10" width="16" height="2" fill="#fff" opacity=".5"/></pattern></defs>')


def balal_rala():
    FUR, FUR2 = '#f0a040', '#d9822b'
    tail = f'<path d="M30 -40 Q90 -40 84 -110 Q82 -130 96 -134" stroke="{INK}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M30 -40 Q90 -40 84 -110 Q82 -130 96 -134" stroke="{FUR}" stroke-width="12" fill="none" stroke-linecap="round"/>'
    s = checks('cchk', '#a32626', '#e57373') + animal_body(FUR, WHITE, 'url(#cchk)', tail)
    s += f'<path d="M-16 -148 Q0 -132 16 -148" stroke="{INK}" stroke-width="2" fill="none"/><path d="M-32 -146 L-32 -128 M32 -146 L32 -128" stroke="{INK}" stroke-width="2"/>'
    s += arm('M-32 -134 Q-54 -114 -44 -96', FUR, (-44, -94), FUR)
    # folded black umbrella
    s += f'<path d="M50 -150 L54 -6" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><path d="M44 -136 L58 -136 L62 -40 L48 -40Z" fill="#2b2b2b" {S2}/><path d="M50 -150 Q44 -164 36 -156" stroke="{WOOD}" stroke-width="6" fill="none" stroke-linecap="round"/>'
    s += arm('M32 -134 Q52 -120 50 -104', FUR, (50, -102), FUR)
    y = -182
    # cat head
    s += f'<path d="M-40 {y-22} L-36 {y-66} L-8 {y-40}Z M40 {y-22} L36 {y-66} L8 {y-40}Z" fill="{FUR}" {S}/>'
    s += f'<path d="M-34 {y-30} L-32 {y-54} L-16 {y-40}Z M34 {y-30} L32 {y-54} L16 {y-40}Z" fill="{PINK}"/>'
    s += f'<ellipse cx="0" cy="{y}" rx="46" ry="40" fill="{FUR}" {S}/>'
    s += f'<path d="M-8 {y-38} L-6 {y-24} M0 {y-40} L0 {y-24} M8 {y-38} L6 {y-24}" stroke="{FUR2}" stroke-width="4" stroke-linecap="round"/>'
    s += f'<ellipse cx="0" cy="{y+16}" rx="22" ry="15" fill="#fff4e0"/>'
    for x in (-17, 17):
        s += f'<ellipse cx="{x}" cy="{y-2}" rx="7" ry="9" fill="#5a8f3c" {S2}/><ellipse cx="{x}" cy="{y-2}" rx="2.5" ry="7" fill="{INK}"/><circle cx="{x+2}" cy="{y-5}" r="2" fill="#fff"/>'
    s += f'<path d="M-5 {y+8} L5 {y+8} L0 {y+14}Z" fill="#f48fb1" {S2}/>'
    s += f'<path d="M0 {y+14} Q-6 {y+22} -12 {y+17} M0 {y+14} Q6 {y+22} 12 {y+17}" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-20 {y+12} L-48 {y+6} M-20 {y+17} L-48 {y+20} M20 {y+12} L48 {y+6} M20 {y+17} L48 {y+20}" stroke="{INK}" stroke-width="1.8"/>'
    s += f'<circle cx="-28" cy="{y+12}" r="6" fill="#f08a80" opacity=".5"/><circle cx="28" cy="{y+12}" r="6" fill="#f08a80" opacity=".5"/>'
    return s


def balu_rala():
    FUR, EAR, MUZ = '#c08a5a', '#7a4f2e', '#f3dfc3'
    tail = f'<path d="M30 -40 Q70 -50 72 -86" stroke="{INK}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M30 -40 Q70 -50 72 -86" stroke="{FUR}" stroke-width="10" fill="none" stroke-linecap="round"/>'
    s = checks('dchk', '#2e6b3a', '#7fbf7f') + animal_body(FUR, '#fffaf0', 'url(#dchk)', tail)
    s += f'<path d="M-14 -148 L0 -132 L14 -148" stroke="{INK}" stroke-width="2" fill="none"/><path d="M0 -132 L0 -98" stroke="#ddd0b8" stroke-width="2"/>'
    s += ''.join(f'<circle cx="0" cy="{y}" r="2.4" fill="#fff" {S2}/>' for y in (-124, -112))
    s += arm('M-32 -134 Q-54 -116 -46 -98', '#fffaf0', (-46, -96), FUR)
    # holding a bone
    s += arm('M32 -134 Q60 -140 62 -164', '#fffaf0', None, FUR)
    s += f'<g transform="translate(64 -176) rotate(-30)"><rect x="-20" y="-5" width="40" height="10" rx="5" fill="#fffaf0" {S2}/>'
    s += f'<circle cx="-20" cy="-6" r="7" fill="#fffaf0" {S2}/><circle cx="-20" cy="6" r="7" fill="#fffaf0" {S2}/><circle cx="20" cy="-6" r="7" fill="#fffaf0" {S2}/><circle cx="20" cy="6" r="7" fill="#fffaf0" {S2}/>'
    s += f'<rect x="-18" y="-4" width="36" height="8" fill="#fffaf0"/></g><circle cx="62" cy="-166" r="10" fill="{FUR}" {S}/>'
    y = -182
    # dog head with floppy ears
    s += f'<ellipse cx="0" cy="{y}" rx="44" ry="40" fill="{FUR}" {S}/>'
    s += f'<path d="M-36 {y-24} Q-66 {y-20} -60 {y+24} Q-56 {y+36} -42 {y+20} Q-38 {y-4} -30 {y-20}Z" fill="{EAR}" {S}/>'
    s += f'<path d="M36 {y-24} Q66 {y-20} 60 {y+24} Q56 {y+36} 42 {y+20} Q38 {y-4} 30 {y-20}Z" fill="{EAR}" {S}/>'
    s += f'<ellipse cx="-16" cy="{y-12}" rx="12" ry="10" fill="{EAR}" opacity=".6"/>'
    s += f'<ellipse cx="0" cy="{y+16}" rx="24" ry="18" fill="{MUZ}" {S2}/>'
    for x in (-16, 16):
        s += f'<ellipse cx="{x}" cy="{y-6}" rx="6.5" ry="8.5" fill="{INK}"/><circle cx="{x+2.5}" cy="{y-9}" r="2.6" fill="#fff"/>'
    s += f'<ellipse cx="0" cy="{y+8}" rx="9" ry="6.5" fill="{INK}"/><circle cx="-3" cy="{y+6}" r="2" fill="#fff"/>'
    s += f'<path d="M0 {y+14} L0 {y+20} M-12 {y+20} Q0 {y+30} 12 {y+20}" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-6 {y+24} Q0 {y+40} 6 {y+24}Z" fill="#f48fb1" {S2}/>'
    s += f'<circle cx="-28" cy="{y+12}" r="6" fill="#f08a80" opacity=".5"/><circle cx="28" cy="{y+12}" r="6" fill="#f08a80" opacity=".5"/>'
    return s


CHARS = [
    ('අප්පච්චි', 'Appachchi', appachchi, '#fff4dc'),
    ('නිලමේ', 'Nilame', nilame, '#fde8e4'),
    ('මුරකාරයා', 'Soldier (guard)', soldier, '#e8e4f6'),
    ('නැට්ටුවා', 'Ves dancer', nettuwa, '#fde4ea'),
    ('ඇතා', 'Perahera elephant', aliya, '#e6eef0'),
    ('ගැට බෙර කරුවා', 'Geta bera drummer', geta_drummer, '#fff3d6'),
    ('දවුල් කරුවා', 'Dawula drummer', dawul_player, '#f3e9da'),
    ('හොරණෑ කරුවා', 'Horanewa player', horanewa_player, '#e7f3e4'),
    ('තම්මැට්ටම් කරුවා', 'Thammettama player', thammettama_player, '#e4eef8'),
    ('උඩැක්කි කරුවා', 'Udekki player', udekki_player, '#f6e4f2'),
    ('අන්දරේ', 'Andare', andare, '#fff0d0'),
    ('ගමරාළ', 'Gamarala', gamarala, '#eaf0e0'),
    ('බළල් රාළ', 'Balal Rala', balal_rala, '#fde7d4'),
    ('බලු රාළ', 'Balu Rala', balu_rala, '#e3f1e6'),
]

def write_sheet():
    cards = ''
    for n, (si, en, fn, bg) in enumerate(CHARS, 1):
        cards += f'''<div class="card" style="background:{bg}"><div class="num">{n}</div>
          <svg viewBox="-130 -330 260 350" width="260" height="350">{fn()}</svg>
          <div class="si">{si}</div><div class="en">{en}</div></div>'''

    html = f'''<!doctype html><html lang="si"><head><meta charset="utf-8"><title>Appachchi's Box - characters</title>
    <style>
    @font-face {{ font-family: 'NotoSinhala'; src: url('package/files/noto-sans-sinhala-sinhala-700-normal.woff2') format('woff2'); font-weight: 700; }}
    body {{ margin: 0; background: #fdf3e1; font-family: system-ui, sans-serif; color: #3a1f12; }}
    .band {{ height: 22px; background: repeating-linear-gradient(90deg, #9b1c1c 0 18px, #f2b705 18px 22px); }}
    h1 {{ text-align: center; font-size: 30px; margin: 18px 0 4px; }}
    p {{ text-align: center; margin: 0 0 16px; color: #8a6f5a; }}
    .grid {{ display: flex; flex-wrap: wrap; gap: 18px; justify-content: center; padding: 0 18px 26px; max-width: 1000px; margin: 0 auto; }}
    .num {{ position:absolute; top:12px; left:14px; width:34px; height:34px; border-radius:50%; background:#9b1c1c; color:#fff; font-weight:800; display:grid; place-items:center; font-size:17px; }}
    .card {{ position: relative; width: 280px; border-radius: 24px; padding: 12px 10px 16px; text-align: center; box-shadow: 0 6px 0 rgba(90,50,20,.08), 0 12px 26px rgba(90,50,20,.12); border-top: 6px solid #f2b705; }}
    .si {{ font-family: 'NotoSinhala', sans-serif; font-weight: 700; font-size: 24px; margin-top: 2px; }}
    .en {{ font-size: 16px; color: #8a6f5a; font-weight: 600; }}
    </style></head><body><div class="band"></div>
    <h1>🎁 Appachchi's Box — Characters</h1><p>Cartoon characters for the Perahera village</p>
    <div class="grid">{cards}</div><div class="band"></div></body></html>'''
    open('characters.html', 'w', encoding='utf-8').write(html)
    print('ok')


if __name__ == '__main__':
    write_sheet()
