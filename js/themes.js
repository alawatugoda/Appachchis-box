/* Appachchi's Box — the list of themes Appachchi can pick for a box.
   Both pages load this file: Appachchi's form shows these choices, and a box only keeps
   a theme that is listed here. The kids' scene for each theme lives in js/theme-<id>.js
   (the first one, 'perahera', is in js/scene.js). See THEMES.md to add a new one. */
(function (g) {
  'use strict';
  const LIST = [
    // files: what the kids' page loads only when this theme is picked (the Perahera village is always there)
    // reward: what the children light with each finished card, named to match the theme's picture
    { id: 'perahera', label: 'Old Kandy', emoji: '🐘', files: [], reward: ['pahana', 'pahan'], greet: ['ආයුබෝවන්! 🙏', 'si'] },
    { id: 'christmas', label: 'Snowy Christmas', emoji: '🎄', files: ['js/xmas.js', 'js/theme-christmas.js'], reward: ['candle', 'candles'], greet: ['Merry Christmas! 🎄', 'en'] },
    { id: 'avurudu', label: 'Avurudu morning', emoji: '🌅', files: ['js/avurudu.js', 'js/theme-avurudu.js'], reward: ['pahana', 'pahan'], greet: ['සුබ අවුරුද්දක්! 🌅', 'si'] },
    { id: 'aussie', label: 'Aussie summer Christmas', emoji: '🏖️', files: ['js/aussie.js', 'js/theme-aussie.js'], reward: ['starfish', 'starfish'], greet: ["G'day! Merry Christmas! ☀️", 'en'] },
    { id: 'desert', label: 'Desert winter camp', emoji: '🏕️', files: ['js/desert.js', 'js/theme-desert.js'], reward: ['lantern', 'lanterns'], greet: ['Marhaba! 🏕️', 'en'] },
    { id: 'magic', label: 'Starry magic maze', emoji: '✨', files: ['js/magic.js', 'js/theme-magic.js'], reward: ['magic star', 'magic stars'], greet: ['✨ Abracadabra!', 'en'] },
    { id: 'nineties', label: '90s imagination', emoji: '🧸', preview: 'images/nineties/faraway-tree.png', files: ['js/nineties.js', 'js/theme-nineties.js'], reward: ['lamp point', 'lamp points'], greet: ['Hello, imagination crew! ✨', 'en'] },
    { id: 'fujairah', label: 'Fujairah hiking adventure', emoji: '🥾', files: ['js/fujairah.js', 'js/theme-fujairah.js'], reward: ['summit flag', 'summit flags'], greet: ['🥾 Ahlan! Adventure time!', 'en'] },
    { id: 'kingdom', label: 'Our Kingdom', emoji: '👑', files: ['js/kingdom.js', 'js/theme-kingdom.js'], reward: ['medal', 'medals'], greet: ['👑 Welcome to Our Kingdom!', 'en'] },
    { id: 'kandyan', label: 'The Kandyan troop', emoji: '⚔️', files: ['js/kandyan.js', 'js/theme-kandyan.js'], reward: ['shield', 'shields'], greet: ['⚔️ Ayubowan, brave troop!', 'en'] }
  ];
  g.THEMES = {
    DEFAULT: 'perahera',
    list: LIST,
    valid: id => LIST.some(t => t.id === id),
    get: id => LIST.find(t => t.id === id) || LIST[0],
    // a theme's name and gate greeting in this device's language (js/lang/*.js), falling back to the English here
    label: id => { const th = LIST.find(t => t.id === id) || LIST[0], k = 'theme.' + th.id; return g.I18N && I18N.t(k) !== k ? I18N.t(k) : th.label; },
    greet: id => {
      const th = LIST.find(t => t.id === id) || LIST[0], k = 'greet.' + th.id;
      if (g.I18N && I18N.t(k) !== k) return [I18N.t(k), th.id === 'perahera' ? 'si' : I18N.lang];
      return th.greet || ['ආයුබෝවන්! 🙏', 'si'];
    },
    // the reward's name for a count: word('christmas', 1) → 'candle', word('christmas', 5) → 'candles'
    word: (id, n) => {
      const th = LIST.find(t => t.id === id) || LIST[0], k = 'reward.' + th.id;
      if (g.I18N && I18N.t(k + '.other') !== k + '.other') return I18N.tn(k, n);
      const r = th.reward || ['pahana', 'pahan']; return n === 1 ? r[0] : r[1];
    }
  };
})(window);
