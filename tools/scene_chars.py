"""Extra chibi characters for the Perahera scene, and the export to js/chibi.js."""
import json, sys
import make_chars as M
import side_chars
from make_chars import (S, S2, INK, SKIN, WHITE, CREAM, RED, DRED, GOLD, GOLD2, PINK, HAIR, WOOD, BROWN, SILVER,
                        head, hair_konde, headcloth, body, arm, shadow)

SAF, SAF2 = '#e8891c', '#c96f0e'
SKY = '#1f3f73'; SKY2 = '#132a52'; GRN = '#2e6b3a'; GRN2 = '#1d4a27'


def bearer(top=WHITE, hat='konde'):
    """a walker holding a pole upright in the right hand (pole at x=62)"""
    s = shadow() + body(top=top, beads=(top == SKIN), sash=RED, border=RED)
    s += arm('M-32 -134 Q-52 -114 -42 -96', top if top != SKIN else SKIN, (-41, -94))
    return s, (head(mouth='smile', mustache=HAIR) + (hair_konde() if hat == 'konde' else headcloth()))


def pole(y_top):
    return (f'<path d="M62 {y_top} L62 -10" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
            f'<path d="M62 {y_top} L62 -10" stroke="{WOOD}" stroke-width="5" stroke-linecap="round"/>')


R_ARM = 'M32 -134 Q56 -126 60 -110'


def torch_bearer():
    s, h = bearer(top=SKIN)
    s += pole(-236)
    s += f'<path d="M44 -248 L80 -248 L74 -230 L50 -230Z" fill="#5a5a5a" {S}/>'
    s += (f'<g class="flame"><path d="M62 -316 C90 -282 88 -260 62 -250 C36 -260 34 -282 62 -316Z" fill="#ff9800" {S2}/>'
          f'<path d="M62 -290 C72 -274 72 -262 62 -256 C52 -262 52 -274 62 -290Z" fill="#fff3b0"/></g>')
    s += arm(R_ARM, SKIN, (62, -110)) + h
    return s


def flag_bearer():
    s, h = bearer(hat='cloth')
    s += pole(-290)
    s += f'<circle cx="62" cy="-294" r="6" fill="{GOLD}" {S2}/>'
    s += (f'<g class="flag"><path d="M64 -284 L150 -276 L134 -252 L150 -226 L64 -232Z" fill="#f08c00" {S}/>'
          f'<circle cx="100" cy="-256" r="12" fill="{WHITE}" {S2}/><circle cx="100" cy="-256" r="5" fill="{RED}"/></g>')
    s += arm(R_ARM, WHITE, (62, -110)) + h
    return s


def sesath_bearer():
    s, h = bearer(hat='cloth')
    s += pole(-262)
    s += '<g class="sesath">'
    for i in range(16):
        t = i / 16 * 6.283
        s += f'<path d="M62 -292 L{62 + 44 * M.math.cos(t):.1f} {-292 + 44 * M.math.sin(t):.1f}" stroke="{GOLD2}" stroke-width="3"/>'
    s += f'<circle cx="62" cy="-292" r="34" fill="{GOLD}" {S}/><circle cx="62" cy="-292" r="24" fill="{RED}" {S2}/>'
    s += f'<circle cx="62" cy="-292" r="12" fill="{WHITE}" {S2}/><circle cx="62" cy="-292" r="4" fill="{GOLD}"/></g>'
    s += arm(R_ARM, WHITE, (62, -110)) + h
    return s


def kuda_bearer():
    s, h = bearer(hat='cloth')
    s += pole(-300)
    s += f'<g class="kuda"><path d="M-4 -282 Q62 -350 128 -282Z" fill="{WHITE}" {S}/>'
    s += f'<path d="M30 -284 Q62 -340 94 -284" stroke="#ddd0b8" stroke-width="2.5" fill="none"/>'
    fr = 'M-4 -282 ' + ' '.join(f'Q{-4 + i * 12 + 6} -268 {-4 + (i + 1) * 12} -282' for i in range(11))
    s += f'<path d="{fr}" stroke="{RED}" stroke-width="5" fill="none"/>'
    s += f'<circle cx="62" cy="-324" r="7" fill="{GOLD}" {S2}/></g>'
    s += arm(R_ARM, WHITE, (62, -110)) + h
    return s


