/* Appachchi's Box — the list of themes Appachchi can pick for a box.
   Both pages load this file: Appachchi's form shows these choices, and a box only keeps
   a theme that is listed here. The kids' scene for each theme lives in js/theme-<id>.js
   (the first one, 'perahera', is in js/scene.js). See THEMES.md to add a new one. */
(function (g) {
  'use strict';
  const LIST = [
    // files: what the kids' page loads only when this theme is picked (the Perahera village is always there)
    // reward: what the children light with each finished card, named to match the theme's picture
    { id: 'perahera', label: 'Old Kandy', emoji: '🐘', files: [], reward: ['pahana', 'pahan'], greet: ['ආයුබෝවන්! 🙏', 'si'], layer: 'base' },
    { id: 'christmas', label: 'Snowy Christmas', emoji: '🎄', files: ['js/xmas.js', 'js/theme-christmas.js'], reward: ['candle', 'candles'], greet: ['Merry Christmas! 🎄', 'en'], layer: 'event' },
    { id: 'avurudu', label: 'Avurudu morning', emoji: '🌅', files: ['js/avurudu.js', 'js/theme-avurudu.js'], reward: ['pahana', 'pahan'], greet: ['සුබ අවුරුද්දක්! 🌅', 'si'], layer: 'event' },
    { id: 'aussie', label: 'Aussie summer Christmas', emoji: '🏖️', files: ['js/aussie.js', 'js/theme-aussie.js'], reward: ['starfish', 'starfish'], greet: ["G'day! Merry Christmas! ☀️", 'en'], layer: 'region' },
    { id: 'desert', label: 'Desert winter camp', emoji: '🏕️', files: ['js/desert.js', 'js/theme-desert.js'], reward: ['lantern', 'lanterns'], greet: ['Marhaba! 🏕️', 'en'], layer: 'region' },
    { id: 'vesak', label: 'Vesak lights', emoji: '🏮', files: ['js/avurudu.js', 'js/theme-vesak.js'], reward: ['pahana', 'pahan'], greet: ['සුභ වෙසක්! 🏮', 'si'], layer: 'event' },
    { id: 'nallur', label: 'Nallur festival', emoji: '🎪', files: ['js/avurudu.js', 'js/theme-nallur.js'], reward: ['pahana', 'pahan'], greet: ['நல்லூர் திருவிழா! 🎪', 'ta'], layer: 'event' }
  ];
  g.THEMES = {
    DEFAULT: 'perahera',
    list: LIST,
    valid: id => LIST.some(t => t.id === id),
    get: id => LIST.find(t => t.id === id) || LIST[0],
    // the reward's name for a count: word('christmas', 1) → 'candle', word('christmas', 5) → 'candles'
    word: (id, n) => { const r = (LIST.find(t => t.id === id) || LIST[0]).reward || ['pahana', 'pahan']; return n === 1 ? r[0] : r[1]; },
    stackOptions: layer => layer === 'occasion' ? LIST : LIST.filter(t => t.layer === layer),
    resolveStack(stack, date) {
      stack = stack && typeof stack === 'object' ? stack : {};
      const active = (id, from, to) => {
        if (!id || !LIST.some(t => t.id === id)) return false;
        const d = date || new Date();
        const iso = d instanceof Date
          ? d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
          : String(d);
        return (!from || iso >= from) && (!to || iso <= to);
      };
      const layers = [
        ['occasion', stack.occasion, stack.occasionFrom, stack.occasionTo],
        ['event', stack.event, stack.eventFrom, stack.eventTo],
        ['region', stack.region, stack.regionFrom, stack.regionTo],
        ['base', stack.base, null, null]
      ];
      for (const [, id, from, to] of layers) if (active(id, from, to)) return id;
      return LIST[0].id;
    },
    suggest(date) {
      const d = date || new Date();
      const month = d.getMonth() + 1, day = d.getDate();
      if (month === 4 && day >= 12 && day <= 15) return 'avurudu';
      if ((month === 12 && day >= 20) || (month === 1 && day <= 5)) return 'christmas';
      if (month === 5 && day >= 20 && day <= 25) return 'vesak';
      if (month === 8 && day >= 10 && day <= 25) return 'nallur';
      return null;
    }
  };
})(window);
