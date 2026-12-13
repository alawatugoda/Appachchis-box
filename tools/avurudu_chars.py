"""Avurudu (Sinhala and Tamil New Year) characters for Appachchi's Box, in the cartoon style of make_chars.py.
Feet at (0,0), about 300 units tall. Side views face right.
Export: python3 tools/avurudu_chars.py js/avurudu.js"""
import json, sys
import make_chars as M
import side_chars as SC
from make_chars import S, S2, INK, SKIN, WHITE, RED, DRED, GOLD, GOLD2, HAIR, WOOD, head, body, arm, shadow, hair_konde

SARI = [('#d81b60', '#f8bbd0'), ('#f9a825', '#c62828'), ('#00897b', '#ffd54f'), ('#6a1b9a', '#f2b705')]
KOHA = '#1d1d24'


def jasmine(y=-182):
    """a little string of jasmine flowers round the konde"""
    return ''.join(f'<circle cx="{x}" cy="{y - 52 + abs(x) * 0.25:.1f}" r="4" fill="#fffaf0" stroke="{INK}" stroke-width="1.2"/>' for x in (-18, -9, 0, 9, 18))


def hand_raban(cx, cy):
    """a small hand-held raban (frame drum) seen face on"""
    s = f'<ellipse cx="{cx}" cy="{cy}" rx="34" ry="30" fill="{WOOD}" {S}/><ellipse cx="{cx}" cy="{cy}" rx="27" ry="23" fill="#f3e2bf" {S2}/>'
    s += f'<circle cx="{cx}" cy="{cy}" r="7" fill="none" stroke="#c9a46a" stroke-width="2"/>'
    s += ''.join(f'<circle cx="{cx + 30 * __import__("math").cos(a / 6 * 6.283):.1f}" cy="{cy + 26 * __import__("math").sin(a / 6 * 6.283):.1f}" r="2.6" fill="{GOLD}"/>' for a in range(6))
    return s


def sari_lady(sari, trim, play=False, tray=False):
    s = shadow()
    s += body(top=trim, sash=None, cloth=sari, border=GOLD, long=True)
    # the sari's end (pota) over the left shoulder, across the chest
    s += f'<path d="M-34 -142 Q-6 -120 30 -96 L36 -110 Q0 -132 -22 -150Z" fill="{sari}" {S2}/><path d="M-30 -146 Q-2 -124 33 -103" stroke="{GOLD}" stroke-width="3" fill="none"/>'
    if tray:
        # kevili tray held in both hands: kiribath, kavum and kokis on a plantain leaf
        s += arm('M-32 -132 Q-44 -112 -26 -104', trim, (-24, -104))
        s += arm('M32 -132 Q44 -112 26 -104', trim, (24, -104))
        s += f'<ellipse cx="0" cy="-104" rx="54" ry="14" fill="#c9a46a" {S}/><ellipse cx="0" cy="-108" rx="46" ry="10" fill="#7cb342" {S2}/>'
        s += f'<path d="M-30 -112 L-6 -112 L-12 -122 L-24 -122Z" fill="#fffaf0" {S2}/>'
        s += f'<ellipse cx="10" cy="-114" rx="9" ry="6" fill="#8d4e1f" {S2}/><ellipse cx="24" cy="-112" rx="9" ry="6" fill="#8d4e1f" {S2}/>'
        s += f'<circle cx="-36" cy="-112" r="7" fill="#f0c674" {S2}/><circle cx="-36" cy="-112" r="3" fill="none" stroke="#c99a3c" stroke-width="1.5"/>'
    else:
        s += hand_raban(-30, -118)
        s += arm('M-32 -132 Q-50 -122 -48 -112', trim, (-50, -112))
        s += arm('M32 -132 Q40 -112 18 -116' if play else 'M32 -132 Q46 -116 30 -108', trim, (16, -116) if play else (28, -106))
        if play:
            s += f'<path d="M-72 -150 q-8 -4 -12 -12 M-70 -134 q-10 0 -16 -6 M10 -154 q4 -8 12 -10" stroke="{GOLD2}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    s += head(eyes='happy' if play else 'open', mouth='grin' if play else 'smile')
    s += hair_konde(comb=False) + jasmine()
    s += f'<circle cx="0" cy="-200" r="3" fill="{RED}"/>'   # a small pottu
    return s