def whip_man():
    s = shadow() + body(top=SKIN, beads=True)
    s += arm('M-32 -134 Q-52 -114 -42 -96', SKIN, (-41, -94))
    rope = 'M64 -196 Q120 -268 168 -214 Q196 -178 160 -150'
    s += arm('M32 -134 Q58 -150 62 -184', SKIN, (62, -186), extra=(
        f'<path d="M62 -186 L70 -204" stroke="{WOOD}" stroke-width="9" stroke-linecap="round"/>'
        f'<g class="rope"><path d="{rope}" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/>'
        f'<path d="{rope}" stroke="{WHITE}" stroke-width="5" fill="none" stroke-linecap="round"/></g>'))
    s += head(mouth='grin', mustache=HAIR) + headcloth()
    return s


def raban_player():
    s = shadow() + body(beads=True)
    s += arm('M-32 -134 Q-66 -122 -66 -104', SKIN, (-66, -102))
    s += f'<ellipse cx="0" cy="-104" rx="62" ry="40" fill="#f6e7c1" stroke="{BROWN}" stroke-width="9"/>'
    s += f'<ellipse cx="0" cy="-104" rx="62" ry="40" fill="none" {S}/><ellipse cx="0" cy="-104" rx="44" ry="26" fill="none" stroke="{RED}" stroke-width="3" stroke-dasharray="6 5"/>'
    s += f'<circle cx="-66" cy="-102" r="10" fill="{SKIN}" {S}/>'
    s += arm('M32 -134 Q50 -146 30 -128', SKIN, (26, -124))
    s += head(eyes='happy', mouth='grin', mustache=HAIR) + headcloth()
    return s


# a Sri Lankan Theravada monk: deep saffron robe over the left shoulder, right shoulder bare,
# the folded robe (sangala) on the left shoulder, calm lowered eyes, shaved head
ROBE, ROBE2, ROBE3 = '#c2651a', '#9a4d12', '#d98033'


def monk_head(y=-182):
    s = head(eyes='open', mouth=None, earrings=False)
    # cover the round open eyes and smile with calm, lowered eyelids and a gentle smile
    for x in (-15, 15):
        s += f'<ellipse cx="{x}" cy="{y-2}" rx="8" ry="10" fill="{SKIN}"/>'
        s += f'<path d="M{x-8} {y-3} Q{x} {y+4} {x+8} {y-3}" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += f'<path d="M-8 {y+18} Q0 {y+23} 8 {y+18}" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
    # freshly shaved head: a faint shadow of hair on the scalp
    s += f'<path d="M-42 {y-8} Q-44 {y-42} 0 {y-42} Q44 {y-42} 42 {y-8} Q30 {y-26} 0 {y-27} Q-30 {y-26} -42 {y-8}Z" fill="#6d5a4a" opacity=".22"/>'
    return s


