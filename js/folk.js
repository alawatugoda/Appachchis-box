/* Appachchi's Box — Sri Lankan folk theme: drawings (SVG), sounds (Web Audio) and little animations.
   Everything here is drawn and composed in code: no image or music files, no copyrighted material. */
(function (g) {
  'use strict';

  /* =================== DRAWINGS =================== */
  const GOLD = '#f2b705', RED = '#9b1c1c', RED2 = '#b3261e', GREEN = '#2e7d32', BRASS = '#d4a017', PINK = '#f48fb1', PINK2 = '#e5739d';

  function lotus(cx, cy, s) {
    const petal = 'M0 -26 C10 -14 10 4 0 12 C-10 4 -10 -14 0 -26Z';
    return `<g transform="translate(${cx} ${cy}) scale(${s})">
      <path d="${petal}" fill="${PINK2}" transform="rotate(-68 0 12) scale(.85)"/>
      <path d="${petal}" fill="${PINK2}" transform="rotate(68 0 12) scale(.85)"/>
      <path d="${petal}" fill="${PINK}" transform="rotate(-34 0 12)"/>
      <path d="${petal}" fill="${PINK}" transform="rotate(34 0 12)"/>
      <path d="${petal}" fill="#f8bbd0"/>
      <path d="M-22 13 Q0 24 22 13" stroke="${GOLD}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  function vine(x0, x1, y, w) {
    // a liyawela (creeper) squiggle with little curls
    let d = `M${x0} ${y}`;
    for (let x = x0; x < x1; x += 24) d += ` c6 -9 12 -9 12 0 s6 9 12 0`;
    let curls = '';
    for (let x = x0 + 6; x < x1 - 6; x += 24) curls += `<circle cx="${x}" cy="${y - 7}" r="2.2" fill="${GOLD}"/>`;
    return `<path d="${d}" stroke="${GOLD}" stroke-width="${w || 2.5}" fill="none" stroke-linecap="round"/>${curls}`;
  }

  /* a theme can dress the app in its own things: the box, the icons, the pahan and the falling bits.
     skin = { pettiya() → svg, icons: { name: svg inside a 48×48 box }, pahana(lit) → svg, petals: [() → svg] } */
  let SKIN = null;
  const skinWatchers = [];
  function setSkin(sk) {
    SKIN = sk || null;
    // anything already on the page changes into the new world's things: icons, the box, the pahan (candles at Christmas)
    document.querySelectorAll('.fico[data-icon]').forEach(n => { n.innerHTML = `<svg viewBox="0 0 48 48">${(SKIN && SKIN.icons && SKIN.icons[n.dataset.icon]) || ICONS[n.dataset.icon] || ''}</svg>`; });
    document.querySelectorAll('.pico').forEach(n => { n.innerHTML = SVG.pahana(true); });
    document.querySelectorAll('.lamps').forEach(row => { row.querySelectorAll('.pahana').forEach(p => { const t = document.createElement('div'); t.innerHTML = SVG.pahana(p.classList.contains('lit')); p.replaceWith(t.firstElementChild); }); });
    skinWatchers.forEach(fn => { try { fn(); } catch (e) { /* ignore */ } });
  }
  function onSkin(fn) { skinWatchers.push(fn); }

  const SVG = {
    pettiya: () => (SKIN && SKIN.pettiya ? SKIN.pettiya() : SVG.pettiyaPerahera()),
    pettiyaPerahera: () => {
      let rays = '';
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        rays += `<line x1="${120 + Math.cos(a) * 40}" y1="${96 + Math.sin(a) * 40}" x2="${120 + Math.cos(a) * 118}" y2="${96 + Math.sin(a) * 118}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>`;
      }
      return `<svg class="pettiya" viewBox="0 0 240 210" aria-hidden="true">
        <g class="rays">${rays}</g>
        <ellipse cx="120" cy="198" rx="96" ry="8" fill="rgba(0,0,0,.13)"/>
        <g class="box-body">
          <rect x="24" y="96" width="192" height="96" rx="9" fill="${RED}"/>
          <rect x="24" y="104" width="192" height="7" fill="${GOLD}"/>
          <rect x="24" y="111" width="192" height="3" fill="#1d1d1d"/>
          <rect x="24" y="114" width="192" height="3" fill="${GREEN}"/>
          <rect x="24" y="171" width="192" height="3" fill="${GREEN}"/>
          <rect x="24" y="174" width="192" height="3" fill="#1d1d1d"/>
          <rect x="24" y="177" width="192" height="7" fill="${GOLD}"/>
          ${lotus(120, 143, 0.95)}
          <circle cx="48" cy="144" r="6" fill="${GOLD}"/><circle cx="48" cy="144" r="2.5" fill="${RED}"/>
          <circle cx="192" cy="144" r="6" fill="${GOLD}"/><circle cx="192" cy="144" r="2.5" fill="${RED}"/>
        </g>
        <g class="lid">
          <rect x="16" y="60" width="208" height="40" rx="11" fill="${RED2}"/>
          <rect x="16" y="70" width="208" height="6" fill="${GOLD}"/>
          ${vine(28, 212, 90, 2.5)}
          <rect x="106" y="94" width="28" height="18" rx="4" fill="${BRASS}"/>
          <circle cx="120" cy="103" r="3" fill="#7a5a00"/>
          <circle cx="120" cy="56" r="8" fill="${BRASS}"/>
        </g>
      </svg>`;
    },

    elephant: () => `<svg class="ele" viewBox="0 0 240 180" aria-hidden="true">
      <g class="ele-body">
        <path d="M34 84 q-16 12 -12 34" stroke="#8d939b" stroke-width="5" fill="none" stroke-linecap="round"/>
        <g class="leg l1"><rect x="52" y="104" width="24" height="56" rx="9" fill="#7b8189"/></g>
        <g class="leg l3"><rect x="132" y="104" width="24" height="56" rx="9" fill="#7b8189"/></g>
        <ellipse cx="110" cy="90" rx="80" ry="48" fill="#9aa0a8"/>
        <g class="leg l2"><rect x="80" y="108" width="25" height="56" rx="9" fill="#9aa0a8"/></g>
        <g class="leg l4"><rect x="160" y="106" width="25" height="56" rx="9" fill="#9aa0a8"/></g>
        <path d="M44 68 Q110 38 178 68 L182 122 Q110 138 40 122 Z" fill="${RED2}" stroke="${GOLD}" stroke-width="4"/>
        ${[56, 72, 88, 104, 120, 136, 152, 168].map(x => `<circle cx="${x}" cy="127" r="3.2" fill="${GOLD}"/>`).join('')}
        ${lotus(111, 96, 0.55)}
        <circle cx="186" cy="70" r="36" fill="#9aa0a8"/>
        <ellipse cx="166" cy="76" rx="16" ry="26" fill="#8d939b"/>
        <path d="M172 38 Q204 34 216 58 L208 94 Q192 88 180 90 Z" fill="${RED2}" stroke="${GOLD}" stroke-width="3"/>
        <circle cx="196" cy="52" r="3" fill="${GOLD}"/><circle cx="206" cy="64" r="3" fill="${GOLD}"/>
        <path class="trunk" d="M210 84 Q224 112 216 138 Q212 150 222 150" stroke="#9aa0a8" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M202 98 Q216 108 228 103" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="198" cy="70" r="3.6" fill="#2b2335"/>
      </g>
    </svg>`,

    pahana: lit => (SKIN && SKIN.pahana ? SKIN.pahana(lit) : SVG.pahanaPerahera(lit)),
    pahanaPerahera: lit => `<svg class="pahana${lit ? ' lit' : ''}" viewBox="0 0 40 52" aria-hidden="true">
      <g class="flame-g"><path d="M20 4 C27 15 27 22 20 27 C13 22 13 15 20 4Z" fill="#ff9800"/>
      <path d="M20 12 C23 17 23 21 20 24 C17 21 17 17 20 12Z" fill="#fff3b0"/></g>
      <path d="M3 28 Q20 47 37 28 Z" fill="#a0522d"/>
      <path d="M33 29 L40 25 L36 32Z" fill="#a0522d"/>
      <path d="M8 31 Q20 38 32 31" stroke="#d2884f" stroke-width="2" fill="none"/>
      <rect x="15" y="38" width="10" height="8" fill="#8b4513"/>
      <ellipse cx="20" cy="47" rx="11" ry="3.5" fill="#8b4513"/>
    </svg>`,

    petal: () => `<svg viewBox="0 0 20 30" width="20" height="30"><path d="M10 0 C20 10 18 24 10 30 C2 24 0 10 10 0Z" fill="${PINK}"/><path d="M10 5 L10 25" stroke="${PINK2}" stroke-width="1"/></svg>`,
    araliya: () => `<svg viewBox="-20 -20 40 40" width="30" height="30">${[0, 72, 144, 216, 288].map(a =>
      `<ellipse cx="0" cy="-9" rx="6" ry="10.5" fill="#fffaf0" stroke="#f0dcb4" transform="rotate(${a + 12})"/>`).join('')}<circle r="5" fill="#f9c74f"/></svg>`,
    leaf: () => `<svg viewBox="0 0 30 16" width="28" height="15"><path d="M1 8 Q15 -4 29 8 Q15 20 1 8Z" fill="#43a047"/><path d="M3 8 L27 8" stroke="#2e7d32" stroke-width="1"/></svg>`
  };

  /* Liyawela band used along the top of each page */
  function liyawelaTile() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="26" viewBox="0 0 48 26">
      <rect width="48" height="26" fill="${RED}"/><rect y="0" width="48" height="3" fill="${GOLD}"/><rect y="23" width="48" height="3" fill="${GOLD}"/>
      <path d="M0 13 c6 -9 18 -9 24 0 s18 9 24 0" stroke="${GOLD}" stroke-width="2.2" fill="none"/>
      <circle cx="12" cy="7.5" r="2.4" fill="${GOLD}"/><circle cx="36" cy="18.5" r="2.4" fill="${GOLD}"/>
      <path d="M12 7.5 q4 -3 6 1" stroke="${GOLD}" stroke-width="1.4" fill="none"/>
      <path d="M36 18.5 q-4 3 -6 -1" stroke="${GOLD}" stroke-width="1.4" fill="none"/>
      <ellipse cx="24" cy="13" rx="3.2" ry="2" fill="#4caf50"/>
    </svg>`;
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }

  function applyTheme() {
    document.documentElement.style.setProperty('--liyawela', liyawelaTile());
    if (!document.querySelector('.band')) document.body.prepend(Object.assign(document.createElement('div'), { className: 'band', ariaHidden: 'true' }));
  }

  /* =================== SOUNDS =================== */
  const Sound = (function () {
    let ctx = null, master, sfx, rev = null, revIn = null, bus = null, loopTimer = null, noise = null, ducked = 0;
    let mode = 'all';
    try { mode = localStorage.getItem('pp.audio') || 'all'; } catch (e) { /* ignore */ }

    function ac() {
      if (!ctx) {
        const C = g.AudioContext || g.webkitAudioContext;
        if (!C) return null;
        ctx = new C();
        master = ctx.createGain(); master.gain.value = mode === 'off' ? 0 : 1; master.connect(ctx.destination);
        sfx = ctx.createGain(); sfx.gain.value = 0.8; sfx.connect(master);
        try {
          rev = ctx.createConvolver(); rev.buffer = impulse(2.6, 2.8);
          const wet = ctx.createGain(); wet.gain.value = 0.28; rev.connect(wet).connect(master);
          revIn = ctx.createGain(); revIn.gain.value = 0.55; revIn.connect(rev);
          sfx.connect(revIn);
        } catch (e) { rev = null; }
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    function impulse(sec, decay) {
      const len = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
      return b;
    }
    function noiseBuf() {
      if (noise) return noise;
      noise = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return noise;
    }
    function env(gn, t, peak, attack, dur) {
      gn.gain.setValueAtTime(0.0001, t);
      gn.gain.exponentialRampToValueAtTime(peak, t + attack);
      gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    }
    function tone(t, f, type, vol, dur, dest) {
      const o = ctx.createOscillator(), gn = ctx.createGain();
      o.type = type; o.frequency.value = f; env(gn, t, vol, 0.006, dur);
      o.connect(gn).connect(dest || sfx); o.start(t); o.stop(t + dur + 0.05);
    }
    function hiss(t, freq, vol, dur, dest) {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
      s.buffer = noiseBuf(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.1;
      env(gn, t, vol, 0.003, dur);
      s.connect(f).connect(gn).connect(dest || sfx); s.start(t); s.stop(t + dur + 0.05);
    }
    const hz = () => 1 + (Math.random() - 0.5) * 0.05;          // tiny pitch difference each stroke
    const hv = v => v * (0.88 + Math.random() * 0.2);             // tiny loudness difference
    function membrane(t, f, dur, vol, dest, bend) {
      [[1, 1], [1.59, 0.42], [2.14, 0.24], [2.65, 0.14], [3.16, 0.07]].forEach(([m, a], i) => {
        const o = ctx.createOscillator(), gn = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f * m * (bend || 1.07), t);
        o.frequency.exponentialRampToValueAtTime(f * m, t + 0.035);
        env(gn, t, Math.max(0.0002, vol * a), 0.002, dur / (1 + i * 0.7));
        o.connect(gn).connect(dest || sfx); o.start(t); o.stop(t + dur + 0.05);
      });
    }
    /* geta bera: open bass head (dhom), treble head (tha), damped slap (thath) */
    function getaDhom(t, v, d) { v = hv(v); membrane(t, 108 * hz(), 0.45, 0.85 * v, d, 1.12); hiss(t, 600, 0.12 * v, 0.03, d); }
    function getaTha(t, v, d) { v = hv(v); membrane(t, 300 * hz(), 0.16, 0.42 * v, d, 1.1); hiss(t, 2800, 0.3 * v, 0.025, d); }
    function getaThath(t, v, d) { v = hv(v); hiss(t, 1500, 0.5 * v, 0.045, d); membrane(t, 250 * hz(), 0.05, 0.2 * v, d); }
    /* dawula: deep hand stroke and the sharp stick (kadippuwa) */
    function dawBoom(t, v, d) { v = hv(v); membrane(t, 70 * hz(), 0.75, 1.0 * v, d, 1.2); hiss(t, 300, 0.14 * v, 0.04, d); }
    function dawStick(t, v, d) { v = hv(v); hiss(t, 4300, 0.55 * v, 0.028, d); membrane(t, 540 * hz(), 0.05, 0.22 * v, d); }
    /* thammettama: two small kettle drums hit with sticks */
    function thamm(t, high, v, d) { v = hv(v); membrane(t, (high ? 560 : 410) * hz(), 0.17, 0.42 * v, d, 1.04); hiss(t, 3400, 0.4 * v, 0.018, d); }
    /* raban: big frame drum, centre boom and edge tak */
    function rabanBoom(t, v, d) { v = hv(v); membrane(t, 92 * hz(), 0.55, 0.75 * v, d, 1.08); }
    function rabanTak(t, v, d) { v = hv(v); membrane(t, 640 * hz(), 0.08, 0.26 * v, d); hiss(t, 2100, 0.28 * v, 0.03, d); }
    /* udekki: small hour-glass drum, the player squeezes the cords to bend the note */
    function udekki(t, v, d, up) {
      v = hv(v);
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), gn = ctx.createGain(), f0 = 290 * hz();
      o.type = 'sine'; o2.type = 'sine';
      [[o, 1], [o2, 1.6]].forEach(([x, m]) => {
        x.frequency.setValueAtTime(f0 * m, t);
        x.frequency.linearRampToValueAtTime(f0 * m * (up || 1.4), t + 0.13);
        x.frequency.linearRampToValueAtTime(f0 * m * 1.15, t + 0.38);
      });
      const g2 = ctx.createGain(); g2.gain.value = 0.3; o2.connect(g2).connect(gn);
      env(gn, t, 0.42 * v, 0.004, 0.45);
      o.connect(gn).connect(d || sfx); [o, o2].forEach(x => { x.start(t); x.stop(t + 0.5); });
      hiss(t, 1900, 0.2 * v, 0.02, d);
    }
    function dum(t, vol, dest) { getaDhom(t, vol || 1, dest); }
    function ta(t, vol, dest) { getaTha(t, vol || 1, dest); }
    function bell(t, f, vol, dest) {
      vol = vol || 0.25;
      [[1, 1, 1.4], [2.76, 0.45, 0.7], [5.4, 0.22, 0.35]].forEach(([m, v, d]) => tone(t, f * m, 'sine', vol * v, d, dest));
    }
    /* a soft bamboo-flute voice */
    function flute(t, f, dur, vol, dest) {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), gn = ctx.createGain();
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 2;
      lfo.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.012, t + Math.min(0.25, dur));
      lfo.connect(lg); lg.connect(o.frequency);
      const g2 = ctx.createGain(); g2.gain.value = 0.12; o2.connect(g2).connect(gn);
      gn.gain.setValueAtTime(0.0001, t);
      gn.gain.exponentialRampToValueAtTime(vol, t + 0.07);
      gn.gain.setValueAtTime(vol, t + Math.max(0.08, dur - 0.12));
      gn.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
      o.connect(gn).connect(dest);
      [o, o2, lfo].forEach(x => { x.start(t); x.stop(t + dur + 0.1); });
      hiss(t, 3000, vol * 0.25, 0.08, dest);
    }
    /* play a drum pattern: D=dum d=soft dum T=ta t=soft ta B=bell .=rest */
    function pattern(str, bpm, dest, t0) {
      const step = 60 / bpm / 2;
      t0 = t0 || ctx.currentTime + 0.04;
      [...str].forEach((c, i) => {
        const t = t0 + i * step;
        if (c === 'D') dum(t, 1, dest); else if (c === 'd') dum(t, 0.5, dest);
        else if (c === 'T') ta(t, 1, dest); else if (c === 't') ta(t, 0.5, dest);
        else if (c === 'B') bell(t, 1318, 0.18, dest);
      });
      return str.length * step;
    }

    /* deeper drum heads */
    function boom(t, f0, f1, vol, dur, dest) {
      const o = ctx.createOscillator(), gn = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.5);
      env(gn, t, vol, 0.005, dur);
      o.connect(gn).connect(dest || sfx); o.start(t); o.stop(t + dur + 0.05);
    }
    function stick(t, vol, dest) { hiss(t, 3800, 0.55 * vol, 0.035, dest); tone(t, 1250, 'square', 0.04 * vol, 0.03, dest); }
    function tap(t, f, vol, dest) { tone(t, f, 'triangle', 0.22 * vol, 0.09, dest); hiss(t, 2600, 0.25 * vol, 0.04, dest); }
    function cymbal(t, vol, dest) { hiss(t, 7500, 0.12 * vol, 0.09, dest); tone(t, 2400, 'sine', 0.03 * vol, 0.12, dest); }
    function seq(steps, stepDur, fn) { const t0 = ctx.currentTime + 0.03; [...steps].forEach((c, i) => { if (c !== '.') fn(c, t0 + i * stepDur); }); }

    /* horanewa: a double-reed pipe. One continuous voice that glides between notes, like a player's breath */
    const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392, A4: 440, Bb4: 466.16, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, Fs5: 739.99 };
    function hornLine(notes, t0, beat, vol, dest) {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), mix = ctx.createGain(), out = ctx.createGain();
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = 'sawtooth'; o2.type = 'square'; o2.detune.value = 7;
      const g2 = ctx.createGain(); g2.gain.value = 0.35;
      o.connect(mix); o2.connect(g2).connect(mix);
      // nasal reed colour: three resonances (formants) + a little brightness
      [[700, 2.5, 1], [1400, 3.5, 0.5], [2600, 4.5, 0.18]].forEach(([f, q, a]) => {
        const bp = ctx.createBiquadFilter(), ga = ctx.createGain();
        bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q; ga.gain.value = a;
        mix.connect(bp).connect(ga).connect(out);
      });
      const lp = ctx.createBiquadFilter(), gl = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = 1100; gl.gain.value = 0.55;
      mix.connect(lp).connect(gl).connect(out);
      // breath
      const br = ctx.createBufferSource(), bf = ctx.createBiquadFilter(), bg = ctx.createGain();
      br.buffer = noiseBuf(); br.loop = true; bf.type = 'bandpass'; bf.frequency.value = 2400; bf.Q.value = 0.8; bg.gain.value = 0.025;
      br.connect(bf).connect(bg).connect(out);
      lfo.frequency.value = 5.4; lg.gain.value = 0; lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
      out.gain.setValueAtTime(0.0001, t0);
      const soft = ctx.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 2400; soft.Q.value = 0.5;
      out.connect(soft).connect(dest);
      let t = t0, prev = null;
      notes.forEach(([n, d]) => {
        const dur = d * beat;
        if (!n) { out.gain.setTargetAtTime(0.0001, t, 0.06); lg.gain.setTargetAtTime(0, t, 0.05); prev = null; t += dur; return; }
        const f = N[n];
        const grace = d >= 1 && Math.random() < 0.3;
        if (grace) { [o, o2].forEach(x => { x.frequency.setTargetAtTime(f * 1.122, t, 0.008); x.frequency.setTargetAtTime(f, t + 0.075, 0.018); }); }
        else [o, o2].forEach(x => x.frequency.setTargetAtTime(f, t, prev ? 0.03 : 0.004));
        out.gain.setTargetAtTime(vol, t, prev ? 0.02 : 0.05);
        lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.007, t + Math.min(0.6, dur * 0.7));
        if (dur > 0.25) out.gain.setTargetAtTime(vol * 0.85, t + dur - 0.05, 0.02);   // the player's tongue between notes
        prev = f; t += dur;
      });
      out.gain.setTargetAtTime(0.0001, t, 0.08);
      [o, o2, lfo, br].forEach(x => { x.start(t0); x.stop(t + 0.6); });
      return t;
    }
    function cymbal(t, vol, dest) { hiss(t, 7600, 0.1 * vol, 0.12, dest); tone(t, 2450, 'sine', 0.025 * vol, 0.2, dest); tone(t, 3610, 'sine', 0.015 * vol, 0.15, dest); }
    function seq(steps, stepDur, fn) { const t0 = ctx.currentTime + 0.03; [...steps].forEach((c, i) => { if (c !== '.') fn(c, t0 + i * stepDur + (Math.random() - 0.5) * 0.01); }); }

    /* a happy, gentle perahera tune in a bright major scale (original, written for this app) */
    const TUNE = [
      ['D5', 1], ['B4', .5], ['A4', .5], ['B4', 1], ['D5', 1],
      ['E5', 1], ['D5', .5], ['B4', .5], ['A4', 2],
      ['Fs4', 1], ['A4', .5], ['B4', .5], ['A4', 1], ['Fs4', 1],
      ['E4', 1], ['Fs4', 1], ['D4', 2],
      ['A4', 1], ['B4', .5], ['D5', .5], ['E5', 1], ['D5', 1],
      ['B4', .5], ['D5', .5], ['B4', .5], ['A4', .5], ['Fs4', 2],
      ['E4', .5], ['Fs4', .5], ['A4', 1], ['B4', .5], ['A4', .5], ['Fs4', 1],
      ['D4', 3], [null, 1]
    ];
    function scheduleLoop(b, t0) {
      const beat = 60 / 84;
      const j = () => (Math.random() - 0.5) * 0.012;
      hornLine(TUNE, t0, beat, 0.07, b);
      for (let bar = 0; bar < 8; bar++) {
        const bt = t0 + bar * 4 * beat;
        dawBoom(bt + j(), 0.45, b);
        getaTha(bt + beat + j(), 0.24, b);
        getaTha(bt + 1.5 * beat + j(), 0.16, b);
        getaDhom(bt + 2 * beat + j(), 0.38, b);
        getaTha(bt + 3 * beat + j(), 0.24, b);
        getaTha(bt + 3.5 * beat + j(), 0.16, b);
        cymbal(bt + beat, 0.45, b); cymbal(bt + 3 * beat, 0.45, b);
        rabanTak(bt + 0.5 * beat + j(), 0.18, b); rabanTak(bt + 2.5 * beat + j(), 0.18, b);
        if (bar % 2 === 1) { udekki(bt + 2 * beat + j(), 0.3, b, 1.25); udekki(bt + 3 * beat + j(), 0.34, b, 1.35); }
        if (bar === 7) for (let k = 0; k < 6; k++) thamm(bt + 3 * beat + k * beat / 6 + j(), k % 2 === 0, 0.25 + k * 0.05, b);
      }
      return t0 + 32 * beat;
    }
    /* a theme can bring its own music: fn(I, bus, t0) schedules one loop and returns when it ends.
       I holds our instruments (bells, flute, drums…). null means the Perahera tune. */
    let customLoop = null;
    /* a plucked string: a bright attack that fades fast (used for ukulele and oud-style tunes) */
    function pluckStr(t, f, vol, dest) {
      [[1, 1, 'triangle'], [2, 0.35, 'sine'], [3, 0.15, 'sine']].forEach(([m, a, type], i) => {
        const o = ctx.createOscillator(), gn = ctx.createGain();
        o.type = type; o.frequency.value = f * m; env(gn, t, vol * a, 0.004, 0.9 / (1 + i));
        o.connect(gn).connect(dest || sfx); o.start(t); o.stop(t + 1);
      });
      hiss(t, f * 4, vol * 0.08, 0.02, dest);
    }
    /* a steel pan note: round, bell-like partials */
    function pan(t, f, vol, dest) {
      [[1, 1], [2, 0.5], [3.01, 0.18], [4.2, 0.08]].forEach(([m, a], i) => {
        const o = ctx.createOscillator(), gn = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f * m; env(gn, t, vol * a, 0.008, 0.7 / (1 + i * 0.5));
        o.connect(gn).connect(dest || sfx); o.start(t); o.stop(t + 0.8);
      });
    }
    /* a goblet drum: deep doum and a sharp tek */
    function doum(t, v, d) { v = hv(v); membrane(t, 95 * hz(), 0.5, 0.8 * v, d, 1.15); }
    function tek(t, v, d) { v = hv(v); hiss(t, 3600, 0.4 * v, 0.03, d); membrane(t, 700 * hz(), 0.05, 0.18 * v, d); }
    function instruments() {
      return { ctx, N, tone, hiss, bell, flute, hornLine, membrane, boom, stick, cymbal, dum, ta,
        getaDhom, getaTha, getaThath, dawBoom, dawStick, thamm, rabanBoom, rabanTak, udekki, pluck: pluckStr, pan, doum, tek };
    }
    function useMusic(fn) {
      fn = fn || null;
      if (fn === customLoop) return;
      customLoop = fn;
      if (bus) { stopMusic(); setTimeout(startMusic, 700); }
    }
    function startMusic() {
      if (mode !== 'all' || bus || !ac()) return;
      bus = ctx.createGain(); bus.gain.setValueAtTime(0.0001, ctx.currentTime);
      bus.gain.exponentialRampToValueAtTime(ducked ? 0.0001 : 0.55, ctx.currentTime + 1.2);
      bus.connect(master);
      if (revIn) bus.connect(revIn);
      const myBus = bus;
      let next = ctx.currentTime + 0.15;
      const loop = () => {
        if (bus !== myBus) return;
        try { next = customLoop ? customLoop(instruments(), myBus, next) : scheduleLoop(myBus, next); }
        catch (e) { console.warn("theme music failed, back to the Perahera tune", e); customLoop = null; next = scheduleLoop(myBus, next); }
        loopTimer = setTimeout(loop, Math.max(200, (next - ctx.currentTime - 1.5) * 1000));
      };
      loop();
    }
    function stopMusic() {
      if (!bus) return;
      const old = bus; bus = null; clearTimeout(loopTimer);
      try {
        old.gain.cancelScheduledValues(ctx.currentTime);
        old.gain.setValueAtTime(Math.max(0.0001, old.gain.value), ctx.currentTime);
        old.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
      } catch (e) { /* ignore */ }
      setTimeout(() => { try { old.disconnect(); } catch (e) { /* ignore */ } }, 900);
    }
    function duck(on) {
      ducked = Math.max(0, ducked + (on ? 1 : -1));
      if (!bus || !ctx) return;
      const v = ducked ? 0.0001 : 0.55;
      bus.gain.cancelScheduledValues(ctx.currentTime);
      bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), ctx.currentTime);
      bus.gain.exponentialRampToValueAtTime(v, ctx.currentTime + 0.35);
    }
    /* quieten music while the camera / mic app is in front, bring it back on return */
    function duckWhileAway() {
      duck(true);
      const back = () => {
        if (document.visibilityState === 'visible') {
          document.removeEventListener('visibilitychange', back);
          setTimeout(() => duck(false), 600);
        }
      };
      setTimeout(() => document.addEventListener('visibilitychange', back), 300);
      setTimeout(() => { document.removeEventListener('visibilitychange', back); if (ducked) duck(false); }, 180000);
    }
    function setMode(m) {
      mode = m;
      try { localStorage.setItem('pp.audio', m); } catch (e) { /* ignore */ }
      if (ctx) master.gain.value = m === 'off' ? 0 : 1;
      if (m === 'all') startMusic(); else stopMusic();
    }
    const can = () => mode !== 'off' && ac();
    const now = () => ctx.currentTime + 0.02;

    return {
      get mode() { return mode; },
      setMode, startMusic, stopMusic, useMusic, duck, duckWhileAway,
      unlock() { ac(); },
      dum() { if (can()) dum(now(), 0.9); },
      tap(i) { if (can()) { dum(now(), 0.8); bell(now() + 0.05, [988, 1175, 1397][i % 3], 0.15); } },
      tune(notes) {
        if (!can() || !Array.isArray(notes)) return;
        const t0 = now();
        notes.forEach((f, i) => bell(t0 + i * 0.16, f, 0.13));
      },
      turn() { if (can()) pattern('dddD', 260); },
      // an elephant's trumpet: a buzzy horn that rises and falls
      trumpet() {
        if (!can()) return;
        const t = now(), o = ctx.createOscillator(), f = ctx.createBiquadFilter(), gn = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(620, t + 0.25); o.frequency.exponentialRampToValueAtTime(480, t + 0.7); o.frequency.exponentialRampToValueAtTime(300, t + 1);
        lfo.frequency.value = 9; lg.gain.value = 18; lfo.connect(lg).connect(o.frequency);
        f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 2;
        gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.22, t + 0.06); gn.gain.setValueAtTime(0.2, t + 0.75); gn.gain.exponentialRampToValueAtTime(0.0001, t + 1.05);
        o.connect(f).connect(gn).connect(sfx); o.start(t); lfo.start(t); o.stop(t + 1.1); lfo.stop(t + 1.1);
      },
      // a cat's "meow"
      meow() {
        if (!can()) return;
        const t = now(), o = ctx.createOscillator(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(880, t + 0.15); o.frequency.exponentialRampToValueAtTime(560, t + 0.42);
        f.type = 'bandpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(1800, t + 0.15); f.frequency.exponentialRampToValueAtTime(800, t + 0.42); f.Q.value = 3;
        gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.25, t + 0.04); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        o.connect(f).connect(gn).connect(sfx); o.start(t); o.stop(t + 0.5);
      },
      // a ceremonial salute: a bang, then a little whoosh of streamers
      salute() {
        if (!can()) return;
        const t = now(), len = Math.floor(ctx.sampleRate * 0.35), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
        const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), gn = ctx.createGain();
        src.buffer = buf; f.type = 'lowpass'; f.frequency.value = 2200; gn.gain.value = 0.5;
        src.connect(f).connect(gn).connect(sfx); src.start(t);
        dum(t, 0.7);
        bell(t + 0.2, 1568, 0.08); bell(t + 0.3, 2093, 0.06);
      },
      openFanfare() { if (!can()) return; const d = pattern('D.T.D.T.DtDtDDTT', 200); [1047, 1319, 1568, 2093].forEach((f, i) => bell(now() + d + i * 0.11, f, 0.22)); },
      star() { if (can()) { bell(now(), 1568, 0.22); bell(now() + 0.12, 2093, 0.18); } },
      correct() { if (can()) [1047, 1319, 1568].forEach((f, i) => bell(now() + i * 0.1, f, 0.22)); },
      wrong() { if (can()) { dum(now(), 0.6); dum(now() + 0.16, 0.4); } },
      celebrate() { if (!can()) return; const d = pattern('D.tTD.tTD.tTDDTT', 170); pattern('D.tTD.tTDtDtDDTTD', 190, null, now() + d); [0, 0.5, 1, 1.5].forEach(x => bell(now() + d * 0.5 + x, 1568, 0.14)); },
      koha() {
        // the koel's rising "koo-OO" call, three times, each a little higher
        if (!can()) return;
        for (let i = 0; i < 3; i++) {
          const t = now() + i * 0.62, o = ctx.createOscillator(), gn = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(700 + i * 70, t); o.frequency.exponentialRampToValueAtTime(760 + i * 70, t + 0.16);
          o.frequency.setValueAtTime(820 + i * 80, t + 0.2); o.frequency.exponentialRampToValueAtTime(1150 + i * 110, t + 0.48);
          gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.16, t + 0.03);
          gn.gain.exponentialRampToValueAtTime(0.03, t + 0.18); gn.gain.exponentialRampToValueAtTime(0.18, t + 0.24);
          gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.52);
          o.connect(gn).connect(sfx); o.start(t); o.stop(t + 0.55);
        }
      },
      drum(kind) {
        if (!can()) return;
        const S = 0.14;
        if (kind === 'geta') seq('DttDtXDD', S, (c, t) => c === 'D' ? getaDhom(t, 0.95) : c === 'X' ? getaThath(t, 0.8) : getaTha(t, 0.8));
        else if (kind === 'dawula') seq('B.k.Bkk.B', S, (c, t) => c === 'B' ? dawBoom(t, 1) : dawStick(t, 0.9));
        else if (kind === 'thammettama') { const t0 = now(); for (let k = 0; k < 12; k++) thamm(t0 + k * (0.09 - k * 0.003), k % 2 === 0, 0.55 + (k > 9 ? 0.4 : k * 0.03)); }
        else if (kind === 'raban') seq('R.t.RtR.', S, (c, t) => c === 'R' ? rabanBoom(t, 0.9) : rabanTak(t, 0.8));
        else if (kind === 'udekki') seq('u.uu.U', 0.16, (c, t) => udekki(t, c === 'U' ? 0.9 : 0.7, null, c === 'U' ? 1.6 : 1.3));
        else if (kind === 'horanewa') hornLine([['D5', .5], ['B4', .5], ['A4', .5], ['B4', .5], ['D5', 1], ['E5', .5], ['D5', 1.5]], now(), 0.36, 0.12, sfx);
      },
      templeBell() {
        if (!can()) return;
        const t = now();
        hiss(t, 1800, 0.12, 0.05);
        [[1, 0.35, 3.2], [2.0, 0.12, 2.2], [2.76, 0.12, 1.6], [4.1, 0.06, 1.0], [5.4, 0.04, 0.7]].forEach(([m, v, d]) => tone(t, 220 * m, 'sine', v, d));
      },
      meow() {
        // Balal Rala: a soft "mi-aow", a gliding voice through two mouth-shape filters
        if (!can()) return;
        const t = now(), o = ctx.createOscillator(), out = ctx.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(880, t + 0.18);
        o.frequency.exponentialRampToValueAtTime(600, t + 0.55);
        const f1 = ctx.createBiquadFilter(), f2 = ctx.createBiquadFilter();
        f1.type = 'bandpass'; f1.Q.value = 5; f1.frequency.setValueAtTime(700, t); f1.frequency.linearRampToValueAtTime(1500, t + 0.2); f1.frequency.linearRampToValueAtTime(800, t + 0.55);
        f2.type = 'bandpass'; f2.Q.value = 7; f2.frequency.setValueAtTime(2200, t); f2.frequency.linearRampToValueAtTime(3000, t + 0.25);
        o.connect(f1).connect(out); o.connect(f2).connect(out);
        out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.5, t + 0.06);
        out.gain.setValueAtTime(0.5, t + 0.35); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.62);
        out.connect(sfx); o.start(t); o.stop(t + 0.65);
      },
      laugh() {
        // a happy "ha-ha-ha-ha": short voiced bursts through an "aa" vowel
        if (!can()) return;
        for (let i = 0; i < 5; i++) {
          const t = now() + i * 0.15, o = ctx.createOscillator(), out = ctx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(240 - i * 10, t); o.frequency.exponentialRampToValueAtTime(200 - i * 10, t + 0.1);
          [[800, 6, 1], [1250, 8, 0.6]].forEach(([fq, q, a]) => {
            const bp = ctx.createBiquadFilter(), ga = ctx.createGain();
            bp.type = 'bandpass'; bp.frequency.value = fq; bp.Q.value = q; ga.gain.value = a;
            o.connect(bp).connect(ga).connect(out);
          });
          out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.6, t + 0.015); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
          out.connect(sfx); o.start(t); o.stop(t + 0.13);
          hiss(t, 1500, 0.12, 0.04);
        }
      },
      woof() {
        // Balu Rala: two friendly little barks
        if (!can()) return;
        [0, 0.26].forEach((d, i) => {
          const t = now() + d, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), out = ctx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(260 - i * 20, t); o.frequency.exponentialRampToValueAtTime(150, t + 0.14);
          f.type = 'lowpass'; f.frequency.setValueAtTime(1600, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.15); f.Q.value = 3;
          o.connect(f).connect(out);
          out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.7, t + 0.012); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
          out.connect(sfx); o.start(t); o.stop(t + 0.2);
          hiss(t, 900, 0.25, 0.06);
        });
      },
      whip() { if (can()) { hiss(now(), 4200, 0.7, 0.06); hiss(now() + 0.05, 2500, 0.3, 0.05); } },
      /* ---- the snowy Christmas village ---- */
      jingle() {
        // sleigh bells: two shakes of little bells
        if (!can()) return;
        const t0 = now();
        for (let k = 0; k < 14; k++) {
          const t = t0 + (k < 7 ? k : k + 2) * 0.045 + Math.random() * 0.012;
          bell(t, 2400 + Math.random() * 1400, 0.07);
          hiss(t, 7000, 0.06, 0.03);
        }
      },
      hoho() {
        // a deep, jolly "ho ho ho"
        if (!can()) return;
        for (let i = 0; i < 3; i++) {
          const t = now() + i * 0.32, o = ctx.createOscillator(), out = ctx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(150 - i * 6, t); o.frequency.exponentialRampToValueAtTime(110 - i * 6, t + 0.24);
          [[450, 6, 1], [800, 8, 0.45]].forEach(([fq, q, a]) => {
            const bp = ctx.createBiquadFilter(), ga = ctx.createGain();
            bp.type = 'bandpass'; bp.frequency.value = fq; bp.Q.value = q; ga.gain.value = a;
            o.connect(bp).connect(ga).connect(out);
          });
          out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.9, t + 0.03); out.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
          out.connect(sfx); o.start(t); o.stop(t + 0.28);
          hiss(t, 900, 0.1, 0.05);
        }
      },
      sing(i) {
        // a carol singer's "laa": a sung note with a little vibrato
        if (!can()) return;
        const notes = [523.3, 587.3, 659.3, 784, 880, 1046.5];
        const f = notes[(i || 0) % notes.length], t = now(), o = ctx.createOscillator(), out = ctx.createGain();
        const lfo = ctx.createOscillator(), lg = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.value = f;
        lfo.frequency.value = 5.5; lg.gain.value = 0; lg.gain.linearRampToValueAtTime(f * 0.012, t + 0.4);
        lfo.connect(lg).connect(o.frequency);
        [[900, 5, 1], [1300, 7, 0.5], [2800, 9, 0.15]].forEach(([fq, q, a]) => {
          const bp = ctx.createBiquadFilter(), ga = ctx.createGain();
          bp.type = 'bandpass'; bp.frequency.value = fq; bp.Q.value = q; ga.gain.value = a;
          o.connect(bp).connect(ga).connect(out);
        });
        out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.5, t + 0.08);
        out.gain.setValueAtTime(0.5, t + 0.75); out.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
        out.connect(sfx); out.connect(revIn || sfx);
        [o, lfo].forEach(x => { x.start(t); x.stop(t + 1.15); });
      },
      gull() {
        // a seagull: two quick falling cries
        if (!can()) return;
        [0, 0.28].forEach(d => {
          const t = now() + d, o = ctx.createOscillator(), gn = ctx.createGain();
          o.type = 'sawtooth'; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.22);
          gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.05, t + 0.03); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
          o.connect(gn).connect(sfx); o.start(t); o.stop(t + 0.26);
        });
      },
      wave() { if (can()) { const t = now(); hiss(t, 700, 0.25, 0.9); hiss(t + 0.2, 1400, 0.16, 0.8); hiss(t + 0.5, 3000, 0.08, 0.6); } },
      pluck(i) {
        // a soft plucked string (ukulele or oud), stepping up a friendly scale
        if (!can()) return;
        const f = [392, 440, 494, 587, 659, 784][(i || 0) % 6];
        pluckStr(now(), f, 0.22); pluckStr(now() + 0.12, f * 1.5, 0.14);
      },
      falcon() {
        // the falcon's high, thin call
        if (!can()) return;
        [0, 0.22, 0.44].forEach(d => {
          const t = now() + d, o = ctx.createOscillator(), gn = ctx.createGain();
          o.type = 'triangle'; o.frequency.setValueAtTime(2300, t); o.frequency.exponentialRampToValueAtTime(1700, t + 0.16);
          gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.07, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
          o.connect(gn).connect(sfx); o.start(t); o.stop(t + 0.2);
        });
      },
      crackle() { if (!can()) return; for (let k = 0; k < 9; k++) hiss(now() + Math.random() * 0.8, 2500 + Math.random() * 3000, 0.12 + Math.random() * 0.12, 0.02); },
      chime() {
        // the tree's lights: a twinkling run of little bells
        if (!can()) return;
        [1568, 2093, 2637, 3136, 2637, 3520].forEach((f, i) => bell(now() + i * 0.09, f, 0.12));
      },
      churchBell() {
        // the village church bell: two deep strokes
        if (!can()) return;
        [0, 0.9].forEach((d, j) => {
          const t = now() + d;
          hiss(t, 1500, 0.1, 0.05);
          [[1, 0.32, 3.4], [2.0, 0.14, 2.4], [2.4, 0.1, 2.0], [3.0, 0.07, 1.4], [4.2, 0.05, 0.9]].forEach(([m, v, dd]) => tone(t, (j ? 262 : 330) * m, 'sine', v, dd));
        });
      },
      trumpet() {
        // the elephant's trumpet: a rough, rising call through the trunk
        if (!can()) return;
        const t = now(), out = ctx.createGain();
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain();
        o.type = 'sawtooth'; o2.type = 'sawtooth'; o2.detune.value = 18;
        [o, o2].forEach(x => {
          x.frequency.setValueAtTime(230, t);
          x.frequency.exponentialRampToValueAtTime(820, t + 0.22);
          x.frequency.setTargetAtTime(760, t + 0.3, 0.2);
          x.frequency.exponentialRampToValueAtTime(560, t + 1.15);
        });
        lfo.frequency.value = 19; lg.gain.value = 40; lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
        const mix = ctx.createGain(); o.connect(mix); o2.connect(mix);
        [[1100, 4, 1], [2300, 6, 0.6], [3500, 8, 0.3]].forEach(([f, q, a]) => {
          const bp = ctx.createBiquadFilter(), ga = ctx.createGain(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q; ga.gain.value = a;
          mix.connect(bp).connect(ga).connect(out);
        });
        const br = ctx.createBufferSource(), bf = ctx.createBiquadFilter(), bg = ctx.createGain();
        br.buffer = noiseBuf(); bf.type = 'bandpass'; bf.frequency.value = 1800; bf.Q.value = 0.7; bg.gain.value = 0.25;
        br.connect(bf).connect(bg).connect(out);
        out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.9, t + 0.08);
        out.gain.setValueAtTime(0.9, t + 0.8); out.gain.exponentialRampToValueAtTime(0.0001, t + 1.25);
        out.connect(sfx);
        [o, o2, lfo, br].forEach(x => { x.start(t); x.stop(t + 1.3); });
      }
    };
  })();

  /* =================== ANIMATIONS =================== */
  const reduced = () => g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function petals(n) {
    if (reduced()) n = Math.min(n || 0, 8);
    const kinds = SKIN && SKIN.petals ? SKIN.petals : ['petal', 'petal', 'araliya', 'leaf'].map(k => SVG[k]);
    for (let i = 0; i < (n || 40); i++) {
      const s = document.createElement('span');
      s.className = 'fallbit';
      s.innerHTML = kinds[i % kinds.length]();   // our own constant SVG, no user text
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDuration = 3 + Math.random() * 2.5 + 's';
      s.style.animationDelay = Math.random() * 0.8 + 's';
      s.style.setProperty('--sway', (Math.random() * 80 - 40).toFixed(0) + 'px');
      document.body.append(s);
      setTimeout(() => s.remove(), 7000);
    }
  }

  function bounce(el) { if (!el) return; el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); }

  let paradeOn = false;
  function parade(opts) {
    if (paradeOn) return;
    paradeOn = true;
    const wrap = document.createElement('button');
    wrap.className = 'parade' + (opts && opts.small ? ' small' : '');
    wrap.setAttribute('aria-label', 'Elephant');
    wrap.innerHTML = SVG.elephant();
    wrap.addEventListener('click', () => {
      Sound.trumpet(); petals(10);
      wrap.classList.remove('lift'); void wrap.offsetWidth; wrap.classList.add('lift');
    });
    document.body.append(wrap);
    const done = () => { wrap.remove(); paradeOn = false; };
    wrap.addEventListener('animationend', e => { if (e.target === wrap) done(); });
    setTimeout(done, 16000);
  }

  function lamps(total, lit) {
    const row = document.createElement('div');
    row.className = 'lamps';
    row.setAttribute('role', 'img');
    row.setAttribute('aria-label', lit + ' of ' + total + ' lamps lit');
    let html = '';
    for (let i = 0; i < total; i++) html += SVG.pahana(i < lit);
    row.innerHTML = html;
    row.addEventListener('click', e => {
      const p = e.target.closest('.pahana');
      if (p && p.classList.contains('lit')) { Sound.star(); bounce(p); }
    });
    return row;
  }

  /* sound button: drum (music + sounds) / temple bell (sounds only) / quiet drum (off) */
  function audioButton() {
    const labels = { all: 'soundAll', sfx: 'bell', off: 'soundOff' };   // our own drum / temple bell icons
    const tt = (k, en) => (g.t ? g.t(k) : en);
    const titles = { all: tt('snd.all', 'Music and sounds on'), sfx: tt('snd.sfx', 'Sounds only'), off: tt('snd.off', 'Sound off') };
    const b = document.createElement('button');
    b.className = 'audiobtn';
    const paint = () => { b.replaceChildren(icon(labels[Sound.mode])); b.title = titles[Sound.mode]; b.setAttribute('aria-label', titles[Sound.mode]); };
    b.addEventListener('click', e => {
      e.stopPropagation();
      Sound.unlock();
      const order = ['all', 'sfx', 'off'];
      Sound.setMode(order[(order.indexOf(Sound.mode) + 1) % 3]);
      paint();
      if (Sound.mode !== 'off') Sound.star();
    });
    paint();
    onSkin(paint);
    document.body.append(b);
  }

  /* start sound on the first touch (browsers block audio before that) */
  function armAudio() {
    const first = () => {
      document.removeEventListener('pointerdown', first, true);
      Sound.unlock(); Sound.startMusic();
    };
    document.addEventListener('pointerdown', first, true);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') Sound.duck(true); else setTimeout(() => Sound.duck(false), 300);
    });
  }

  /* a small lit pahana to use in place of a star */
  /* =================== small icons in our own style (used instead of off-theme emoji) =================== */
  const IK = 'stroke="#3a1f12" stroke-width="2.2" stroke-linejoin="round"';
  const ICONS = {
    // meeting day: a little plane flying home with a heart
    meet: `<path d="M6 26 L42 12 L36 18 L44 22 L40 24 L30 22 L20 32 L16 30 L22 22 L12 24Z" fill="#90caf9" ${IK}/>
      <path d="M10 40 C4 34 6 30 10 32 C14 30 16 34 10 40Z" fill="#e53935"/><path d="M14 38 Q24 36 30 28" stroke="#9e9e9e" stroke-width="1.6" fill="none" stroke-dasharray="2 3"/>`,
    // geta bera: the Kandyan drum, lying across
    bera: `<path d="M8 16 Q24 11 40 16 L40 32 Q24 37 8 32Z" fill="#c62828" ${IK}/>
      <path d="M11 17 L15 31 L19 16 L23 32 L27 16 L31 32 L35 16 L38 30" stroke="#fffaf0" stroke-width="1.8" fill="none"/>
      <path d="M8 24 L40 24" stroke="#3a1f12" stroke-width="3"/><path d="M8 24 L40 24" stroke="#f2b705" stroke-width="1.4"/>
      <ellipse cx="8" cy="24" rx="4" ry="8.5" fill="#fffaf0" ${IK}/><ellipse cx="40" cy="24" rx="4" ry="8.5" fill="#fffaf0" ${IK}/>`,
    // our red-and-gold box with a lotus
    pettiya: `<rect x="7" y="18" width="34" height="22" rx="3" fill="#9b1c1c" ${IK}/>
      <path d="M7 22 L41 22 M7 36 L41 36" stroke="#f2b705" stroke-width="2"/>
      <rect x="5" y="11" width="38" height="9" rx="3" fill="#c62828" ${IK}/><path d="M8 15.5 L40 15.5" stroke="#f2b705" stroke-width="1.6"/>
      <circle cx="24" cy="9" r="2.6" fill="#f2b705" stroke="#3a1f12" stroke-width="1.4"/>
      ${[-40, -20, 0, 20, 40].map(a => `<ellipse cx="24" cy="25" rx="2.3" ry="5" fill="#f2a7b0" stroke="#e5739d" stroke-width=".8" transform="rotate(${a} 24 30)"/>`).join('')}`,
    // music + sounds on: the drum with two little notes
    soundAll: `<g transform="translate(-2 6) scale(.85)"><path d="M8 16 Q24 11 40 16 L40 32 Q24 37 8 32Z" fill="#c62828" ${IK}/>
      <path d="M11 17 L15 31 L19 16 L23 32 L27 16 L31 32 L35 16 L38 30" stroke="#fffaf0" stroke-width="1.8" fill="none"/>
      <ellipse cx="8" cy="24" rx="4" ry="8.5" fill="#fffaf0" ${IK}/><ellipse cx="40" cy="24" rx="4" ry="8.5" fill="#fffaf0" ${IK}/></g>
      <path d="M38 4 L38 13" stroke="#3a1f12" stroke-width="2"/><ellipse cx="35.5" cy="13.5" rx="3" ry="2.3" fill="#3a1f12"/>
      <path d="M45 7 L45 14" stroke="#3a1f12" stroke-width="2"/><ellipse cx="42.8" cy="14.5" rx="2.6" ry="2" fill="#3a1f12"/>`,
    // sounds only: the temple bell
    bell: `<path d="M10 8 L38 8" stroke="#8b4a1c" stroke-width="4" stroke-linecap="round"/><path d="M24 8 L24 13" stroke="#3a1f12" stroke-width="2"/>
      <path d="M13 36 Q13 13 24 13 Q35 13 35 36Z" fill="#f2b705" ${IK}/><path d="M11 36 L37 36" stroke="#3a1f12" stroke-width="3" stroke-linecap="round"/>
      <path d="M16 28 L32 28" stroke="#d99a00" stroke-width="2"/><circle cx="24" cy="40" r="3" fill="#b8860b" stroke="#3a1f12" stroke-width="1.4"/>`,
    // sound off: a quiet grey drum with a red line across
    soundOff: `<g opacity=".55"><path d="M8 16 Q24 11 40 16 L40 32 Q24 37 8 32Z" fill="#9e9e9e" ${IK}/>
      <ellipse cx="8" cy="24" rx="4" ry="8.5" fill="#eeeeee" ${IK}/><ellipse cx="40" cy="24" rx="4" ry="8.5" fill="#eeeeee" ${IK}/></g>
      <path d="M8 40 L40 8" stroke="#c62828" stroke-width="4" stroke-linecap="round"/>`,
    // the prize: a golden lotus
    lotus: `<path d="M6 34 Q24 44 42 34" stroke="#2e7d32" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${[-58, -30, 0, 30, 58].map(a => `<ellipse cx="24" cy="18" rx="5.5" ry="13" fill="#f2b705" stroke="#b8860b" stroke-width="1.5" transform="rotate(${a} 24 33)"/>`).join('')}
      <ellipse cx="24" cy="20" rx="3.4" ry="9" fill="#ffe082" stroke="#b8860b" stroke-width="1.2"/>`,
    // celebration: an araliya flower with a few sparkles
    araliya: `${[0, 72, 144, 216, 288].map(a => `<path d="M24 24 C17 17 18 7 24 6 C30 7 31 17 24 24Z" fill="#fffaf0" stroke="#3a1f12" stroke-width="1.6" transform="rotate(${a} 24 24)"/>`).join('')}
      <circle cx="24" cy="24" r="5" fill="#f2b705"/><path d="M6 8 L8 12 M42 8 L40 12 M4 30 L8 30 M44 30 L40 30" stroke="#d99a00" stroke-width="2.4" stroke-linecap="round"/>`,
    // a letter: an ola (palm) leaf with lines of writing and a red thread
    ola: `<path d="M4 17 Q24 13 44 17 L44 31 Q24 35 4 31Z" fill="#e8cf96" ${IK}/>
      <path d="M9 21 Q14 19 19 21 T29 21 T39 21 M9 25 Q14 23 19 25 T29 25 T39 25 M9 29 Q14 27 19 29 T29 29" stroke="#6d3a1a" stroke-width="1.3" fill="none"/>
      <circle cx="24" cy="24" r="1.8" fill="#fffaf0" stroke="#3a1f12" stroke-width="1"/><path d="M24 25 Q22 34 16 40 M24 25 Q27 34 33 39" stroke="#c62828" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    // the round red post box seen on Sri Lankan streets
    postbox: `<path d="M13 18 Q13 6 24 6 Q35 6 35 18 L35 42 L13 42Z" fill="#c62828" ${IK}/>
      <path d="M11 18 L37 18" stroke="#3a1f12" stroke-width="3" stroke-linecap="round"/><rect x="17" y="22" width="14" height="3.4" rx="1.6" fill="#3a1f12"/>
      <rect x="18" y="29" width="12" height="7" rx="1.5" fill="#f2b705" stroke="#3a1f12" stroke-width="1.2"/><path d="M11 42 L37 42" stroke="#3a1f12" stroke-width="3.4" stroke-linecap="round"/>`,
    // home: a village house with a tiled roof
    house: `<path d="M4 22 L24 8 L44 22" fill="#b5532a" ${IK}/><path d="M4 22 L24 8 L44 22 L40 24 L24 13 L8 24Z" fill="#b5532a" ${IK}/>
      <path d="M12 20 L36 20" stroke="#8b3a1a" stroke-width="1.4"/><rect x="10" y="23" width="28" height="17" fill="#fffaf0" ${IK}/>
      <path d="M20 40 L20 30 Q24 27 28 30 L28 40" fill="#8b4a1c" ${IK}/><rect x="13" y="27" width="5" height="5" fill="#6d3a1a"/><rect x="30" y="27" width="5" height="5" fill="#6d3a1a"/>`
  };
  // our own constant drawings, so innerHTML is safe here
  function icon(name, cls) {
    const s = document.createElement('span');
    s.className = 'fico' + (cls ? ' ' + cls : '');
    s.dataset.icon = name;
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = `<svg viewBox="0 0 48 48">${(SKIN && SKIN.icons && SKIN.icons[name]) || ICONS[name] || ''}</svg>`;
    return s;
  }

  function lampIcon(cls) {
    const s = document.createElement('span');
    s.className = 'pico' + (cls ? ' ' + cls : '');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = SVG.pahana(true);   // our own constant drawing
    return s;
  }

  g.Folk = { SVG, Sound, applyTheme, petals, bounce, parade, lamps, lampIcon, icon, ICONS, audioButton, armAudio, setSkin, onSkin };
})(window);
