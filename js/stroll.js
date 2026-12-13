/* Appachchi's Box — friends who walk across the page while the kids do their cards,
   and the finale when all the cards are done. The drawings come from js/chibi.js. */
(function (g) {
  'use strict';
  const C = () => g.Chibi || {};
  const S = () => (g.Folk ? Folk.Sound : null);
  // people are framed tightly so they look big; items (flags, horns) may reach outside the frame
  const VIEW = '-100 -330 210 345', VIEW_BIG = '-130 -300 300 315';

  // side view, front view, what they do when greeted (a name below, or a function (sound, figure, restart)),
  // and, for a theme's own cast, the class they wear while performing in the finale
  const CAST = {
    cat: ['s_balal', 'balal_rala', 'meow'],
    dog: ['s_balu', 'balu_rala', 'woof'],
    geta: ['s_geta', 'geta', 'drum'],
    dawula: ['s_dawula', 'dawula', 'drum'],
    horanewa: ['s_horanewa', 'horanewa', 'drum'],
    thammettama: ['s_thammettama', 'thammettama', 'drum'],
    udekki: ['s_udekki', 'udekki', 'drum'],
    raban: ['s_raban', 'raban', 'drum'],
    soldier: ['s_soldier', 'soldier', 'spear'],
    nilame: ['s_nilame', 'nilame', 'bow'],
    andare: ['s_andare', 'andare_laugh', 'laugh'],
    gamarala: ['s_gamarala', 'gamarala_laugh', 'laugh'],
    aliya: ['s_aliya', 'aliya', 'trumpet'],
    nettuwa: ['s_nettuwa', 'nettuwa', 'dance'],
    flag: ['s_flag', 'flag', 'wave'],
    kuda: ['s_kuda', 'kuda', 'wave']
  };

  /* ---------------- what this theme brings (the Perahera village unless a theme says otherwise) ----------------
     A theme passes { cast, pool, big, speed, finale: { back, front, backNarrow, frontNarrow, sound(s, T) }, decor: [fn → svg] } */
  let P = null;
  const pack = () => P || DEFAULT;
  function setTheme(p) {
    P = p ? Object.assign({}, DEFAULT, p, { finale: Object.assign({}, DEFAULT.finale, p.finale || {}) }) : null;
    if (layer) layer.querySelectorAll('.stroller').forEach(d => d.remove());
  }

  let layer = null;
  function getLayer() {
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'stroll';
      layer.setAttribute('aria-hidden', 'true');
      document.body.append(layer);
    }
    return layer;
  }

  function restart(el, cls, ms) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(el['_' + cls]); el['_' + cls] = setTimeout(() => el.classList.remove(cls), ms);
  }

  // build one character: a side view that walks, and a front view shown when they face you
  function figure(kind, toLeft) {
    const [side, front, act] = pack().cast[kind];
    const big = pack().big.includes(kind);
    const d = document.createElement('div');
    d.className = 'stroller ' + (toLeft ? 'toleft' : 'toright') + (act === 'drum' ? ' drumming' : '') + (big ? ' big' : '');
    d.dataset.kind = kind;
    d.dataset.act = typeof act === 'string' ? act : 'own';
    // drawings are our own constant SVG from chibi.js; no outside text goes in here
    const view = (pack().views || {})[kind] || (big ? VIEW_BIG : VIEW);
    d.innerHTML = `<div class="sflip"><div class="sbob"><svg viewBox="${view}"><g class="side">${C()[side] || ''}</g><g class="front">${C()[front] || ''}</g></svg></div></div>`;
    return d;
  }

  // turn to face you, and do your thing
  function greet(d) {
    const s = S();
    const now = Date.now();
    d.classList.add('facing');
    if (now - (d._last || 0) < 800) return;   // one hover + one tap is one greeting
    d._last = now;
    if (s) s.unlock();
    const own = (pack().cast[d.dataset.kind] || [])[2];
    if (typeof own === 'function') { own(s, d, restart); return; }
    switch (d.dataset.act) {
      case 'meow': s && s.meow(); restart(d, 'hop', 700); break;
      case 'woof': s && s.woof(); restart(d, 'hop', 700); break;
      case 'drum': s && s.drum(d.dataset.kind); restart(d, 'hit', 1400); break;
      case 'spear': s && s.dum(); restart(d, 'salute', 1800); break;
      case 'bow': s && s.star(); restart(d, 'bow', 2200); break;
      case 'laugh': s && s.laugh(); restart(d, 'laughing', 2200); break;
      case 'trumpet': s && s.trumpet(); restart(d, 'hop', 700); break;
      case 'dance': s && s.drum('thammettama'); restart(d, 'spin', 1000); break;
      case 'wave': s && s.star(); restart(d, 'hop', 700); break;
    }
  }
  function stopWalking(d, on) {
    d._hold = Math.max(0, (d._hold || 0) + (on ? 1 : -1));
    d.style.animationPlayState = d._hold ? 'paused' : '';
  }
  function interactive(d, onRelease) {
    let hover = false, timer = null;
    const release = ms => {
      clearTimeout(timer);
      timer = setTimeout(() => { if (!d.classList.contains('arrived')) d.classList.remove('facing'); stopWalking(d, false); if (onRelease) onRelease(); }, ms);
    };
    d.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || hover) return;
      hover = true; clearTimeout(timer);
      if (!d.classList.contains('facing')) stopWalking(d, true);
      greet(d);
    });
    d.addEventListener('pointerleave', e => {
      if (e.pointerType !== 'mouse' || !hover) return;
      hover = false; release(500);
    });
    d.addEventListener('click', () => {
      clearTimeout(timer);
      if (!d.classList.contains('facing')) stopWalking(d, true);
      greet(d);
      if (!hover) release(2400);
    });
  }

  /* ---------------- walkers while the kids do their cards ---------------- */
  let strolling = false, spawnTimer = null;
  // Balal Rala, Balu Rala and the elephant come most often
  const POOL = ['cat', 'dog', 'aliya', 'cat', 'dog', 'aliya', 'cat', 'dog', 'geta', 'dawula', 'horanewa', 'thammettama', 'udekki', 'raban',
    'soldier', 'soldier', 'andare', 'gamarala', 'nilame', 'nettuwa', 'flag', 'kuda'];
  const MAX_AT_ONCE = 3;

  function spawn() {
    if (!strolling || document.visibilityState !== 'visible') return;
    const L = getLayer();
    const busy = [...L.querySelectorAll('.stroller.walker')];
    if (busy.length >= MAX_AT_ONCE) return;
    // leave a gap after the last one that set off the same way, so they don't walk on top of each other
    const taken = new Set(busy.map(b => b.dataset.kind));
    const choices = pack().pool.filter(k => !taken.has(k));
    if (!choices.length) return;
    const kind = choices[Math.floor(Math.random() * choices.length)];
    let toLeft = Math.random() < 0.5;
    const last = busy[busy.length - 1];
    if (last && (Date.now() - last._born) < 3500) toLeft = !last.classList.contains('toleft');
    const d = figure(kind, toLeft);
    d.classList.add('walker');
    const w = g.innerWidth || 800;
    const secs = Math.max(8, (w + 300) / ((pack().speed || {})[kind] || 85));
    d._born = Date.now();
    d.style.animationDuration = secs + 's';
    d.style.bottom = (Math.random() < 0.5 ? 0 : 10) + 'px';
    d.addEventListener('animationend', e => { if (e.target === d) d.remove(); });
    interactive(d);
    L.append(d);
    // Andare and Gamarala stop half way, turn to you and laugh, then walk on
    if (pack().cast[kind][2] === 'laugh') {
      setTimeout(() => {
        if (!d.isConnected || d.classList.contains('facing')) return;
        stopWalking(d, true); greet(d);
        setTimeout(() => { d.classList.remove('facing'); stopWalking(d, false); }, 2400);
      }, secs * 450);
    }
  }

  function startStroll() {
    if (strolling) return;
    strolling = true;
    document.body.classList.add('strolling');
    clearInterval(spawnTimer);
    setTimeout(spawn, 700);
    setTimeout(spawn, 2600);
    spawnTimer = setInterval(() => { if (Math.random() < 0.85) spawn(); }, 2200);
  }
  function stopStroll() {
    strolling = false;
    clearInterval(spawnTimer);
    document.body.classList.remove('strolling');
    if (layer) layer.querySelectorAll('.stroller.walker').forEach(d => d.remove());
  }

  /* ---------------- falling Sinhala decorations ---------------- */
  const PINK = '#f48fb1', PINK2 = '#e5739d', GOLD = '#f2b705', GOLD2 = '#d99a00', RED = '#c62828', INK = '#3a1f12';
  const DECOR = [
    // lotus (nelum mala)
    () => `<svg viewBox="-30 -30 60 50" width="54" height="45">${[-60, -30, 0, 30, 60].map(a => `<ellipse cx="0" cy="-10" rx="8" ry="18" fill="${PINK}" stroke="${PINK2}" stroke-width="1.5" transform="rotate(${a} 0 8)"/>`).join('')}<path d="M-20 10 Q0 20 20 10" stroke="#43a047" stroke-width="3" fill="none"/></svg>`,
    // clay lamp (pahana) with its flame
    () => `<svg viewBox="-24 -36 48 50" width="44" height="46"><path d="M-20 0 Q0 16 20 0 Z" fill="#b5651d" stroke="${INK}" stroke-width="1.5"/><path d="M14 -2 L22 -6" stroke="${INK}" stroke-width="2"/><path d="M20 -30 C28 -18 26 -10 20 -6 C14 -10 12 -18 20 -30Z" fill="#ff9800"/><path d="M20 -20 C23 -15 22 -11 20 -9 C18 -11 17 -15 20 -20Z" fill="#fff3b0"/></svg>`,
    // eight-petal temple flower in gold and red
    () => `<svg viewBox="-24 -24 48 48" width="40" height="40">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="0" cy="-12" rx="5.5" ry="11" fill="${GOLD}" stroke="${GOLD2}" stroke-width="1" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="${RED}" stroke="${GOLD2}" stroke-width="1.5"/></svg>`,
    // a curl of liyawela (vine)
    () => `<svg viewBox="-30 -20 60 40" width="56" height="38"><path d="M-26 8 Q-14 -16 0 0 Q14 16 26 -8" stroke="${GOLD2}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="-26" cy="8" r="4" fill="${RED}"/><circle cx="26" cy="-8" r="4" fill="${RED}"/><ellipse cx="-6" cy="-8" rx="4" ry="8" fill="#43a047" transform="rotate(-40 -6 -8)"/><ellipse cx="8" cy="10" rx="4" ry="8" fill="#43a047" transform="rotate(40 8 10)"/></svg>`,
    // a little sesath (sun shade)
    () => `<svg viewBox="-24 -24 48 48" width="38" height="38">${[...Array(12)].map((_, i) => `<path d="M0 0 L0 -22" stroke="${GOLD2}" stroke-width="2.5" transform="rotate(${i * 30})"/>`).join('')}<circle r="14" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/><circle r="8" fill="${RED}"/><circle r="3" fill="#fff"/></svg>`
  ];
  function decorations(n) {
    const reduce = g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) n = Math.min(n, 8);
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'fallbit decor';
      const decor = pack().decor;
      s.innerHTML = decor[i % decor.length]();
      s.style.left = (Math.random() * 96) + 'vw';
      s.style.animationDuration = 5 + Math.random() * 3 + 's';
      s.style.animationDelay = Math.random() * 2.5 + 's';
      s.style.setProperty('--sway', (Math.random() * 70 - 35).toFixed(0) + 'px');
      document.body.append(s);
      setTimeout(() => s.remove(), 11500);
    }
  }

  /* ---------------- the finale: everyone comes to celebrate ---------------- */
  let finaleTimers = [];
  function clearFinale() {
    finaleTimers.forEach(clearTimeout); finaleTimers = [];
    if (layer) layer.querySelectorAll('.stroller.fin').forEach(d => d.remove());
    document.body.classList.remove('celebrating');
  }
  function finale() {
    stopStroll(); clearFinale();
    const L = getLayer();
    const narrow = (g.innerWidth || 800) < 620;
    const F = pack().finale;
    const back = narrow ? F.backNarrow : F.back;
    const front = narrow ? F.frontNarrow : F.front;
    document.body.classList.add('celebrating');
    const T = (fn, ms) => finaleTimers.push(setTimeout(fn, ms));
    const people = [];
    [[back, 'row-back'], [front, 'row-front']].forEach(([row, cls]) => {
      row.forEach((kind, i) => {
        const pos = (i + 0.5) / row.length;                 // where they stand, 0..1 across the page
        const fromLeft = pos < 0.5;
        const d = figure(kind, !fromLeft);
        d.classList.add('fin', cls);
        d.style.left = `calc(${(pos * 100).toFixed(1)}% - var(--fw) / 2)`;
        d.style.setProperty('--from', fromLeft ? '-70vw' : '70vw');
        d.style.animationDelay = (i * 0.15) + 's';
        interactive(d);
        L.append(d);
        people.push(d);
      });
    });
    decorations(26);
    // they arrive, turn to the front and perform
    T(() => people.forEach(d => {
      d.classList.add('facing', 'arrived');
      const a = d.dataset.act;
      if (a === 'drum') d.classList.add('playing');
      if (a === 'spear') d.classList.add('spearup');
      if (a === 'bow') d.classList.add('bowing');
      if (a === 'laugh') d.classList.add('laughloop');
      const own = pack().cast[d.dataset.kind][3];
      if (own) d.classList.add(own);
    }), 3300);
    const s = S();
    if (s) F.sound(s, T, back);
    T(() => decorations(30), 3600);
    // then they wave goodbye and walk off the way they came
    T(() => people.forEach(d => {
      d.classList.remove('facing', 'playing', 'spearup', 'bowing', 'laughloop', 'arrived');
      d.classList.add('leaving');
    }), 15500);
    T(clearFinale, 19500);
  }

  const DEFAULT = {
    cast: CAST, pool: POOL, big: ['aliya'], speed: { gamarala: 60, aliya: 70 }, decor: DECOR,
    finale: {
      back: ['horanewa', 'geta', 'dawula', 'thammettama', 'udekki', 'raban'], backNarrow: ['geta', 'horanewa', 'dawula', 'thammettama'],
      front: ['soldier', 'andare', 'nilame', 'gamarala', 'soldier'], frontNarrow: ['soldier', 'andare', 'nilame', 'gamarala'],
      sound(s, T, back) {
        back.forEach((k, i) => T(() => s.drum(k), 3400 + i * 900));
        T(() => s.dum(), 3400);
        T(() => s.laugh(), 3400 + back.length * 900);
        T(() => s.star(), 4300);
      }
    }
  };

  // called by kids.js whenever the screen changes
  function screen(id) {
    if (id === 'msg' || id === 'card') { clearFinale(); startStroll(); }
    else if (id !== 'end') { stopStroll(); clearFinale(); }
    else stopStroll();
  }

  g.Stroll = { screen, finale, decorations, setTheme };
})(window);