def monk():
    s = shadow() + body(top=SKIN, cloth=ROBE, long=True, sash=None, border=None)
    s += f'<path d="M-36 -98 L36 -98 L42 -8 L-42 -8Z" fill="{ROBE}" {S}/>'   # plain robe, no white fold lines
    s += f'<path d="M-30 -60 Q-28 -30 -34 -12 M30 -60 Q28 -30 34 -12 M4 -94 Q8 -50 6 -10" stroke="{ROBE2}" stroke-width="2.5" fill="none"/>'
    # robe over the left shoulder and across the chest, leaving the right shoulder bare
    s += f'<path d="M-36 -150 Q-14 -158 4 -150 L36 -116 L36 -96 L-36 -96Z" fill="{ROBE}" {S}/>'
    s += f'<path d="M-14 -146 Q2 -126 10 -100 M-2 -150 Q18 -128 26 -102" stroke="{ROBE2}" stroke-width="2.4" fill="none"/>'
    s += f'<path d="M-36 -98 L36 -98" stroke="{ROBE2}" stroke-width="3"/>'
    # the folded sangala on the left shoulder
    s += f'<path d="M-44 -156 L-26 -158 L-16 -104 L-34 -102Z" fill="{ROBE3}" {S}/>'
    s += f'<path d="M-38 -154 L-28 -104 M-32 -156 L-22 -104" stroke="{ROBE2}" stroke-width="2"/>'
    # bare arms (a robe has no sleeves); hands resting together in front (sakman)
    s += arm('M-36 -132 Q-46 -106 -12 -100', SKIN, None)
    s += arm('M34 -132 Q44 -108 14 -100', SKIN, None)
    # the robe falls over the left shoulder and upper arm
    s += f'<path d="M-46 -152 Q-30 -160 -14 -150 L-30 -120 Q-42 -116 -50 -122 Q-52 -140 -46 -152Z" fill="{ROBE}" {S}/>'
    s += f'<path d="M-44 -146 Q-40 -132 -44 -122 M-36 -150 Q-32 -136 -36 -120" stroke="{ROBE2}" stroke-width="2" fill="none"/>'
    s += f'<ellipse cx="0" cy="-100" rx="17" ry="9" fill="{SKIN}" {S}/><path d="M-12 -101 Q0 -96 12 -101" stroke="{INK}" stroke-width="1.8" fill="none"/>'
    s += monk_head()
    return s


def monk_front():
    """facing you: the same calm monk, holding a vatapatha (palm-leaf fan)"""
    s = shadow() + body(top=SKIN, cloth=ROBE, long=True, sash=None, border=None)
    s += f'<path d="M-36 -98 L36 -98 L42 -8 L-42 -8Z" fill="{ROBE}" {S}/>'   # plain robe, no white fold lines
    s += f'<path d="M-30 -60 Q-28 -30 -34 -12 M30 -60 Q28 -30 34 -12 M4 -94 Q8 -50 6 -10" stroke="{ROBE2}" stroke-width="2.5" fill="none"/>'
    s += f'<path d="M-36 -150 Q-14 -158 4 -150 L36 -116 L36 -96 L-36 -96Z" fill="{ROBE}" {S}/>'
    s += f'<path d="M-14 -146 Q2 -126 10 -100 M-2 -150 Q18 -128 26 -102" stroke="{ROBE2}" stroke-width="2.4" fill="none"/>'
    s += f'<path d="M-36 -98 L36 -98" stroke="{ROBE2}" stroke-width="3"/>'
    s += f'<path d="M-44 -156 L-26 -158 L-16 -104 L-34 -102Z" fill="{ROBE3}" {S}/>'
    s += f'<path d="M-38 -154 L-28 -104 M-32 -156 L-22 -104" stroke="{ROBE2}" stroke-width="2"/>'
    s += arm('M-36 -132 Q-46 -108 -14 -102', SKIN, (-12, -101))
    s += f'<path d="M-46 -152 Q-30 -160 -14 -150 L-30 -120 Q-42 -116 -50 -122 Q-52 -140 -46 -152Z" fill="{ROBE}" {S}/>'
    s += f'<path d="M-44 -146 Q-40 -132 -44 -122 M-36 -150 Q-32 -136 -36 -120" stroke="{ROBE2}" stroke-width="2" fill="none"/>'
    # the vatapatha: an oval palm-leaf fan with a carved handle
    s += f'<path d="M44 -114 L56 -150" stroke="{INK}" stroke-width="8" stroke-linecap="round"/><path d="M44 -114 L56 -150" stroke="{WOOD}" stroke-width="4.5" stroke-linecap="round"/>'
    s += f'<ellipse cx="62" cy="-182" rx="24" ry="34" fill="#efe0b8" {S}/><ellipse cx="62" cy="-182" rx="18" ry="27" fill="none" stroke="{ROBE}" stroke-width="2.5"/>'
    s += ''.join(f'<path d="M62 -150 L{62 + 20 * M.math.sin(t):.1f} {-182 - 28 * M.math.cos(t):.1f}" stroke="#d8c48f" stroke-width="1.4"/>' for t in (-1.2, -0.6, 0, 0.6, 1.2))
    s += f'<circle cx="62" cy="-182" r="5" fill="{GOLD}" {S2}/>'
    s += arm('M34 -132 Q44 -122 46 -116', SKIN, (46, -114))
    s += monk_head()
    return s


