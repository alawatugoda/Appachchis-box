"""Appachchi in each theme's clothes: he is always the one behind the box, and the theme dresses him.
appachchi_in(theme) → SVG (feet at 0,0, about 300 tall), same face, glasses and beard in every theme."""
import make_chars as M
from make_chars import S, S2, INK, SKIN, WHITE, RED, GOLD, GOLD2, HAIR, arm, shadow

HEAD_START = '<circle cx="-44" cy="-178"'   # the ears are where his head begins in make_chars.appachchi()


def _head():
    s = M.appachchi(gift=False)
    return s[s.index(HEAD_START):]


def _wave(color):
    s = f'<path d="M30 -140 Q46 -146 50 -134 L44 -124 Q36 -134 30 -128Z" fill="{color}" {S}/>'
    s += arm('M46 -132 Q70 -150 66 -186', color, (66, -190))
    s += f'<path d="M84 -200 q6 4 4 12 M90 -186 q6 2 6 10" stroke="{GOLD2}" stroke-width="3" fill="none" stroke-linecap="round"/>'
    return s


def _other_arm(color, hand=(-50, -94), extra=''):
    s = f'<path d="M-30 -140 Q-46 -146 -50 -134 L-44 -124 Q-36 -134 -30 -128Z" fill="{color}" {S}/>'
    return s + arm('M-44 -130 Q-56 -112 -50 -96', color, hand, SKIN, extra)


def santa_hat(y=-182):
    s = f'<path d="M-42 {y-24} Q-34 {y-86} 6 {y-90} Q38 {y-92} 60 {y-54} Q36 {y-66} 42 {y-24}Z" fill="{RED}" {S}/>'
    s += f'<path d="M-48 {y-30} Q0 {y-48} 48 {y-30} L48 {y-14} Q0 {y-32} -48 {y-14}Z" fill="#fff" {S}/>'
    return s + f'<circle cx="62" cy="{y-52}" r="13" fill="#fff" {S}/>'


def legs(skin_legs=True, shoe=None, shoe_color='#4e342e', pants=None):
    s = ''
    for x, fx in ((-24, -17), (7, 17)):
        if pants:
            s += f'<rect x="{x}" y="-50" width="17" height="46" rx="6" fill="{pants}" {S}/>'
        elif skin_legs:
            s += f'<rect x="{x}" y="-48" width="17" height="44" rx="8" fill="{SKIN}" {S}/>'
        if shoe == 'boot':
            s += f'<path d="M{fx-14} -2 L{fx-12} -20 L{fx+10} -20 L{fx+16} -2Z" fill="{shoe_color}" {S}/>'
        elif shoe == 'thong':
            s += f'<ellipse cx="{fx}" cy="-4" rx="16" ry="6" fill="#29b6f6" {S2}/><ellipse cx="{fx}" cy="-7" rx="12" ry="6" fill="{SKIN}" {S2}/><path d="M{fx} -12 L{fx-6} -6 M{fx} -12 L{fx+6} -6" stroke="#fff" stroke-width="2.5"/>'
        else:
            s += f'<ellipse cx="{fx}" cy="-4" rx="15" ry="7" fill="{SKIN}" {S}/><path d="M{fx-11} -6 L{fx+11} -6" stroke="#6d3a1a" stroke-width="5" stroke-linecap="round"/>'
    return s


