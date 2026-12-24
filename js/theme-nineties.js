/* Appachchi's Box — 90s-style imagination activities.
   The scene uses only original SVG drawings and browser-made tunes. */
(function (g) {
  'use strict';
  if (!g.Scene) return;
  const { INK, GOLD, sw, actor, layout, sceneFall, rain, revealTitle } = Scene.kit;
  const PURPLE = '#563fa4', PINK = '#f35f9a', CYAN = '#31c5d4', YELLOW = '#ffd84a', CREAM = '#fff7dc';

  const ACTIVITIES = {
    fort: {
      title: 'Blanket fort',
      need: 'Blankets, cushions, pegs or clips, and a small torch.',
      steps: ['Pick a safe corner away from doors.', 'Drape blankets over chairs or cushions.', 'Crawl inside, switch on the torch and tell one story.'],
      elder: 'Help make a sturdy fort and leave a clear way out.',
      tomorrow: 'Show one drawing of your fort or tell what happened inside.'
    },
    decoder: {
      title: 'Secret code',
      need: 'Paper, pencils and two cups.',
      steps: ['Choose a symbol for each letter.', 'Write a short secret message.', 'Ask someone to decode it with your key.'],
      elder: 'Make one simple symbol key and help check the message.',
      tomorrow: 'Show the code and the secret message you decoded.'
    },
    treasure: {
      title: 'Treasure hunt',
      need: 'Five small objects, paper and tape.',
      steps: ['Hide five objects in safe places.', 'Write a clue for each hiding place.', 'Follow the clues and find the treasure together.'],
      elder: 'Choose the safe hiding places and write the first clue.',
      tomorrow: 'Show one clue or one treasure you found.'
    },
    plane: {
      title: 'Paper plane',
      need: 'One sheet of paper and crayons.',
      steps: ['Fold the paper in half down the middle.', 'Fold the two top corners to the centre.', 'Fold the wings and launch from a clear space.'],
      elder: 'Help with the folds and choose a safe launch line.',
      tomorrow: 'Show your plane and its best flight distance.'
    },
    lantern: {
      title: 'Paper lantern',
      need: 'Paper, crayons, scissors, tape and a battery LED candle.',
      steps: ['Fold the paper in half and draw a pattern.', 'Cut slots from the folded edge, stopping before the edge.', 'Unfold, tape the sides and place the LED candle inside.'],
      elder: 'Help with scissors and use only a battery LED candle.',
      tomorrow: 'Show the lantern glowing safely.'
    },
    postcard: {
      title: 'Make-believe postcard',
      need: 'Paper, crayons and an envelope.',
      steps: ['Imagine a place you would love to visit.', 'Draw it on the front of the postcard.', 'Write one sentence about it on the back.'],
      elder: 'Help choose the place and write the address together.',
      tomorrow: 'Show the postcard and read the sentence aloud.'
    },
    story: {
      title: 'Story chain',
      need: 'Paper and pencils.',
      steps: ['One person starts with one sentence.', 'The next person adds one sentence.', 'Keep going until everyone has added a turn.'],
      elder: 'Start the story and help keep every turn kind and clear.',
      tomorrow: 'Show one sentence from the story chain.'
    },
    shop: {
      title: 'Shop game',
      need: 'Empty boxes, labels, pretend money and toys.',
      steps: ['Set up a tiny shop with a name.', 'Price three items with simple labels.', 'Take turns being the shopkeeper and customer.'],
      elder: 'Help make the price labels and keep the play simple.',
      tomorrow: 'Show one shop label or pretend receipt.'
    }
  };
  // the activities in this device's language (js/lang/<code>.js → nineties), when it has them
  const LOC = g.PP_LANG && g.I18N && g.PP_LANG[I18N.lang] && g.PP_LANG[I18N.lang].nineties;
  if (LOC) Object.keys(LOC).forEach(k => { if (ACTIVITIES[k]) Object.assign(ACTIVITIES[k], LOC[k]); });

  const ARTWORK = {
    fort: { src: 'images/nineties/faraway-tree.png', alt: 'A magical tree full of tiny rooms and adventure' },
    decoder: { src: 'images/nineties/midnight-feast.png', alt: 'Children sharing a midnight feast' },
    treasure: { src: 'images/nineties/island-adventure-map.png', alt: 'A colourful island adventure map' },
    plane: { src: 'images/nineties/island-adventure.png', alt: 'A seaside island adventure map' },
    lantern: { src: 'images/nineties/cliff-castle.png', alt: 'A castle standing on a rocky island' },
    postcard: { src: 'images/nineties/island-castle.png', alt: 'A small castle beside the sea' },
    story: { src: 'images/nineties/school-adventurer.png', alt: 'A cheerful young adventurer with a book' },
    shop: { src: 'images/nineties/boy-and-dog.png', alt: 'A young explorer with his happy dog' }
  };

  const TUNES = {
    fort: [261.63, 329.63, 392, 329.63],
    decoder: [523.25, 440, 392, 440],
    treasure: [392, 523.25, 659.25, 523.25],
    plane: [329.63, 392, 493.88, 659.25],
    lantern: [293.66, 440, 587.33, 440],
    postcard: [261.63, 392, 523.25, 392],
    story: [329.63, 293.66, 261.63, 293.66],
    shop: [392, 440, 523.25, 587.33]
  };

  let openPanel = () => {};

  function activityIcon(name) {
    const common = `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`;
    const icons = {
      fort: `<path d="M-54 26 L-26 -38 L14 -38 L52 26Z" fill="${PINK}" ${common}/><path d="M-26 -38 L-6 -62 L14 -38Z" fill="${YELLOW}" ${common}/><path d="M-12 26 L-12 -2 Q0 -18 12 -2 L12 26Z" fill="${CREAM}" ${common}/><path d="M-54 26 L54 26" stroke="${CYAN}" stroke-width="8"/>`,
      decoder: `<circle r="50" fill="${YELLOW}" ${common}/><circle r="34" fill="${CREAM}" ${common}/><circle r="13" fill="${PINK}" ${common}/><path d="M0 -50 L0 -34 M50 0 L34 0 M0 50 L0 34 M-50 0 L-34 0" stroke="${PURPLE}" stroke-width="7"/>`,
      treasure: `<path d="M-48 -15 L44 -15 L52 35 L-52 35Z" fill="${YELLOW}" ${common}/><path d="M-48 -15 Q-44 -46 0 -46 Q44 -46 48 -15Z" fill="${PINK}" ${common}/><rect x="-12" y="-5" width="24" height="24" rx="4" fill="${CYAN}" ${common}/><circle cy="7" r="4" fill="${CREAM}"/>`,
      plane: `<path d="M-58 -10 L58 -32 L22 52 L5 18Z" fill="${CREAM}" ${common}/><path d="M5 18 L58 -32 L22 52Z" fill="${CYAN}" ${common}/><path d="M-58 -10 L5 18 L22 52" fill="none" stroke="${PINK}" stroke-width="5"/>`,
      lantern: `<path d="M-38 -26 L38 -26 L50 32 L-50 32Z" fill="${YELLOW}" ${common}/><path d="M-26 -26 Q0 -56 26 -26Z" fill="${PINK}" ${common}/><rect x="-18" y="-10" width="36" height="34" rx="5" fill="${CREAM}" ${common}/><circle cy="7" r="8" fill="${CYAN}" ${common}/>`,
      postcard: `<rect x="-58" y="-40" width="116" height="80" rx="6" fill="${CREAM}" ${common}/><path d="M-58 0 L58 0" stroke="${PINK}" stroke-width="4"/><rect x="18" y="-28" width="28" height="24" fill="${CYAN}" ${common}/><path d="M-42 -18 L-8 -18 M-42 -4 L-8 -4 M-42 12 L-8 12" stroke="${PURPLE}" stroke-width="4"/>`,
      story: `<path d="M-58 -34 Q-24 -46 0 -25 L0 42 Q-28 20 -58 30Z" fill="${CREAM}" ${common}/><path d="M58 -34 Q24 -46 0 -25 L0 42 Q28 20 58 30Z" fill="${CREAM}" ${common}/><path d="M0 -25 L0 42" stroke="${PINK}" stroke-width="4"/><path d="M-48 -20 Q-28 -26 -10 -15 M48 -20 Q28 -26 10 -15" stroke="${PURPLE}" stroke-width="3" fill="none"/>`,
      shop: `<path d="M-55 -20 L55 -20 L45 42 L-45 42Z" fill="${CREAM}" ${common}/><path d="M-55 -20 L-42 -46 L42 -46 L55 -20Z" fill="${PINK}" ${common}/><path d="M-42 -46 L-22 -20 M42 -46 L22 -20 M0 -46 L0 -20" stroke="${CYAN}" stroke-width="5"/><rect x="-28" y="2" width="56" height="24" rx="4" fill="${YELLOW}" ${common}/><circle cx="-12" cy="14" r="5" fill="${PURPLE}"/><circle cx="12" cy="14" r="5" fill="${PURPLE}"/>`
    };
    return icons[name] || '';
  }

  function activity(x, y, act, label, icon) {
    const inner = `<g transform="translate(0 -64) scale(.62)">${activityIcon(icon)}</g><text x="0" y="10" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="${PURPLE}" stroke="${CREAM}" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${label}</text>`;
    return `<g transform="translate(${x} ${y})">${actor(act, inner, 'activity', 'data-big="1"')}</g>`;
  }

  function back() {
    let s = `<g class="nineties-sun"><circle cx="500" cy="76" r="58" fill="${YELLOW}" opacity=".92"/><circle cx="500" cy="76" r="42" fill="#fff2a8"/></g>`;
    s += `<g opacity=".7"><path d="M0 180 Q120 136 240 180 T480 180 T720 180 T960 180 T1200 180" fill="none" stroke="${CYAN}" stroke-width="16"/>`;
    s += `<path d="M0 202 Q120 158 240 202 T480 202 T720 202 T960 202 T1200 202" fill="none" stroke="${PINK}" stroke-width="8"/></g>`;
    s += `<g fill="${CREAM}" opacity=".8">`;
    for (let i = 0; i < 14; i++) {
      const x = (i * 83 + 17) % 1000, y = 42 + (i * 47) % 150;
      s += `<circle cx="${x}" cy="${y}" r="${3 + i % 3}"/>`;
    }
    s += `</g><g opacity=".16" stroke="${CREAM}" stroke-width="2">`;
    for (let x = 0; x < 1000; x += 55) s += `<path d="M${x} 215 L${x + 85} 960"/>`;
    s += `</g>`;
    return s;
  }

  function build() {
    const activities = [
      activity(125, 610, 'fort', ACTIVITIES.fort.title, 'fort'),
      activity(375, 610, 'decoder', ACTIVITIES.decoder.title, 'decoder'),
      activity(625, 610, 'treasure', ACTIVITIES.treasure.title, 'treasure'),
      activity(875, 610, 'plane', ACTIVITIES.plane.title, 'plane'),
      activity(125, 720, 'lantern', ACTIVITIES.lantern.title, 'lantern'),
      activity(375, 720, 'postcard', ACTIVITIES.postcard.title, 'postcard'),
      activity(625, 720, 'story', ACTIVITIES.story.title, 'story'),
      activity(875, 720, 'shop', ACTIVITIES.shop.title, 'shop')
    ].join('');
    return layout({
      id: 'nineties', label: t('scene.nineties'),
      sky: [PURPLE, '#8a63c8'], ground: ['#f2caff', '#c7a9ee'], back: back(),
      middle: activities,
      dad: 'appachchi',
      front: sceneFall(22, (x, r, i) => i % 2
        ? `<circle cx="${x}" cy="-12" r="${r}" fill="${i % 4 ? PINK : CYAN}" opacity=".8"/>`
        : `<path d="M${x} -10 l${r} ${r * 2} l-${r * 2} 0Z" fill="${YELLOW}" opacity=".85"/>`)
    });
  }

  function interact(t, { S, play }, kind) {
    play(t, 'activity-pop', 900);
    openPanel(kind);
    if (S) S.tune(TUNES[kind]);
  }

  function reveal(ov, { S }) {
    revealTitle(ov, t('rv.nineties'), t('rv.nineties.sub'));
    rain(ov, 38, i => `<svg viewBox="-14 -14 28 28" width="26" height="26"><circle r="9" fill="${i % 3 === 0 ? PINK : i % 3 === 1 ? CYAN : YELLOW}"/><path d="M-12 0 L12 0 M0 -12 L0 12" stroke="${CREAM}" stroke-width="2"/></svg>`, 'flakebit');
    if (S) S.openFanfare();
    return 3600;
  }

  const react = {
    fort: (t, c) => interact(t, c, 'fort'),
    decoder: (t, c) => interact(t, c, 'decoder'),
    treasure: (t, c) => interact(t, c, 'treasure'),
    plane: (t, c) => interact(t, c, 'plane'),
    lantern: (t, c) => interact(t, c, 'lantern'),
    postcard: (t, c) => interact(t, c, 'postcard'),
    story: (t, c) => interact(t, c, 'story'),
    shop: (t, c) => interact(t, c, 'shop')
  };

  const NT = { C4: 261.63, D4: 293.66, E4: 329.63, G4: 392, A4: 440, C5: 523.25, D5: 587.33, E5: 659.25 };
  function music(I, bus, t0) {
    const beat = 0.34, tune = [['C5', 1], ['A4', 1], ['G4', 1], ['E4', 1], ['D4', 1], ['E4', 1], ['G4', 2], ['C5', 2]];
    let t = t0;
    tune.forEach(([n, d]) => { I.bell(t, NT[n], 0.16, bus); t += d * beat; });
    for (let i = 0; i < 8; i++) {
      const bt = t0 + i * 2 * beat;
      I.tone(bt, i % 2 ? NT.C4 : NT.G4, 'triangle', 0.12, 0.45, bus);
      I.hiss(bt + beat, 5200, 0.045, 0.045, bus);
    }
    return t0 + 16 * beat;
  }

  /* walkers for the card pages and the finale: 90s kids with roller skates, a yo-yo, a paper kite and a paper plane
     (drawn in js/nineties.js, made by tools/nineties_chars.py) */
  const DECOR = [
    () => `<svg viewBox="-18 -18 36 36" width="34" height="34"><path d="M0 -15 L5 -5 L15 -2 L7 5 L8 15 L0 10 L-8 15 L-7 5 L-15 -2 L-5 -5Z" fill="${YELLOW}" stroke="${INK}" stroke-width="1.5"/></svg>`,
    () => `<svg viewBox="-24 -14 48 28" width="40" height="24"><path d="M-20 3 L22 -8 L-7 11Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path d="M-7 11 L-2 1 L22 -8Z" fill="${CREAM}" stroke="${INK}" stroke-width="1.5"/></svg>`,
    () => `<svg viewBox="-16 -16 32 32" width="30" height="30"><circle r="11" fill="${PINK}" stroke="${INK}" stroke-width="1.5"/><circle r="4" fill="${CREAM}"/></svg>`,
    () => `<svg viewBox="-16 -20 32 40" width="28" height="36"><path d="M0 -17 L13 0 L0 17 L-13 0Z" fill="${CYAN}" stroke="${INK}" stroke-width="1.5"/><path d="M0 -17 L0 17 M-13 0 L13 0" stroke="${INK}" stroke-width="1.2"/></svg>`
  ];
  const tuneFor = i => (s, d, r) => { s && s.tune && s.tune([NT.C5, NT.E5, NT.G4, NT.C5].slice(0, 2 + (i % 3))); r(d, 'hop', 700); };
  const STROLL = {
    cast: {
      skater: ['s_n_skater', 'n_skater_cheer', tuneFor(0), 'singing'],
      yoyo: ['s_n_yoyo', 'n_yoyo_cheer', tuneFor(1), 'singing'],
      kite: ['s_n_kite', 'n_kite_cheer', tuneFor(2), 'singing'],
      plane: ['s_n_plane', 'n_plane_cheer', tuneFor(3), 'singing'],
      paper: ['s_n_paper', 's_n_paper2', (s, d, r) => { s && s.star(); r(d, 'hop', 700); }]
    },
    pool: ['skater', 'kite', 'yoyo', 'paper', 'plane', 'skater', 'yoyo', 'kite', 'paper', 'plane'],
    big: [], views: { paper: '-80 -120 160 140', kite: '-140 -340 300 360' }, speed: { skater: 95, paper: 110 }, decor: DECOR,
    finale: {
      back: ['skater', 'yoyo', 'kite', 'plane', 'yoyo', 'skater'], backNarrow: ['skater', 'yoyo', 'kite', 'plane'],
      front: ['plane', 'kite', 'paper', 'skater', 'yoyo'], frontNarrow: ['plane', 'paper', 'skater', 'yoyo'],
      sound(s, T, back) {
        back.forEach((k, i) => T(() => s.tune && s.tune([NT.C5, NT.E5, NT.G4].slice(0, 1 + (i % 3))), 3500 + i * 380));
        T(() => s.star(), 3900 + back.length * 380);
        T(() => s.tune && s.tune([NT.C5, NT.A4, NT.G4, NT.E4, NT.D4, NT.E4, NT.G4, NT.C5]), 6000);
      }
    }
  };

  const IK = `stroke="${INK}" stroke-width="2" stroke-linejoin="round"`;
  function box() {
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      rays += `<line x1="${120 + Math.cos(a) * 45}" y1="${96 + Math.sin(a) * 45}" x2="${120 + Math.cos(a) * 112}" y2="${96 + Math.sin(a) * 112}" stroke="${YELLOW}" stroke-width="7" stroke-linecap="round"/>`;
    }
    return `<svg class="pettiya" viewBox="0 0 240 210" aria-hidden="true"><g class="rays">${rays}</g>
      <ellipse cx="120" cy="198" rx="96" ry="8" fill="rgba(0,0,0,.15)"/><g class="box-body">
      <rect x="24" y="96" width="192" height="96" rx="10" fill="${PURPLE}" ${IK}/><path d="M24 122 L216 122 M24 166 L216 166" stroke="${CYAN}" stroke-width="12"/>
      <circle cx="120" cy="144" r="25" fill="${PINK}" ${IK}/><path d="M120 132 L126 143 L139 145 L129 154 L131 167 L120 160 L109 167 L111 154 L101 145 L114 143Z" fill="${YELLOW}"/></g>
      <g class="lid"><rect x="16" y="60" width="208" height="40" rx="11" fill="${PINK}" ${IK}/><path d="M16 78 L224 78" stroke="${YELLOW}" stroke-width="9"/><circle cx="120" cy="56" r="8" fill="${CYAN}" ${IK}/></g></svg>`;
  }

  function lamp(lit) {
    return `<svg class="pahana${lit ? ' lit' : ''}" viewBox="0 0 40 52" aria-hidden="true"><g class="flame-g"><path d="M20 4 C28 15 27 24 20 29 C13 24 12 15 20 4Z" fill="${YELLOW}"/><path d="M20 12 C24 18 23 23 20 26 C17 23 16 18 20 12Z" fill="#fffdf2"/></g><path d="M4 29 Q20 49 36 29Z" fill="${PINK}" ${IK}/><path d="M8 31 Q20 38 32 31" fill="none" stroke="${CYAN}" stroke-width="3"/><rect x="15" y="39" width="10" height="8" fill="${PURPLE}" ${IK}/></svg>`;
  }

  const BOX_KEY = 'pp.nineties.box';
  function readBox() {
    try {
      const saved = JSON.parse(localStorage.getItem(BOX_KEY) || '[]');
      return Array.isArray(saved) ? saved.filter(k => ACTIVITIES[k]).slice(0, 8) : [];
    } catch (e) {
      return [];
    }
  }
  function saveBox(items) {
    try { localStorage.setItem(BOX_KEY, JSON.stringify(items)); } catch (e) { /* storage may be blocked */ }
  }
  function element(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function start(svg, { S }) {
    const container = svg.parentElement;
    const selected = readBox();
    const treasure = element('div', 'nineties-treasure');
    const treasureTitle = element('strong', '', t('n.treasure'));
    const treasureCount = element('span', 'nineties-treasure-count');
    const openTreasure = element('button', 'nineties-treasure-open', t('open'));
    const galleryToggle = element('button', 'nineties-gallery-toggle', t('n.gallery'));
    const treasureList = element('div', 'nineties-treasure-list');
    treasureList.hidden = true;
    treasure.append(treasureTitle, treasureCount, openTreasure, galleryToggle, treasureList);

    const gallery = element('section', 'nineties-gallery');
    gallery.hidden = true;
    gallery.setAttribute('role', 'dialog');
    gallery.setAttribute('aria-modal', 'false');
    gallery.setAttribute('aria-labelledby', 'nineties-gallery-title');
    const galleryTitle = element('h2', '', t('n.gallery'));
    galleryTitle.id = 'nineties-gallery-title';
    const closeGallery = element('button', 'nineties-gallery-close', '×');
    closeGallery.type = 'button';
    closeGallery.setAttribute('aria-label', t('n.close.aria'));
    const galleryGrid = element('div', 'nineties-gallery-grid');
    gallery.append(closeGallery, galleryTitle, galleryGrid);

    const detail = element('section', 'nineties-detail');
    detail.hidden = true;
    detail.setAttribute('role', 'dialog');
    detail.setAttribute('aria-modal', 'false');
    detail.setAttribute('aria-labelledby', 'nineties-detail-title');
    const closeDetail = element('button', 'nineties-detail-close', '×');
    closeDetail.type = 'button';
    closeDetail.setAttribute('aria-label', t('n.close.aria'));
    const detailTitle = element('h2', '', '');
    detailTitle.id = 'nineties-detail-title';
    const detailBody = element('div', 'nineties-detail-body');
    const detailArt = element('img', 'nineties-detail-art');
    detailArt.loading = 'lazy';
    detail.append(closeDetail, detailTitle, detailBody);
    container.append(treasure, gallery, detail);

    function renderTreasure() {
      const n = selected.length;
      treasureCount.textContent = n ? I18N.tn('n.ready', n) : t('n.none');
      openTreasure.disabled = n === 0;
      treasureList.replaceChildren(...selected.map(kind => element('span', 'nineties-treasure-item', ACTIVITIES[kind].title)));
    }
    renderTreasure();

    openTreasure.addEventListener('click', () => {
      treasureList.hidden = !treasureList.hidden;
      openTreasure.textContent = treasureList.hidden ? t('open') : t('close');
    });
    galleryToggle.addEventListener('click', () => {
      gallery.hidden = !gallery.hidden;
      galleryToggle.setAttribute('aria-expanded', gallery.hidden ? 'false' : 'true');
      if (!gallery.hidden) galleryGrid.querySelector('button')?.focus();
    });
    galleryToggle.setAttribute('aria-expanded', 'false');
    closeGallery.addEventListener('click', () => {
      gallery.hidden = true;
      galleryToggle.setAttribute('aria-expanded', 'false');
      galleryToggle.focus();
    });
    closeDetail.addEventListener('click', () => { detail.hidden = true; });

    Object.keys(ACTIVITIES).forEach(kind => {
      const art = ARTWORK[kind];
      const card = element('button', 'nineties-gallery-card');
      card.type = 'button';
      card.setAttribute('aria-label', ACTIVITIES[kind].title);
      const img = element('img');
      img.src = art.src;
      img.alt = art.alt;
      img.loading = 'lazy';
      card.append(img, element('span', '', ACTIVITIES[kind].title));
      card.addEventListener('click', () => {
        gallery.hidden = true;
        galleryToggle.setAttribute('aria-expanded', 'false');
        show(kind);
      });
      galleryGrid.append(card);
    });

    function show(kind) {
      const activity = ACTIVITIES[kind];
      if (!activity) return;
      const art = ARTWORK[kind];
      detailTitle.textContent = activity.title;
      const sections = [
        [t('n.need'), element('p', '', activity.need)],
        [t('n.steps'), (() => {
          const ol = element('ol');
          activity.steps.forEach(step => ol.append(element('li', '', step)));
          return ol;
        })()],
        [t('n.elder'), element('p', '', activity.elder)],
        [t('n.tomorrow'), element('p', '', activity.tomorrow)]
      ];
      detailBody.replaceChildren();
      detailArt.src = art.src;
      detailArt.alt = art.alt;
      detailBody.append(detailArt);
      sections.forEach(([label, content]) => {
        const section = element('section', 'nineties-detail-section');
        section.append(element('h3', '', label), content);
        detailBody.append(section);
      });
      const put = element('button', 'nineties-put', t('n.put'));
      put.type = 'button';
      put.addEventListener('click', () => {
        if (!selected.includes(kind)) selected.push(kind);
        saveBox(selected);
        renderTreasure();
        detail.hidden = true;
        if (S) S.star();
      });
      detailBody.append(put);
      detail.hidden = false;
      detail.scrollTop = 0;
      closeDetail.focus();
    }

    openPanel = show;
    return () => { openPanel = () => {}; };
  }

  Scene.addTheme({
    id: 'nineties',
    build,
    react,
    reveal,
    start,
    music,
    stroll: STROLL,
    skin: {
      pettiya: box,
      pahana: lamp,
      petals: [
        () => `<svg viewBox="-18 -18 36 36" width="34" height="34"><circle r="13" fill="${PINK}" ${sw}/><path d="M-13 0 L13 0 M0 -13 L0 13" stroke="${CREAM}" stroke-width="3"/></svg>`,
        () => `<svg viewBox="-18 -18 36 36" width="34" height="34"><path d="M0 -15 L5 -5 L15 -2 L7 5 L8 15 L0 10 L-8 15 L-7 5 L-15 -2 L-5 -5Z" fill="${YELLOW}" ${sw}/></svg>`
      ],
      icons: {
        pettiya: `<rect x="5" y="18" width="38" height="24" rx="4" fill="${PURPLE}" ${IK}/><rect x="3" y="11" width="42" height="10" rx="4" fill="${PINK}" ${IK}/><path d="M8 24 L40 24 M8 36 L40 36" stroke="${CYAN}" stroke-width="4"/><circle cx="24" cy="9" r="3" fill="${YELLOW}" ${IK}/>`,
        lotus: `<path d="M5 34 Q24 44 43 34" fill="none" stroke="${CYAN}" stroke-width="3"/><path d="M24 38 C10 25 15 8 24 8 C33 8 38 25 24 38Z" fill="${YELLOW}" ${IK}/><circle cx="24" cy="23" r="6" fill="${PINK}" ${IK}/>`,
        araliya: `<path d="M24 24 L24 5 M24 24 L42 14 M24 24 L40 38 M24 24 L8 38 M24 24 L6 14" stroke="${YELLOW}" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="24" r="8" fill="${PINK}" ${IK}/>`,
        ola: `<rect x="4" y="13" width="40" height="24" rx="4" fill="${CREAM}" ${IK}/><path d="M4 24 L44 24" stroke="${PINK}" stroke-width="4"/><rect x="30" y="16" width="10" height="7" fill="${CYAN}" ${IK}/>`,
        postbox: `<rect x="8" y="10" width="32" height="28" rx="5" fill="${PINK}" ${IK}/><path d="M12 14 L24 24 L36 14" fill="none" stroke="${CREAM}" stroke-width="4"/>`,
        house: `<path d="M5 22 L24 7 L43 22 L39 22 L39 40 L9 40 L9 22Z" fill="${PURPLE}" ${IK}/><path d="M18 40 L18 29 Q24 24 30 29 L30 40Z" fill="${YELLOW}" ${IK}/>`,
        soundAll: `<rect x="6" y="10" width="36" height="28" rx="5" fill="${PURPLE}" ${IK}/><circle cx="17" cy="24" r="7" fill="${CREAM}" ${IK}/><circle cx="31" cy="24" r="7" fill="${CREAM}" ${IK}/><path d="M22 10 L27 5" stroke="${PINK}" stroke-width="3"/>`,
        soundOff: `<rect x="6" y="10" width="36" height="28" rx="5" fill="#9e9e9e" ${IK}/><path d="M10 40 L38 8" stroke="${PINK}" stroke-width="5"/>`,
        meet: `<path d="M4 30 L44 14 L16 38Z" fill="#fff" ${IK}/><path d="M16 38 L20 24 L44 14Z" fill="${CREAM}" ${IK}/><path d="M6 42 Q14 36 22 42" stroke="${PINK}" stroke-width="3" fill="none" stroke-dasharray="3 3"/>`,
        bell: `<path d="M24 6 L24 12 M10 36 Q10 14 24 14 Q38 14 38 36Z" fill="${YELLOW}" ${IK}/><path d="M7 36 L41 36" stroke="${INK}" stroke-width="4"/>`
      }
    }
  });
})(window);