def aliya_karaduwa():
    s = M.aliya()
    s += f'<path d="M-52 -200 L-52 -286 M52 -200 L52 -286" stroke="{INK}" stroke-width="8"/><path d="M-52 -200 L-52 -286 M52 -200 L52 -286" stroke="{GOLD}" stroke-width="4"/>'
    s += f'<path d="M-74 -284 Q0 -330 74 -284 L66 -272 L-66 -272Z" fill="{RED}" stroke="{GOLD}" stroke-width="4"/>'
    fr = 'M-66 -272 ' + ' '.join(f'Q{-66 + i * 12 + 6} -262 {-66 + (i + 1) * 12} -272' for i in range(11))
    s += f'<path d="{fr}" stroke="{GOLD}" stroke-width="4" fill="none"/>'
    s += f'<path d="M-10 -306 L0 -332 L10 -306Z" fill="{GOLD}" {S2}/><circle cx="0" cy="-334" r="4" fill="{GOLD}" {S2}/>'
    for x in (-40, -20, 0, 20, 40):
        s += f'<circle cx="{x}" cy="{-292 - (6 if abs(x) < 30 else 0)}" r="3.5" fill="#fff59d" {S2}/>'
    return s


LAUGH = (f'<path d="M-62 -214 l-14 -8 M-66 -196 l-16 0 M-62 -178 l-14 8 M62 -214 l14 -8 M66 -196 l16 0 M62 -178 l14 8" '
         f'stroke="{GOLD2}" stroke-width="4" stroke-linecap="round"/>')

SCENE = {
    'soldier': M.soldier, 'nilame': M.nilame,
    'nilame_blue': lambda: M.nilame(SKY, SKY2), 'nilame_green': lambda: M.nilame(GRN, GRN2),
    'geta': M.geta_drummer, 'dawula': M.dawul_player, 'horanewa': M.horanewa_player,
    'thammettama': M.thammettama_player, 'udekki': M.udekki_player, 'raban': raban_player,
    'nettuwa': M.nettuwa, 'aliya': M.aliya, 'aliya_karaduwa': aliya_karaduwa,
    'andare': M.andare, 'andare_laugh': lambda: M.andare(True) + LAUGH,
    'gamarala': M.gamarala, 'gamarala_laugh': lambda: M.gamarala(True) + LAUGH,
    'torch': torch_bearer, 'flag': flag_bearer, 'sesath': sesath_bearer, 'kuda': kuda_bearer,
    'whip': whip_man, 'monk': monk_front,
    'appachchi': lambda: M.appachchi(gift=False), 'balal_rala': M.balal_rala, 'balu_rala': M.balu_rala,
}

if __name__ == '__main__':
    out = sys.argv[1]
    data = {k: f() for k, f in {**SCENE, **side_chars.SIDE}.items()}
    js = ('/* Cartoon characters for the Perahera village. Generated by tools/scene_chars.py (python3 tools/scene_chars.py js/chibi.js); feet at (0,0), about 300 units tall. */\n'
          '(function (g) {\n  g.Chibi = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n})(window);\n')
    open(out, 'w', encoding='utf-8').write(js)
    print('chibi.js', len(js) // 1024, 'KB')
