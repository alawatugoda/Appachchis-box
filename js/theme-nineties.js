/* Appachchi's Box — 90s-style imagination activities.
   The scene uses only original SVG drawings and the shared Web Audio sounds. */
(function (g) {
  'use strict';
  if (!g.Scene) return;
  const { INK, GOLD, sw, actor, layout, sceneFall, rain, revealTitle } = Scene.kit;
  const PURPLE = '#563fa4', PINK = '#f35f9a', CYAN = '#31c5d4', YELLOW = '#ffd84a', CREAM = '#fff7dc';

  function activityIcon(name) {
    const common = `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`;
    const icons = {
      fort: `<path d="M-54 26 L-26 -38 L14 -38 L52 26Z" fill="${PINK}" ${common}/><path d="M-26 -38 L-6 -62 L14 -38Z" fill="${YELLOW}" ${common}/><path d="M-12 26 L-12 -2 Q0 -18 12 -2 L12 26Z" fill="${CREAM}" ${common}/><path d="M-54 26 L54 26" stroke="${CYAN}" stroke-width="8"/>`,
      decoder: `<circle r="50" fill="${YELLOW}" ${common}/><circle r="34" fill="${CREAM}" ${common}/><circle r="13" fill="${PINK}" ${common}/><path d="M0 -50 L0 -34 M50 0 L34 0 M0 50 L0 34 M-50 0 L-34 0" stroke="${PURPLE}" stroke-width="7"/>`,
      treasure: `<path d="M-48 -15 L44 -15 L52 35 L-52 35Z" fill="${YELLOW}" ${common}/><path d="M-48 -15 Q-44 -46 0 -46 Q44 -46 48 -15Z" fill="${PINK}" ${common}/><rect x="-12" y="-5" width="24" height="24" rx="4" fill="${CYAN}" ${common}/><circle cy="7" r="4" fill="${CREAM}"/>`,
      craft: `<path d="M-58 16 L56 -36 L24 52 L5 16Z" fill="${CREAM}" ${common}/><path d="M5 16 L56 -36 L24 52Z" fill="${CYAN}" ${common}/><path d="M-58 16 L5 16 L24 52" fill="none" stroke="${PINK}" stroke-width="5"/>`,
      guess: `<ellipse cy="15" rx="58" ry="28" fill="${CREAM}" ${common}/><path d="M-34 -10 Q0 -54 34 -10" fill="${PINK}" ${common}/><circle cx="-18" cy="11" r="5" fill="${PURPLE}"/><circle cx="18" cy="11" r="5" fill="${PURPLE}"/><path d="M-15 25 Q0 36 15 25" fill="none" stroke="${PURPLE}" stroke-width="4"/>`,
      postcards: `<rect x="-58" y="-40" width="116" height="80" rx="6" fill="${CREAM}" ${common}/><path d="M-58 0 L58 0" stroke="${PINK}" stroke-width="4"/><rect x="18" y="-28" width="28" height="24" fill="${CYAN}" ${common}/><path d="M-42 -18 L-8 -18 M-42 -4 L-8 -4 M-42 12 L-8 12" stroke="${PURPLE}" stroke-width="4"/>`,
      perahera: `<path d="M-52 24 Q-42 -28 8 -30 Q42 -28 52 24Z" fill="${CYAN}" ${common}/><path d="M-42 16 L-62 42 M42 16 L62 42" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M-48 -22 Q-54 -58 -24 -58" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-24 -58 L22 -58 L8 -36 L-24 -36Z" fill="${PINK}" ${common}/><circle cx="26" cy="-10" r="5" fill="${INK}"/>`,
      story: `<path d="M-58 -34 Q-24 -46 0 -25 L0 42 Q-28 20 -58 30Z" fill="${CREAM}" ${common}/><path d="M58 -34 Q24 -46 0 -25 L0 42 Q28 20 58 30Z" fill="${CREAM}" ${common}/><path d="M0 -25 L0 42" stroke="${PINK}" stroke-width="4"/><path d="M-48 -20 Q-28 -26 -10 -15 M48 -20 Q28 -26 10 -15" stroke="${PURPLE}" stroke-width="3" fill="none"/>`,
      cooking: `<path d="M-48 -10 L44 -10 L34 42 L-34 42Z" fill="${PINK}" ${common}/><path d="M-55 -10 L51 -10" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M-20 -12 Q-32 -38 -12 -58 M8 -12 Q-4 -38 16 -58 M34 -12 Q22 -38 42 -58" fill="none" stroke="${CYAN}" stroke-width="7" stroke-linecap="round"/><rect x="-12" y="2" width="24" height="12" rx="3" fill="${YELLOW}"/>`,
      lamps: `<path d="M-48 20 Q-36 -18 -4 -18 Q28 -18 40 20Z" fill="${YELLOW}" ${common}/><path d="M-20 20 Q-12 -42 4 -42 Q20 -42 28 20Z" fill="${PINK}" ${common}/><path d="M-56 20 L48 20 M-42 32 L40 32" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="-18" cy="-28" r="7" fill="${CREAM}"/><circle cx="16" cy="-28" r="7" fill="${CREAM}"/>`
    };
    return icons[name] || '';
  }

  function activity(x, y, act, label, icon) {
    const inner = `<g transform="translate(0 -64) scale(.62)">${activityIcon(icon)}</g><text x="0" y="10" text-anchor="middle" font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="${CREAM}" stroke="${PURPLE}" stroke-width="3" paint-order="stroke">${label}</text>`;
    return `<g transform="translate(${x} ${y})">${actor(act, inner, 'activity', 'data-big="1"')}</g>`;
  }

  function back() {
    let s = `<g class="nineties-sun"><circle cx="500" cy="76" r="58" fill="${YELLOW}" opacity=".92"/><circle cx="500" cy="76" r="42" fill="#fff2a8"/></g>`;
    s += `<g opacity=".7"><path d="M0 180 Q120 136 240 180 T480 180 T720 180 T960 180 T1200 180" fill="none" stroke="${CYAN}" stroke-width="16"/>`;
    s += `<path d="M0 202 Q120 158 240 202 T480 202 T720 202 T960 202 T1200 202" fill="none" stroke="${PINK}" stroke-width="8"/></g>`;
    s += `<g fill="${CREAM}" opacity=".8">`;
    for (let i = 0; i < 14; i++) {
      const x = (i * 83 + 17) % 1000, y = 42 + (i * 47) % 150;
      s += `<circle cx="${x}" cy="${y}" r="${3 + i % 3}"/>`;
    }
    s += `</g><g opacity=".16" stroke="${CREAM}" stroke-width="2">`;
    for (let x = 0; x < 1000; x += 55) s += `<path d="M${x} 215 L${x + 85} 960"/>`;
    s += `</g>`;
    return s;
  }

  function build() {
    const activities = [
      activity(90, 610, 'fort', 'Blanket fort', 'fort'),
      activity(270, 610, 'decoder', 'Secret code', 'decoder'),
      activity(450, 610, 'treasure', 'Treasure hunt', 'treasure'),
      activity(630, 610, 'craft', 'Paper craft', 'craft'),
      activity(810, 610, 'guess', 'Guess my day', 'guess'),
      activity(90, 720, 'postcards', 'Pen-pal postcards', 'postcards'),
      activity(270, 720, 'perahera', 'Make-believe', 'perahera'),
      activity(450, 720, 'story', 'Shared story', 'story'),
      activity(630, 720, 'cooking', 'Cook together', 'cooking'),
      activity(810, 720, 'lamps', 'Lamp points', 'lamps')
    ].join('');
    return layout({
      id: 'nineties', label: '90s imagination clubhouse',
      sky: [PURPLE, '#8a63c8'], ground: ['#f2caff', '#c7a9ee'], back: back(),
      middle: activities,
      dad: 'appachchi',
      front: sceneFall(22, (x, r, i) => i % 2
        ? `<circle cx="${x}" cy="-12" r="${r}" fill="${i % 4 ? PINK : CYAN}" opacity=".8"/>`
        : `<path d="M${x} -10 l${r} ${r * 2} l-${r * 2} 0Z" fill="${YELLOW}" opacity=".85"/>`)
    });
  }

  function interact(t, { S, play }, kind) {
    play(t, 'activity-pop', 900);
    if (!S) return;
    if (kind === 'drum') S.drum('raban');
    else if (kind === 'koha') S.koha();
    else if (kind === 'bell') S.templeBell();
    else if (kind === 'dum') S.dum();
    else if (kind === 'star') S.star();
    else S.tap(kind === 'tap2' ? 1 : 0);
  }

  function reveal(ov, { S }) {
    revealTitle(ov, 'The imagination box!', 'Ten ways to make a 90s-style day');
    rain(ov, 38, i => `<svg viewBox="-14 -14 28 28" width="26" height="26"><circle r="9" fill="${i % 3 === 0 ? PINK : i % 3 === 1 ? CYAN : YELLOW}"/><path d="M-12 0 L12 0 M0 -12 L0 12" stroke="${CREAM}" stroke-width="2"/></svg>`, 'flakebit');
    if (S) S.openFanfare();
    return 3600;
  }

  const react = {
    fort: (t, c) => interact(t, c, 'dum'),
    decoder: (t, c) => interact(t, c, 'tap'),
    treasure: (t, c) => interact(t, c, 'star'),
    craft: (t, c) => interact(t, c, 'tap2'),
    guess: (t, c) => interact(t, c, 'star'),
    postcards: (t, c) => interact(t, c, 'koha'),
    perahera: (t, c) => interact(t, c, 'drum'),
    story: (t, c) => interact(t, c, 'koha'),
    cooking: (t, c) => interact(t, c, 'dum'),
    lamps: (t, c) => interact(t, c, 'bell')
  };

  const NT = { C4: 261.63, D4: 293.66, E4: 329.63, G4: 392, A4: 440, C5: 523.25, D5: 587.33, E5: 659.25 };
  function music(I, bus, t0) {
    const beat = 0.34, tune = [['C5', 1], ['A4', 1], ['G4', 1], ['E4', 1], ['D4', 1], ['E4', 1], ['G4', 2], ['C5', 2]];
    let t = t0;
    tune.forEach(([n, d]) => { I.bell(t, NT[n], 0.16, bus); t += d * beat; });
    for (let i = 0; i < 8; i++) {
      const bt = t0 + i * 2 * beat;
      I.tone(bt, i % 2 ? NT.C4 : NT.G4, 'triangle', 0.12, 0.45, bus);
      I.hiss(bt + beat, 5200, 0.045, 0.045, bus);
    }
    return t0 + 16 * beat;
  }

  const IK = `stroke="${INK}" stroke-width="2" stroke-linejoin="round"`;
  function box() {
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      rays += `<line x1="${120 + Math.cos(a) * 45}" y1="${96 + Math.sin(a) * 45}" x2="${120 + Math.cos(a) * 112}" y2="${96 + Math.sin(a) * 112}" stroke="${YELLOW}" stroke-width="7" stroke-linecap="round"/>`;
    }
    return `<svg class="pettiya" viewBox="0 0 240 210" aria-hidden="true"><g class="rays">${rays}</g>
      <ellipse cx="120" cy="198" rx="96" ry="8" fill="rgba(0,0,0,.15)"/><g class="box-body">
      <rect x="24" y="96" width="192" height="96" rx="10" fill="${PURPLE}" ${IK}/><path d="M24 122 L216 122 M24 166 L216 166" stroke="${CYAN}" stroke-width="12"/>
      <circle cx="120" cy="144" r="25" fill="${PINK}" ${IK}/><path d="M120 132 L126 143 L139 145 L129 154 L131 167 L120 160 L109 167 L111 154 L101 145 L114 143Z" fill="${YELLOW}"/></g>
      <g class="lid"><rect x="16" y="60" width="208" height="40" rx="11" fill="${PINK}" ${IK}/><path d="M16 78 L224 78" stroke="${YELLOW}" stroke-width="9"/><circle cx="120" cy="56" r="8" fill="${CYAN}" ${IK}/></g></svg>`;
  }

  function lamp(lit) {
    return `<svg class="pahana${lit ? ' lit' : ''}" viewBox="0 0 40 52" aria-hidden="true"><g class="flame-g"><path d="M20 4 C28 15 27 24 20 29 C13 24 12 15 20 4Z" fill="${YELLOW}"/><path d="M20 12 C24 18 23 23 20 26 C17 23 16 18 20 12Z" fill="#fffdf2"/></g><path d="M4 29 Q20 49 36 29Z" fill="${PINK}" ${IK}/><path d="M8 31 Q20 38 32 31" fill="none" stroke="${CYAN}" stroke-width="3"/><rect x="15" y="39" width="10" height="8" fill="${PURPLE}" ${IK}/></svg>`;
  }

  Scene.addTheme({
    id: 'nineties',
    build,
    react,
    reveal,
    music,
    skin: {
      pettiya: box,
      pahana: lamp,
      petals: [
        () => `<svg viewBox="-18 -18 36 36" width="34" height="34"><circle r="13" fill="${PINK}" ${sw}/><path d="M-13 0 L13 0 M0 -13 L0 13" stroke="${CREAM}" stroke-width="3"/></svg>`,
        () => `<svg viewBox="-18 -18 36 36" width="34" height="34"><path d="M0 -15 L5 -5 L15 -2 L7 5 L8 15 L0 10 L-8 15 L-7 5 L-15 -2 L-5 -5Z" fill="${YELLOW}" ${sw}/></svg>`
      ],
      icons: {
        pettiya: `<rect x="5" y="18" width="38" height="24" rx="4" fill="${PURPLE}" ${IK}/><rect x="3" y="11" width="42" height="10" rx="4" fill="${PINK}" ${IK}/><path d="M8 24 L40 24 M8 36 L40 36" stroke="${CYAN}" stroke-width="4"/><circle cx="24" cy="9" r="3" fill="${YELLOW}" ${IK}/>`,
        lotus: `<path d="M5 34 Q24 44 43 34" fill="none" stroke="${CYAN}" stroke-width="3"/><path d="M24 38 C10 25 15 8 24 8 C33 8 38 25 24 38Z" fill="${YELLOW}" ${IK}/><circle cx="24" cy="23" r="6" fill="${PINK}" ${IK}/>`,
        araliya: `<path d="M24 24 L24 5 M24 24 L42 14 M24 24 L40 38 M24 24 L8 38 M24 24 L6 14" stroke="${YELLOW}" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="24" r="8" fill="${PINK}" ${IK}/>`,
        ola: `<rect x="4" y="13" width="40" height="24" rx="4" fill="${CREAM}" ${IK}/><path d="M4 24 L44 24" stroke="${PINK}" stroke-width="4"/><rect x="30" y="16" width="10" height="7" fill="${CYAN}" ${IK}/>`,
        postbox: `<rect x="8" y="10" width="32" height="28" rx="5" fill="${PINK}" ${IK}/><path d="M12 14 L24 24 L36 14" fill="none" stroke="${CREAM}" stroke-width="4"/>`,
        house: `<path d="M5 22 L24 7 L43 22 L39 22 L39 40 L9 40 L9 22Z" fill="${PURPLE}" ${IK}/><path d="M18 40 L18 29 Q24 24 30 29 L30 40Z" fill="${YELLOW}" ${IK}/>`,
        soundAll: `<rect x="6" y="10" width="36" height="28" rx="5" fill="${PURPLE}" ${IK}/><circle cx="17" cy="24" r="7" fill="${CREAM}" ${IK}/><circle cx="31" cy="24" r="7" fill="${CREAM}" ${IK}/><path d="M22 10 L27 5" stroke="${PINK}" stroke-width="3"/>`,
        soundOff: `<rect x="6" y="10" width="36" height="28" rx="5" fill="#9e9e9e" ${IK}/><path d="M10 40 L38 8" stroke="${PINK}" stroke-width="5"/>`,
        bell: `<path d="M24 6 L24 12 M10 36 Q10 14 24 14 Q38 14 38 36Z" fill="${YELLOW}" ${IK}/><path d="M7 36 L41 36" stroke="${INK}" stroke-width="4"/>`
      }
    }
  });
})(window);
