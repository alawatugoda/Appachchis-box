/* Appachchi's Box — the "Our Kingdom" theme for the kids' home scene: a grand parade. Appachchi, in a commander's
   uniform of our own design, stands behind the box; the three girls in little cadet uniforms stand with him; the
   palace with its balcony is on the left, and far away on a hill stands a giant target.
   Ammi stands beside Appachchi; a cat sits in front of each girl (touch: meow); ceremonial guards raise their rifles
   for a salute with streamers when touched; the elephant turns to face you and trumpets; the jets shower petals.
   The game: touch the target and the confetti cannon fires a confetti ball at it. A hit makes the parade cheer
   "ජයවේවා!"; a bullseye sets off fireworks and Appachchi sends the jets over, drawing rainbow smoke.
   Characters come from js/kingdom.js (tools/kingdom_app_chars.py).
   Care: no real leader's look or insignia; the cannon fires confetti and the jets carry smoke: no bombs, no enemies. */
(function (g) {
  'use strict';
  if (!g.Scene) return;
  const { INK, actor, chibi, faceLeft, turn, pacer, layout, rain, revealTitle } = Scene.kit;
  const NAVY = '#1f3a6e', RED = '#c62828', GOLD = '#ffd54f', GOLD2 = '#e0a92e';
  const HILL = { x: 840, y: 470, k: 0.62 };                                  // the hill with the target, on the right
  const CANNON = { x: 214, y: 676, k: 0.8 };   // between the first drummer and the girls
  const MUZZLE = [CANNON.x + 76 * CANNON.k, CANNON.y - 79 * CANNON.k];

  function build() {
    let back = `<g class="kg-drift" transform="translate(180 70)"><ellipse rx="70" ry="22" fill="#fff"/><ellipse cx="36" cy="-14" rx="40" ry="22" fill="#fff"/></g>`;
    back += `<g class="kg-drift d2" transform="translate(760 54)"><ellipse rx="56" ry="18" fill="#fff"/></g>`;
    back += `<path d="M0 226 Q500 210 1000 226" stroke="#d7c08a" stroke-width="5" fill="none"/>`;
    // the formation that flies over after a bullseye (hidden until then)
    const SM = [[0, 0], [-60, -40], [-60, 40], [-120, -80], [-120, 80]];
    const squad = `<g class="kg-squad">${SM.map(([dx, dy], i) => `<g transform="translate(${dx} ${120 + dy})">${chibi('kg_jet' + (i + 1), 0.7)}</g>`).join('')}</g>`;

    const left = `<g transform="translate(176 470) scale(.7)">${chibi('kg_palace', 1)}</g>`;
    const right = `<g transform="translate(${HILL.x} ${HILL.y}) scale(${HILL.k})"><g id="kgTarget" class="kg-target">${chibi('kg_hill', 1)}</g></g>`;
    const front = (n, k) => turn(n, n + '_cheer', k);
    const band = (n, k, note, cls) => actor('parade', chibi(n, k), 'dancing' + (cls || ''), `data-note="${note}"`);
    return layout({
      id: 'kingdom', label: t('scene.kingdom'),
      sky: ['#64b5f6', '#e3f2fd'], ground: ['#e8d5a8', '#dcc391'], back,
      skyLane: [
        [actor('jet', faceLeft(chibi('kg_jet1', 0.5)), 'fly'), 300],
        [actor('jet', faceLeft(chibi('kg_jet4', 0.45)), 'fly'), 360]
      ], skyLaneY: 120, skyLaneSpeed: 70,
      left, leftAct: 'palace', leftCls: 'kg-left',
      right, rightAct: '', rightCls: 'kg-right',
      middle: `<path d="M0 760 L1000 760" stroke="#c94f4f" stroke-width="24" opacity=".55"/>` +
        `<g transform="translate(${CANNON.x} ${CANNON.y}) scale(${CANNON.k})" class="kg-cannon">${chibi('kg_cannon', 1)}</g>`,
      dad: 'kg_dad',
      dress: `<g transform="translate(150 4) scale(.92)"><g class="kg-ammi">${chibi('kg_ammi', 1)}</g></g>`,   // Ammi stands beside Appachchi
      // the three girls in their cadet uniforms, by the box
      guards: [[1, 378, 560, 0.6], [2, 622, 560, 0.56], [3, 540, 650, 0.48]].map(([i, x, y, k], n) =>
        `<g transform="translate(${x} ${y})">${actor('girl', front('kg_girl' + i, k), 'dancing' + (n % 2 ? ' d2' : '') + ' turner', `data-note="${i}"`)}</g>`).join('') +
        // a cat sits in front of each girl
        [[1, 402, 594], [2, 648, 594], [3, 566, 684]].map(([i, x, y]) =>
          `<g transform="translate(${x} ${y})">${actor('cat', turn('kg_cat' + i, 'kg_cat' + i + '_cheer', 0.36), 'turner', `data-note="${i}"`)}</g>`).join('') +
        // two ceremonial guards with parade rifles
        [[748, 650], [858, 650]].map(([x, y]) => `<g transform="translate(${x} ${y})">${actor('guard', turn('kg_guard', 'kg_guard_fire', 0.46), 'turner')}</g>`).join(''),
      // the parade in the front row: drummers and the elephant; they cheer when the target is hit
      band: [
        actor('guard', turn('kg_guard', 'kg_guard_fire', 0.5), 'turner'), null, band('kg_drum1', 0.55, 1),
        actor('elephant', turn('kg_elephant', 'kg_elephant_front', 0.5), 'serene turner', 'data-big="1"'),
        band('kg_drum3', 0.52, 3, ' d2'), actor('guard', turn('kg_guard', 'kg_guard_fire', 0.5), 'turner')
      ],
      bandMirror: false,
      front: squad + '<g id="kgFx"></g>'
    });
  }

  /* ---------------- the game: fire the confetti cannon at the target ---------------- */
  let flying = false, live = null, timers = [];
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  const COLS = ['#e53935', '#ffb300', '#43a047', '#1e88e5', '#8e24aa', '#ec407a', '#ffffff'];
  function add(svg, x, y, html, cls, ms) {
    const fx = svg.querySelector('#kgFx');
    if (!fx) return null;
    const gr = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    gr.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    gr.innerHTML = cls ? `<g class="${cls}">${html}</g>` : html;   // our own markup only
    fx.append(gr);
    if (ms) setTimeout(() => gr.remove(), ms);
    return gr;
  }
  function burst(svg, x, y, n, spread) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, r = spread * (0.4 + Math.random() * 0.8);
      const shape = i % 3 ? `<rect x="-4" y="-2.5" width="8" height="5" fill="${COLS[i % 7]}"/>` : `<path d="M-6 0 q6 -8 12 0 q-6 8 -12 0Z" fill="${COLS[i % 7]}"/>`;
      add(svg, x, y, `<g class="kg-bit" style="--dx:${(Math.cos(a) * r).toFixed(0)}px;--dy:${(Math.sin(a) * r + 40).toFixed(0)}px;--r:${(Math.random() * 540).toFixed(0)}deg">${shape}</g>`, '', 1500);
    }
  }
  function firework(svg, x, y, c) {
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * Math.PI * 2;
      add(svg, x, y, `<g class="kg-bit" style="--dx:${(Math.cos(a) * 70).toFixed(0)}px;--dy:${(Math.sin(a) * 70).toFixed(0)}px;--r:0deg"><circle r="4" fill="${c}"/></g>`, '', 1500);
    }
  }
  function words(svg, x, y, text, size) {   // a speech bubble; the words go in as text, never markup
    const w = Math.max(80, text.length * size * 0.62 + 24);
    const gr = add(svg, x, y, `<rect x="${-w / 2}" y="-38" width="${w}" height="34" rx="17" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-6 -5 L2 9 L8 -5Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-7 -6 L10 -6" stroke="#fff" stroke-width="4"/><text y="-15" text-anchor="middle" font-family="inherit" font-weight="800" font-size="${size}" fill="${INK}"></text>`, 'kg-bubble', 2300);
    if (gr) gr.querySelector('text').textContent = text;
  }
  function cheer(svg, S, big) {
    svg.querySelectorAll(big ? '[data-act="parade"], [data-act="girl"]' : '[data-act="parade"]').forEach(a => {
      a.classList.remove('kg-jaya'); void a.getBBox(); a.classList.add('kg-jaya');
    });
    [[150, 690], [290, 700], [640, 700], [780, 700], [910, 700]].forEach(([x, y], i) => {
      if (!big && i % 2) return;
      words(svg, x, y, big ? t('kg.jaya') : t('kg.hurray'), big ? 18 : 16);
    });
    if (S) { S.dum(); setTimeout(() => S.dum(), 180); if (big) { S.star(); setTimeout(() => S.star(), 300); } }
  }
  function squad(svg, S) {
    const sq = svg.querySelector('.kg-squad'), dad = svg.querySelector('.dad');
    if (!sq) return;
    sq.classList.remove('go'); void sq.getBBox(); sq.classList.add('go');
    if (dad) { dad.classList.add('kg-point'); later(() => dad.classList.remove('kg-point'), 2600); }
    S && S.whip && S.whip();
  }
  function fire(svg, S, x, y) {
    if (flying) return;
    flying = true;
    x += (Math.random() - 0.5) * 14; y += (Math.random() - 0.5) * 14;   // a little wobble, like a real throw
    const barrel = svg.querySelector('.kg-barrel');
    if (barrel) { barrel.classList.remove('kick'); void barrel.getBBox(); barrel.classList.add('kick'); }
    if (S) { S.dum(); S.tap(0); }
    burst(svg, MUZZLE[0], MUZZLE[1], 8, 26);
    const ball = add(svg, MUZZLE[0], MUZZLE[1], `<circle r="9" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/><circle r="3" cx="-2" cy="-2" fill="#fff8e1"/>`);
    const [x0, y0] = MUZZLE, peak = Math.min(y0, y) - 200, t0 = performance.now(), dur = 850;
    (function step(now) {
      if (!ball || !ball.isConnected) { flying = false; return; }
      const k = Math.min(1, (now - t0) / dur), u = 1 - k;
      const bx = u * u * x0 + 2 * u * k * ((x0 + x) / 2) + k * k * x, by = u * u * y0 + 2 * u * k * peak + k * k * y;
      ball.setAttribute('transform', `translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(${(1 - k * 0.35).toFixed(2)})`);
      if (k < 1) return requestAnimationFrame(step);
      ball.remove(); land(svg, S, x, y);
    })(t0);
  }
  // where the board really is, in scene units (the layout may move and scale the right-hand side)
  function board(svg) {
    const rings = [...svg.querySelectorAll('#kgTarget circle')], big = rings.reduce((a, b) => (+b.getAttribute('r') > +a.getAttribute('r') ? b : a), rings[0]);
    const m = svg.getScreenCTM(), r = big && big.getBoundingClientRect();
    if (!m || !r) return { c: [0, 0], r: 1 };
    const inv = m.inverse(), p = new DOMPoint(r.left, r.top).matrixTransform(inv), q = new DOMPoint(r.right, r.bottom).matrixTransform(inv);
    return { c: [(p.x + q.x) / 2, (p.y + q.y) / 2], r: (q.x - p.x) / 2 };
  }
  function land(svg, S, x, y) {
    flying = false;
    const B = board(svg), TC = B.c, TR = B.r;
    const d = Math.hypot(x - TC[0], y - TC[1]) / TR;
    const pts = d < 0.16 ? 10 : d < 0.36 ? 8 : d < 0.58 ? 6 : d < 0.8 ? 4 : d <= 1 ? 2 : 0;
    if (!pts) {
      add(svg, x, y, '<circle r="12" fill="#fff" opacity=".7"/>', 'kg-pop', 900);
      if (S) S.tap(5);
      return;
    }
    burst(svg, x, y, pts === 10 ? 40 : 20, pts === 10 ? 110 : 60);
    const n = add(svg, x, y - 26, `<text text-anchor="middle" font-family="inherit" font-weight="800" font-size="${pts === 10 ? 38 : 28}" fill="#fff" stroke="${INK}" stroke-width="2"></text>`, 'kg-pop', 1300);
    if (n) n.querySelector('text').textContent = '+' + pts + (pts === 10 ? ' 🎯' : '');
    if (S) S.pluck(pts === 10 ? 7 : pts >= 6 ? 4 : 2);
    if (pts === 10) {
      firework(svg, TC[0] - 70, TC[1] - 90, GOLD); later(() => firework(svg, TC[0] + 80, TC[1] - 110, '#ec407a'), 250); later(() => firework(svg, TC[0], TC[1] - 150, '#81d4fa'), 500);
      later(() => squad(svg, S), 600);
    }
    later(() => cheer(svg, S, pts === 10), 150);
  }

  /* ---------------- beyond the home scene ---------------- */
  const svgOf = (name, vb, w, h) => `<svg viewBox="${vb}" width="${w}" height="${h}">${(g.Chibi && g.Chibi[name]) || ''}</svg>`;
  const confetti = c => `<svg viewBox="0 0 20 12" width="16" height="10"><rect width="20" height="12" rx="2" fill="${c}"/></svg>`;
  const DECOR = [
    () => svgOf('kg_medal', '-12 -18 24 30', 22, 28),
    () => svgOf('kg_flag', '-80 -56 170 110', 40, 26),
    () => svgOf('kg_crest', '-40 -36 80 64', 30, 24),
    () => confetti('#e53935'), () => confetti('#ffb300'), () => confetti('#1e88e5')
  ];
  const pl = i => (s, d, r) => { s && s.pluck(i); r(d, 'hop', 700); };
  const STROLL = {
    cast: {
      girl1: ['kg_girl1', 'kg_girl1_cheer', pl(0), 'singing'],
      girl2: ['kg_girl2', 'kg_girl2_cheer', pl(2), 'singing'],
      girl3: ['kg_girl3', 'kg_girl3_cheer', pl(4), 'singing'],
      dad: ['kg_dad', 'kg_dad_point', 'bow'],
      drum1: ['kg_drum1', 'kg_drum1', (s, d, r) => { s && s.dum(); r(d, 'hop', 700); }],
      drum2: ['kg_drum3', 'kg_drum3', (s, d, r) => { s && s.dum(); r(d, 'hop', 700); }],
      elephant: ['kg_elephant', 'kg_elephant', (s, d, r) => { s && s.tap(1); r(d, 'hop', 700); }]
    },
    pool: ['drum1', 'girl1', 'elephant', 'girl2', 'drum2', 'dad', 'girl3', 'drum1', 'elephant', 'girl2'],
    big: ['elephant'], views: { elephant: '-150 -200 330 210' }, speed: { elephant: 60 }, decor: DECOR,
    finale: {
      back: ['drum1', 'girl1', 'dad', 'girl2', 'girl3', 'drum2'], backNarrow: ['girl1', 'dad', 'girl2', 'girl3'],
      front: ['elephant', 'girl3', 'drum1'], frontNarrow: ['girl3', 'elephant'],
      sound(s, T, back) {
        T(() => s.dum(), 3300); T(() => s.dum(), 3500);
        back.forEach((k, i) => T(() => s.pluck(i), 3700 + i * 340));
        T(() => s.star(), 4200 + back.length * 340);
      }
    }
  };

  // music: "Our Kingdom March", an original marching-band tune written for this app: brass melody, bass drum,
  // snare and cymbals, in B-flat at a brisk 116 bpm
  const MAJ = [0, 2, 4, 5, 7, 9, 11];
  const hz = d => { const o = Math.floor(d / 7), i = ((d % 7) + 7) % 7; return 233.08 * 2 ** ((MAJ[i] + 12 * o) / 12); };
  const TUNE = [[4, 1], [4, .5], [5, .5], [6, 1], [4, 1], [7, 1.5], [6, .5], [5, 1], [4, 1],
    [3, 1], [3, .5], [4, .5], [5, 1], [3, 1], [6, 1.5], [5, .5], [4, 2],
    [4, 1], [4, .5], [5, .5], [6, 1], [7, 1], [8, 1.5], [7, .5], [6, 1], [4, 1],
    [5, 1], [6, .5], [5, .5], [4, 1], [2, 1], [0, 2], [0, 2]];
  const BASS = [0, 4, 3, 4, 0, 4, 3, 0];
  function music(I, bus, t0) {
    const beat = 60 / 116, bar = 4 * beat;
    let t = t0 + bar;   // one bar of drums first
    TUNE.forEach(([d, n]) => { I.tone(t, hz(d), 'square', 0.05, n * beat * 0.85, bus); I.tone(t, hz(d) * 2, 'triangle', 0.035, n * beat * 0.8, bus); t += n * beat; });
    const bars = 9;
    for (let b = 0; b < bars; b++) {
      const bt = t0 + b * bar, j = () => (Math.random() - 0.5) * 0.008;
      I.doum(bt + j(), 0.4, bus); I.doum(bt + 2 * beat + j(), 0.34, bus);
      [1, 3].forEach(k => I.tek(bt + k * beat + j(), 0.22, bus));
      [1.5, 3.5].forEach(k => I.tek(bt + k * beat + j(), 0.1, bus));
      if (b % 4 === 3) for (let k = 0; k < 8; k++) I.tek(bt + 2 * beat + k * beat / 4, 0.12 + k * 0.012, bus);   // a snare roll
      if (b % 2 === 0) I.hiss(bt, 6000, 0.06, 0.5, bus);   // the cymbal
      const root = hz(BASS[b % 8] - 7);
      I.tone(bt, root, 'triangle', 0.08, beat * 0.9, bus); I.tone(bt + 2 * beat, root * 1.5, 'triangle', 0.07, beat * 0.9, bus);
    }
    return t0 + bars * bar;
  }

  /* ---------------- the app dressed for the Kingdom: a royal chest, medals, the crest ---------------- */
  const IK = 'stroke="#3a1f12" stroke-width="2.2" stroke-linejoin="round"';
  const crest = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -10 Q6 -2 0 6 Q-6 -2 0 -10Z M-10 -4 Q-2 0 -2 6 Q-10 4 -10 -4Z M10 -4 Q2 0 2 6 Q10 4 10 -4Z" fill="${GOLD}" stroke="${GOLD2}" stroke-width="1.5"/><path d="M-12 7 L12 7" stroke="${GOLD2}" stroke-width="2"/></g>`;
  function chest() {
    let rays = '';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      rays += `<line x1="${120 + Math.cos(a) * 40}" y1="${96 + Math.sin(a) * 40}" x2="${120 + Math.cos(a) * 118}" y2="${96 + Math.sin(a) * 118}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>`;
    }
    return `<svg class="pettiya" viewBox="0 0 240 210" aria-hidden="true">
      <g class="rays">${rays}</g>
      <ellipse cx="120" cy="198" rx="96" ry="8" fill="rgba(0,0,0,.13)"/>
      <g class="box-body">
        <rect x="24" y="96" width="192" height="96" rx="8" fill="${NAVY}" ${IK}/>
        <rect x="24" y="96" width="192" height="12" fill="${GOLD}" ${IK}/><rect x="24" y="178" width="192" height="12" fill="${GOLD}" ${IK}/>
        <circle cx="120" cy="143" r="26" fill="${RED}" ${IK}/>${crest(120, 143, 1.8)}
      </g>
      <g class="lid">
        <path d="M16 102 Q120 50 224 102Z" fill="${NAVY}" ${IK}/>
        <path d="M16 102 L224 102" stroke="${GOLD}" stroke-width="7"/>
        <circle cx="120" cy="66" r="9" fill="${GOLD}" ${IK}/>
      </g>
    </svg>`;
  }
  const medalSvg = lit => `<path d="M14 4 L26 4 L24 20 L16 20Z" fill="${lit ? RED : '#cfd8dc'}" ${IK}/>
    <circle cx="20" cy="32" r="13" fill="${lit ? GOLD : '#eceff1'}" ${IK}/>
    <path d="M20 25 q6 7 0 14 q-6 -7 0 -14Z" fill="${lit ? '#e65100' : '#b0bec5'}"/>
    ${lit ? '<circle cx="20" cy="32" r="18" fill="#ffd54f" opacity=".25"/>' : ''}`;
  const drumIcon = grey => `<ellipse cx="22" cy="16" rx="16" ry="5" fill="#fff" ${IK}/><rect x="6" y="16" width="32" height="18" fill="${grey ? '#bdbdbd' : RED}" ${IK}/>
    <ellipse cx="22" cy="34" rx="16" ry="5" fill="${grey ? '#bdbdbd' : RED}" ${IK}/><path d="M6 18 L14 32 L22 18 L30 32 L38 18" stroke="${grey ? '#eee' : GOLD}" stroke-width="2.2" fill="none"/>`;
  const SKIN = {
    pettiya: chest,
    pahana: lit => `<svg class="pahana${lit ? ' lit' : ''}" viewBox="0 0 40 52" aria-hidden="true"><g class="flame-g">${medalSvg(lit)}</g></svg>`,
    petals: DECOR.slice(0, 5),
    icons: {
      pettiya: `<path d="M6 22 Q24 6 42 22Z" fill="${NAVY}" ${IK}/><rect x="7" y="22" width="34" height="18" rx="3" fill="${NAVY}" ${IK}/><circle cx="24" cy="31" r="6" fill="${RED}" ${IK}/>${crest(24, 31, .45)}`,
      soundAll: `${drumIcon(false)}<path d="M40 4 L40 13" stroke="#3a1f12" stroke-width="2"/><ellipse cx="37.5" cy="13.5" rx="3" ry="2.3" fill="#3a1f12"/>`,
      soundOff: `<g opacity=".6">${drumIcon(true)}</g><path d="M8 40 L40 8" stroke="#b3261e" stroke-width="4" stroke-linecap="round"/>`,
      meet: `<path d="M4 40 L4 18 L24 6 L44 18 L44 40Z" fill="#f5ecd7" ${IK}/><path d="M2 18 L24 4 L46 18Z" fill="${RED}" ${IK}/><rect x="19" y="26" width="10" height="14" rx="5" fill="#bcaaa4" ${IK}/>`,
      lotus: `<g transform="translate(4 0)">${medalSvg(true)}</g>`,
      araliya: `<circle cx="24" cy="24" r="17" fill="#fff" ${IK}/><circle cx="24" cy="24" r="12" fill="${RED}" ${IK}/><circle cx="24" cy="24" r="6" fill="#fff" ${IK}/><circle cx="24" cy="24" r="2.5" fill="${GOLD}"/>`
    }
  };

  Scene.addTheme({
    id: 'kingdom',
    skin: SKIN,
    stroll: STROLL,
    music,
    build,
    laughs: [],
    // the surprise: a drum roll, the crest, medals and confetti
    reveal(ov, { S }) {
      revealTitle(ov, 'Our Kingdom! 👑', t('rv.kingdom.sub'));
      rain(ov, 50, i => DECOR[i % DECOR.length]());
      if (S) { S.dum(); setTimeout(() => S.dum(), 200); setTimeout(() => S.dum(), 400); setTimeout(() => S.star(), 900); }
      return 3800;
    },
    react: {
      girl: (t, { S, play }) => { play(t, 'hop', 700); S && S.pluck(+t.dataset.note || 1); },
      parade: (t, { S, play }) => { play(t, 'hop', 700); S && S.dum(); },
      // the elephant turns to face us and trumpets
      elephant: (t, { S }) => { S && S.trumpet && S.trumpet(); },
      cat: (t, { S, play }) => { play(t, 'hop', 700); S && S.meow && S.meow(); },
      // the guards raise their rifles to the sky: a salute, with streamers and confetti
      guard: (t, { svg, S }) => {
        S && S.salute && S.salute();
        const m = svg.getScreenCTM(), r = t.getBoundingClientRect();
        if (!m || !r.width) return;
        const p = new DOMPoint(r.left + r.width * 0.72, r.top + r.height * 0.06).matrixTransform(m.inverse());
        burst(svg, p.x, p.y, 18, 60);
      },
      jet: (t, { S, play }) => { play(t, 'hop', 700); S && S.whip && S.whip(); }
    },
    tap: {
      palace: (t, { svg, S }) => squad(svg, S)   // touch the palace: Appachchi sends the jets over
    },
    start(svg, c) {
      flying = false;
      const tg = svg.querySelector('#kgTarget');
      const onTap = e => {
        e.stopPropagation();
        const m = svg.getScreenCTM();
        if (!m) return;
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
        c.S && c.S.unlock && c.S.unlock();
        fire(svg, c.S, p.x, p.y);
      };
      if (tg) tg.addEventListener('click', onTap);
      live = svg;
      // the jets shower flower petals as they fly
      const PET = ['#ec407a', '#ffffff', '#ffb300', '#e53935', '#f8bbd0'];
      let pn = 0;
      const petals = setInterval(() => {
        if (document.hidden || !svg.isConnected) return;
        const m = svg.getScreenCTM();
        if (!m) return;
        const inv = m.inverse();
        svg.querySelectorAll('[data-act="jet"], .kg-squad.go > g').forEach(j => {
          const r = j.getBoundingClientRect();
          if (!r.width || r.right < 0) return;
          const p = new DOMPoint(r.left + r.width * 0.5, r.top + r.height * 0.7).matrixTransform(inv);
          if (p.x < -20 || p.x > 1020) return;
          const c = PET[pn++ % PET.length], sway = (pn % 2 ? 1 : -1) * (20 + (pn % 5) * 8);
          add(svg, p.x, p.y, `<g class="kg-petal" style="--sx:${sway}px;animation-duration:${(3 + (pn % 4) * 0.4).toFixed(1)}s"><path d="M-6 0 q6 -8 12 0 q-6 8 -12 0Z" fill="${c}" stroke="#ad1457" stroke-width=".8"/></g>`, '', 4800);
        });
      }, 450);
      return () => { timers.forEach(clearTimeout); timers = []; clearInterval(petals); if (tg) tg.removeEventListener('click', onTap); live = null; flying = false; };
    }
  });
})(window);