def boy(shirt='#fffaf0', sarong='#1f5fae', blind=False, stick=False):
    s = shadow() + body(top=shirt, sash=None, cloth=sarong, border='#0d3b7a')
    s += ''.join(f'<circle cx="0" cy="{y}" r="2.5" fill="#ddd" {S2}/>' for y in (-132, -118))
    if stick:
        # kana mutti: the long stick held up in both hands
        s += '<g class="arm armR" style="transform-box:view-box;transform-origin:20px -134px">'
        s += f'<path d="M-6 -150 L90 -290" stroke="{INK}" stroke-width="10" stroke-linecap="round"/><path d="M-6 -150 L90 -290" stroke="{WOOD}" stroke-width="5" stroke-linecap="round"/>'
        s += f'<circle cx="2" cy="-160" r="10" fill="{SKIN}" {S}/><circle cx="14" cy="-176" r="10" fill="{SKIN}" {S}/></g>'
        s += f'<path d="M-30 -136 Q-10 -150 0 -158 M30 -136 Q24 -160 14 -174" stroke="{INK}" stroke-width="17" stroke-linecap="round" fill="none"/><path d="M-30 -136 Q-10 -150 0 -158 M30 -136 Q24 -160 14 -174" stroke="{shirt}" stroke-width="11" stroke-linecap="round" fill="none"/>'
    else:
        s += arm('M-32 -134 Q-48 -114 -42 -96', shirt, (-42, -94))
        s += arm('M32 -134 Q48 -114 42 -96', shirt, (42, -94))
    s += head(eyes='happy', mouth='grin' if blind else 'smile', earrings=False)
    s += f'<path d="M-44 -194 Q-46 -236 0 -236 Q46 -236 44 -194 Q30 -214 0 -214 Q-30 -214 -44 -194Z" fill="{HAIR}" {S}/>'
    if blind:
        s += f'<path d="M-46 -194 Q0 -208 46 -194 L46 -176 Q0 -190 -46 -176Z" fill="#fffaf0" {S2}/><path d="M42 -188 L62 -178 L56 -168 L40 -180Z" fill="#fffaf0" {S2}/>'
    return s


def girl(dress='#e53935', trim='#ffd54f'):
    s = shadow() + body(top=dress, sash=trim, cloth=dress, border=trim)
    s += arm('M-32 -134 Q-48 -114 -42 -96', dress, (-42, -94))
    s += arm('M32 -134 Q54 -150 56 -176', dress, (56, -180))   # waving
    s += head(eyes='open', mouth='smile') + hair_konde(comb=False) + jasmine()
    return s


def swing_girl():
    """a girl sitting on an onchilla plank (the ropes are drawn in the scene); feet swing forward"""
    dress, trim = '#8e24aa', '#ffd54f'
    s = f'<rect x="-62" y="-70" width="124" height="14" rx="5" fill="{WOOD}" {S}/>'
    s += f'<path d="M-30 -66 Q-34 -40 -50 -22 M8 -66 Q4 -40 -10 -22" stroke="{INK}" stroke-width="19" stroke-linecap="round" fill="none"/>'
    s += f'<path d="M-30 -66 Q-34 -40 -50 -22 M8 -66 Q4 -40 -10 -22" stroke="{SKIN}" stroke-width="13" stroke-linecap="round" fill="none"/>'
    s += f'<ellipse cx="-56" cy="-18" rx="13" ry="7" fill="{SKIN}" {S}/><ellipse cx="-16" cy="-18" rx="13" ry="7" fill="{SKIN}" {S}/>'
    s += f'<path d="M-40 -70 Q-46 -110 -30 -150 L30 -150 Q46 -110 40 -70Z" fill="{dress}" {S}/><path d="M-42 -74 L42 -74" stroke="{trim}" stroke-width="5"/>'
    s += arm('M-28 -140 Q-56 -150 -58 -194', dress, (-58, -196))   # holding the ropes
    s += arm('M28 -140 Q56 -150 58 -194', dress, (58, -196))
    s += f'<g transform="translate(0 32)">{head(eyes="happy", mouth="grin")}{hair_konde(comb=False)}{jasmine()}</g>'
    return s


def koha(perched=False):
    """the Asian koel (koha), side view facing right: glossy black with red eyes"""
    s = '' if perched else '<ellipse cx="0" cy="0" rx="40" ry="6" fill="rgba(40,40,40,.15)"/>'
    y = -40 if perched else -60
    s += f'<path d="M-30 {y} L-96 {y+14} L-92 {y+2} L-100 {y-6} L-30 {y-12}Z" fill="{KOHA}" {S2}/>'
    s += f'<ellipse cx="0" cy="{y}" rx="40" ry="24" fill="{KOHA}" {S}/>'
    s += f'<g class="arm armR" style="transform-box:view-box;transform-origin:0px {y-6}px"><path d="M-6 {y-6} Q-30 {y-40} -46 {y-30} Q-30 {y-10} -6 {y+4}Z" fill="#2c2c36" {S2}/></g>'
    s += f'<circle cx="36" cy="{y-20}" r="20" fill="{KOHA}" {S}/><circle cx="44" cy="{y-24}" r="5.5" fill="#e53935" stroke="{INK}" stroke-width="1"/><circle cx="45" cy="{y-25}" r="2" fill="#fff"/>'
    s += f'<path d="M54 {y-20} L74 {y-14} L54 {y-10}Z" fill="#c5d86d" {S2}/>'
    s += f'<path d="M-4 {y+22} L-6 {y+38} M8 {y+22} L10 {y+38}" stroke="#555" stroke-width="3"/>'
    return s


