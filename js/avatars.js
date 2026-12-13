/* Appachchi's Box — cartoon avatars for the children, drawn in the app's own style (never a photo).
   An avatar is a short code kept in the box with each child's name:
     'a:tiger'    an animal friend
     'k:2:1:4'    a cartoon child: skin, hair, shirt (each a number)
   Avatars.svg(code, theme) draws it; a theme can dress it (a Santa hat at Christmas, a flower at Avurudu). */
(function (g) {
  'use strict';
  const INK = '#3a1f12';
  const S = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
  const SKIN = ['#f6d1a8', '#e3ab7c', '#c68642', '#8d5524'];
  const HAIR = ['short', 'konde', 'ponytails', 'curly', 'long'];
  const SHIRT = ['#e53935', '#1e88e5', '#43a047', '#fdd835', '#8e24aa', '#fb8c00'];
  const BG = { tiger: '#ffe0b2', cat: '#fff3e0', rabbit: '#f3e5f5', elephant: '#e3f2fd', dog: '#efebe9', bear: '#fbe9e7', owl: '#e8f5e9', monkey: '#fff8e1', peacock: '#e0f7fa', lion: '#fff3c4' };
  const ANIMALS = Object.keys(BG);

  const eyes = (y, d) => `<ellipse cx="${50 - d}" cy="${y}" rx="3.6" ry="4.6" fill="${INK}"/><ellipse cx="${50 + d}" cy="${y}" rx="3.6" ry="4.6" fill="${INK}"/>` +
    `<circle cx="${51.4 - d}" cy="${y - 1.6}" r="1.3" fill="#fff"/><circle cx="${51.4 + d}" cy="${y - 1.6}" r="1.3" fill="#fff"/>`;
  const smile = y => `<path d="M44 ${y} Q50 ${y + 6} 56 ${y}" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const cheeks = (y, d) => `<circle cx="${50 - d}" cy="${y}" r="4" fill="#f08a80" opacity=".5"/><circle cx="${50 + d}" cy="${y}" r="4" fill="#f08a80" opacity=".5"/>`;

  /* the animal friends: a head and shoulders, about 100 × 100 */
  const ANIMAL = {
    tiger: () => `<path d="M24 34 L30 18 L40 30Z M76 34 L70 18 L60 30Z" fill="#f59a23" ${S}/><circle cx="50" cy="54" r="28" fill="#f59a23" ${S}/>` +
      `<path d="M50 27 L50 36 M40 29 L43 37 M60 29 L57 37 M23 52 L32 54 M77 52 L68 54 M24 62 L32 61 M76 62 L68 61" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
      `<ellipse cx="50" cy="65" rx="15" ry="11" fill="#fff8ec"/>` + eyes(50, 10) + `<path d="M46 60 L54 60 L50 64Z" fill="${INK}"/>` + smile(66) + cheeks(60, 17),
    cat: () => `<path d="M24 38 L28 16 L42 30Z M76 38 L72 16 L58 30Z" fill="#9e9e9e" ${S}/><path d="M28 34 L30 22 L38 31Z M72 34 L70 22 L62 31Z" fill="#f8bbd0"/>` +
      `<circle cx="50" cy="54" r="27" fill="#9e9e9e" ${S}/><ellipse cx="50" cy="65" rx="13" ry="9" fill="#f5f5f5"/>` + eyes(51, 10) +
      `<path d="M47 60 L53 60 L50 63Z" fill="#f48fb1"/>` + smile(64) + `<path d="M36 62 L20 59 M36 65 L20 67 M64 62 L80 59 M64 65 L80 67" stroke="${INK}" stroke-width="1.6"/>`,
    rabbit: () => `<ellipse cx="38" cy="22" rx="8" ry="20" fill="#f5f5f5" ${S}/><ellipse cx="62" cy="22" rx="8" ry="20" fill="#f5f5f5" ${S}/>` +
      `<ellipse cx="38" cy="22" rx="4" ry="14" fill="#f8bbd0"/><ellipse cx="62" cy="22" rx="4" ry="14" fill="#f8bbd0"/>` +
      `<circle cx="50" cy="58" r="26" fill="#f5f5f5" ${S}/>` + eyes(55, 10) + `<ellipse cx="50" cy="63" rx="3.5" ry="2.5" fill="#f48fb1"/>` + smile(66) + cheeks(64, 16) +
      `<rect x="47" y="69" width="6" height="6" rx="1" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`,
    elephant: () => `<ellipse cx="24" cy="52" rx="16" ry="20" fill="#9aa0a8" ${S}/><ellipse cx="76" cy="52" rx="16" ry="20" fill="#9aa0a8" ${S}/>` +
      `<circle cx="50" cy="50" r="25" fill="#a9afb8" ${S}/><path d="M50 58 Q50 76 60 84" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round"/>` +
      `<path d="M50 58 Q50 76 60 84" stroke="#a9afb8" stroke-width="8" fill="none" stroke-linecap="round"/>` + eyes(47, 10) + cheeks(57, 16) +
      `<path d="M38 30 Q50 22 62 30" stroke="#c62828" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="26" r="4" fill="#f2b705" stroke="${INK}" stroke-width="1.4"/>`,
    dog: () => `<path d="M26 34 Q14 40 18 64 Q22 70 30 62Z M74 34 Q86 40 82 64 Q78 70 70 62Z" fill="#7a4f2e" ${S}/>` +
      `<circle cx="50" cy="52" r="26" fill="#c08a5a" ${S}/><ellipse cx="50" cy="64" rx="14" ry="10" fill="#f3dfc3"/>` + eyes(49, 10) +
      `<ellipse cx="50" cy="59" rx="5" ry="3.6" fill="${INK}"/>` + smile(65),
    bear: () => `<circle cx="28" cy="30" r="10" fill="#8d6e63" ${S}/><circle cx="72" cy="30" r="10" fill="#8d6e63" ${S}/>` +
      `<circle cx="50" cy="54" r="27" fill="#8d6e63" ${S}/><ellipse cx="50" cy="64" rx="13" ry="10" fill="#d7ccc8"/>` + eyes(50, 10) +
      `<ellipse cx="50" cy="59" rx="4.5" ry="3.2" fill="${INK}"/>` + smile(65) + cheeks(60, 17),
    owl: () => `<path d="M26 30 L32 20 L40 30Z M74 30 L68 20 L60 30Z" fill="#8d6e63" ${S}/><ellipse cx="50" cy="56" rx="27" ry="30" fill="#a1887f" ${S}/>` +
      `<circle cx="39" cy="50" r="10" fill="#fff" ${S}/><circle cx="61" cy="50" r="10" fill="#fff" ${S}/>` + eyes(50, 11) +
      `<path d="M46 58 L54 58 L50 66Z" fill="#fbc02d" stroke="${INK}" stroke-width="1.4"/><path d="M38 72 Q50 78 62 72" stroke="#d7ccc8" stroke-width="3" fill="none"/>`,
    lion: () => [...Array(14)].map((_, i) => { const a = i / 14 * Math.PI * 2; return `<circle cx="${(50 + Math.cos(a) * 28).toFixed(1)}" cy="${(52 + Math.sin(a) * 28).toFixed(1)}" r="11" fill="${i % 2 ? '#c8641e' : '#e07b24'}" ${S}/>`; }).join('') +
      `<circle cx="50" cy="52" r="29" fill="#e07b24"/>` +
      `<circle cx="30" cy="32" r="8" fill="#f2b84b" ${S}/><circle cx="70" cy="32" r="8" fill="#f2b84b" ${S}/><circle cx="30" cy="32" r="4" fill="#e8925a"/><circle cx="70" cy="32" r="4" fill="#e8925a"/>` +
      `<circle cx="50" cy="54" r="23" fill="#f6c453" ${S}/><ellipse cx="50" cy="65" rx="13" ry="9" fill="#fff3d6"/>` + eyes(50, 9) +
      `<path d="M45 59 L55 59 L50 64Z" fill="${INK}"/>` + `<path d="M50 64 L50 67 M50 67 Q45 71 42 68 M50 67 Q55 71 58 68" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` + cheeks(60, 15),
    monkey: () => `<circle cx="22" cy="52" r="10" fill="#a1887f" ${S}/><circle cx="78" cy="52" r="10" fill="#a1887f" ${S}/>` +
      `<circle cx="50" cy="52" r="26" fill="#8d6e63" ${S}/><path d="M32 52 Q32 36 44 38 Q50 42 56 38 Q68 36 68 52 Q68 72 50 74 Q32 72 32 52Z" fill="#ffccbc"/>` +
      eyes(50, 8) + smile(62),
    peacock: () => [...Array(7)].map((_, i) => { const a = (-150 + i * 20) * Math.PI / 180; return `<line x1="50" y1="52" x2="${(50 + Math.cos(a) * 44).toFixed(1)}" y2="${(52 + Math.sin(a) * 44).toFixed(1)}" stroke="#00897b" stroke-width="5"/><circle cx="${(50 + Math.cos(a) * 42).toFixed(1)}" cy="${(52 + Math.sin(a) * 42).toFixed(1)}" r="6" fill="#1e88e5" stroke="#fdd835" stroke-width="2"/>`; }).join('') +
      `<ellipse cx="50" cy="58" rx="20" ry="24" fill="#1565c0" ${S}/>` + eyes(54, 7) + `<path d="M46 62 L54 62 L50 68Z" fill="#fbc02d" stroke="${INK}" stroke-width="1.2"/>` +
      `<path d="M50 34 L50 26 M46 30 L50 26 L54 30" stroke="#1565c0" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="50" cy="24" r="3" fill="#00897b"/>`
  };

  /* a cartoon child: skin, hair style and shirt colour */
  function kid(skin, hair, shirt) {
    const sk = SKIN[skin] || SKIN[1], st = HAIR[hair] || 'short', sh = SHIRT[shirt] || SHIRT[0], HC = '#2b1b14';
    let s = `<path d="M16 100 Q18 78 50 76 Q82 78 84 100Z" fill="${sh}" ${S}/>`;
    if (st === 'long') s += `<path d="M24 50 Q20 84 34 86 L66 86 Q80 84 76 50Z" fill="${HC}" ${S}/>`;
    if (st === 'ponytails') s += `<path d="M22 46 Q8 54 14 70 Q22 64 26 52Z M78 46 Q92 54 86 70 Q78 64 74 52Z" fill="${HC}" ${S}/>`;
    s += `<circle cx="24" cy="54" r="5" fill="${sk}" ${S}/><circle cx="76" cy="54" r="5" fill="${sk}" ${S}/>`;
    s += `<circle cx="50" cy="50" r="26" fill="${sk}" ${S}/>` + eyes(51, 9) + smile(61) + cheeks(58, 15);
    if (st === 'short') s += `<path d="M24 46 Q22 22 50 22 Q78 22 76 46 Q66 34 50 34 Q34 34 24 46Z" fill="${HC}" ${S}/>`;
    if (st === 'konde') s += `<path d="M24 48 Q22 22 50 22 Q78 22 76 48 Q66 32 50 32 Q34 32 24 48Z" fill="${HC}" ${S}/><circle cx="50" cy="16" r="9" fill="${HC}" ${S}/>`;
    if (st === 'ponytails' || st === 'long') s += `<path d="M24 48 Q22 22 50 22 Q78 22 76 48 Q70 30 50 30 Q30 30 24 48Z" fill="${HC}" ${S}/>`;
    if (st === 'curly') s += [[30, 34], [38, 26], [50, 23], [62, 26], [70, 34], [26, 44], [74, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${HC}" ${S}/>`).join('');
    return s;
  }

  /* what a theme puts on the avatar */
  const DRESS = {
    christmas: `<path d="M26 34 Q30 4 62 8 Q78 12 86 30 Q70 22 64 26 Q72 30 74 34Z" fill="#c62828" ${S}/><path d="M22 36 Q50 24 78 36 L78 44 Q50 32 22 44Z" fill="#fff" ${S}/><circle cx="86" cy="30" r="6" fill="#fff" ${S}/>`,
    avurudu: `<g transform="translate(74 30)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-5" rx="3.4" ry="6" fill="#e53935" stroke="${INK}" stroke-width="1" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#f2b705"/></g>`
  };

  DRESS.aussie = DRESS.christmas;   // a Santa hat at the beach too
  DRESS.desert = `<path d="M24 38 Q22 8 50 8 Q78 8 76 38Z" fill="#c62828" ${S}/><path d="M22 40 Q50 28 78 40 L78 48 Q50 36 22 48Z" fill="#8e1b1b" ${S}/><circle cx="50" cy="6" r="7" fill="#fff" ${S}/>`;   // a warm beanie

  const valid = code => typeof code === 'string' && (/^a:[a-z]{2,12}$/.test(code) ? ANIMAL[code.slice(2)] !== undefined : /^k:[0-9]:[0-9]:[0-9]$/.test(code));

  function svg(code, theme, px) {
    if (!valid(code)) return '';
    let inner, bg;
    if (code[0] === 'a') { const id = code.slice(2); inner = ANIMAL[id](); bg = BG[id]; }
    else { const [, a, b, c] = code.split(':').map(Number); inner = kid(a, b, c); bg = '#fff3e0'; }
    const dress = (theme && DRESS[theme]) || '';
    const size = px ? ` width="${px}" height="${px}"` : '';
    return `<svg class="avatar" viewBox="0 0 100 100"${size} aria-hidden="true"><defs><clipPath id="avc"><circle cx="50" cy="50" r="49"/></clipPath></defs>` +
      `<circle cx="50" cy="50" r="49" fill="${bg}"/><g clip-path="url(#avc)">${inner}</g>${dress}</svg>`;
  }

  // a ready-made default for the first children (the old emoji families get matching animals)
  const fromEmoji = e => ({ '🦁': 'a:lion', '🐯': 'a:tiger', '🐱': 'a:cat', '🐰': 'a:rabbit', '🐘': 'a:elephant', '🐶': 'a:dog', '🐻': 'a:bear', '🦉': 'a:owl', '🐵': 'a:monkey', '🦚': 'a:peacock' })[e] || null;

  g.Avatars = { svg, valid, ANIMALS, SKIN, HAIR, SHIRT, fromEmoji };
})(window);
