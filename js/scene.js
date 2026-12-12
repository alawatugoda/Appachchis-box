/* Appachchi's Box — the Perahera village on the kids' home screen.
   Everything is drawn in code, in the spirit of Kandyan temple paintings:
   side-on figures, almond eyes, konde hair, pleated white cloth with frills. */
(function (g) {
  'use strict';
  const INK = '#3a1f12', SKIN = '#d9a274', WHITE = '#fbf7ee', CREAM = '#f3e8d6', RED = '#b3261e', DRED = '#7f1914',
    GOLD = '#e9a92a', SAF = '#e8871e', SILVER = '#d5dbe2', WOOD = '#8b4513', TILE = '#8b3a1a', HAIR = '#1d1612', PINK = '#e8a3a8';
  const sw = 'stroke="' + INK + '" stroke-width="1.5"';

  /* ================= people, side-on (facing right), feet at y=0 ================= */
  function head(o) {
    const skin = o.skin || SKIN;
    let s = '';
    if (o.hat !== 'bald') {
      const hc = o.hat === 'whitehair' ? WHITE : HAIR;
      s += `<path d="M13 -127 Q3 -137 -8 -131 Q-13 -124 -11 -112 Q-9 -104 -4 -100 L-1 -106 Q-4 -112 -3 -120 Q4 -126 13 -127Z" fill="${hc}"/>`;
      s += `<ellipse cx="-12" cy="-121" rx="6.5" ry="6" fill="${hc}" ${sw}/>`;
      s += `<path d="M-8 -104 q-4 3 -2 6 q2 3 -1 7" stroke="${hc}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }
    s += `<path d="M-2 -126 Q8 -131 13 -126 Q16 -121 15 -117 L19.5 -111.5 L15.5 -110 Q16.5 -107 14 -105.5 Q15.5 -103 12.5 -101.5 Q10 -97 3 -97.5 Q-2 -99 -4 -103 Q-6 -110 -4 -118Z" fill="${skin}" ${sw}/>`;
    if (o.hat === 'bald') s += `<path d="M-4 -118 Q-6 -110 -4 -103" stroke="${INK}" stroke-width="1.5" fill="none"/>`;
    s += `<ellipse cx="1" cy="-112" rx="2.6" ry="4" fill="${skin}" ${sw}/>`;
    if (o.earring !== false) s += `<circle cx="1" cy="-107" r="1.7" fill="${GOLD}"/>`;
    s += `<path d="M6 -122 Q10 -124.5 14 -121.5" stroke="${INK}" stroke-width="1.4" fill="none"/>`;
    if (o.calm) {
      s += `<path d="M6.5 -117.5 Q10 -115 13.5 -117.5" stroke="${INK}" stroke-width="1.5" fill="none"/>
        <path d="M12 -103.8 Q13.6 -103.2 14.6 -104.6" stroke="#7a1f12" stroke-width="1.3" fill="none"/>`;
    } else {
      s += `<g class="f-normal"><path d="M6.5 -117.5 Q10 -121 13.8 -117.5 Q10 -115.4 6.5 -117.5Z" fill="#fff" stroke="${INK}" stroke-width="1"/>
          <circle cx="11.2" cy="-117.7" r="1.5" fill="${INK}"/>
          <path d="M11.6 -103.8 Q13.6 -102.8 15 -104.8" stroke="#7a1f12" stroke-width="1.4" fill="none"/></g>
        <g class="f-laugh"><path d="M6.5 -117 Q10 -121 13.8 -117" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <path d="M10.5 -106 L16 -106.5 Q15.5 -100.5 11 -101.5Z" fill="#7a1f12" ${sw}/></g>`;
    }
    if (o.beard) s += `<path d="M-2 -104 Q0 -90 9 -89 Q15 -93 14 -102 Q8 -99 2 -101Z" fill="${WHITE}" ${sw}/>`;
    if (o.mustache) s += `<path d="M9 -106.6 Q12.5 -108.6 15.8 -106.8 Q13.4 -105.5 11.6 -106 Q9.5 -103.6 6.2 -105.2 Q8 -105.5 9 -106.6Z" fill="${o.mustache}"/>`;
    s += hat(o.hat);
    return s;
  }

  function hat(kind) {
    switch (kind) {
      case 'konde': return `<path d="M-3 -129 Q5 -139 14 -128" stroke="#8d5a2b" stroke-width="4.5" fill="none" stroke-linecap="round"/>
        <path d="M-3 -129 Q5 -139 14 -128" stroke="${GOLD}" stroke-width="1.2" fill="none"/>`;
      case 'headcloth': return `<path d="M-10 -121 Q-9 -138 5 -137 Q17 -135 15 -125 Q4 -130 -10 -121Z" fill="${WHITE}" ${sw}/>
        <path d="M-7 -127 Q4 -134 14 -130" stroke="#d9cbb0" stroke-width="1.4" fill="none"/>`;
      case 'nilamehat': return `<path d="M-8 -127 L15 -127 L18 -137 L-11 -137Z" fill="${GOLD}" ${sw}/>
        <path d="M-11 -137 L18 -137 L15 -147 L-8 -147Z" fill="#f6e3e3" ${sw}/>
        <path d="M-9 -142 Q-6 -139 -3 -142 Q0 -139 3 -142 Q6 -139 9 -142 Q12 -139 15 -142" stroke="${PINK}" stroke-width="1.5" fill="none"/>
        <path d="M-8 -147 L15 -147 L11 -155 L-4 -155Z" fill="${GOLD}" ${sw}/>
        <path d="M-11 -137 L-15 -142 L-9 -139Z M18 -137 L22 -142 L16 -139Z" fill="${GOLD}" ${sw}/>
        <path d="M1.5 -155 L3.5 -163 L5.5 -155Z" fill="${GOLD}" ${sw}/><circle cx="3.5" cy="-132" r="2" fill="${RED}"/>`;
      case 'thattuwa': return `<path d="M-9 -126 L16 -126 L17 -140 L13 -133 L10 -148 L6 -134 L2 -150 L-1 -134 L-5 -145 L-7 -132 L-10 -138Z" fill="${SILVER}" ${sw}/>
        <path d="M-9 -128 L16 -128" stroke="${RED}" stroke-width="2.4"/><circle cx="2" cy="-150" r="2" fill="${RED}"/><circle cx="10" cy="-148" r="2" fill="${RED}"/>
        <ellipse cx="0" cy="-110" rx="5.5" ry="9" fill="${SILVER}" ${sw}/><circle cx="0" cy="-110" r="2" fill="${RED}"/>`;
      case 'kerchief': return `<path d="M-11 -120 Q-10 -137 5 -136 Q16 -134 14 -125 Q2 -129 -11 -120Z" fill="${RED}" ${sw}/>
        <path d="M-11 -120 L-19 -114 L-12 -112Z" fill="${RED}" ${sw}/><circle cx="0" cy="-130" r="1.5" fill="${WHITE}"/><circle cx="8" cy="-131" r="1.5" fill="${WHITE}"/>`;
      default: return '';
    }
  }

  /* lower-body clothing */
  function cloth(o) {
    const skin = o.skin || SKIN;
    const leg = (cls, x1, x2, f1, f2) => `<g class="leg ${cls}"><path d="M${x1} ${bottomShowV} L${x2} -5 M${f1} -3.5 L${f2} -3" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
      <path d="M${x1} ${bottomShowV} L${x2} -5" stroke="${skin}" stroke-width="6.5" stroke-linecap="round"/><path d="M${f1} -3.5 L${f2} -3" stroke="${skin}" stroke-width="5.2" stroke-linecap="round"/></g>`;
    let bottomShowV = -30;
    const legs = (bottomShow) => { bottomShowV = bottomShow; return leg('legL', -2, -3, -4, 6) + leg('legR', 4, 5, 4, 14); };
    switch (o.kind) {
      case 'nilame':
        return legs(-22) + `
          <path d="M-16 -40 L16 -40 Q21 -28 24 -16 L-18 -16 Q-18 -28 -16 -40Z" fill="${WHITE}" ${sw}/>
          <path d="M-10 -38 L-11 -17 M-3 -38 L-3 -17 M4 -38 L5 -17 M10 -38 L13 -17" stroke="#ddd0b8" stroke-width="1.3"/>
          <path d="M-18 -16 Q-15 -20 -12 -16 Q-9 -20 -6 -16 Q-3 -20 0 -16 Q3 -20 6 -16 Q9 -20 12 -16 Q15 -20 18 -16 Q21 -20 24 -16" stroke="${PINK}" stroke-width="1.6" fill="none"/>
          <path d="M12 -40 Q23 -30 27 -17 L20 -17 Q17 -28 10 -38Z" fill="${CREAM}" ${sw}/>
          <path d="M14 -36 Q21 -27 24 -18 M17 -38 Q24 -29 26 -18" stroke="#ddd0b8" stroke-width="1.2" fill="none"/>
          <path d="M-14 -72 Q-32 -68 -29 -52 Q-26 -38 -6 -38 L14 -38 Q31 -42 27 -57 Q23 -72 8 -72Z" fill="${WHITE}" ${sw}/>
          <path d="M-28 -60 Q0 -53 25 -63 M-28 -51 Q0 -44 27 -53 M-24 -43 Q0 -37 22 -44" stroke="${PINK}" stroke-width="2" fill="none"/>
          <path d="M-12 -71 Q0 -67 11 -71" stroke="${GOLD}" stroke-width="4.5" fill="none"/>`;
      case 'monk':
        return `<path d="M2 -6 L14 -3" stroke="${INK}" stroke-width="7.6" stroke-linecap="round"/><path d="M2 -6 L14 -3" stroke="${skin}" stroke-width="5" stroke-linecap="round"/>
          <path d="M-8 -96 Q8 -100 13 -88 Q15 -60 18 -5 L-12 -5 Q-12 -50 -8 -96Z" fill="${SAF}" ${sw}/>
          <path d="M-6 -92 Q4 -72 14 -62 M-8 -60 L-8 -8 M6 -40 Q10 -24 12 -8" stroke="#c46a10" stroke-width="1.6" fill="none"/>`;
      case 'dancer':
        return legs(-30) + `<path d="M-2 -9 L6 -9 M5 -9 L12 -9" stroke="${GOLD}" stroke-width="3"/>
          <path d="M-10 -64 L12 -64 L24 -30 L-20 -30Z" fill="${WHITE}" ${sw}/>
          <path d="M-14 -46 L18 -46 L26 -28 L-22 -28Z" fill="${RED}" ${sw}/>
          <path d="M-22 -28 Q-18 -23 -14 -28 Q-10 -23 -6 -28 Q-2 -23 2 -28 Q6 -23 10 -28 Q14 -23 18 -28 Q22 -23 26 -28" stroke="${GOLD}" stroke-width="2" fill="none"/>
          <path d="M-10 -56 Q2 -50 14 -56" stroke="${GOLD}" stroke-width="2" fill="none"/>`;
      default: {
        const hem = o.long ? -6 : -26;
        let c = o.long ? `<path d="M2 -6 L14 -3" stroke="${INK}" stroke-width="7.6" stroke-linecap="round"/><path d="M2 -6 L14 -3" stroke="${skin}" stroke-width="5" stroke-linecap="round"/>` : legs(-32);
        c += `<path d="M-9 -63 L11 -63 Q16 -42 ${o.long ? 17 : 15} ${hem} L-9 ${hem} Q-11 -42 -9 -63Z" fill="${o.cloth || WHITE}" ${sw}/>`;
        if (o.stripes) for (let y = -58; y < hem; y += 6) c += `<path d="M-9 ${y} L13 ${y}" stroke="#2b2b2b" stroke-width="2.5"/>`;
        c += `<path d="M10 -61 Q18 -44 ${o.long ? 20 : 18} ${hem + 1} L12 ${hem + 1} Q12 -44 7 -60Z" fill="${CREAM}" ${sw}/>
          <path d="M11 -56 Q15 -42 15 ${hem + 2}" stroke="#ddd0b8" stroke-width="1.2" fill="none"/>`;
        if (o.border) c += `<path d="M-9 ${hem - 2} L${o.long ? 17 : 15} ${hem - 2}" stroke="${o.border}" stroke-width="2.6"/>`;
        return c;
      }
    }
  }

  function torso(o) {
    const skin = o.skin || SKIN;
    if (o.kind === 'monk') return `<path d="M7 -97 Q12 -96 12 -90 L8 -86 Q6 -92 7 -97Z" fill="${skin}" ${sw}/>`;
    const top = o.top || skin;
    let s = `<path d="M-1 -99 L6 -99 L6 -94 L-1 -94Z" fill="${skin}"/>
      <path d="M-5 -96 Q9 -98 12.5 -88 Q13.5 -78 10.5 -64 L-7 -64 Q-9 -80 -5 -96Z" fill="${top}" ${sw}/>`;
    if (o.kind === 'nilame') s += `<path d="M-4 -96 Q4 -92 11 -95" stroke="${PINK}" stroke-width="3" fill="none"/>
      <path d="M2 -95 Q6 -84 10 -76" stroke="${GOLD}" stroke-width="2.2" fill="none"/><circle cx="10" cy="-76" r="2.6" fill="${GOLD}" ${sw}/>
      <path d="M-6 -80 Q2 -78 12 -80" stroke="${PINK}" stroke-width="1.5" fill="none"/>`;
    if (o.kind === 'dancer') { for (let y = -92; y < -66; y += 5) for (let x = -3; x < 11; x += 5) s += `<circle cx="${x + ((y / 5) % 2 ? 2 : 0)}" cy="${y}" r="1.3" fill="${SILVER}" stroke="${INK}" stroke-width=".4"/>`; s += `<path d="M-4 -95 Q4 -88 11 -94" stroke="${RED}" stroke-width="2.2" fill="none"/>`; }
    if (o.banian) s += `<path d="M2 -98 Q6 -90 11 -95" stroke="${INK}" stroke-width="1.2" fill="none"/>`;
    if (o.sash) s += `<path d="M-8 -67 L12 -67 L12 -61 L-8 -61Z" fill="${o.sash}" ${sw}/><path d="M9 -61 L14 -48 L7 -50Z" fill="${o.sash}" ${sw}/>`;
    return s;
  }

  /* arms: shoulder at (3,-90); the back arm is drawn first, behind the body */
  function arms(o) {
    const skin = o.skin || SKIN, sl = o.sleeve || skin;
    const a = (cls, d, hand, color) => `<g class="arm ${cls}"><path d="${d}" stroke="${color || sl}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${hand ? `<circle cx="${hand[0]}" cy="${hand[1]}" r="3.1" fill="${skin}" ${sw}/>` : ''}</g>`;
    const puff = o.kind === 'nilame' ? `<ellipse cx="4" cy="-89" rx="7.5" ry="6.5" fill="${WHITE}" ${sw}/><path d="M-2 -86 Q4 -82 10 -86" stroke="${PINK}" stroke-width="1.8" fill="none"/>` : '';
    switch (o.pose) {
      case 'pray': return { back: '', front: a('armR', 'M3 -90 Q8 -80 12 -82 L15 -92', null) + puff +
        `<path d="M13 -91 Q15 -104 20 -110 Q21.5 -101 18.5 -90Z" fill="${skin}" ${sw}/><path d="M15.5 -95 L19 -103" stroke="${INK}" stroke-width=".8"/>` };
      case 'up': return { back: a('armL', 'M-1 -90 Q-10 -100 -14 -112', [-15, -114]), front: a('armR', 'M3 -90 Q12 -100 18 -113', [19, -115]) };
      case 'drum': return { back: a('armL', 'M-1 -90 Q-5 -78 -3 -70', [-3, -68]), front: a('armR', 'M3 -90 Q8 -80 12 -74 L22 -71', [23, -71]) + puff };
      case 'hold': return { back: '', front: a('armR', 'M3 -90 Q8 -80 10 -76 L18 -80', [19, -80]) + puff };
      case 'whip': return { back: '', front: a('armR', 'M3 -90 L12 -100 L18 -111', [19, -113]) };
      case 'clasp': return { back: '', front: a('armR', 'M3 -90 Q8 -78 10 -70', [10, -68], SAF) };
      case 'stick': return { back: '', front: a('armR', 'M3 -90 Q8 -78 14 -66', [15, -64]) };
      case 'horn': return { back: a('armL', 'M-1 -90 Q8 -86 22 -96', [23, -97]), front: a('armR', 'M3 -90 Q16 -84 32 -92', [33, -93]) };
      case 'dawula': return { back: a('armL', 'M-1 -90 Q-2 -78 2 -72', [3, -71]),
        front: `<g class="arm armR"><path d="M3 -90 Q14 -86 22 -96" stroke="${sl}" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <path d="M23 -97 Q36 -100 40 -82" stroke="${WOOD}" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="23" cy="-97" r="3.1" fill="${skin}" ${sw}/></g>` };
      case 'sticks': return {
        back: `<g class="arm armL"><path d="M-1 -90 Q8 -78 20 -72" stroke="${sl}" stroke-width="6.5" stroke-linecap="round" fill="none"/><path d="M20 -72 L22 -66" stroke="${WOOD}" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="-72" r="3.1" fill="${skin}" ${sw}/></g>`,
        front: `<g class="arm armR"><path d="M3 -90 Q14 -80 26 -76" stroke="${sl}" stroke-width="6.5" stroke-linecap="round" fill="none"/><path d="M26 -76 L38 -67" stroke="${WOOD}" stroke-width="2.6" stroke-linecap="round"/><circle cx="26" cy="-76" r="3.1" fill="${skin}" ${sw}/></g>` };
      case 'udekki': return { back: a('armL', 'M-1 -90 Q6 -80 13 -84', [14, -84]), front: a('armR', 'M3 -90 Q16 -98 28 -92', [29, -92]) };
      case 'raban': return { back: a('armL', 'M-1 -90 Q10 -80 20 -80', [21, -80]), front: a('armR', 'M3 -90 Q18 -96 32 -88', [33, -88]) };
      default: return { back: '', front: a('armR', 'M3 -90 Q6 -78 7 -66', [7, -64]) + puff };
    }
  }

  function person(o) {
    const ar = arms(o);
    return ar.back + cloth(o) + torso(o) + head(o) + ar.front + (o.item ? ITEMS[o.item] : '');
  }

  /* Andare and Gamarala turn round to face us and laugh */
  function frontLaugh(o) {
    const skin = o.skin || SKIN, hairC = o.hat === 'whitehair' ? WHITE : HAIR, y = -108;
    const hem = o.long ? -5 : -24;
    let s = `<path d="M-6 -44 L-6 -4 M6 -44 L6 -4" stroke="${INK}" stroke-width="9.5" stroke-linecap="round"/><path d="M-6 -44 L-6 -4 M6 -44 L6 -4" stroke="${skin}" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="-8" cy="-2" rx="6" ry="3" fill="${skin}" ${sw}/><ellipse cx="8" cy="-2" rx="6" ry="3" fill="${skin}" ${sw}/>
      <path d="M-15 -62 L15 -62 L18 ${hem} L-18 ${hem}Z" fill="${WHITE}" ${sw}/>
      ${o.border ? `<path d="M-18 ${hem + 3} L18 ${hem + 3}" stroke="${o.border}" stroke-width="2.6"/>` : ''}
      <path d="M-13 -96 Q0 -100 13 -96 L12 -60 L-12 -60Z" fill="${o.top || WHITE}" ${sw}/>`;
    if (o.sash) s += `<path d="M-14 -67 L14 -67 L14 -60 L-14 -60Z" fill="${o.sash}" ${sw}/>`;
    // hands holding the tummy
    s += `<path d="M-12 -93 Q-21 -76 -6 -70 M12 -93 Q21 -76 6 -70" stroke="${o.sleeve || WHITE}" stroke-width="7" stroke-linecap="round" fill="none"/>
      <circle cx="-5" cy="-70" r="3.4" fill="${skin}" ${sw}/><circle cx="5" cy="-70" r="3.4" fill="${skin}" ${sw}/>`;
    // head, hair in a konde, laughing face
    s += `<circle cx="0" cy="${y - 18}" r="6.5" fill="${hairC}" ${sw}/>
      <circle cx="-12" cy="${y + 1}" r="3" fill="${skin}" ${sw}/><circle cx="12" cy="${y + 1}" r="3" fill="${skin}" ${sw}/>
      <circle cx="0" cy="${y}" r="12" fill="${skin}" ${sw}/>
      <path d="M-12 ${y - 2} Q-12 ${y - 14} 0 ${y - 14} Q12 ${y - 14} 12 ${y - 2} Q8 ${y - 10} 0 ${y - 10} Q-8 ${y - 10} -12 ${y - 2}Z" fill="${hairC}"/>
      <circle cx="-7.5" cy="${y + 3}" r="2.6" fill="#e9967a" opacity=".6"/><circle cx="7.5" cy="${y + 3}" r="2.6" fill="#e9967a" opacity=".6"/>
      <path d="M-7.5 ${y - 1} Q-4.5 ${y - 6} -1.5 ${y - 1} M1.5 ${y - 1} Q4.5 ${y - 6} 7.5 ${y - 1}" stroke="${INK}" stroke-width="1.9" fill="none" stroke-linecap="round"/>
      <path d="M-6.5 ${y + 3} Q0 ${y + 14} 6.5 ${y + 3}Z" fill="#7a1f12" ${sw}/><path d="M-3 ${y + 8} Q0 ${y + 11} 3 ${y + 8}" fill="#e57373"/>`;
    if (o.beard) s += `<path d="M-11 ${y + 3} Q-9 ${y + 22} 0 ${y + 24} Q9 ${y + 22} 11 ${y + 3} Q7 ${y + 13} 0 ${y + 14} Q-7 ${y + 13} -11 ${y + 3}Z" fill="${WHITE}" ${sw}/>`;
    if (o.mustache) s += `<path d="M-9 ${y + 2} Q-4 ${y - 1} 0 ${y + 2} Q4 ${y - 1} 9 ${y + 2} Q12 ${y + 5} 13 ${y + 1} Q9 ${y + 6} 0 ${y + 4} Q-9 ${y + 6} -13 ${y + 1} Q-12 ${y + 5} -9 ${y + 2}Z" fill="${o.mustache}"/>`;
    if (o.hat === 'kerchief') s += `<path d="M-13 ${y - 3} Q-14 ${y - 19} 0 ${y - 20} Q14 ${y - 19} 13 ${y - 3} Q0 ${y - 8} -13 ${y - 3}Z" fill="${RED}" ${sw}/><path d="M12 ${y - 9} L21 ${y - 5} L13 ${y - 3}Z" fill="${RED}" ${sw}/>`;
    // happy tears
    s += `<path d="M-10 ${y + 1} q-2 4 0 5 q2 -1 0 -5Z M10 ${y + 1} q2 4 0 5 q-2 -1 0 -5Z" fill="#7ec8f0"/>`;
    return s;
  }

  /* things held in the front hand (hand at about x=19) */
  const ITEMS = {
    spear: `<g class="spear"><path d="M19 -158 L19 2" stroke="${WOOD}" stroke-width="3"/><path d="M19 -176 L23.5 -158 L14.5 -158Z" fill="${SILVER}" ${sw}/>
      <path d="M20 -154 L36 -149 L20 -144Z" fill="${RED}" ${sw}/><circle cx="19" cy="-157" r="2.4" fill="${GOLD}"/></g>`,
    torch: `<g class="torch"><path d="M19 -72 L19 -152" stroke="${WOOD}" stroke-width="4"/><path d="M13 -152 L25 -152 L23 -144 L15 -144Z" fill="#555" ${sw}/>
      <g class="flame"><path d="M19 -184 C30 -166 30 -156 19 -150 C8 -156 8 -166 19 -184Z" fill="#ff9800"/><path d="M19 -170 C23 -162 23 -156 19 -153 C15 -156 15 -162 19 -170Z" fill="#fff3b0"/></g></g>`,
    flag: `<g class="flagpole"><path d="M19 -40 L19 -178" stroke="${WOOD}" stroke-width="3.2"/><circle cx="19" cy="-180" r="3" fill="${GOLD}" ${sw}/>
      <g class="flag"><path d="M20 -176 L54 -172 L48 -162 L54 -152 L20 -154Z" fill="${SAF}" ${sw}/><circle cx="34" cy="-164" r="5" fill="${WHITE}" ${sw}/><circle cx="34" cy="-164" r="2" fill="${RED}"/></g></g>`,
    sesath: `<g class="sesath"><path d="M19 -40 L19 -168" stroke="${WOOD}" stroke-width="3.2"/>
      <circle cx="19" cy="-180" r="17" fill="${GOLD}" ${sw}/>${[...Array(12)].map((_, i) => { const t = i / 12 * Math.PI * 2; return `<path d="M${19 + Math.cos(t) * 11} ${-180 + Math.sin(t) * 11} L${19 + Math.cos(t) * 16} ${-180 + Math.sin(t) * 16}" stroke="${RED}" stroke-width="2"/>`; }).join('')}
      <circle cx="19" cy="-180" r="7" fill="${WHITE}" ${sw}/><circle cx="19" cy="-180" r="3" fill="${RED}"/></g>`,
    kuda: `<g class="kuda"><path d="M19 -76 L19 -196" stroke="${WOOD}" stroke-width="3"/>
      <path d="M-16 -188 Q19 -214 54 -188 Q47 -183 40 -188 Q33 -183 26 -188 Q19 -183 12 -188 Q5 -183 -2 -188 Q-9 -183 -16 -188Z" fill="${WHITE}" ${sw}/>
      <path d="M-12 -193 Q19 -210 50 -193" stroke="${GOLD}" stroke-width="2.5" fill="none"/>
      ${[-14, -2, 12, 26, 40, 52].map(x => `<path d="M${x} -188 L${x} -180" stroke="${GOLD}" stroke-width="2"/><circle cx="${x}" cy="-179" r="1.8" fill="${RED}"/>`).join('')}
      <circle cx="19" cy="-205" r="3.5" fill="${GOLD}" ${sw}/></g>`,
    whip: `<g class="whip"><path d="M19 -113 L26 -128" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>
      <path class="rope" d="M26 -128 Q60 -170 92 -136 Q112 -110 84 -96" stroke="${WHITE}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`,
    geta: `<g class="drumheld"><path d="M2 -80 Q14 -84 30 -80 L30 -60 Q14 -56 2 -60Z" fill="${RED}" ${sw}/>
      <path d="M6 -80 L10 -60 L14 -81 L18 -59 L22 -81 L26 -60" stroke="${WHITE}" stroke-width="1.5" fill="none"/>
      <ellipse cx="2" cy="-70" rx="4" ry="10" fill="${WHITE}" ${sw}/><ellipse cx="30" cy="-70" rx="4" ry="10" fill="${WHITE}" ${sw}/></g>`,
    horanewa: `<g class="hornpipe"><path d="M15 -104 L44 -88" stroke="#6d3a1a" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M42 -92 L54 -80 L47 -77 L39 -87Z" fill="${GOLD}" ${sw}/><circle cx="24" cy="-99" r="1.3" fill="${GOLD}"/><circle cx="30" cy="-96" r="1.3" fill="${GOLD}"/><circle cx="36" cy="-93" r="1.3" fill="${GOLD}"/>
      <circle cx="15" cy="-104" r="2.6" fill="${GOLD}" ${sw}/></g>`,
    dawula: `<g class="drumheld"><path d="M2 -84 L40 -84 L40 -54 L2 -54Z" fill="${WOOD}" ${sw}/>
      <path d="M2 -77 L40 -77 M2 -61 L40 -61" stroke="${GOLD}" stroke-width="2.4"/><path d="M12 -84 L12 -54 M30 -84 L30 -54" stroke="#5d2e0c" stroke-width="1.6"/>
      <ellipse cx="2" cy="-69" rx="5" ry="15" fill="#f3e3c3" ${sw}/><ellipse cx="40" cy="-69" rx="5" ry="15" fill="#f3e3c3" ${sw}/>
      <path d="M2 -84 Q-2 -94 4 -97" stroke="${RED}" stroke-width="2" fill="none"/></g>`,
    thammettama: `<g class="drumheld"><path d="M-3 -95 Q14 -80 30 -64" stroke="${RED}" stroke-width="3" fill="none"/><path d="M-3 -95 Q14 -80 30 -64" stroke="${GOLD}" stroke-width="1" fill="none" stroke-dasharray="2 3"/>
      <path d="M10 -66 Q10 -50 20 -50 Q29 -50 29 -66Z" fill="#6d3a1a" ${sw}/><path d="M29 -66 Q29 -50 39 -50 Q48 -50 48 -66Z" fill="#6d3a1a" ${sw}/>
      <path d="M12 -58 L27 -58 M31 -58 L46 -58" stroke="${GOLD}" stroke-width="2"/>
      <ellipse cx="19.5" cy="-66" rx="9.5" ry="3" fill="#f3e3c3" ${sw}/><ellipse cx="38.5" cy="-66" rx="9.5" ry="3" fill="#f3e3c3" ${sw}/></g>`,
    udekki: `<g class="drumheld"><path d="M10 -96 L24 -96 L19 -86 L24 -74 L10 -74 L15 -86Z" fill="${RED}" ${sw}/>
      <ellipse cx="17" cy="-96" rx="7" ry="2.4" fill="#f3e3c3" ${sw}/><path d="M11 -95 L23 -75 M23 -95 L11 -75" stroke="${WHITE}" stroke-width="1"/>
      <path d="M17 -74 Q20 -66 16 -60" stroke="${GOLD}" stroke-width="1.6" fill="none"/></g>`,
    raban: `<g class="drumheld"><ellipse cx="26" cy="-74" rx="20" ry="27" fill="#f6e7c1" stroke="#6d3a1a" stroke-width="5"/><ellipse cx="26" cy="-74" rx="20" ry="27" fill="none" ${sw}/>
      ${[...Array(10)].map((_, i) => { const t = i / 10 * Math.PI * 2; return `<circle cx="${26 + Math.cos(t) * 13}" cy="${-74 + Math.sin(t) * 18}" r="1.8" fill="${RED}"/>`; }).join('')}
      <ellipse cx="26" cy="-74" rx="6" ry="8" fill="${RED}"/><ellipse cx="26" cy="-74" rx="3" ry="4" fill="${GOLD}"/></g>`,
    stick: `<path d="M15 -64 L22 2" stroke="${WOOD}" stroke-width="3.4" stroke-linecap="round"/><path d="M15 -64 Q19 -70 23 -65" stroke="${WOOD}" stroke-width="3.4" fill="none"/>`,
    blackkuda: `<g class="kuda"><path d="M8 -100 L8 -175" stroke="${INK}" stroke-width="2.4"/>
      <path d="M-26 -168 Q8 -200 42 -168 Q34 -173 25 -168 Q16 -173 8 -168 Q0 -173 -9 -168 Q-17 -173 -26 -168Z" fill="#2b2b2b" ${sw}/></g>`
  };

  /* a back-and-forth walker gets a fixed-width box so turning round stays in place */
  const pad = `<rect x="-60" y="-200" width="120" height="200" fill="none"/>`;

  function bubble(text, x, y, w) {
    w = w || 104;
    return `<g transform="translate(${x} ${y})"><g class="bubble"><rect x="${-w / 2}" y="-36" width="${w}" height="38" rx="16" fill="${WHITE}" ${sw}/>
      <path d="M-7 1 L0 12 L7 1" fill="${WHITE}" ${sw}/><path d="M-6 0 L6 0" stroke="${WHITE}" stroke-width="3"/>
      <text x="0" y="-10" text-anchor="middle" font-size="20" font-weight="800" fill="${INK}">${text}</text></g></g>`;
  }

  function actor(act, inner, extra, attrs) {
    // an invisible, finger-sized tap area around each person (elephants have their own)
    const hit = act && act !== 'elephant' && act !== 'nilame' ? `<rect class="tap" x="-30" y="-170" width="80" height="172" fill="transparent"/>` : '';
    return `<g class="actor ${extra || ''}" ${act ? `data-act="${act}"` : ''} ${attrs || ''}><g class="bobber">${hit}${inner}</g></g>`;
  }
  const faceLeft = inner => `<g transform="scale(-1 1)">${inner}</g>`;

  /* ================= the perahera elephant, in its decorated costume ================= */
  function elephant(canopy) {
    const C = '#efe7da', C2 = '#e2d6c2';
    const lights = [60, 78, 96, 114, 132, 150, 168].map((x, i) => `<circle class="elight" style="animation-delay:${-i * 0.15}s" cx="${x}" cy="128" r="3.2" fill="#fff59d"/>`).join('');
    let s = `<g class="ele-walk"><rect class="tap" x="10" y="20" width="230" height="150" fill="transparent"/>
      <path d="M34 84 q-16 12 -12 34" stroke="${C2}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g class="leg l1"><rect x="52" y="104" width="24" height="56" rx="9" fill="${C2}" ${sw}/><path d="M52 146 L76 146" stroke="${GOLD}" stroke-width="3"/></g>
      <g class="leg l3"><rect x="132" y="104" width="24" height="56" rx="9" fill="${C2}" ${sw}/><path d="M132 146 L156 146" stroke="${GOLD}" stroke-width="3"/></g>
      <ellipse cx="110" cy="90" rx="80" ry="48" fill="${C}" ${sw}/>
      <g class="leg l2"><rect x="80" y="108" width="25" height="56" rx="9" fill="${C}" ${sw}/><path d="M80 150 L105 150" stroke="${GOLD}" stroke-width="3"/></g>
      <g class="leg l4"><rect x="160" y="106" width="25" height="56" rx="9" fill="${C}" ${sw}/><path d="M160 148 L185 148" stroke="${GOLD}" stroke-width="3"/></g>
      <path d="M42 64 Q110 34 180 64 L184 126 Q110 142 38 126Z" fill="${GOLD}" stroke="${RED}" stroke-width="4"/>
      <path d="M50 72 Q110 48 172 72 L174 118 Q110 130 48 118Z" fill="none" stroke="${RED}" stroke-width="1.6" stroke-dasharray="3 4"/>
      ${[70, 100, 130, 160].map(x => `<circle cx="${x}" cy="100" r="5" fill="${RED}"/><circle cx="${x}" cy="100" r="2" fill="${WHITE}"/>`).join('')}
      <circle cx="112" cy="88" r="14" fill="${WHITE}" ${sw}/>${[...Array(8)].map((_, i) => `<ellipse cx="112" cy="80" rx="3" ry="6" fill="${PINK}" transform="rotate(${i * 45} 112 88)"/>`).join('')}<circle cx="112" cy="88" r="3.5" fill="${GOLD}"/>
      ${lights}
      <circle cx="186" cy="70" r="36" fill="${C}" ${sw}/>
      <ellipse cx="166" cy="76" rx="16" ry="26" fill="${C2}" ${sw}/><path d="M156 62 Q166 76 158 92" stroke="${GOLD}" stroke-width="2" fill="none"/>
      <path d="M170 36 Q204 30 218 56 L210 96 Q192 88 178 90Z" fill="${GOLD}" stroke="${RED}" stroke-width="3"/>
      ${[[186, 46], [198, 54], [206, 68], [190, 64], [202, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${RED}"/>`).join('')}
      <path class="trunk" d="M210 84 Q224 112 216 138 Q212 150 222 150" stroke="${C}" stroke-width="14" fill="none" stroke-linecap="round"/>
      <path d="M213 100 L221 101 M215 114 L222 116 M214 128 L220 131" stroke="${GOLD}" stroke-width="2.5"/>
      <path d="M202 98 Q216 108 228 103" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M194 70 Q198 66 202 70 Q198 72 194 70Z" fill="#fff" stroke="${INK}" stroke-width="1"/><circle cx="198.5" cy="69.6" r="1.6" fill="${INK}"/>`;
    if (canopy) s += `<g class="canopy"><path d="M82 52 L82 8 M142 52 L142 8" stroke="${GOLD}" stroke-width="5"/>
      <path d="M76 56 L148 56 L148 46 L76 46Z" fill="${RED}" ${sw}/>
      <path d="M70 10 Q112 -26 154 10Z" fill="${GOLD}" ${sw}/><path d="M78 6 Q112 -18 146 6" stroke="${RED}" stroke-width="2" fill="none"/>
      <path d="M112 -16 L112 -30" stroke="${GOLD}" stroke-width="3"/><circle cx="112" cy="-32" r="4" fill="${GOLD}" ${sw}/>
      ${[86, 100, 112, 124, 138].map(x => `<path d="M${x} 10 L${x} 16" stroke="${GOLD}" stroke-width="1.6"/><circle cx="${x}" cy="17" r="1.8" fill="${RED}"/>`).join('')}</g>`;
    return s + '</g>';
  }

  /* ---------------- buildings ---------------- */
  function kandyRoof(x1, x2, y, h, color) {
    // a Kandyan tiled roof with gently upturned ends
    const lip = 10;
    let tiles = '';
    for (let yy = y + 6; yy < y + h; yy += 6) tiles += `<path d="M${x1 + (yy - y) * 0.6} ${yy} L${x2 - (yy - y) * 0.6} ${yy}" stroke="#6b2a10" stroke-width="1"/>`;
    return `<path d="M${x1 - lip} ${y + h + 4} Q${x1} ${y + h} ${x1 + 8} ${y + h - 2} L${x1 + h * 0.9} ${y} L${x2 - h * 0.9} ${y} L${x2 - 8} ${y + h - 2} Q${x2} ${y + h} ${x2 + lip} ${y + h + 4} Z" fill="${color || TILE}" ${sw}/>${tiles}`;
  }

  function maligawa() {
    let s = '';
    // moat and the wave wall (diya reli / walakulu bamma)
    s += `<rect x="0" y="452" width="340" height="18" fill="#4f8fbf"/>`;
    for (let x = 6; x < 340; x += 22) s += `<path d="M${x} 461 q5 -4 10 0 t10 0" stroke="#cfe8f7" stroke-width="1.5" fill="none"/>`;
    s += `<rect x="0" y="424" width="340" height="28" fill="${WHITE}" ${sw}/>`;
    let waves = 'M0 424';
    for (let x = 0; x < 340; x += 20) waves += ` q10 -14 20 0`;
    s += `<path d="${waves} L340 430 L0 430Z" fill="${WHITE}" ${sw}/>`;
    for (let x = 14; x < 340; x += 20) s += `<path d="M${x} 436 l5 8 l-10 0Z" fill="#c9bca2"/>`;
    // main hall
    s += `<rect x="60" y="306" width="250" height="118" fill="${WHITE}" ${sw}/>`;
    for (let x = 80; x < 300; x += 38) if (x < 160 || x > 205) s += `<path d="M${x} 400 L${x} 340 Q${x + 9} 326 ${x + 18} 340 L${x + 18} 400Z" fill="#5b3a29" ${sw}/>`;
    s += `<path d="M165 424 L165 352 Q185 330 205 352 L205 424Z" fill="#3a2418" stroke="${GOLD}" stroke-width="3"/>`;
    s += `<rect x="150" y="414" width="70" height="10" fill="#e8dcc3" ${sw}/>`;
    s += kandyRoof(54, 316, 276, 30);
    // upper storey + roof
    s += `<rect x="110" y="250" width="150" height="28" fill="${WHITE}" ${sw}/>`;
    for (let x = 122; x < 250; x += 26) s += `<rect x="${x}" y="256" width="12" height="16" fill="#5b3a29"/>`;
    s += kandyRoof(104, 266, 226, 26);
    // golden canopy over the relic chamber
    s += `<path d="M168 226 L176 204 L194 204 L202 226Z" fill="${GOLD}" ${sw}/><path d="M185 204 L185 190" stroke="${GOLD}" stroke-width="3"/><circle cx="185" cy="188" r="4" fill="${GOLD}" ${sw}/>`;
    // the octagon (pattirippuwa)
    s += `<path d="M8 424 L8 312 L24 300 L72 300 L88 312 L88 424Z" fill="${WHITE}" ${sw}/>
      <path d="M24 300 L24 424 M72 300 L72 424" stroke="#d8cdb6" stroke-width="1.4"/>`;
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      const x = 14 + c * 26, y = 330 + r * 44;
      s += `<path d="M${x} ${y + 28} L${x} ${y + 8} Q${x + 8} ${y - 4} ${x + 16} ${y + 8} L${x + 16} ${y + 28}Z" fill="#5b3a29" ${sw}/>`;
    }
    s += `<path d="M0 304 L48 262 L96 304Z" fill="${TILE}" ${sw}/><path d="M48 262 L48 248" stroke="${GOLD}" stroke-width="3"/><circle cx="48" cy="246" r="4" fill="${GOLD}" ${sw}/>`;
    // flags
    s += `<path d="M300 306 L300 256" stroke="${WOOD}" stroke-width="2.5"/><path d="M300 258 L326 264 L300 272Z" fill="${GOLD}" ${sw}/>`;
    return s;
  }

  function dagaba() {
    let s = '';
    const cx = 830;
    // bo tree behind
    s += `<path d="M952 430 L948 330 Q944 300 930 290 M948 340 Q962 310 980 300" stroke="#6d4c33" stroke-width="12" fill="none" stroke-linecap="round"/>
      <ellipse cx="950" cy="290" rx="62" ry="58" fill="#2e7d32" ${sw}/><ellipse cx="920" cy="270" rx="32" ry="26" fill="#43a047"/><ellipse cx="975" cy="300" rx="28" ry="22" fill="#388e3c"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${905 + (i * 13) % 90} ${250 + (i * 23) % 80} q5 -7 10 0 q-5 7 -10 0Z" fill="#66bb6a"/>`;
    s += `<rect x="900" y="410" width="94" height="22" fill="${WHITE}" ${sw}/>`;
    // flags string (pas pata)
    const fc = ['#1e5bb8', '#f7c600', '#d32f2f', '#ffffff', '#ff8c00'];
    s += `<path d="M${cx} 214 Q890 250 940 252" stroke="${INK}" stroke-width="1" fill="none"/><path d="M${cx} 214 Q770 250 700 300" stroke="${INK}" stroke-width="1" fill="none"/>`;
    for (let i = 0; i < 7; i++) { const t = (i + 1) / 8; const x = cx + (940 - cx) * t, y = 214 + 38 * Math.sin(t * Math.PI / 1.4); s += `<path d="M${x} ${y} l7 0 l-3.5 10Z" fill="${fc[i % 5]}" ${sw}/>`; }
    for (let i = 0; i < 9; i++) { const t = (i + 1) / 10; const x = cx + (700 - cx) * t, y = 214 + 86 * t - 20 * Math.sin(t * Math.PI); s += `<path d="M${x} ${y} l7 0 l-3.5 10Z" fill="${fc[i % 5]}" ${sw}/>`; }
    // sand yard
    s += `<ellipse cx="${cx}" cy="458" rx="150" ry="16" fill="#f3ead6"/>`;
    // three base rings (pesa walalu)
    s += `<rect x="${cx - 100}" y="438" width="200" height="16" rx="3" fill="${WHITE}" ${sw}/>
      <rect x="${cx - 88}" y="424" width="176" height="16" rx="3" fill="${WHITE}" ${sw}/>
      <rect x="${cx - 76}" y="410" width="152" height="16" rx="3" fill="${WHITE}" ${sw}/>`;
    // dome (bell shape)
    s += `<path d="M${cx - 74} 412 Q${cx - 78} 312 ${cx} 302 Q${cx + 78} 312 ${cx + 74} 412Z" fill="${WHITE}" ${sw}/>
      <path d="M${cx - 50} 400 Q${cx - 52} 330 ${cx - 20} 316" stroke="#e6dcc7" stroke-width="6" fill="none"/>`;
    // square chamber + spire
    s += `<rect x="${cx - 18}" y="284" width="36" height="20" fill="${WHITE}" ${sw}/>
      <path d="M${cx - 14} 284 L${cx} 214 L${cx + 14} 284Z" fill="${GOLD}" ${sw}/>`;
    for (let y = 278; y > 228; y -= 9) s += `<path d="M${cx - (y - 214) * 0.2} ${y} L${cx + (y - 214) * 0.2} ${y}" stroke="#b8860b" stroke-width="1.6"/>`;
    s += `<circle cx="${cx}" cy="210" r="5" fill="${GOLD}" ${sw}/>`;
    // bell tower (ganta kanuwa)
    s += `<g class="bellhouse"><path d="M684 452 L684 372 M726 452 L726 372" stroke="${WOOD}" stroke-width="6"/>
      ${kandyRoof(678, 732, 352, 22)}
      <g class="bell"><path d="M705 374 L705 384" stroke="${INK}" stroke-width="2"/><path d="M693 410 Q693 384 705 384 Q717 384 717 410Z" fill="${GOLD}" ${sw}/><circle cx="705" cy="412" r="3" fill="#b8860b"/></g></g>`;
    return s;
  }

  /* ---------------- drums ---------------- */
  const DRUMS = {
    geta: `<path d="M-42 -20 Q0 -34 42 -20 L42 20 Q0 34 -42 20Z" fill="${RED}" ${sw}/>
      <path d="M-34 -24 L-24 26 L-14 -28 L-4 28 L6 -28 L16 28 L26 -26 L34 24" stroke="${WHITE}" stroke-width="2" fill="none"/>
      <path d="M-42 0 L42 0" stroke="${INK}" stroke-width="5"/><path d="M-42 0 L42 0" stroke="${GOLD}" stroke-width="2"/>
      <ellipse cx="-42" cy="0" rx="8" ry="21" fill="${WHITE}" ${sw}/><ellipse cx="42" cy="0" rx="8" ry="21" fill="${WHITE}" ${sw}/>`,
    dawula: `<rect x="-36" y="-30" width="72" height="60" fill="${WOOD}" ${sw}/>
      <path d="M-36 -18 L36 -18 M-36 18 L36 18" stroke="${GOLD}" stroke-width="3"/>
      <path d="M-30 -30 L-30 30 M-10 -30 L-10 30 M10 -30 L10 30 M30 -30 L30 30" stroke="#5d2e0c" stroke-width="2"/>
      <ellipse cx="-36" cy="0" rx="9" ry="30" fill="#f3e3c3" ${sw}/><ellipse cx="36" cy="0" rx="9" ry="30" fill="#f3e3c3" ${sw}/>
      <path class="dstick" d="M40 -40 Q58 -62 70 -48" stroke="${WOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    thammettama: `<path d="M-46 -10 Q-46 24 -22 24 Q2 24 2 -10Z" fill="#6d3a1a" ${sw}/><path d="M-2 -10 Q-2 24 22 24 Q46 24 46 -10Z" fill="#6d3a1a" ${sw}/>
      <ellipse cx="-22" cy="-10" rx="24" ry="7" fill="#f3e3c3" ${sw}/><ellipse cx="22" cy="-10" rx="24" ry="7" fill="#f3e3c3" ${sw}/>
      <path d="M-40 6 L-4 6 M4 6 L40 6" stroke="${GOLD}" stroke-width="2.5"/>
      <g class="tsticks"><path d="M-30 -48 L-14 -16" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/><path d="M30 -48 L14 -16" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/></g>`,
    raban: `<ellipse cx="0" cy="0" rx="46" ry="42" fill="#f6e7c1" stroke="#6d3a1a" stroke-width="8"/>
      <ellipse cx="0" cy="0" rx="46" ry="42" fill="none" ${sw}/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i / 12 * Math.PI * 2; return `<circle cx="${Math.cos(a) * 32}" cy="${Math.sin(a) * 29}" r="3" fill="${RED}"/>`; }).join('')}
      <circle cx="0" cy="0" r="16" fill="${RED}"/><circle cx="0" cy="0" r="9" fill="${GOLD}"/>`
  };
  const DRUM_NAMES = { geta: 'Geta bera', dawula: 'Dawula', thammettama: 'Thammettama', raban: 'Raban' };

  /* a temple-painting flower */
  function flower(cx, cy, r, petal, mid) {
    let s = `<g class="mflower" style="transform-origin:${cx}px ${cy}px">`;
    for (let i = 0; i < 8; i++) s += `<ellipse cx="${cx}" cy="${cy - r * 0.55}" rx="${r * 0.28}" ry="${r * 0.5}" fill="${petal}" stroke="${INK}" stroke-width=".8" transform="rotate(${i * 45} ${cx} ${cy})"/>`;
    return s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.3}" fill="${mid}" stroke="${INK}" stroke-width=".8"/></g>`;
  }

  /* ---------------- the whole scene ---------------- */
  function build() {
    const W = 1000, H = 960;
    let s = `<svg class="scene" viewBox="0 0 ${W} ${H}" role="img" aria-label="Perahera village">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1414"/><stop offset="1" stop-color="#7d2320"/></linearGradient>
        <linearGradient id="earth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ecd6"/><stop offset="1" stop-color="#ead8b2"/></linearGradient>
        <radialGradient id="glow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="${W}" height="216" fill="url(#sky)"/>
      <rect y="214" width="${W}" height="${H - 214}" fill="url(#earth)"/>`;
    // painted flowers in the maroon sky, and the full moon (Esala poya)
    const fl = [[60, 40, 16], [190, 90, 12], [330, 30, 14], [420, 110, 10], [640, 40, 15], [760, 100, 12], [900, 36, 16], [960, 130, 10], [110, 140, 10], [560, 140, 9]];
    fl.forEach(([x, y, r], i) => { s += flower(x, y, r, i % 2 ? '#f6d9dc' : WHITE, i % 3 ? GOLD : RED); });
    s += `<g class="moon" data-act="moon"><circle cx="520" cy="62" r="56" fill="url(#glow)"/><circle cx="520" cy="62" r="30" fill="#fff2c4" ${sw}/>
      <circle cx="520" cy="62" r="22" fill="none" stroke="${GOLD}" stroke-width="2"/>${[...Array(16)].map((_, i) => { const t = i / 16 * Math.PI * 2; return `<circle cx="${520 + Math.cos(t) * 26}" cy="${62 + Math.sin(t) * 26}" r="1.6" fill="${GOLD}"/>`; }).join('')}</g>`;
    // the perahera road
    s += `<rect y="196" width="${W}" height="26" fill="#cfa36a"/><path d="M0 196 L1000 196" stroke="#8b5a2b" stroke-width="2"/>`;
    for (let x = 10; x < 1000; x += 60) s += `<circle cx="${x}" cy="212" r="2" fill="#a77c45"/>`;

    // ---- top: the perahera, walking right-to-left ----
    const P = [];
    let x = 0;
    const add = (inner, w) => { P.push(`<g transform="translate(${x} 0)">${inner}</g>`); x += w; };
    const man = extra => Object.assign({ hat: 'headcloth', top: WHITE, sleeve: WHITE, sash: RED, border: RED, mustache: HAIR }, extra);
    add(actor('whip', faceLeft(person(man({ pose: 'whip', item: 'whip', top: SKIN, sleeve: SKIN }))), 'walking'), 120);
    add(actor('torch', faceLeft(person({ hat: 'konde', sash: RED, border: RED, pose: 'hold', item: 'torch', mustache: HAIR })), 'walking'), 62);
    add(actor('torch', faceLeft(person({ hat: 'konde', sash: RED, border: RED, pose: 'hold', item: 'torch', mustache: HAIR })), 'walking'), 76);
    add(actor('flag', faceLeft(person(man({ pose: 'hold', item: 'flag' }))), 'walking'), 76);
    add(actor('flag', faceLeft(person(man({ pose: 'hold', item: 'sesath' }))), 'walking'), 76);
    add(actor('drummer', faceLeft(person(man({ pose: 'drum', item: 'geta', stripes: true, cloth: WHITE }))), 'walking drumming'), 70);
    add(actor('drummer', faceLeft(person(man({ pose: 'drum', item: 'geta' }))), 'walking drumming'), 84);
    add(actor('dancer', faceLeft(person({ kind: 'dancer', hat: 'thattuwa', pose: 'up', mustache: HAIR })), 'dancing'), 74);
    add(actor('dancer', faceLeft(person({ kind: 'dancer', hat: 'thattuwa', pose: 'up', mustache: HAIR })), 'dancing d2'), 92);
    add(actor('', `<g transform="translate(-112 -164) scale(-1 1) translate(-240 0)">${elephant(true)}</g>`, 'ele'), 150);
    add(actor('flag', faceLeft(person(man({ pose: 'hold', item: 'kuda' }))), 'walking'), 80);
    add(actor('torch', faceLeft(person({ hat: 'konde', sash: RED, border: RED, pose: 'hold', item: 'torch', mustache: HAIR })), 'walking'), 62);
    add(actor('torch', faceLeft(person({ hat: 'konde', sash: RED, border: RED, pose: 'hold', item: 'torch', mustache: HAIR })), 'walking'), 76);
    add(actor('dancer', faceLeft(person({ kind: 'dancer', hat: 'thattuwa', pose: 'up', mustache: HAIR })), 'dancing'), 92);
    add(actor('', `<g transform="translate(-112 -164) scale(-1 1) translate(-240 0)">${elephant(false)}</g>`, 'ele'), 200);
    s += `<g transform="translate(0 212) scale(.8)"><g class="lane lane-left">${P.join('')}</g></g>`;

    // ---- palace (left) and temple (right) ----
    s += `<g class="maligawa">${maligawa()}</g>`;
    s += `<g class="pansala" data-act="bell">${dagaba()}</g>`;

    // a line of nilames walking, like a temple painting
    const nilame = (jacket, pose) => person({ kind: 'nilame', hat: 'nilamehat', top: jacket, sleeve: WHITE, pose: pose || 'down', mustache: HAIR });
    let line = '';
    ['#7f1914', '#1f3f73', '#2e6b3a'].forEach((j, i) => { line += `<g transform="translate(${i * 62} 0)">${actor('nilame', nilame(j), 'walking slow')}</g>`; });
    s += `<g transform="translate(24 640) scale(.72)"><g class="pace" style="--d:24s;--w:190px"><g class="flip"><rect x="-60" y="-200" width="244" height="200" fill="none"/>${line}</g></g></g>`;

    // two nilames greeting each other with "ayubowan" at the palace door
    s += `<g transform="translate(0 516)">${actor('nilame',
      `<g transform="translate(150 0) scale(.95)">${nilame(DRED, 'pray')}</g>
       <g transform="translate(238 0) scale(-.95 .95)">${nilame('#1f3f73', 'pray')}</g>`, 'greeter')}</g>`;

    // the monk on walking meditation (sakman)
    s += `<g transform="translate(720 560) scale(.88)"><g class="pace" style="--d:34s;--w:200px"><g class="flip">${pad}${actor('', person({ kind: 'monk', hat: 'bald', pose: 'clasp', calm: true, earring: false }), 'serene')}</g></g></g>`;

    // ---- the box in the middle, with two guards pacing ----
    const box = (g.Folk && Folk.SVG.pettiya()) || '';
    s += `<g class="sbox" data-act="box"><circle class="boxglow" cx="500" cy="420" r="118" fill="url(#glow)"/>
      ${box.replace('<svg class="pettiya"', '<svg class="pettiya" x="400" y="320" width="200" height="175"')}
</g>`;
    const guard = () => person({ hat: 'konde', sash: RED, border: RED, pose: 'hold', item: 'spear', mustache: HAIR });
    s += `<g transform="translate(366 532) scale(.95)"><g class="pace" style="--d:9s;--w:-36px"><g class="flip left">${pad}${actor('guard', guard(), 'walking')}</g></g></g>`;
    s += `<g transform="translate(634 532) scale(.95)"><g class="pace" style="--d:9s;--w:36px"><g class="flip">${pad}${actor('guard', guard(), 'walking')}</g></g></g>`;

    // ---- a hewisi band: horanewa, geta bera, dawula, thammettama, udekki and raban ----
    const player = (kind, x, opts, left) => {
      const fig = person(Object.assign({ hat: 'headcloth', top: WHITE, sleeve: WHITE, sash: RED, border: RED, mustache: HAIR }, opts));
      return `<g transform="translate(${x} 788) scale(${left ? -0.9 : 0.9} .9)">${actor('drum', fig, kind === 'horanewa' ? 'blowing' : 'drumming', `data-drum="${kind}"`)}</g>`;
    };
    s += player('horanewa', 70, { pose: 'horn', item: 'horanewa' });
    s += player('geta', 210, { pose: 'drum', item: 'geta', stripes: true });
    s += player('dawula', 350, { pose: 'dawula', item: 'dawula' });
    s += player('thammettama', 670, { pose: 'sticks', item: 'thammettama' }, true);
    s += player('udekki', 800, { pose: 'udekki', item: 'udekki', hat: 'konde', top: SKIN, sleeve: SKIN }, true);
    s += player('raban', 935, { pose: 'raban', item: 'raban' }, true);

    // ---- bottom lane: guards and an elephant walking left-to-right ----
    const B = [];
    x = 0;
    const addB = (inner, w) => { B.push(`<g transform="translate(${x} 0)">${inner}</g>`); x += w; };
    for (let i = 0; i < 3; i++) addB(actor('guard', guard(), 'walking'), 62);
    x += 30;
    addB(actor('elephant', `<g transform="translate(-120 -164)">${elephant(false)}</g>`, 'ele'), 260);
    s += `<g transform="translate(0 950) scale(.9)"><g class="lane lane-right">${B.join('')}</g></g>`;

    // ---- Andare and Gamarala stroll about; touch them and they stop, turn to you and laugh ----
    const andare = { hat: 'kerchief', top: WHITE, sleeve: WHITE, sash: RED, border: GOLD, mustache: HAIR };
    const gamarala = { hat: 'whitehair', top: WHITE, sleeve: SKIN, banian: true, long: true, beard: true, mustache: WHITE };
    s += `<g transform="translate(130 950) scale(.92)"><g class="pace" style="--d:22s;--w:300px"><g class="flip">${pad}${actor('andare',
      `<g class="side">${person(andare)}</g><g class="front">${frontLaugh(andare)}</g>`, 'walking')}</g></g></g>`;
    s += `<g transform="translate(870 950) scale(.92)"><g class="pace" style="--d:28s;--w:-300px"><g class="flip left">${pad}${actor('gamarala',
      `<g class="side">${person(Object.assign({ pose: 'stick', item: 'stick' }, gamarala))}${ITEMS.blackkuda}</g><g class="front">${frontLaugh(gamarala)}</g>`, 'walking slow')}</g></g></g>`;

    s += `</svg>`;
    return s;
  }

  /* ---------------- touch reactions ---------------- */
  function play(el, cls, ms) {
    if (!el) return;
    el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls);
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove(cls), ms);
  }

  function mount(container, opts) {
    container.innerHTML = build();   // all of it is our own drawing code, no outside text
    const svg = container.querySelector('svg.scene');
    const S = g.Folk ? Folk.Sound : null;
    svg.addEventListener('click', e => {
      const t = e.target.closest('[data-act]');
      if (!t || !svg.contains(t)) return;
      if (S) S.unlock();
      switch (t.dataset.act) {
        case 'drum': S && S.drum(t.dataset.drum); play(t, 'hit', 1400); break;
        case 'bell': S && S.templeBell(); play(svg.querySelector('.bell'), 'ring', 2600); break;
        case 'guard': play(t, 'salute', 1800); S && S.dum(); break;
        case 'nilame': play(t, 'bow', 2200); S && S.star(); break;
        case 'andare': case 'gamarala': {
          const pace = t.closest('.pace'), flip = t.closest('.flip');
          [pace, flip].forEach(x => { if (x) x.style.animationPlayState = 'paused'; });
          play(t, 'laughing', 2600);
          clearTimeout(t._r); t._r = setTimeout(() => [pace, flip].forEach(x => { if (x) x.style.animationPlayState = ''; }), 2600);
          break;
        }
        case 'elephant': S && S.trumpet(); play(t, 'lift', 1200); break;
        case 'dancer': play(t, 'spin', 1000); S && S.drum('thammettama'); break;
        case 'drummer': play(t, 'hit', 700); S && S.drum('geta'); break;
        case 'torch': play(t, 'flare', 900); break;
        case 'flag': play(t, 'wave', 1200); S && S.star(); break;
        case 'whip': play(t, 'crack', 600); S && S.whip(); break;
        case 'moon': play(svg, 'sparkle', 2500); S && S.star(); break;
        case 'box': opts && opts.onBox && opts.onBox(); play(t, 'knock', 500); break;
      }
    });
    const greeter = svg.querySelector('.greeter');
    setTimeout(() => play(greeter, 'bow', 2200), 1500);
    setInterval(() => { if (document.visibilityState === 'visible') play(greeter, 'bow', 2200); }, 14000);
    return { svg, setNewBox(on) { svg.classList.toggle('has-box', !!on); } };
  }

  g.Scene = { mount };
})(window);
