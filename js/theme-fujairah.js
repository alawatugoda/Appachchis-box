/* Appachchi's Box — the "Fujairah hiking adventure" theme for the kids' home scene:
   a hike in the Hajar mountains with Amma and two aunties. Amma stands behind the box today; Appachchi lives far
   away, so he watches from a cloud in the sky with little wings, and when a girl is touched he flies down to her
   for a hna (a sniff-kiss), then floats back up. Everyone on the trail dances.
   Landmarks: the Hajar mountains, Wadi Wurayah's waterfall, Al Hayl Castle on its hill, Fujairah Fort and
   Al Aqah Island off the beach (a plain rock). Characters come from js/fujairah.js (tools/fujairah_app_chars.py).
   Care notes: no halo on Appachchi (he is alive, just far away); no religious buildings; the forts are historic. */
(function (g) {
  'use strict';
  if (!g.Scene) return;
  const { INK, sw, actor, chibi, faceLeft, turn, pacer, layout, rain, revealTitle } = Scene.kit;
  const ROCK = '#c47a46', ROCK2 = '#9a5a30', ROCK3 = '#e0a46e', SEA = '#29b6f6', TRAIL = '#5d7d5a', TRAIL2 = '#3e5a3c', ROPE = '#d7a35a';
  const DAD = { x: 500, y: 212, k: 0.36 };   // Appachchi's cloud, at home in the sky

  // a jagged ridge of the Hajar mountains
  function ridge(seed, base, lo, hi, fill) {
    let x = 0, r = seed, d = `M0 ${base}`;
    const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    while (x < 1000) {
      x += 40 + rnd() * 60; d += ` L${x.toFixed(0)} ${(base - lo - rnd() * (hi - lo)).toFixed(0)}`;
      x += 30 + rnd() * 50; d += ` L${x.toFixed(0)} ${(base - 10 - rnd() * 40).toFixed(0)}`;
    }
    return `<path d="${d} L1000 ${base} L1000 240 L0 240Z" fill="${fill}" stroke="${ROCK2}" stroke-width="2" stroke-linejoin="round"/>`;
  }
  const sign = (x, y, text) => {   // a little wooden label for a landmark
    const w = 8.4 * text.length + 22;
    return `<g class="fj-label" transform="translate(${x} ${y})"><path d="M0 0 L0 -18" stroke="#6d4c41" stroke-width="3"/>
      <rect x="${-w / 2}" y="-38" width="${w}" height="22" rx="7" fill="#fff8e1" stroke="#6d4c41" stroke-width="2.5"/>
      <text y="-22" text-anchor="middle" font-family="inherit" font-weight="800" font-size="13" fill="${INK}">${text}</text></g>`;
  };

  function build() {
    let back = `<circle cx="905" cy="64" r="40" fill="#ffd54f"/><circle cx="905" cy="64" r="58" fill="#ffe082" opacity=".35"/>`;
    back += `<g class="fj-drift" transform="translate(150 70)">${chibi('fj_cloud', 0.55)}</g><g class="fj-drift d2" transform="translate(720 52)">${chibi('fj_cloud', 0.45)}</g>`;
    back += ridge(7, 214, 90, 150, ROCK3) + ridge(23, 226, 50, 110, ROCK);
    back += sign(330, 104, 'Hajar Mountains');
    back += `<g transform="translate(700 150) scale(.62)">${chibi('fj_bridge', 1)}</g>`;
    back += `<g transform="translate(790 150) scale(.32)">${actor('tahr', chibi('fj_tahr', 1), 'serene')}</g>`;
    // the sea on the right with Al Aqah Island and a dhow
    back += `<path d="M830 206 L1000 196 L1000 226 L830 226Z" fill="${SEA}"/><g transform="translate(935 214) scale(.36)" data-act="island">${chibi('fj_island', 1)}</g>`;
    back += `<g class="fj-sail"><path d="M862 214 l22 0 l-4 7 l-14 0Z" fill="#8d6e63"/><path d="M873 214 L873 196 L885 212Z" fill="#fff"/></g>`;
    back += sign(938, 186, 'Al Aqah Island');
    back += `<path d="M0 226 Q500 214 1000 226" stroke="${ROCK3}" stroke-width="4" fill="none"/>`;

    // left: Al Hayl Castle on its hill, a palm and the little cave with the treasure map
    const left = `<g transform="translate(200 452) scale(.82)">${chibi('fj_castle', 1)}</g>` + sign(214, 292, 'Al Hayl Castle') +
      `<g transform="translate(36 456) scale(.62)">${chibi('fj_palm', 1)}</g><g transform="translate(330 456) scale(.5)">${chibi('fj_cave', 1)}</g>`;
    // right: Wadi Wurayah's waterfall and pool, Fujairah Fort behind, a palm
    const right = `<g transform="translate(930 410) scale(.5)">${chibi('fj_fort', 1)}</g>` + sign(930, 322, 'Fujairah Fort') +
      `<g transform="translate(790 456) scale(.74)"><g class="fj-falls">${chibi('fj_falls', 1)}</g></g>` + sign(778, 248, 'Wadi Wurayah') +
      `<g transform="translate(990 470) scale(.6)">${chibi('fj_palm', 1)}</g>`;

        const front = (n, k) => turn(n, n + '_cheer', k);
    const dad = `<g id="fjFx"></g><g class="fjdad" style="transform:translate(${DAD.x}px,${DAD.y}px) scale(${DAD.k})"><g class="fjlean"><g class="fjfloat">${chibi('fj_sky_dad', 1)}</g></g></g>`;
    return layout({
      id: 'fujairah', label: t('scene.fujairah'),
      sky: ['#8fd3fb', '#fde8c8'], ground: ['#f2d29b', '#e6bd7c'], back,
      skyLane: [
        [actor('falcon', faceLeft(turn('s_fj_falcon', 's_fj_falcon_flap', 0.7)), 'fly turner'), 260],
        [actor('falcon', faceLeft(turn('s_fj_falcon', 's_fj_falcon_flap', 0.55)), 'fly turner'), 300]
      ], skyLaneY: 132, skyLaneSpeed: 44,
      left, leftAct: 'castle', leftCls: 'fj-left',
      right, rightAct: 'falls', rightCls: 'fj-right',
      // the trail, the signpost and a gecko darting about
      middle: `<path d="M500 960 Q520 760 600 640 T760 480" stroke="#d7b07a" stroke-width="16" fill="none" stroke-dasharray="2 22" stroke-linecap="round"/>` +
        `<g transform="translate(250 640) scale(.55)">${chibi('fj_sign', 1)}</g>` +
        pacer(690, 690, 0.7, 7, 80, 'gecko', chibi('fj_gecko', 0.8), 'walking') +
        '<g id="fjRob"></g>',   // sneaky robbers tiptoe in here now and then
      dad: 'fj_amma',   // Amma stands behind the box in this world
      // the three girls dance right beside the box; only they bring Appachchi down from his cloud
      guards: [[1, 372, 556, 0.62, -1], [2, 628, 556, 0.58, 1], [3, 470, 640, 0.5, 1]].map(([i, x, y, k, side], n) =>   // side: where Appachchi comes from
        `<g transform="translate(${x} ${y})">${actor('baba', front('fj_kid' + i, k), 'dancing' + (n % 2 ? ' d2' : '') + ' turner', `data-note="${i}" data-side="${side}"`)}</g>`).join(''),
      // the aunties and the tahr dance in the front row
      band: [
        null,
        actor('aunty', front('fj_aunty1', 0.62), 'dancing turner', 'data-note="0"'),
        null, null,
        actor('aunty', front('fj_aunty2', 0.62), 'dancing d2 turner', 'data-note="4"'),
        actor('tahr', chibi('fj_tahr', 0.5), 'serene', 'data-big="1"')
      ],
      bandMirror: false,
      bottomLane: [
        [actor('tahr', chibi('fj_tahr', 0.5), 'walking', 'data-big="1"'), 260],
        [actor('gecko', chibi('fj_gecko', 0.6), 'walking'), 220],
        [actor('tahr', chibi('fj_tahr', 0.42), 'walking', 'data-big="1"'), 240]
      ],
      front: dad
    });
  }

  /* ---------------- Appachchi flies down for a hna ---------------- */
  let busy = null, timers = [];
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  function clear() { timers.forEach(clearTimeout); timers = []; busy = null; }
  function put(el, x, y, k) { el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(3)})`; }
  // where something on screen is, in the scene's own units
  function boxOf(svg, el) {
    const r = el.getBoundingClientRect(), m = svg.getScreenCTM();
    if (!m || !r.width) return null;
    const inv = m.inverse(), p = new DOMPoint(r.left, r.top).matrixTransform(inv), q = new DOMPoint(r.right, r.bottom).matrixTransform(inv);
    return { x: p.x, y: p.y, w: q.x - p.x, h: q.y - p.y };
  }
  function addFx(svg, x, y, html, cls, ms) {
    const fx = svg.querySelector('#fjFx');
    if (!fx) return;
    const gr = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    gr.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    gr.innerHTML = `<g class="${cls}">${html}</g>`;   // our own markup only
    fx.append(gr); setTimeout(() => gr.remove(), ms);
  }
  function hna(el, svg, S) {   // (el, not t: t is the translator)
    const dad = svg.querySelector('.fjdad'), lean = svg.querySelector('.fjlean');
    const b = boxOf(svg, el.querySelector('.bobber') || el);
    if (!dad || !b) return;
    clear(); busy = el;
    const k = Math.min(0.42, Math.max(0.2, b.h / 300 * 0.62));    // about the girl's size
    const cx = b.x + b.w / 2, face = b.y + b.h * 0.22;
    const side = +el.dataset.side || -1;                         // from her open side
    const x = cx + side * (b.w * 0.5 + 150 * k + 4), y = face + 182 * k - 10;   // his cloud just clears her
    lean.style.transform = '';
    dad.classList.add('flying'); put(dad, x, y, k);
    S && S.star();
    later(() => {
      dad.classList.remove('flying');
      lean.style.transform = side < 0 ? 'rotate(16deg) translate(40px,12px)' : 'rotate(-16deg) translate(-40px,12px)';
      el.classList.add('fj-giggle');
      const word = t('fj.hna');
      addFx(svg, cx + side * 40, face - b.h * 0.34,
        `<rect x="-54" y="-36" width="108" height="34" rx="17" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-6 -3 L2 10 L8 -3Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-7 -4 L10 -4" stroke="#fff" stroke-width="4"/>` +
        `<text y="-13" text-anchor="middle" font-family="inherit" font-weight="800" font-size="18" fill="${INK}"></text>`, 'fj-bubble', 2200);
      const last = svg.querySelectorAll('#fjFx .fj-bubble text');
      if (last.length) last[last.length - 1].textContent = word;   // text goes in as text, never markup
      for (let n = 0; n < 6; n++) addFx(svg, cx - 24 + (n % 3) * 24, face, `<g style="animation-delay:${(n * 0.17).toFixed(2)}s" class="fj-heart">${chibi('fj_heart', 1)}</g>`, '', 2400);
      if (S) { S.pluck(4); setTimeout(() => S.pluck(6), 200); setTimeout(() => S.star(), 450); }
    }, 1100);
    later(() => { lean.style.transform = ''; el.classList.remove('fj-giggle'); }, 3100);
    later(() => { dad.classList.add('flying'); put(dad, DAD.x, DAD.y, DAD.k); busy = null; }, 3500);
    later(() => dad.classList.remove('flying'), 4700);
  }


  /* ---------------- sneaky robbers: Appachchi zaps them from his cloud and they run away ----------------
     Every so often a comic robber (striped shirt, eye mask, sack) tiptoes in from the side towards the box.
     Touch him and Appachchi, wearing a Gara Yaka face for a moment, sends a little lightning zap: his hair stands up, he drops the sack and runs off.
     If nobody touches him, Appachchi zaps him anyway before he reaches the box. Nobody is hurt. */
  let rob = null, robTimer = null, robSvg = null, robN = 0;
  const SNEAK = 9000;   // how long a robber takes to tiptoe in (ms)
  function spawnRobber() {
    robTimer = null;
    const svg = robSvg, layer = svg && svg.isConnected && svg.querySelector('#fjRob');
    if (!layer || rob || document.hidden) return scheduleRobber(8000);
    const fromLeft = robN++ % 2 === 0, which = 1 + (robN % 2), k = 0.52;
    const y = fromLeft ? 690 : 700, x0 = fromLeft ? -70 : 1070, x1 = fromLeft ? 300 : 700;
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    el.setAttribute('class', 'fj-robber');
    el.style.transform = `translate(${x0}px,${y}px)`;
    const look = side => `<g transform="scale(${fromLeft ? 1 : -1} 1)">${chibi(side, k)}</g>`;
    el.innerHTML = actor('robber', `<g class="fj-sneak">${look('s_fj_robber' + which)}</g><g class="fj-zapped" style="display:none">${chibi('fj_robber' + which + '_zap', k)}</g>`, 'walking');
    layer.append(el);
    rob = { el, x1, y, fromLeft, x0, svg, which, done: false };
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = `transform ${SNEAK}ms linear`; el.style.transform = `translate(${x1}px,${y}px)`; }));
    rob.auto = setTimeout(() => zap(svg, null), SNEAK - 600);   // Appachchi steps in before he gets to the box
  }
  function scheduleRobber(ms) {
    clearTimeout(robTimer);
    robTimer = setTimeout(spawnRobber, ms || 20000 + Math.random() * 25000);
  }
  function zap(svg, S) {
    const r = rob;
    if (!r || r.done) return;
    r.done = true; clearTimeout(r.auto);
    if (busy) { setTimeout(() => { r.done = false; zap(svg, S); }, 1200); return; }   // first let him finish a hna
    S = S || (g.Folk && g.Folk.Sound) || null;
    // stop him where he is
    const now = getComputedStyle(r.el).transform, m = now && now !== 'none' ? new DOMMatrix(now) : null;
    const rx = m ? m.e : r.x1, ry = r.y;
    r.el.style.transition = 'none'; r.el.style.transform = `translate(${rx}px,${ry}px)`;
    // the bolt from Appachchi's cloud to the robber's head
    const top = DAD.y - 10, head = ry - 300 * 0.52 * 0.75, len = Math.max(60, Math.hypot(rx - DAD.x, head - top));
    const ang = Math.atan2(rx - DAD.x, head - top) * -180 / Math.PI;
    const lean = svg.querySelector('.fjlean'), dadEl = svg.querySelector('.fjdad');
    if (lean) lean.style.transform = rx < DAD.x ? 'rotate(-10deg)' : 'rotate(10deg)';
    if (dadEl) dadEl.classList.add('yaka');   // on goes the Gara Yaka face, to frighten the robber
    addFx(svg, DAD.x, top, `<g transform="rotate(${ang.toFixed(1)}) scale(.7 ${(len / 300).toFixed(3)}) translate(0 300)">${chibi('fj_bolt', 1)}</g>`, 'fj-bolt', 700);
    svg.classList.add('fj-flash'); setTimeout(() => svg.classList.remove('fj-flash'), 450);
    try { S && S.whip && S.whip(); S && S.crackle && setTimeout(() => S.crackle(), 120); } catch (e) {}
    r.el.querySelector('.fj-sneak').style.display = 'none';
    r.el.querySelector('.fj-zapped').style.display = '';
    r.el.classList.add('fj-shock');
    setTimeout(() => {   // then he turns and runs back the way he came
      if (lean) lean.style.transform = '';
      if (dadEl) dadEl.classList.remove('yaka');   // and off again: just Appachchi
      r.el.classList.remove('fj-shock');
      r.el.querySelector('.fj-zapped').style.display = 'none';
      const sn = r.el.querySelector('.fj-sneak'); sn.style.display = '';
      sn.firstElementChild.setAttribute('transform', `scale(${r.fromLeft ? -1 : 1} 1)`);
      r.el.style.transition = 'transform 1400ms ease-in';
      r.el.style.transform = `translate(${r.x0}px,${ry}px)`;
      try { S && S.laugh && setTimeout(() => S.laugh(), 300); } catch (e) {}
      setTimeout(() => { r.el.remove(); if (rob === r) rob = null; scheduleRobber(); }, 1500);
    }, 1300);
  }

  /* ---------------- beyond the home scene ---------------- */
  const svgOf = (name, vb, w, h) => `<svg viewBox="${vb}" width="${w}" height="${h}">${(g.Chibi && g.Chibi[name]) || ''}</svg>`;
  const DECOR = [
    () => svgOf('fj_compass', '-50 -90 100 100', 34, 34),
    () => svgOf('fj_flag', '-50 -110 100 120', 30, 36),
    () => svgOf('fj_badge1', '-44 -44 88 88', 30, 30),
    () => svgOf('fj_badge2', '-44 -44 88 88', 30, 30),
    () => svgOf('fj_badge3', '-44 -44 88 88', 30, 30),
    () => svgOf('fj_heart', '-16 -20 32 34', 22, 22)
  ];
  const pl = i => (s, d, r) => { s && s.pluck(i); r(d, 'hop', 700); };
  const STROLL = {
    cast: {
      kid1: ['s_fj_kid1', 'fj_kid1_cheer', pl(0), 'singing'],
      kid2: ['s_fj_kid2', 'fj_kid2_cheer', pl(2), 'singing'],
      kid3: ['s_fj_kid3', 'fj_kid3_cheer', pl(4), 'singing'],
      aunty1: ['fj_aunty1', 'fj_aunty1_cheer', pl(3), 'singing'],
      aunty2: ['fj_aunty2', 'fj_aunty2_cheer', pl(5), 'singing'],
      amma: ['fj_amma', 'fj_amma_cheer', 'bow'],
      tahr: ['fj_tahr', 'fj_tahr', (s, d, r) => { s && s.tap(1); r(d, 'hop', 700); }],
      gecko: ['fj_gecko', 'fj_gecko', (s, d, r) => { s && s.tap(2); r(d, 'hop', 700); }]
    },
    pool: ['kid1', 'tahr', 'aunty1', 'kid2', 'gecko', 'amma', 'kid3', 'aunty2', 'tahr', 'kid1', 'gecko', 'kid2'],
    big: [], views: { tahr: '-90 -150 190 170', gecko: '-80 -50 150 80' }, speed: { tahr: 70, gecko: 95 }, decor: DECOR,
    finale: {
      back: ['aunty1', 'kid1', 'kid2', 'kid3', 'aunty2', 'amma'], backNarrow: ['kid1', 'kid2', 'kid3', 'amma'],
      front: ['gecko', 'tahr', 'kid1', 'kid2', 'kid3'], frontNarrow: ['tahr', 'kid2', 'gecko'],
      sound(s, T, back) {
        T(() => s.falcon(), 3300);
        back.forEach((k, i) => T(() => s.pluck(i), 3700 + i * 360));
        T(() => s.star(), 4200 + back.length * 360);
        T(() => s.falcon(), 6000);
      }
    }
  };

  // music: "Hajar Trail", an original adventure tune (written for this app) in D Hijaz: the oud-style strings climb
  // the trail, a flute sings at the summit, over a frame drum and footsteps on the gravel
  const SC = [0, 1, 4, 5, 7, 8, 10];
  const hz = d => { const o = Math.floor(d / 7), i = ((d % 7) + 7) % 7; return 293.66 * 2 ** ((SC[i] + 12 * o) / 12); };
  const A = [[0, 1], [1, .5], [2, .5], [3, 1], [4, 1], [5, .5], [4, .5], [3, .5], [2, .5], [3, 2],
    [4, 1], [5, .5], [6, .5], [7, 1.5], [6, .5], [5, .5], [4, .5], [3, .5], [2, .5], [1, 1], [0, 1],
    [0, 1], [1, .5], [2, .5], [3, 1], [4, 1], [7, .5], [6, .5], [5, .5], [4, .5], [5, 2],
    [4, .5], [3, .5], [2, .5], [1, .5], [2, 1], [1, .5], [0, .5], [0, 4]];
  const B = [[7, 2], [8, 1], [7, 1], [6, 1.5], [5, .5], [4, 2], [5, 1], [6, 1], [7, 2], [4, 2],
    [7, 2], [9, 1], [8, 1], [7, 1.5], [6, .5], [5, 2], [4, 1], [3, 1], [2, 1], [1, 1], [0, 4]];
  function music(I, bus, t0) {
    const beat = 60 / 112, bar = 4 * beat;
    const line = (notes, start, inst, oct, vol) => {
      let t = start;
      notes.forEach(([d, n]) => {
        const f = hz(d) * oct;
        if (inst === 'flute') I.flute(t, f, n * beat * 0.95, vol, bus);
        else {
          I.pluck(t, f, vol, bus);
          for (let k = 1; n >= 1.5 && k * beat / 2 < n * beat - 0.1; k++) I.pluck(t + k * beat / 2, f, vol * 0.5, bus);   // the oud's tremolo
        }
        t += n * beat;
      });
    };
    for (let b = 0; b < 2; b++) [0, 2, 4, 7, 4, 2, 0, 2].forEach((d, k) => I.pluck(t0 + b * bar + k * beat / 2, hz(d) / 2, 0.08, bus));   // the intro
    line(A, t0 + 2 * bar, 'oud', 1, 0.12);
    line(B, t0 + 10 * bar, 'flute', 2, 0.07);
    line(B, t0 + 10 * bar, 'oud', 0.5, 0.07);
    for (let b = 0; b < 18; b++) {
      const bt = t0 + b * bar, j = () => (Math.random() - 0.5) * 0.01;
      I.doum(bt + j(), 0.35, bus); I.tek(bt + 0.5 * beat + j(), 0.16, bus); I.tek(bt + 1.5 * beat + j(), 0.18, bus);
      I.doum(bt + 2 * beat + j(), 0.3, bus); I.tek(bt + 3 * beat + j(), 0.18, bus); I.tek(bt + 3.5 * beat + j(), 0.14, bus);
      if (b % 8 === 7) for (let k = 0; k < 4; k++) I.tek(bt + (2 + k * 0.5) * beat, 0.2, bus);   // a little fill
      for (let k = 0; k < 4; k++) I.hiss(bt + k * beat + 0.01, 1800, 0.025, 0.05, bus);   // footsteps on the gravel
      I.tone(bt, b % 2 ? 110 : 73.42, 'triangle', 0.06, bar * 0.95, bus);
    }
    return t0 + 18 * bar;
  }

  /* ---------------- the app dressed for the hike: an expedition chest, summit flags, a compass ---------------- */
  const IK = 'stroke="#3a1f12" stroke-width="2.2" stroke-linejoin="round"';
  const compassSvg = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffca28" ${IK}/><circle cx="${x}" cy="${y}" r="${r * 0.76}" fill="#fff" ${IK}/>
    <path d="M${x} ${y - r * 0.62} L${x + r * 0.2} ${y} L${x} ${y + r * 0.62} L${x - r * 0.2} ${y}Z" fill="#e53935"/><path d="M${x} ${y + r * 0.62} L${x + r * 0.2} ${y} L${x - r * 0.2} ${y}Z" fill="#455a64"/><circle cx="${x}" cy="${y}" r="${r * 0.12}" fill="#3a1f12"/>`;
  function chestBox() {
    let rays = '';
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      rays += `<line x1="${120 + Math.cos(a) * 40}" y1="${96 + Math.sin(a) * 40}" x2="${120 + Math.cos(a) * 118}" y2="${96 + Math.sin(a) * 118}" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/>`;
    }
    return `<svg class="pettiya" viewBox="0 0 240 210" aria-hidden="true">
      <g class="rays">${rays}</g>
      <ellipse cx="120" cy="198" rx="96" ry="8" fill="rgba(0,0,0,.13)"/>
      <g class="box-body">
        <rect x="24" y="96" width="192" height="96" rx="8" fill="${TRAIL}" ${IK}/>
        <rect x="52" y="96" width="14" height="96" fill="${TRAIL2}"/><rect x="174" y="96" width="14" height="96" fill="${TRAIL2}"/>
        <path d="M24 120 q-16 8 0 26 M216 120 q16 8 0 26" stroke="${ROPE}" stroke-width="6" fill="none" stroke-linecap="round"/>
        ${compassSvg(120, 144, 26)}
      </g>
      <g class="lid">
        <rect x="16" y="74" width="208" height="28" rx="7" fill="#4b6b48" ${IK}/>
        <rect x="52" y="74" width="14" height="28" fill="${TRAIL2}"/><rect x="174" y="74" width="14" height="28" fill="${TRAIL2}"/>
        <path d="M100 74 Q120 58 140 74" stroke="${ROPE}" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>
    </svg>`;
  }
  const flag = lit => `<path d="M6 46 L20 22 L34 46Z" fill="${lit ? ROCK : '#cfd8dc'}" ${IK}/><path d="M16 29 L20 22 L24 29Z" fill="#fff"/>
    <path d="M20 22 L20 4" stroke="#5d4037" stroke-width="2.4"/><path d="M20 4 L34 9 L20 14Z" fill="${lit ? '#e53935' : '#b0bec5'}" ${IK}/>
    ${lit ? '<circle cx="20" cy="22" r="17" fill="#ffd54f" opacity=".25"/>' : ''}`;
  const drum = grey => `<circle cx="22" cy="24" r="16" fill="${grey ? '#eee' : '#f3e2bf'}" ${IK}/><circle cx="22" cy="24" r="16" fill="none" stroke="${grey ? '#9e9e9e' : '#8d6e63'}" stroke-width="5"/>
    ${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${22 + Math.cos(a * Math.PI / 180) * 16}" cy="${24 + Math.sin(a * Math.PI / 180) * 16}" r="2" fill="${grey ? '#bbb' : '#e0a92e'}"/>`).join('')}`;
  const SKIN = {
    pettiya: chestBox,
    pahana: lit => `<svg class="pahana${lit ? ' lit' : ''}" viewBox="0 0 40 52" aria-hidden="true"><g class="flame-g">${flag(lit)}</g></svg>`,
    petals: DECOR.slice(0, 5),
    icons: {
      pettiya: `<rect x="7" y="20" width="34" height="20" rx="3" fill="${TRAIL}" ${IK}/><rect x="5" y="14" width="38" height="8" rx="2" fill="#4b6b48" ${IK}/>${compassSvg(24, 30, 7)}`,
      soundAll: `${drum(false)}<path d="M42 6 L42 15" stroke="#3a1f12" stroke-width="2"/><ellipse cx="39.5" cy="15.5" rx="3" ry="2.3" fill="#3a1f12"/>`,
      soundOff: `<g opacity=".6">${drum(true)}</g><path d="M8 40 L40 8" stroke="#b3261e" stroke-width="4" stroke-linecap="round"/>`,
      meet: `<circle cx="36" cy="12" r="6" fill="#ffd54f" ${IK}/><path d="M2 42 L18 16 L28 30 L34 22 L46 42Z" fill="${ROCK}" ${IK}/><path d="M14 23 L18 16 L22 22Z" fill="#fff"/>`,
      lotus: `<g transform="translate(4 0)">${flag(true)}</g>`,
      araliya: compassSvg(24, 24, 17) + `<path d="M4 6 L7 10 M44 42 L40 39 M4 42 L8 39 M44 6 L40 10" stroke="#f2b705" stroke-width="2.4" stroke-linecap="round"/>`
    }
  };

  Scene.addTheme({
    id: 'fujairah',
    skin: SKIN,
    stroll: STROLL,
    music,
    build,
    laughs: [],
    // the surprise: the falcon calls, the map unrolls, badges and summit flags fall
    reveal(ov, { S }) {
      revealTitle(ov, 'Ahlan! 🥾', t('rv.fujairah.sub'));
      rain(ov, 50, i => DECOR[i % DECOR.length]());
      if (S) { S.falcon(); setTimeout(() => S.pluck(0), 700); setTimeout(() => S.pluck(2), 950); setTimeout(() => S.pluck(4), 1200); setTimeout(() => S.star(), 1800); }
      return 3800;
    },
    react: {
      baba: (t, { svg, S, play }) => { play(t, 'hop', 700); S && S.tap(+t.dataset.note || 1); hna(t, svg, S); },   // one of the three girls
      aunty: (t, { S, play }) => { play(t, 'hop', 700); S && S.pluck(+t.dataset.note || 3); },
      tahr: (t, { S, play }) => { play(t, 'hop', 700); S && S.tap(1); },
      gecko: (t, { S, play }) => { play(t, 'hop', 700); S && S.tap(2); },
      falcon: (t, { S, play }) => { S && S.falcon(); play(t, 'hop', 700); },
      robber: (t, { svg, S }) => zap(svg, S)   // touch the robber: Appachchi zaps him
    },
    tap: {
      falls: (t, { svg, S, play }) => { play(svg, 'sparkle', 2500); S && S.star(); },
      castle: (t, { S, play }) => { play(t, 'hop', 700); S && S.dum(); },
      island: (t, { S, play }) => { play(t, 'hop', 700); S && S.star(); }
    },
    start(svg) {
      robSvg = svg; rob = null; scheduleRobber(12000);   // the first robber comes after a little while
      return () => { clear(); clearTimeout(robTimer); robTimer = null; if (rob) clearTimeout(rob.auto); rob = null; robSvg = null; };
    }
  });
})(window);
