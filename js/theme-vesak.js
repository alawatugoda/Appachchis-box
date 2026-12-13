/* Simple Vesak event overlay theme, built from the existing scene kit. */
(function (g) {
  'use strict';
  if (!g.Scene) return;
  const { layout, sceneFall, pacer, chibi, actor } = Scene.kit;
  Scene.addTheme({
    id: 'vesak',
    build() {
      return layout({
        id: 'vesak', label: 'Vesak lights',
        sky: ['#28105c', '#7041b7'], ground: ['#f6e6ba', '#d7bc73'],
        back: '<circle cx="820" cy="95" r="52" fill="#fff7c2" opacity=".9"/>' +
          '<path d="M100 190 Q500 60 900 190" fill="none" stroke="#f7c94a" stroke-width="5" opacity=".7"/>',
        middle: pacer(120, 570, .7, 18, 100, 'monk', chibi('dad_avurudu', .65), 'walking') +
          pacer(780, 570, .7, 18, -100, 'family', chibi('av_swing', .55), 'walking'),
        dad: 'dad_avurudu',
        guards: actor('guard', chibi('dad_avurudu', .65), 'serene'),
        front: sceneFall(22, (x, r) => `<circle cx="${x}" cy="-10" r="${r}" fill="#fff6b8" opacity=".85"/>`)
      });
    },
    laughs: [],
    react: {},
    tap: {},
    stroll: null
  });
})(window);
