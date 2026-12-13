/* Appachchi's Box — languages.
   Every word the app shows lives in js/lang/<code>.js (English is the fallback), never in the code itself.
   - Each device has its own language: Appachchi's phone can be in Sinhala while the kids' tablet is in English.
   - The first time, the device's own language is used if we have it; after that, the 🌐 picker decides.
   - Appachchi's own writing (his message, his own cards) is sent exactly as he wrote it, in his language.
     Ready-made cards travel with their ID, so the kids can tap 🌐 to read one in their language.
   To add a language: copy js/lang/en.js to js/lang/<code>.js, translate the right-hand side, and add it to LANGS below. */
(function (g) {
  'use strict';
  const LANGS = [
    { code: 'en', name: 'English', dir: 'ltr' },
    { code: 'si', name: 'සිංහල', dir: 'ltr' }
  ];
  const KEY = 'pp.lang';
  const has = c => LANGS.some(l => l.code === c);

  function pick() {
    try { const saved = localStorage.getItem(KEY); if (has(saved)) return saved; } catch (e) { /* storage blocked */ }
    const wants = (navigator.languages || [navigator.language || 'en']).map(x => String(x).toLowerCase().split('-')[0]);
    return wants.find(has) || 'en';
  }
  const lang = pick();
  const meta = LANGS.find(l => l.code === lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = meta.dir;

  const DICT = g.PP_LANG = g.PP_LANG || {};   // filled by js/lang/*.js
  // load this device's language file before the app's own scripts run (English always loads, as the fallback)
  const here = document.currentScript && document.currentScript.src ? new URL('.', document.currentScript.src).href : 'js/';
  if (lang !== 'en' && document.readyState === 'loading') document.write(`<script src="${here}lang/${lang}.js"><\/script>`);

  const fill = (s, vars) => vars ? String(s).replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m)) : String(s);
  const look = (code, key) => { const d = DICT[code]; return d && d.ui && d.ui[key]; };

  /* t('send.button') → the words in this device's language; t('left', { n: 3 }) fills in {n} */
  function t(key, vars) {
    const s = look(lang, key);
    if (s != null) return fill(s, vars);
    const e = look('en', key);
    return e != null ? fill(e, vars) : key;
  }
  /* plural: tn('more.pahan', 3) uses 'more.pahan.one' or 'more.pahan.other' (and 'zero', 'two', 'few', 'many' where a language has them) */
  const rules = (() => { try { return new Intl.PluralRules(lang); } catch (e) { return { select: n => (n === 1 ? 'one' : 'other') }; } })();
  function tn(key, n, vars) {
    const form = rules.select(n);
    const v = Object.assign({ n }, vars || {});
    for (const k of [key + '.' + form, key + '.other']) {
      if (look(lang, k) != null) return fill(look(lang, k), v);
    }
    for (const k of [key + '.' + (n === 1 ? 'one' : 'other'), key + '.other']) {
      if (look('en', k) != null) return fill(look('en', k), v);
    }
    return key;
  }

  /* a ready-made card in a given language (cards travel by ID, e.g. 'big.3') */
  function card(id, code) {
    const d = DICT[code || lang], e = DICT.en;
    return (d && d.cards && d.cards[id]) || (e && e.cards && e.cards[id]) || null;
  }

  /* words written in the HTML: <b data-i18n="key">English</b>, <input data-i18n-placeholder="key"> */
  function applyHTML(root) {
    (root || document).querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    ['placeholder', 'aria-label', 'title'].forEach(a => (root || document).querySelectorAll(`[data-i18n-${a}]`).forEach(n => n.setAttribute(a, t(n.getAttribute(`data-i18n-${a}`)))));
    const title = document.querySelector('title[data-i18n]');
    if (title) document.title = t(title.dataset.i18n);
  }
  document.addEventListener('DOMContentLoaded', () => applyHTML());

  /* the 🌐 picker: a small select; choosing a language saves it on this device and reloads */
  function picker() {
    const sel = document.createElement('select');
    sel.className = 'langpick';
    sel.setAttribute('aria-label', t('lang.pick'));
    LANGS.forEach(l => { const o = document.createElement('option'); o.value = l.code; o.textContent = '🌐 ' + l.name; o.selected = l.code === lang; sel.append(o); });
    sel.addEventListener('change', () => { try { localStorage.setItem(KEY, sel.value); } catch (e) { /* ignore */ } location.reload(); });
    return sel;
  }

  const name = code => (LANGS.find(l => l.code === code) || { name: code }).name;
  g.I18N = { lang, LANGS, t, tn, card, name, applyHTML, picker, has };
  g.t = t;
})(window);
