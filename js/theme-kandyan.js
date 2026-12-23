/* Appachchi's Box — the "Kandyan troop" theme for the kids' home scene: the three girls lead a Kandyan troop under the
   old Kandyan flags in the misty hill country; Appachchi wears a Kandyan chief's hat behind the box; two angampora
   fighters show their moves; the drummers, spearmen and the elephant stand in front; the troop marches along the
   bottom with muskets and swords. Squads of British soldiers of 1815 march in from the right: touch one and the
   gunner fires his kodithuwakku; touch a girl and she draws her sword and the whole troop fires; touch a marching
   musketeer and he fires. A bang and a puff of smoke, the soldier's hat flies off and he runs away scared.
   If nobody touches them, the gunner fires before they reach the camp. Nobody is hurt.
   Music: "Yuda Bera", Kandyan war drums from real recorded drums (audio/yuda-bera.mp3; the recordings are from the
   CC0 Versilian Community Sample Library), built on the Goda Saramba drum syllables.
   Characters come from js/kandyan.js (tools/kandyan_app_chars.py). */
(function (g) {
  'use strict';
  if (!g.Scene) return;
  const { INK, actor, chibi, faceLeft, turn, pacer, layout, rain, revealTitle } = Scene.kit;
  const MAROON = '#7f1d1d', GOLD = '#f2b705';
  const GUN = { x: 676, y: 616, k: 0.44 };                                      // the gunner, facing right
  const MUZZLE = [GUN.x + 206 * GUN.k, GUN.y - 124 * GUN.k];
  const CANNONS = [{ x: 120, y: 206, rest: -150 }, { x: 880, y: 200, rest: -30 }];   // pivots on the hills; rest: where the barrel points (degrees)

  const flagOn = (name, x, y, k, pole = 120) => `<g transform="translate(${x} ${y})"><path d="M0 0 L0 ${-pole}" stroke="${INK}" stroke-width="6"/><path d="M0 0 L0 ${-pole}" stroke="#8b4a1c" stroke-width="3"/><circle cy="${-pole - 3}" r="4" fill="${GOLD}"/><g transform="translate(1 ${-pole + 60 * k}) scale(${k})"><g class="kd-wave">${chibi(name, 1)}</g></g></g>`;

  function build() {
    let back = `<circle cx="820" cy="62" r="40" fill="#ffb74d" opacity=".9"/>`;
    // the sea on the horizon, where the British ships sail
    back += `<rect y="96" width="1000" height="112" fill="#4fc3f7"/><path d="M0 96 L1000 96" stroke="#b3e5fc" stroke-width="3"/>`;
    back += [130, 150, 168].map((y, i) => `<path d="M0 ${y} q25 -5 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#e1f5fe" stroke-width="2" fill="none" opacity=".6" class="kd-waves${i % 2 ? ' d2' : ''}"/>`).join('');
    back += '<g id="kdSea"></g>';
    // no hills: the sea meets the sand in a beach, with a line of foam
    back += `<path d="M0 200 Q60 192 120 200 T240 200 T360 200 T480 200 T600 200 T720 200 T840 200 T960 200 L1000 200 L1000 260 L0 260Z" fill="#f0dcb4"/>`;
    back += `<path d="M0 200 Q60 192 120 200 T240 200 T360 200 T480 200 T600 200 T720 200 T840 200 T960 200 L1000 200" stroke="#fff" stroke-width="5" fill="none" opacity=".85"/>`;
    back += `<path d="M0 232 Q250 222 500 232 T1000 230 L1000 260 L0 260Z" fill="#e6c79c"/>`;
    // two Kandyan cannons on the near hills; touch the sea to aim and fire
    back += CANNONS.map((c, i) => `<g transform="translate(${c.x} ${c.y})" class="kd-cannon"><g class="kd-barrel" id="kdBarrel${i}" style="transform:rotate(${c.rest}deg)"><rect x="-6" y="-9" width="62" height="18" rx="8" fill="#37474f" stroke="${INK}" stroke-width="2.5"/><rect x="50" y="-11" width="10" height="22" rx="3" fill="${GOLD}" stroke="${INK}" stroke-width="2"/></g><circle cx="-6" cy="10" r="13" fill="#8b4a1c" stroke="${INK}" stroke-width="2.5"/><circle cx="-6" cy="10" r="4" fill="${GOLD}"/><path d="M-22 22 L16 22" stroke="#6d3a1a" stroke-width="6" stroke-linecap="round"/></g>`).join('');
    back += '<rect id="kdAim" x="0" y="0" width="1000" height="200" fill="transparent" style="cursor:crosshair"/>';
    const left = `<g transform="translate(150 470)">${chibi('kd_stockade', 1.1)}</g>` + flagOn('kd_flag_standard', 60, 360, .55) + flagOn('kd_flag_horse', 250, 350, .5);
    const right = `<g transform="translate(860 470)">${chibi('kd_stockade', 1.1)}</g>` + flagOn('kd_flag_senevirat', 760, 352, .5) + flagOn('kd_flag_elephant', 950, 360, .5);
    const ang = (i, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${actor('ang', `<g class="kd-ang" data-i="${i}"><g class="p0">${chibi(`kd_ang${i}_stance`, 1)}</g><g class="p1">${chibi(`kd_ang${i}_kick`, 1)}</g><g class="p2">${chibi(`kd_ang${i}_strike`, 1)}</g></g>`, '')}</g>`;
    const girl = i => turn(`kd_girl${i}`, `kd_girl${i}_cheer`, 0.55);
    return layout({
      id: 'kandyan', label: t('scene.kandyan'),
      sky: ['#ffcc80', '#fff3e0'], ground: ['#e6c79c', '#d8b27e'], back,
      left, leftAct: 'stockade', leftCls: 'kd-left',
      right, rightAct: 'stockade', rightCls: 'kd-right',
      middle: `<path d="M0 700 Q500 660 1000 700" stroke="#d3ad78" stroke-width="50" fill="none"/>` +
        ang(1, 236, 650, .5) + ang(2, 108, 712, .46) +
        `<g transform="translate(${GUN.x} ${GUN.y}) scale(${GUN.k})">${actor('gunner', `<g class="kd-gun"><g class="g0">${chibi('kd_gunner', 1)}</g><g class="g1">${chibi('kd_gunner_fire', 1)}</g></g>`, '')}</g>`,
      dad: 'appachchi',
      dress: chibi('kd_hat', 1) + chibi('kd_dadsword', 1),   // Appachchi in a Kandyan chief's hat, a kastane sword in his raised hand
      guards: [[1, 380, 560, 1.05], [2, 620, 560, 0.98], [3, 520, 640, 0.86]].map(([i, x, y, k], n) =>
        `<g transform="translate(${x} ${y}) scale(${k})">${actor('girl', girl(i), 'dancing turner' + (n % 2 ? ' d2' : ''), `data-note="${i}"`)}</g>`).join(''),
      band: [
        actor('drum', chibi('geta', 0.55), 'dancing', 'data-drum="geta"'),
        actor('drum', chibi('thammettama', 0.55), 'dancing d2', 'data-drum="thammettama"'),
        actor('troop', turn('kd_spear', 'kd_spear_cheer', 0.55), 'turner'),
        actor('elephant', turn('aliya', 'kd_elephant_front', 0.5), 'serene turner', 'data-big="1"'),
        actor('troop', turn('kd_sword', 'kd_sword_cheer', 0.55), 'turner'),
        actor('drum', chibi('horanewa', 0.55), 'dancing', 'data-drum="horanewa"')
      ],
      bandMirror: false,
      // the troop marches past along the bottom
      bottomLane: [
        [actor('troop', chibi('s_flag', 0.5), 'walking'), 115],
        [actor('musket', turn('s_kd_musket', 'kd_musket_fire', 0.5), 'walking turner'), 115],
        [actor('swordman', turn('s_kd_sword', 'kd_sword_up', 0.5), 'walking turner'), 115],
        [actor('musket', turn('s_kd_musket', 'kd_musket_fire', 0.5), 'walking turner'), 115],
        [actor('drummer', turn('s_geta', 'geta', 0.5), 'walking turner', 'data-drum="geta"'), 115],
        [actor('swordman', turn('s_kd_sword', 'kd_sword_up', 0.5), 'walking turner'), 115],
        [actor('musket', turn('s_kd_musket', 'kd_musket_fire', 0.5), 'walking turner'), 115],
        [actor('drummer', turn('s_thammettama', 'thammettama', 0.5), 'walking turner', 'data-drum="thammettama"'), 115],
        [actor('swordman', turn('s_kd_sword', 'kd_sword_up', 0.5), 'walking turner'), 115],
        [actor('musket', turn('s_kd_musket', 'kd_musket_fire', 0.5), 'walking turner'), 130],
        [actor('elephant', turn('s_aliya', 'kd_elephant_front', 0.45), 'walking turner', 'data-big="1"'), 230]
      ],
      front: '<g id="kdFx"></g>'
    });
  }

  /* ---------------- angampora: the two fighters go through their moves ---------------- */
  let angTimer = null;
  function angPose(el, p) { el.dataset.p = p; }
  function angLoop(svg) {
    let n = 0;
    clearInterval(angTimer);
    angTimer = setInterval(() => {
      if (document.hidden || !svg.isConnected) return;
      n++;
      svg.querySelectorAll('.kd-ang').forEach((el, i) => { if (!el.dataset.hold) angPose(el, ['0', '0', '1', '0', '2', '0'][(n + i * 3) % 6]); });
    }, 520);
  }

  /* ---------------- the British soldiers, and the troop that scares them off ----------------
     A squad of 2 to 4 soldiers marches in from the right every little while, on a layer above everything.
     Touch a soldier: the gunner fires at him. Touch one of the girls: she draws her sword and the whole troop fires,
     and every soldier on the field runs. Touch a musketeer in the marching troop: he fires too.
     If nobody touches them, the gunner fires at each one before he reaches the camp. */
  let reds = [], redTimer = null, redSvg = null;
  const LANES = [560, 585, 610];   // right side: above the band's heads, so the whole soldier shows, legs and all
  function addFx(svg, x, y, html, cls, ms) {
    const layer = svg.querySelector('#kdFx');
    if (!layer) return null;
    const gr = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    gr.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    gr.innerHTML = cls ? `<g class="${cls}">${html}</g>` : html;   // our own markup only
    layer.append(gr);
    if (ms) setTimeout(() => gr.remove(), ms);
    return gr;
  }
  function words(svg, x, y, text) {   // a speech bubble; the words go in as text
    const w = Math.max(80, text.length * 11 + 24);
    const gr = addFx(svg, x, y, `<rect x="${-w / 2}" y="-38" width="${w}" height="34" rx="17" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-6 -5 L2 9 L8 -5Z" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-7 -6 L10 -6" stroke="#fff" stroke-width="4"/><text y="-15" text-anchor="middle" font-family="inherit" font-weight="800" font-size="17" fill="${INK}"></text>`, 'kd-bubble', 2200);
    if (gr) gr.querySelector('text').textContent = text;
  }
  const smoke = (svg, x, y) => addFx(svg, x, y, '<circle r="16" fill="#eceff1" opacity=".9"/><circle cx="18" cy="-9" r="11" fill="#eceff1" opacity=".8"/><circle cx="12" cy="10" r="9" fill="#eceff1" opacity=".7"/>', 'kd-smoke', 1600);
  function redLayer(svg) {   // the soldiers' own layer, the last thing in the scene, so nothing hides their legs
    let layer = svg.querySelector('#kdRed');
    if (!layer) { layer = document.createElementNS('http://www.w3.org/2000/svg', 'g'); layer.id = 'kdRed'; svg.append(layer); }
    return layer;
  }
  function scheduleRed(ms) { clearTimeout(redTimer); redTimer = setTimeout(spawnSquad, ms || 9000 + Math.random() * 9000); }
  function spawnSquad() {
    redTimer = null;
    const svg = redSvg;
    if (!svg || !svg.isConnected || document.hidden || reds.length > 4) return scheduleRed(6000);
    // most squads come from the right, towards the gunner; some from the left, where the angampora fighters wait
    const side = Math.random() < 0.4 ? 'L' : 'R';
    const n = side === 'L' ? 1 + Math.floor(Math.random() * 2) : 2 + Math.floor(Math.random() * 3);
    const lanes = (side === 'L' ? [650, 712] : LANES).slice().sort(() => Math.random() - 0.5);
    for (let i = 0; i < n; i++) setTimeout(() => spawnRed(svg, lanes[i % lanes.length], side), i * 900);
    scheduleRed();
  }
  function spawnRed(svg, y, side) {
    if (!svg.isConnected) return;
    const layer = redLayer(svg);
    const L = side === 'L';
    const k = 0.44 + (y - 600) / 1000, dur = 9000 + Math.random() * 3000;
    const x0 = L ? -80 : 1070, x1 = L ? (y < 680 ? 236 : 108) - 78 - Math.random() * 10 : 840 + Math.random() * 90;   // left: right up to an angampora fighter
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    el.setAttribute('class', 'kd-red');
    el.style.transform = `translate(${x0}px,${y}px)`;
    const face = (inner, flip) => flip ? `<g transform="scale(-1 1)">${inner}</g>` : inner;
    // the marching soldier faces left as drawn, the running one faces right: flip them for the left side
    el.innerHTML = actor('red', `<g class="r0">${face(chibi('kd_red', k), L)}</g><g class="r1" style="display:none">${chibi('kd_red_scared', k)}</g><g class="r2" style="display:none">${face(chibi('kd_red_run', k), L)}</g>`, 'walking');
    const after = [...layer.children].find(c => +c.dataset.y > y);
    el.dataset.y = y;
    layer.insertBefore(el, after || null);
    const r = { el, x0, x1, y, side, done: false };
    reds.push(r);
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = `transform ${dur}ms linear`; el.style.transform = `translate(${x1}px,${y}px)`; }));
    r.auto = setTimeout(() => (L ? strike(svg, null, r) : fire(svg, null, r)), dur - 300);
  }
  // an angampora fighter springs at a soldier from the left: a kick, a strike, and the soldier runs
  function strike(svg, S, target) {
    S = S || (g.Folk && Folk.Sound) || null;
    const live = reds.filter(r => !r.done && r.side === 'L');
    const r = target && !target.done ? target : live.sort((a, b) => b.x1 - a.x1)[0];
    const fighters = [...svg.querySelectorAll('.kd-ang')];
    const f = r ? fighters[r.y < 680 ? 0 : 1] || fighters[0] : fighters[0];
    if (f) { f.dataset.hold = '1'; angPose(f, '1'); setTimeout(() => angPose(f, '2'), 380); setTimeout(() => { delete f.dataset.hold; angPose(f, '0'); }, 1100); }
    try { S && S.dum(); setTimeout(() => S && S.dum(), 180); } catch (e) { /* ignore */ }
    if (!r) return;
    const now = getComputedStyle(r.el).transform, m = now && now !== 'none' ? new DOMMatrix(now) : null;
    addFx(svg, (m ? m.e : r.x1) - 20, r.y - 120, '<path d="M0 -18 L6 -6 L20 -8 L10 2 L16 16 L2 8 L-10 18 L-6 4 L-20 -2 L-4 -6Z" fill="#ffeb3b" stroke="#f57f17" stroke-width="2"/>', 'kd-smoke', 700);   // a "pow!"
    scare(svg, S, r, 120);
    if (!reds.some(x => !x.done)) setTimeout(() => cheer(svg, S), 1500);
  }
  function gunFire(svg, S) {
    const gun = svg.querySelector('.kd-gun');
    if (gun) { gun.classList.remove('firing'); void gun.getBBox(); gun.classList.add('firing'); setTimeout(() => gun.classList.remove('firing'), 700); }
    try { S && S.salute && S.salute(); } catch (e) { /* ignore */ }
    smoke(svg, MUZZLE[0] + 30, MUZZLE[1]);
  }
  function scare(svg, S, r, delay) {
    if (!r || r.done) return;
    r.done = true; clearTimeout(r.auto);
    const now = getComputedStyle(r.el).transform, m = now && now !== 'none' ? new DOMMatrix(now) : null;
    const rx = m ? m.e : r.x1;
    r.el.style.transition = 'none'; r.el.style.transform = `translate(${rx}px,${r.y}px)`;
    const show = c => r.el.querySelectorAll('.r0, .r1, .r2').forEach(x => { x.style.display = x.classList.contains(c) ? '' : 'none'; });
    setTimeout(() => { show('r1'); r.el.classList.add('kd-shock'); if (Math.random() < 0.6) words(svg, Math.max(140, Math.min(rx - 10, 880)), r.y - 160, t('kd.yikes')); }, (delay || 0) + 180);
    setTimeout(() => {
      r.el.classList.remove('kd-shock'); show('r2');
      r.el.style.transition = 'transform 1500ms ease-in'; r.el.style.transform = `translate(${r.side === 'L' ? r.x0 - 90 : r.x0 + 80}px,${r.y}px)`;
      setTimeout(() => { r.el.remove(); reds = reds.filter(x => x !== r); }, 1600);
    }, (delay || 0) + 1300);
  }
  function cheer(svg, S) {
    svg.querySelectorAll('[data-act="girl"], [data-act="troop"]').forEach(a => { a.classList.remove('kd-jaya'); void a.getBBox(); a.classList.add('kd-jaya'); });
    words(svg, 500, 520, t('kg.jaya'));
    try { S && S.drum && S.drum('thammettama'); } catch (e) { /* ignore */ }
  }
  // the gunner fires at one soldier (the one touched, or the nearest to the camp)
  function fire(svg, S, target) {
    S = S || (g.Folk && Folk.Sound) || null;
    gunFire(svg, S);
    const live = reds.filter(r => !r.done && r.side !== 'L');
    const r = target && !target.done ? target : live.sort((a, b) => a.x1 - b.x1)[0];
    if (!r) return;
    scare(svg, S, r);
    if (!reds.some(x => !x.done)) setTimeout(() => cheer(svg, S), 1400);
  }
  // a girl draws her sword: the whole troop fires, every soldier runs
  function volley(svg, S) {
    S = S || (g.Folk && Folk.Sound) || null;
    gunFire(svg, S);
    [[180, 880], [420, 860], [720, 880], [900, 860]].forEach(([x, y], i) => setTimeout(() => { smoke(svg, x, y - 150); try { S && S.salute && S.salute(); } catch (e) { /* ignore */ } }, 150 + i * 160));
    reds.filter(r => !r.done && r.side === 'L').forEach(r => strike(svg, S, r));
    reds.filter(r => !r.done).forEach((r, i) => scare(svg, S, r, i * 160));
    setTimeout(() => cheer(svg, S), 1500);
  }
  const redOf = el => reds.find(r => r.el.contains(el));
  /* ---------------- "Did you know?": a little Kandyan history, in English, when the box is touched ----------------
     The box still opens as usual when there is a new one; the card shows over the scene for a few seconds. */
  const HISTORY = [
    ['The Kandyan Kingdom', 'In the hills of Sri Lanka, the Kingdom of Kandy stayed free for more than 300 years.'],
    ['1803: Kandy stands firm', 'A British army marched into Kandy. The Kandyan forces fought back from the hills, and the British had to leave.'],
    ['Gannoruwa, 1638', 'At Gannoruwa, near Kandy, King Rajasinghe II and his army won a great battle against the Portuguese.'],
    ['Angampora', 'Angampora is Sri Lanka\'s own old fighting art, with kicks, strikes and holds, trained for hundreds of years.'],
    ['The Lion Flag', 'The golden lion holding a sword was the flag of the last kings of Kandy. It is on our flag today.'],
    ['Hills and forests', 'Kandyan soldiers knew every hill, path and forest. They used them to keep their kingdom safe.']
  ];
  let histN = 0, histAt = 0;
  function history(svg) {
    const now = Date.now();
    if (now - histAt < 1200) return;
    histAt = now;
    const old = svg.querySelector('#kdFx .kd-hist'); if (old) old.parentNode.remove();
    const [title, text] = HISTORY[histN++ % HISTORY.length];
    const gr = addFx(svg, 500, 120, `<rect x="-300" y="-66" width="600" height="132" rx="22" fill="#fff8e1" stroke="${MAROON}" stroke-width="5"/><rect x="-290" y="-56" width="580" height="112" rx="16" fill="none" stroke="${GOLD}" stroke-width="2.5"/><text class="h1" y="-24" text-anchor="middle" font-family="inherit" font-weight="900" font-size="26" fill="${MAROON}"></text><text class="h2" text-anchor="middle" font-family="inherit" font-weight="700" font-size="19" fill="${INK}"></text>`, 'kd-hist', 7000);
    if (!gr) return;
    gr.querySelector('.h1').textContent = 'Did you know? ' + title;
    // wrap the sentence into lines of about 52 letters; the words go in as text
    const lines = [], words = text.split(' ');
    let line = '';
    words.forEach(w => { if ((line + ' ' + w).trim().length > 52) { lines.push(line.trim()); line = w; } else line += ' ' + w; });
    lines.push(line.trim());
    const t2 = gr.querySelector('.h2');
    lines.slice(0, 3).forEach((l, i) => { const ts = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); ts.setAttribute('x', '0'); ts.setAttribute('y', String(8 + i * 24)); ts.textContent = l; t2.append(ts); });
  }

  /* ---------------- British ships on the sea, and the Kandyan cannons ----------------
     A ship sails across the horizon every little while. Touch the sea or the sky to aim: the nearer cannon turns,
     fires, and the ball flies to that spot. If it lands on a ship, the ship catches fire and sinks; if not, a splash.
     It is aiming: the ships keep moving, so the kids have to aim a little ahead. */
  let ships = [], shipTimer = null, balls = 0;
  const SHIP_Y = 172, SHIP_K = 0.3;
  function scheduleShip(ms) { clearTimeout(shipTimer); shipTimer = setTimeout(spawnShip, ms || 10000 + Math.random() * 9000); }
  function spawnShip() {
    shipTimer = null;
    const svg = redSvg, sea = svg && svg.isConnected && svg.querySelector('#kdSea');
    if (!sea || document.hidden || ships.length >= 2) return scheduleShip(6000);
    const right = Math.random() < 0.5, x0 = right ? -120 : 1120, x1 = right ? 1120 : -120, dur = 24000 + Math.random() * 8000;
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    el.setAttribute('class', 'kd-ship');
    el.style.transform = `translate(${x0}px,${SHIP_Y}px)`;
    const look = n => `<g transform="scale(${right ? SHIP_K : -SHIP_K} ${SHIP_K})">${chibi(n, 1)}</g>`;
    el.innerHTML = `<g class="kd-bob"><g class="kd-hull"><g class="s0">${look('kd_ship')}</g><g class="s1" style="display:none">${look('kd_ship_fire')}</g></g></g>`;
    sea.append(el);
    const sh = { el, x0, x1, dur, hit: false };
    ships.push(sh);
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = `transform ${dur}ms linear`; el.style.transform = `translate(${x1}px,${SHIP_Y}px)`; }));
    sh.gone = setTimeout(() => { el.remove(); ships = ships.filter(x => x !== sh); }, dur + 200);
    scheduleShip();
  }
  function toScene(svg, cx, cy) {
    const m = svg.getScreenCTM();
    return m ? new DOMPoint(cx, cy).matrixTransform(m.inverse()) : null;
  }
  function aimAndFire(svg, S, x, y) {
    if (balls >= 2) return;   // two balls in the air at most
    S = S || (g.Folk && Folk.Sound) || null;
    const i = x < 500 ? 0 : 1, c = CANNONS[i];
    const ang = Math.atan2(y - c.y, x - c.x) * 180 / Math.PI;
    const barrel = svg.querySelector('#kdBarrel' + i);
    if (barrel) barrel.style.transform = `rotate(${ang.toFixed(1)}deg)`;
    const mx = c.x + Math.cos(ang * Math.PI / 180) * 60, my = c.y + Math.sin(ang * Math.PI / 180) * 60;
    setTimeout(() => {
      try { S && S.salute && S.salute(); } catch (e) { /* ignore */ }
      addFx(svg, mx, my, '<circle r="12" fill="#eceff1" opacity=".9"/><circle cx="10" cy="-6" r="8" fill="#eceff1" opacity=".8"/>', 'kd-smoke', 1400);
      const ball = addFx(svg, mx, my, `<circle r="6" fill="#212121" stroke="#000" stroke-width="1.5"/>`);
      balls++;
      const t0 = performance.now(), dur = 520 + Math.hypot(x - mx, y - my) * 0.6, peak = Math.min(my, y) - 60;
      (function step(now) {
        if (!ball || !ball.isConnected) { balls--; return; }
        const k = Math.min(1, (now - t0) / dur), u = 1 - k;
        const bx = u * u * mx + 2 * u * k * ((mx + x) / 2) + k * k * x, by = u * u * my + 2 * u * k * peak + k * k * y;
        ball.setAttribute('transform', `translate(${bx.toFixed(1)} ${by.toFixed(1)}) scale(${(1 - k * 0.5).toFixed(2)})`);
        if (k < 1) return requestAnimationFrame(step);
        ball.remove(); balls--; land(svg, S, x, y);
      })(t0);
    }, 160);
  }
  function land(svg, S, x, y) {
    const m = svg.getScreenCTM();
    const target = ships.find(sh => {
      if (sh.hit || !m) return false;
      const b = sh.el.querySelector('.kd-hull').getBoundingClientRect();
      const p = new DOMPoint(b.left, b.top).matrixTransform(m.inverse()), q = new DOMPoint(b.right, b.bottom).matrixTransform(m.inverse());
      return x > p.x - 8 && x < q.x + 8 && y > p.y - 8 && y < q.y + 12;
    });
    if (!target) {   // a miss: a splash on the sea, a puff in the sky
      const inSea = y > 96 && y < 204;
      addFx(svg, x, y, inSea ? '<path d="M-14 0 Q-10 -22 -4 -6 Q0 -30 4 -6 Q10 -22 14 0Z" fill="#e1f5fe" stroke="#81d4fa" stroke-width="2"/>' : '<circle r="10" fill="#eceff1" opacity=".8"/>', 'kd-smoke', 900);
      try { S && S.tap(5); } catch (e) { /* ignore */ }
      return;
    }
    // a hit: the ship stops, catches fire and sinks
    target.hit = true; clearTimeout(target.gone);
    const now = getComputedStyle(target.el).transform, mm = now && now !== 'none' ? new DOMMatrix(now) : null;
    target.el.style.transition = 'none'; target.el.style.transform = `translate(${mm ? mm.e : x}px,${SHIP_Y}px)`;
    target.el.querySelector('.s0').style.display = 'none'; target.el.querySelector('.s1').style.display = '';
    addFx(svg, x, y, '<path d="M0 -22 L7 -7 L24 -9 L12 3 L19 20 L2 9 L-12 22 L-7 4 L-24 -2 L-5 -7Z" fill="#ffca28" stroke="#ef6c00" stroke-width="2"/>', 'kd-smoke', 800);
    try { S && S.salute && S.salute(); S && S.crackle && setTimeout(() => S.crackle(), 300); } catch (e) { /* ignore */ }
    setTimeout(() => target.el.querySelector('.kd-hull').classList.add('kd-sink'), 700);
    setTimeout(() => { cheer(svg, S); }, 900);
    setTimeout(() => { target.el.remove(); ships = ships.filter(sh => sh !== target); }, 3600);
  }

  /* ---------------- music: the real-drum recording ---------------- */
  let buf = null, loading = null;
  function music(I, bus, t0) {
    const ctx = bus.context;
    if (!buf) {
      if (!loading) loading = fetch('audio/yuda-bera.mp3').then(r => r.arrayBuffer()).then(a => new Promise((ok, no) => ctx.decodeAudioData(a, ok, no))).then(b => { buf = b; }).catch(() => { loading = null; });
      // while it loads: a few geta bera strokes, then try again
      for (let k = 0; k < 4; k++) I.doum(t0 + k * 0.5, 0.3, bus);
      return t0 + 2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf; src.connect(bus); src.start(t0);
    return t0 + buf.duration;
  }

  /* ---------------- the app dressed for the troop ---------------- */
  const IK = 'stroke="#3a1f12" stroke-width="2.2" stroke-linejoin="round"';
  const shieldSvg = (x, y, r, lit = true) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${lit ? '#7f1914' : '#cfd8dc'}" ${IK}/><circle cx="${x}" cy="${y}" r="${r * .7}" fill="none" stroke="${lit ? GOLD : '#b0bec5'}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="${r * .28}" fill="${lit ? GOLD : '#b0bec5'}" ${IK}/>`;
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
        <rect x="24" y="96" width="192" height="96" rx="6" fill="#8b4a1c" ${IK}/>
        <rect x="24" y="96" width="192" height="10" fill="${MAROON}" ${IK}/><rect x="24" y="182" width="192" height="10" fill="${MAROON}" ${IK}/>
        ${[48, 192].map(x => `<rect x="${x - 6}" y="96" width="12" height="96" fill="${GOLD}" ${IK}/>`).join('')}
        ${shieldSvg(120, 144, 28)}
      </g>
      <g class="lid">
        <path d="M16 102 L24 72 L216 72 L224 102Z" fill="#6d3a1a" ${IK}/>
        <path d="M24 80 L216 80" stroke="${GOLD}" stroke-width="5"/>
      </g>
    </svg>`;
  }
  const svgOf = (name, vb, w, h) => `<svg viewBox="${vb}" width="${w}" height="${h}">${(g.Chibi && g.Chibi[name]) || ''}</svg>`;
  const DECOR = [
    () => svgOf('kd_flag_lion', '-5 -70 200 140', 40, 28), () => svgOf('kd_flag_weapons', '-5 -70 200 140', 40, 28),
    () => svgOf('kd_flag_elephant', '-5 -70 200 140', 40, 28), () => svgOf('kd_shield', '-40 -80 80 80', 26, 26),
    () => svgOf('kd_flag_horse', '-5 -70 200 140', 40, 28)
  ];
  const SKIN = {
    pettiya: chest,
    pahana: lit => `<svg class="pahana${lit ? ' lit' : ''}" viewBox="0 0 40 52" aria-hidden="true"><g class="flame-g">${shieldSvg(20, 28, 16, lit)}${lit ? '<circle cx="20" cy="28" r="20" fill="#ffd54f" opacity=".22"/>' : ''}</g></svg>`,
    petals: DECOR,
    icons: {
      pettiya: `<path d="M6 22 L8 14 L40 14 L42 22Z" fill="#6d3a1a" ${IK}/><rect x="7" y="22" width="34" height="18" rx="2" fill="#8b4a1c" ${IK}/>${shieldSvg(24, 31, 6)}`,
      soundAll: `<rect x="6" y="16" width="32" height="18" rx="9" fill="#f3e2bf" ${IK}/><ellipse cx="6" cy="25" rx="4" ry="9" fill="#e0c8a0" ${IK}/><ellipse cx="38" cy="25" rx="4" ry="9" fill="#e0c8a0" ${IK}/><path d="M10 18 L16 32 L22 18 L28 32 L34 18" stroke="${MAROON}" stroke-width="2" fill="none"/>`,
      soundOff: `<g opacity=".6"><rect x="6" y="16" width="32" height="18" rx="9" fill="#eee" ${IK}/></g><path d="M8 40 L40 8" stroke="#b3261e" stroke-width="4" stroke-linecap="round"/>`,
      meet: `<path d="M2 40 L14 18 L22 30 L30 14 L46 40Z" fill="#7aae7c" ${IK}/><circle cx="38" cy="10" r="5" fill="#ffb74d" ${IK}/>`,
      lotus: shieldSvg(24, 24, 17),
      araliya: `<g transform="translate(4 10) scale(.2)">${(g.Chibi && g.Chibi.kd_flag_lion) ? `<g transform="translate(0 60)">${g.Chibi.kd_flag_lion}</g>` : ''}</g>`
    }
  };

  const pl = i => (s, d, r) => { s && s.pluck(i); r(d, 'hop', 700); };
  const STROLL = {
    cast: {
      girl1: ['kd_girl1', 'kd_girl1_cheer', pl(0), 'singing'], girl2: ['kd_girl2', 'kd_girl2_cheer', pl(2), 'singing'],
      girl3: ['kd_girl3', 'kd_girl3_cheer', pl(4), 'singing'],
      spear: ['kd_spear', 'kd_spear_cheer', (s, d, r) => { s && s.dum(); r(d, 'hop', 700); }],
      sword: ['kd_sword', 'kd_sword_cheer', (s, d, r) => { s && s.dum(); r(d, 'hop', 700); }],
      ang: ['kd_ang1_stance', 'kd_ang1_kick', (s, d, r) => { s && s.drum && s.drum('thammettama'); r(d, 'hop', 700); }]
    },
    pool: ['spear', 'girl1', 'ang', 'girl2', 'sword', 'girl3', 'spear', 'ang', 'girl2'],
    big: [], views: {}, speed: {}, decor: DECOR,
    finale: {
      back: ['spear', 'girl1', 'girl2', 'girl3', 'sword', 'ang'], backNarrow: ['girl1', 'girl2', 'girl3', 'ang'],
      front: ['ang', 'girl3', 'spear'], frontNarrow: ['girl3', 'ang'],
      sound(s, T) { T(() => s.drum && s.drum('geta'), 3300); T(() => s.drum && s.drum('thammettama'), 4300); T(() => s.star(), 5200); }
    }
  };

  Scene.addTheme({
    id: 'kandyan',
    skin: SKIN,
    stroll: STROLL,
    music,
    build,
    laughs: [],
    reveal(ov, { S }) {
      revealTitle(ov, 'Ayubowan! ⚔️', t('rv.kandyan.sub'));
      rain(ov, 44, i => DECOR[i % DECOR.length]());
      if (S) { S.drum && S.drum('geta'); setTimeout(() => S.drum && S.drum('thammettama'), 900); setTimeout(() => S.star(), 1800); }
      return 3800;
    },
    react: {
      // a girl draws her sword and leads the troop: everyone fires, every soldier runs
      girl: (t, { svg, S, play }) => { play(t, 'hop', 700); S && S.pluck(+t.dataset.note || 1); volley(svg, S); },
      musket: (t, { svg, S }) => {
        const m = svg.getScreenCTM(), b = t.getBoundingClientRect();
        if (m && b.width) { const p = new DOMPoint(b.left + b.width * .75, b.top + b.height * .1).matrixTransform(m.inverse()); smoke(svg, p.x, p.y); }
        try { S && S.salute && S.salute(); } catch (e) { /* ignore */ }
        const r = reds.filter(x => !x.done).sort((a, b2) => a.x1 - b2.x1)[0];
        if (r) scare(svg, S, r);
      },
      swordman: (t, { S }) => { S && S.dum(); },
      troop: (t, { S, play }) => { play(t, 'hop', 700); S && S.dum(); },
      drummer: (t, { S }) => { try { S && S.drum && S.drum(t.dataset.drum); } catch (e) { /* ignore */ } },   // turns to face you and drums
      drum: (t, { S, play }) => { play(t, 'hop', 700); S && S.drum && S.drum(t.dataset.drum === 'horanewa' ? 'geta' : t.dataset.drum); },
      elephant: (t, { S }) => { S && S.trumpet && S.trumpet(); },   // it turns to face you and trumpets
      // an angampora fighter: a kick when touched
      ang: (t, { svg, S }) => strike(svg, S),
      gunner: (t, { svg, S }) => fire(svg, S),
      red: (t, { svg, S }) => { const r = redOf(t); if (r && r.side === 'L') strike(svg, S, r); else fire(svg, S, r); }
    },
    tap: {
      stockade: (t, { S, play }) => { play(t, 'hop', 700); S && S.dum(); }
    },
    start(svg, c) {
      redSvg = svg; reds = []; ships = []; balls = 0; scheduleRed(6000); scheduleShip(4000); angLoop(svg);
      const aim = svg.querySelector('#kdAim');
      const onAim = e => { e.stopPropagation(); const p = toScene(svg, e.clientX, e.clientY); if (p) aimAndFire(svg, c && c.S, p.x, p.y); };
      if (aim) aim.addEventListener('click', onAim);
      const box = svg.querySelector('.sbox');
      const onHist = () => history(svg);
      if (box) { box.addEventListener('click', onHist); box.addEventListener('pointerenter', onHist); }
      return () => {
        clearTimeout(redTimer); clearTimeout(shipTimer); clearInterval(angTimer);
        reds.forEach(r => clearTimeout(r.auto)); ships.forEach(sh => clearTimeout(sh.gone)); reds = []; ships = []; redSvg = null;
        if (aim) aim.removeEventListener('click', onAim);
        if (box) { box.removeEventListener('click', onHist); box.removeEventListener('pointerenter', onHist); }
      };
    }
  });
})(window);