def appachchi_in(theme):
    if theme == 'perahera':
        return M.appachchi(gift=False)
    s = shadow()
    if theme == 'christmas':   # a cosy red Santa coat over dark trousers and boots; his own dark beard stays
        s += legs(pants='#37474f', shoe='boot', shoe_color='#263238')
        s += f'<path d="M-36 -144 Q0 -154 36 -144 L44 -40 L-44 -40Z" fill="{RED}" {S}/>'
        s += f'<path d="M-44 -48 L44 -48 L44 -36 L-44 -36Z" fill="#fff" {S2}/><path d="M0 -146 L0 -40" stroke="#fff" stroke-width="10"/>'
        s += f'<path d="M-40 -98 L40 -98 L40 -86 L-40 -86Z" fill="#212121"/><rect x="-10" y="-100" width="20" height="16" rx="3" fill="none" stroke="{GOLD}" stroke-width="4"/>'
        s += _wave(RED) + _other_arm(RED)
        s += _head() + santa_hat()
    elif theme == 'avurudu':   # all in white: a white shirt and a white sarama with a thin gold border, holding a betel sheaf
        s += legs()
        s += f'<path d="M-34 -98 L34 -98 L40 -12 L-40 -12Z" fill="#fffdf7" {S}/><path d="M-39 -20 L39 -20" stroke="{GOLD}" stroke-width="4"/>'
        s += f'<path d="M6 -92 Q14 -60 10 -14" stroke="#e6dccb" stroke-width="2.5" fill="none"/><path d="M-34 -98 L34 -98 L34 -90 L-34 -90Z" fill="#f1e8d8" {S2}/>'
        s += f'<path d="M-34 -142 Q0 -152 34 -142 L32 -96 L-32 -96Z" fill="#fffdf7" {S}/><path d="M-14 -146 L0 -132 L14 -146" stroke="{INK}" stroke-width="2" fill="none"/>'
        s += ''.join(f'<circle cx="0" cy="{y}" r="2.2" fill="#e0d6c6"/>' for y in (-124, -112))
        betel = ''.join(f'<path d="M-64 -100 Q{-84+i*8} {-136+i*2} {-60+i*6} -132 Q{-56+i*4} -114 -64 -100Z" fill="#43a047" {S2}/>' for i in range(3))
        s += _wave('#fffdf7') + _other_arm('#fffdf7', extra=betel)
        s += _head()
    elif theme == 'aussie':   # a hibiscus beach shirt, board shorts, thongs and a Santa hat
        s += legs(shoe='thong')
        s += f'<path d="M-36 -98 L36 -98 L42 -40 L6 -40 L0 -60 L-6 -40 L-42 -40Z" fill="#00897b" {S}/><path d="M-41 -48 L-8 -48 M8 -48 L41 -48" stroke="#ffd54f" stroke-width="4"/>'
        s += f'<path d="M-34 -144 Q0 -154 34 -144 L34 -94 L-34 -94Z" fill="#1e88e5" {S}/><path d="M-14 -148 L0 -132 L14 -148 L8 -152 L0 -142 L-8 -152Z" fill="#fff" {S2}/>'
        for fx, fy in ((-20, -124), (18, -114), (-6, -104), (22, -136)):
            s += ''.join(f'<ellipse cx="{fx}" cy="{fy-5}" rx="3.4" ry="6" fill="#ffd54f" transform="rotate({a} {fx} {fy})"/>' for a in (0, 72, 144, 216, 288)) + f'<circle cx="{fx}" cy="{fy}" r="2.6" fill="#ff7043"/>'
        s += _wave('#1e88e5') + _other_arm('#1e88e5')
        s += _head() + santa_hat()
    elif theme == 'desert':   # a warm puffer jacket, a red-and-white checked scarf, a beanie and boots for the cold desert night
        s += legs(pants='#6d4c41', shoe='boot', shoe_color='#8d6e63')
        s += f'<path d="M-38 -146 Q0 -156 38 -146 L42 -46 L-42 -46Z" fill="#2e7d32" {S}/>'
        s += ''.join(f'<path d="M-40 {y} Q0 {y+6} 40 {y}" stroke="#1b5e20" stroke-width="3" fill="none"/>' for y in (-120, -94, -68))
        s += f'<path d="M0 -146 L0 -46" stroke="#1b5e20" stroke-width="4"/>'
        s += '<defs><pattern id="shm" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#fff"/><rect width="10" height="3" fill="#c62828"/><rect width="3" height="10" fill="#c62828"/></pattern></defs>'
        s += f'<path d="M-34 -150 Q0 -136 34 -150 L36 -134 Q0 -120 -36 -134Z" fill="url(#shm)" {S2}/><path d="M14 -136 L26 -92 L12 -90 L4 -132Z" fill="url(#shm)" {S2}/>'
        s += _wave('#2e7d32') + _other_arm('#2e7d32')
        s += _head()
        y = -182
        s += f'<path d="M-44 {y-14} Q-46 {y-66} 0 {y-66} Q46 {y-66} 44 {y-14}Z" fill="#c62828" {S}/><path d="M-46 {y-22} Q0 {y-36} 46 {y-22} L46 {y-8} Q0 {y-22} -46 {y-8}Z" fill="#8e1b1b" {S2}/>'
        s += f'<circle cx="0" cy="{y-70}" r="12" fill="#fff" {S2}/>'
    elif theme == 'magic':   # a long starry wizard robe, a pointed hat and a star wand
        s += f'<path d="M-36 -146 Q0 -156 36 -146 L50 -6 L-50 -6Z" fill="#3949ab" {S}/>'
        s += ''.join(f'<path d="M{x} {y} l2.5 6 l6.5 .5 l-5 4 l1.6 6.4 l-5.6 -3.4 l-5.6 3.4 l1.6 -6.4 l-5 -4 l6.5 -.5Z" fill="#ffd54f"/>' for x, y in ((-20, -120), (14, -96), (-6, -70), (24, -50), (-30, -40), (4, -30)))
        s += f'<path d="M-50 -18 L50 -18" stroke="#ffd54f" stroke-width="4"/><path d="M-14 -148 L0 -134 L14 -148" stroke="#ffd54f" stroke-width="3" fill="none"/>'
        wand = f'<path d="M66 -190 L84 -236" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><path d="M84 -250 l4 9 l10 1 l-8 6 l3 10 l-9 -5 l-9 5 l3 -10 l-8 -6 l10 -1Z" fill="#ffd54f" {S2}/>'
        s += _wave('#3949ab') + wand + _other_arm('#3949ab')
        s += _head()
        y = -182
        s += f'<path d="M-50 {y-20} Q0 {y-34} 50 {y-20} L52 {y-12} Q0 {y-26} -52 {y-12}Z" fill="#283593" {S}/>'
        s += f'<path d="M-40 {y-24} Q-10 {y-60} 0 {y-130} Q14 {y-70} 40 {y-24}Z" fill="#3949ab" {S}/>'
        s += f'<path d="M-2 {y-128} Q20 {y-140} 26 {y-120}" stroke="#3949ab" stroke-width="10" fill="none" stroke-linecap="round"/>'
        s += ''.join(f'<circle cx="{x}" cy="{y + dy}" r="3.5" fill="#ffd54f"/>' for x, dy in ((-14, -50), (10, -70), (-4, -92), (16, -40)))
    return s