# ---------------- side views (walkers) ----------------
def side_lady(sari, trim, tray=True):
    s = SC.shadow() + SC.side_body(top=trim, cloth=sari, border=GOLD, sash=None, long=True)
    s += f'<path d="M-24 -146 Q-10 -110 30 -100 L30 -112 Q0 -124 -14 -150Z" fill="{sari}" {S2}/>'
    if tray:
        s += arm('M4 -136 Q26 -122 40 -112', trim, (42, -112))
        s += f'<ellipse cx="54" cy="-114" rx="36" ry="9" fill="#c9a46a" {S}/><ellipse cx="54" cy="-118" rx="30" ry="6" fill="#7cb342" {S2}/>'
        s += f'<path d="M36 -120 L54 -120 L50 -128 L40 -128Z" fill="#fffaf0" {S2}/><ellipse cx="66" cy="-122" rx="8" ry="5" fill="#8d4e1f" {S2}/>'
    else:
        s += f'<ellipse cx="44" cy="-120" rx="12" ry="30" fill="{WOOD}" {S}/><ellipse cx="46" cy="-120" rx="8" ry="24" fill="#f3e2bf"/>'
        s += arm('M4 -136 Q24 -128 38 -118', trim, (40, -118))
    s += SC.side_head(mustache=None) + SC.side_konde(comb=False)
    return s


def side_boy(shirt='#fffaf0', sarong='#1f5fae'):
    s = SC.shadow() + SC.side_body(top=shirt, cloth=sarong, border='#0d3b7a', sash=None)
    s += arm('M4 -136 Q22 -116 18 -96', shirt, (18, -94))
    Y = -182
    s += SC.side_head(mustache=None, earring=False)
    s += f'<path d="M-36 {Y} Q-44 {Y-46} 6 {Y-46} Q44 {Y-44} 46 {Y-16} Q24 {Y-28} 6 {Y-26} Q-14 {Y-20} -22 {Y-2}Z" fill="{HAIR}" {S}/>'
    return s


def side_girl(dress='#e53935', trim='#ffd54f'):
    s = SC.shadow() + SC.side_body(top=dress, cloth=dress, border=trim, sash=trim)
    s += arm('M4 -136 Q22 -116 18 -96', dress, (18, -94))
    s += SC.side_head(mustache=None) + SC.side_konde(comb=False)
    return s


AV = {
    'av_raban_1': lambda: sari_lady(*SARI[0]), 'av_raban_1_play': lambda: sari_lady(*SARI[0], play=True),
    'av_raban_2': lambda: sari_lady(*SARI[1]), 'av_raban_2_play': lambda: sari_lady(*SARI[1], play=True),
    'av_raban_3': lambda: sari_lady(*SARI[2]), 'av_raban_3_play': lambda: sari_lady(*SARI[2], play=True),
    'av_lady': lambda: sari_lady(*SARI[3], tray=True),
    'av_kana': lambda: boy(blind=True, stick=True),
    'av_boy': lambda: boy(), 'av_girl': lambda: girl(),
    'av_swing': swing_girl, 'av_koha_perch': lambda: koha(True),
    's_koha': koha, 's_av_lady': lambda: side_lady(*SARI[3]), 's_av_raban': lambda: side_lady(*SARI[0], tray=False),
    's_av_boy': lambda: side_boy(), 's_av_boy2': lambda: side_boy('#fff59d', '#2e7d32'),
    's_av_girl': lambda: side_girl(), 's_av_girl2': lambda: side_girl('#00897b', '#ffd54f'),
}

from costumes import appachchi_in
AV['dad_avurudu'] = lambda: appachchi_in('avurudu')   # Appachchi all in white, behind the box

if __name__ == '__main__':
    out = sys.argv[1]
    data = {k: f() for k, f in AV.items()}
    js = ('/* Avurudu characters. Generated by tools/avurudu_chars.py (python3 tools/avurudu_chars.py js/avurudu.js); feet at (0,0), about 300 units tall. */\n'
          '(function (g) {\n  g.Chibi = Object.assign(g.Chibi || {}, ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ');\n})(window);\n')
    open(out, 'w', encoding='utf-8').write(js)
    print('avurudu.js', len(js) // 1024, 'KB')
