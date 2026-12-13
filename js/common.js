/* Appachchi's Box — shared helpers (used by both pages) */
(function (g) {
  'use strict';
  const enc = new TextEncoder();
  const dec = new TextDecoder();
  const TYPES = ['draw', 'photo', 'voice', 'answer', 'quiz', 'do'];

  const TYPE_LABELS = {
    draw: '🎨 Draw',
    photo: '📷 Photo',
    voice: '🎙️ Voice',
    answer: '✏️ Write',
    quiz: '❓ Quiz',
    do: '💪 Do it'
  };

  /* ---------- base64url ---------- */
  function b64urlFromBytes(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function bytesFromB64url(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    const bin = atob(str);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  async function pipe(bytes, stream) {
    const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
    return new Uint8Array(await res.arrayBuffer());
  }

  /* ---------- box encode / decode ---------- */
  async function encodeBox(box) {
    const bytes = enc.encode(JSON.stringify(validateBox(box)));
    if (typeof g.CompressionStream === 'function') {
      try {
        return 'z' + b64urlFromBytes(await pipe(bytes, new g.CompressionStream('deflate-raw')));
      } catch (e) { /* fall through */ }
    }
    return 'j' + b64urlFromBytes(bytes);
  }

  async function decodeBox(code) {
    if (!/^[zj][A-Za-z0-9_-]+$/.test(code) || code.length > 20000) throw new Error('bad-code');
    let bytes = bytesFromB64url(code.slice(1));
    if (code[0] === 'z') {
      if (typeof g.DecompressionStream !== 'function') throw new Error('no-decompress');
      bytes = await pipe(bytes, new g.DecompressionStream('deflate-raw'));
    }
    return validateBox(JSON.parse(dec.decode(bytes)));
  }

  /* The box arrives from a link, so treat everything in it as untrusted text. */
  function str(x, max) { return typeof x === 'string' ? x.trim().slice(0, max || 400) : ''; }
  function isDate(x) { return typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x); }

  function validateCard(c) {
    c = c && typeof c === 'object' ? c : {};
    const out = { y: TYPES.includes(c.y) ? c.y : 'do', q: str(c.q) };
    if (out.y === 'quiz') {
      const o = Array.isArray(c.o) ? c.o.slice(0, 4).map(x => str(x, 80)).filter(Boolean) : [];
      if (o.length < 2) { out.y = 'do'; }
      else {
        out.o = o;
        out.a = Number.isInteger(c.a) && c.a >= 0 && c.a < o.length ? c.a : 0;
      }
    }
    return out;
  }

  function validateBox(b) {
    if (!b || typeof b !== 'object' || b.v !== 1) throw new Error('bad-box');
    // 1 to 6 children (older boxes always had 3); each with a name, an emoji and maybe a cartoon avatar code
    const list = Array.isArray(b.k) && b.k.length ? b.k.slice(0, 6) : [{}, {}, {}];
    const kids = list.map((k, i) => {
      k = k || {};
      const a = typeof k.a === 'string' && /^(a:[a-z]{2,12}|k:[0-9]:[0-9]:[0-9])$/.test(k.a) ? k.a : undefined;
      return { n: str(k.n, 30) || ('Kid ' + (i + 1)), e: str(k.e, 8) || '⭐', a, g: ['big', 'mid', 'small'].includes(k.g) ? k.g : 'mid' };
    });
    const cards = kids.map((_, i) => validateCard(Array.isArray(b.c) ? b.c[i] : null));
    let reward = null;
    if (b.r && typeof b.r === 'object' && str(b.r.x, 120)) {
      const s = parseInt(b.r.s, 10);
      reward = { x: str(b.r.x, 120), s: s > 0 && s < 1000 ? s : 20 };
    }
    const stack = b.theme_stack && typeof b.theme_stack === 'object' ? {
      base: g.THEMES && THEMES.valid(b.theme_stack.base) ? b.theme_stack.base : undefined,
      region: g.THEMES && THEMES.valid(b.theme_stack.region) ? b.theme_stack.region : undefined,
      event: g.THEMES && THEMES.valid(b.theme_stack.event) ? b.theme_stack.event : undefined,
      occasion: g.THEMES && THEMES.valid(b.theme_stack.occasion) ? b.theme_stack.occasion : undefined,
      eventFrom: isDate(b.theme_stack.eventFrom) ? b.theme_stack.eventFrom : null,
      eventTo: isDate(b.theme_stack.eventTo) ? b.theme_stack.eventTo : null,
      occasionFrom: isDate(b.theme_stack.occasionFrom) ? b.theme_stack.occasionFrom : null,
      occasionTo: isDate(b.theme_stack.occasionTo) ? b.theme_stack.occasionTo : null
    } : null;
    return {
      v: 1,
      id: (str(b.id, 24).replace(/[^a-zA-Z0-9]/g, '')) || uid(),
      d: isDate(b.d) ? b.d : today(),
      m: str(b.m, 600),
      k: kids,
      c: cards,
      t: validateCard(b.t),
      r: reward,
      md: isDate(b.md) ? b.md : null,
      due: isDate(b.due) ? b.due : null,
      lang: ['en', 'si', 'ta'].includes(b.lang) ? b.lang : 'en',
      theme_stack: stack,
      th: g.THEMES && THEMES.valid(b.th) && b.th !== THEMES.DEFAULT ? b.th : undefined
    };
  }

  /* ---------- small utils ---------- */
  function uid() {
    const a = new Uint8Array(6);
    (g.crypto || {}).getRandomValues ? g.crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = Math.random() * 256);
    return Array.from(a, x => x.toString(36).padStart(2, '0')).join('').slice(0, 10);
  }
  function today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function daysUntil(iso) {
    if (!isDate(iso)) return null;
    const [y, m, d] = iso.split('-').map(Number);
    const target = new Date(y, m - 1, d);
    const now = new Date(); now.setHours(0, 0, 0, 0);
    return Math.round((target - now) / 86400000);
  }
  function prettyDate(iso) {
    if (!isDate(iso)) return '';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const [y, m, d] = iso.split('-').map(Number);
    return months[m - 1] + ' ' + d;
  }

  function load(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      return v && typeof v === 'object' ? Object.assign(structuredCloneSafe(fallback), v) : structuredCloneSafe(fallback);
    } catch (e) { return structuredCloneSafe(fallback); }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function structuredCloneSafe(x) { return JSON.parse(JSON.stringify(x)); }

  /* DOM builder: text is always added as text nodes (never innerHTML). */
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat(Infinity)) {
      if (c == null || c === false) continue;
      e.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return e;
  }

  /* a QR code as our own SVG (needs js/vendor/qrcode.js on the page); returns an element */
  function qr(text, px) {
    const box = document.createElement('div');
    box.className = 'qr';
    if (!g.qrcode) { box.textContent = text; return box; }
    const q = g.qrcode(0, 'M'); q.addData(text); q.make();
    const n = q.getModuleCount(); let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
    box.innerHTML = `<svg viewBox="0 0 ${n + 8} ${n + 8}" width="${px || 220}" height="${px || 220}" shape-rendering="crispEdges" role="img" aria-label="QR code"><rect width="${n + 8}" height="${n + 8}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
    return box;
  }

  let toastTimer;
  // toast(text) or toast(text, iconName) — the icon is one of our own drawings from folk.js
  function toast(msg, iconName) {
    const t = document.getElementById('toast');
    if (!t) return;
    if (iconName && window.Folk && Folk.icon) t.replaceChildren(Folk.icon(iconName), ' ', msg);
    else t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  }

  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function registerSW() {
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  g.PP = { TYPES, TYPE_LABELS, encodeBox, decodeBox, validateBox, validateCard, uid, today, daysUntil, prettyDate, load, save, el, toast, shuffle, registerSW, qr };
})(typeof window !== 'undefined' ? window : globalThis);