if __name__ == '__main__':
    themes = [('perahera', 'Perahera village', 'His own clothes: shirt and checked sarama.'),
              ('christmas', 'Snowy Christmas', 'Red Santa coat and hat, his own beard.'),
              ('avurudu', 'Avurudu morning', 'All in white, with a sheaf of betel leaves.'),
              ('aussie', 'Aussie Summer Christmas', 'Beach shirt, board shorts, thongs, Santa hat.'),
              ('desert', 'Abu Dhabi Winter Camping', 'Puffer jacket, checked scarf, beanie, boots.')]
    cards = ''.join(f'<figure><svg viewBox="-110 -280 220 300" width="220" height="300">{appachchi_in(t)}</svg><figcaption><b>{n}</b><br><span>{d}</span></figcaption></figure>' for t, n, d in themes)
    open('/home/claude/costumes.html', 'w').write('''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
body{font-family:Inter,Arial,sans-serif;background:#fff8ec;color:#3a1f12;margin:0;padding:26px 30px}h1{margin:0 0 4px;font-size:30px}p{margin:0 0 16px;color:#7a5a48}
.row{display:flex;gap:14px}figure{margin:0;background:#fff;border-radius:18px;padding:10px;width:230px;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.08)}
figcaption{font-size:15px;line-height:1.35}figcaption span{color:#7a5a48;font-size:13px}</style></head><body>
<h1>Appachchi in every world</h1><p>He always stands behind the box; each theme dresses him in its own clothes. Same face, glasses and beard.</p>
<div class="row">''' + cards + '</div></body></html>')
    print('ok')
