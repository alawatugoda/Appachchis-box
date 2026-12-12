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


def monk():
    s = shadow() + body(top=SKIN, cloth=SAF, long=True, sash=None, border=None)
    # robe over the left shoulder, right shoulder bare
    s += f'<path d="M-36 -148 Q-12 -156 8 -150 L36 -112 L36 -96 L-36 -96Z" fill="{SAF}" {S}/>'
    s += f'<path d="M-20 -146 Q-6 -122 4 -100 M-8 -150 Q10 -128 18 -102" stroke="{SAF2}" stroke-width="2.5" fill="none"/>'
    s += f'<path d="M-36 -98 L36 -98" stroke="{SAF2}" stroke-width="3"/>'
    s += arm('M-34 -132 Q-38 -110 -10 -116', SAF) + arm('M34 -132 Q38 -110 10 -116', SKIN)
    s += f'<ellipse cx="-7" cy="-118" rx="10" ry="13" fill="{SKIN}" {S}/><ellipse cx="7" cy="-118" rx="10" ry="13" fill="{SKIN}" {S}/>'
    s += f'<path d="M0 -130 L0 -106" stroke="{INK}" stroke-width="2"/>'
    s += head(eyes='happy', mouth='smile', earrings=False)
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
    'whip': whip_man, 'monk': monk,
    'appachchi': lambda: M.appachchi(gift=False), 'balal_rala': M.balal_rala, 'balu_rala': M.balu_rala,
}

if __name__ == '__main__':
    out = sys.argv[1]
    data = {k: f() for k, f in {**SCENE, **side_chars.SIDE}.items()}
    js = ('/* Cartoon characters for the Perahera village. Generated by tools/scene_chars.py (python3 tools/scene_chars.py js/chibi.js); feet at (0,0), about 300 units tall. */\n'
          '(function (g) {\n  g.Chibi = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n})(window);\n')
    open(out, 'w', encoding='utf-8').write(js)
    print('chibi.js', len(js) // 1024, 'KB')
