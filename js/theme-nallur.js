/* Simple Nallur festival event overlay theme, built from the existing scene kit. */
(function (g) {
  'use strict';
  if (!g.Scene) return;
  const { layout, sceneFall, pacer, chibi, actor } = Scene.kit;
  Scene.addTheme({
    id: 'nallur',
    build() {
      return layout({
        id: 'nallur', label: 'Nallur festival',
        sky: ['#4a1026', '#d44b32'], ground: ['#f7cf78', '#d99742'],
        back: '<path d="M0 180 L160 60 L320 180 L480 60 L640 180 L800 60 L1000 180Z" fill="#f4b43f" opacity=".65"/>',
        middle: pacer(120, 570, .7, 18, 100, 'dancer', chibi('av_swing', .65), 'walking') +
          pacer(780, 570, .7, 18, -100, 'dancer', chibi('av_swing', .65), 'walking'),
        dad: 'dad_avurudu',
        guards: actor('guard', chibi('dad_avurudu', .65), 'serene'),
        front: sceneFall(30, (x, r) => `<circle cx="${x}" cy="-10" r="${r}" fill="#ffdf62" opacity=".8"/>`)
      });
    },
    laughs: [],
    react: {},
    tap: {},
    stroll: null
  });
})(window);
