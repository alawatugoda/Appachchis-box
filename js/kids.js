/* Appachchi's Box — kids' tablet view */
(function () {
  'use strict';
  const { el, toast } = PP;
  const STORE = 'pp.kids.v1';
  const state = PP.load(STORE, { stars: 0, done: {}, shelf: [], current: null, reward: null, meet: null });
  const save = () => {
    if (!PP.save(STORE, state)) {
      // storage full: trim the oldest shelf entries and try again
      state.shelf = state.shelf.slice(0, 20);
      PP.save(STORE, state);
    }
  };

  /* Cloud (Supabase) mode when js/config.js is filled in; otherwise WhatsApp-link mode */
  const CLOUD = !!(window.Cloud && Cloud.enabled);
  const cloud = { ready: false, stars: 0, reward: null, meet: null, current: null, shelf: [] };
  function H() {
    if (CLOUD) return cloud;
    return {
      ready: true, stars: state.stars, reward: state.reward, meet: state.meet,
      current: state.current && !state.done[state.current.id] ? state.current : null,
      shelf: state.shelf
    };
  }
  async function refreshCloud() {
    if (!CLOUD) return;
    try {
      const [fam, current, shelf] = await Promise.all([Cloud.family(), Cloud.latestOpenBox(), Cloud.recentBoxes(30, true)]);
      const first = !cloud.ready, hadBox = cloud.current ? cloud.current.row : null;
      cloud.stars = fam.stars || 0;
      cloud.reward = fam.reward && fam.reward.x ? { x: String(fam.reward.x).slice(0, 120), s: Math.max(1, parseInt(fam.reward.s, 10) || 20) } : null;
      cloud.meet = fam.meet || null;
      themeArrived(fam.theme);
      cloud.current = current;
      cloud.shelf = shelf.map(b => ({ box: b, earned: b.earned }));
      cloud.ready = true;
      if (!$('home').hidden) {
        renderHome();
        if (!first && current && current.row !== hadBox) { S.koha(); Folk.petals(25); toast(t('k.newbox.toast'), 'pettiya'); }
      }
    } catch (e) {
      toast(t('k.nointernet'));
    }
  }

  // the reward's name in the current theme (pahan, candles…), and a child's picture
  const W = n => THEMES.word(theme, n);
  const Cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  function face(k) {
    const d = el('div', { class: 'face' });
    if (k && k.a && window.Avatars && Avatars.valid(k.a)) d.innerHTML = Avatars.svg(k.a, theme);   // our own drawing
    else d.textContent = (k && k.e) || '⭐';
    return d;
  }
  const N = () => (box ? box.k.length : 3);              // how many children this box is for
  const everyone = n => n === 1 ? t('k.every.1') : n === 2 ? t('k.every.2') : n === 3 ? t('k.every.3') : t('k.every.n');

  const SCREENS = ['home', 'closed', 'msg', 'card', 'end'];
  const $ = id => document.getElementById(id);
  function show(id) {
    SCREENS.forEach(s => { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
    if (window.Stroll) Stroll.screen(id);   // friends walk across the page while the kids do their cards
    if (id === 'home') setTimeout(PP.atSafeMoment, 600);   // a newer version of the app is waiting: load it now, between boxes
  }

  let box = null;        // the box being opened
  let review = false;    // reopening a finished box: no stars
  let step = 0;          // 0..3 (3 = team card)
  let responses = [];    // per step: { kind, blob, ext, text, ok }
  let flipped = {};      // per step: showing a ready-made card in the kids' own language (🌐)
  let earned = 0;
  let savedGain = {};   // card → lamps the database already has for it (saved card by card)
  let groupVideo = null;

  /* ---------------- sounds & effects (see folk.js) ---------------- */
  const S = Folk.Sound;
  const confetti = n => Folk.petals(n);
  function flyStar(fromEl) {
    const r = (fromEl || document.body).getBoundingClientRect();
    const s = el('span', { class: 'flystar' }, Folk.lampIcon('big'));
    s.style.left = r.left + r.width / 2 - 23 + 'px';
    s.style.top = r.top - 10 + 'px';
    document.body.append(s);
    setTimeout(() => s.remove(), 1000);
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    const body = $('homeBody');
    const h = H();
    if (typeof scene !== 'undefined' && scene) scene.setNewBox(h.ready && !!h.current);
    body.replaceChildren();
    if (!h.ready) { body.append(el('div', { class: 'panel center' }, el('p', {}, t('loading')))); return; }

    if (h.current) {
      body.append(el('div', { class: 'panel newbox stack' },
        el('div', { class: 'giftmini' }, Folk.icon('pettiya', 'huge')),
        el('h2', {}, h.current.openedAt ? t('k.unfinished.title') : t('k.newbox.title')),
        h.current.openedAt ? el('p', { class: 'muted', style: 'margin:0' }, t('k.unfinished.sub', { reward: W(2) })) : null,
        el('button', { class: 'btn', onclick: () => startBox(h.current, false) }, h.current.openedAt ? t('k.unfinished.open') : t('k.newbox.open'))
      ));
    }

    const stats = el('div', { class: 'stats' });
    const starStat = el('div', { class: 'stat' },
      el('div', { class: 'muted' }, t('k.ourteam', { reward: W(2) })),
      el('div', { class: 'big' }, Folk.lampIcon('mid'), ' ' + h.stars));
    if (h.reward) {
      const total = Math.min(h.reward.s, 10);
      const lit = Math.min(total, Math.floor(h.stars / h.reward.s * total));
      const left = h.reward.s - h.stars;
      starStat.append(
        el('div', { style: 'margin-top:8px;font-weight:700' }, Folk.icon('lotus'), ' ' + h.reward.x),
        Folk.lamps(total, lit),
        el('div', { class: 'muted', style: 'margin-top:6px' },
          left <= 0 ? [Folk.icon('araliya'), ' ' + t('k.prize.won')] : t('k.more.light', { n: left, reward: W(left) }))
      );
    }
    stats.append(starStat);
    const days = PP.daysUntil(h.meet);
    if (days !== null && days >= 0) {
      stats.append(el('div', { class: 'stat' },
        el('div', { class: 'muted' }, t('k.until')),
        el('div', { class: 'big' }, days === 0 ? '✈️ ' + t('k.today') : '✈️ ' + I18N.tn('k.days', days))));
    }
    body.append(stats);

    if (!h.current) {
      body.append(el('div', { class: 'panel center' },
        el('div', {}, Folk.icon('postbox', 'huge')),
        el('p', { style: 'font-size:20px;font-weight:700;margin:6px 0' }, t('k.notyet')),
        el('p', { class: 'muted', style: 'margin:0' }, CLOUD ? t('k.notyet.cloud') : t('k.notyet.link'))
      ));
    }

    if (!CLOUD) {
      const input = el('input', { type: 'text', placeholder: t('k.paste.ph'), inputmode: 'url', 'aria-label': t('k.paste.aria') });
      body.append(el('div', { class: 'panel' },
        el('label', { class: 'lbl', style: 'margin-top:0' }, t('k.paste.label')),
        el('div', { class: 'paste' }, input,
          el('button', { class: 'btn teal small', onclick: () => {
            const m = input.value.match(/#b=([A-Za-z0-9_-]+)/) || input.value.trim().match(/^([zj][A-Za-z0-9_-]{10,})$/);
            if (!m) { toast(t('k.paste.bad')); return; }
            openCode(m[1]);
          } }, t('open')))
      ));
    }

    if (h.shelf.length) {
      const shelf = el('div', { class: 'shelf' });
      h.shelf.forEach(entry => {
        shelf.append(el('button', { onclick: () => startBox(entry.box, true) },
          el('div', { class: 'em' }, Folk.icon('pettiya', 'mid')),
          el('div', { style: 'font-weight:700' }, PP.prettyDate(entry.box.d)),
          el('div', { class: 'muted', style: 'font-size:14px' }, Folk.lampIcon(), ' ' + (entry.earned || 0))));
      });
      body.append(el('div', { class: 'panel' }, el('h2', {}, t('k.shelf')), shelf));
    }

    if (CLOUD) {
      body.append(el('div', { class: 'center' }, el('button', { class: 'linkbtn', onclick: async () => {
        if (!confirmSafe(t('k.logout.ask'))) return;
        await Cloud.logout(); location.reload();
      } }, t('logout')), [' · ', el('button', { class: 'linkbtn', onclick: () => grownUpKey(body) }, '🔑 ' + t('k.key.link'))]));
    }
  }

  /* For grown-ups: if Appachchi's phone is lost, his new phone can get the family key from this tablet.
     A small sum keeps little fingers out; it is not a lock (the key is already on this tablet). */
  function grownUpKey(body) {
    const old = document.getElementById('grownKey');
    if (old) { old.remove(); return; }
    const a = 6 + Math.floor(Math.random() * 7), b = 5 + Math.floor(Math.random() * 7);
    const inp = el('input', { type: 'number', inputmode: 'numeric', style: 'max-width:120px', 'aria-label': t('k.key.sum', { a, b }) });
    const box = el('div', { class: 'panel', id: 'grownKey' },
      el('h2', {}, '🔑 ' + t('k.key.title')),
      el('p', {}, t('k.key.sum', { a, b })),
      el('div', { class: 'row' }, inp, el('button', { class: 'btn small', onclick: () => {
        if (+inp.value !== a + b) { toast(t('k.key.wrong')); return; }
        if (Cloud.keyState() !== 'ok') { box.replaceChildren(...pasteKey(box)); return; }
        box.replaceChildren(
          el('h2', {}, '🔑 ' + t('k.key.title')),
          el('p', {}, t('k.key.help')),
          el('div', { class: 'center' }, PP.qr(Cloud.joinLink('appachchi.html'), 200)),
          el('div', { class: 'row center' }, el('button', { class: 'btn ghost small', onclick: async () => {
            const link = Cloud.joinLink('appachchi.html');
            try { await navigator.clipboard.writeText(link); toast(t('a.linkcopied')); } catch (e) { toast(link); }
          } }, t('a.copylink')), el('button', { class: 'btn ghost small', onclick: () => box.remove() }, t('k.key.close'))));
      } }, t('k.key.ok'))));
    body.append(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  /* This tablet has no family key yet. On an iPad the Home Screen app keeps its own storage, apart from
     Safari, so a scanned QR code lands in Safari and not here: paste the link from Appachchi's "Copy link". */
  function pasteKey(box) {
    const inp = el('input', { type: 'text', autocomplete: 'off', placeholder: t('l.join.ph'), 'aria-label': t('a.key.paste') });
    return [el('h2', {}, '🔑 ' + t('k.key.title')), el('p', {}, t('k.key.paste.help')), inp,
      el('div', { class: 'row' }, el('button', { class: 'btn small', onclick: async () => {
        if (await Cloud.useFamilyKey(inp.value)) { toast(t('a.key.got')); setTimeout(() => location.reload(), 700); }
        else toast(t('a.key.bad'));
      } }, t('a.key.paste')), el('button', { class: 'btn ghost small', onclick: () => box.remove() }, t('k.key.close')))];
  }
  function confirmSafe(msg) { try { return window.confirm(msg); } catch (e) { return true; } }

  /* ---------------- opening a box ---------------- */
  async function openCode(code) {
    try {
      const b = await PP.decodeBox(code);
      history.replaceState(null, '', location.pathname + location.search);
      if (state.done[b.id]) {
        toast(t('k.again'), 'pettiya');
        startBox(b, true);
        return;
      }
      state.current = b;
      themeArrived(b.th);
      if (b.r) state.reward = b.r;
      if (b.md) state.meet = b.md;
      save();
      startBox(b, false);
    } catch (e) {
      toast(e.message === 'no-decompress' ? t('k.oldbrowser') : t('k.badlink'));
      renderHome(); show('home');
    }
  }

  let reviewReplies = null;
  function startBox(b, isReview) {
    box = b; review = isReview; step = 0; responses = []; flipped = {}; earned = 0; savedGain = {}; groupVideo = null; reviewReplies = null;
    if (CLOUD && b.row && !isReview) Cloud.openBox(b.row).catch(() => {});
    if (CLOUD && b.row && isReview) reviewReplies = loadReviewReplies(b.row);
    if (isReview) { show('msg'); renderMsg(); return; }
    renderClosed(); show('closed');
  }

  function renderClosed() {
    const here = new Set();
    const list = $('whoList');
    list.replaceChildren();
    const gift = $('gift');
    gift.classList.remove('opening');
    gift.onclick = () => { S.dum(); gift.classList.remove('knock'); void gift.offsetWidth; gift.classList.add('knock'); toast(box.k.length === 1 ? t('k.tap.one') : t('k.tap.all')); };
    const hint = $('closed').querySelector('.who-hint');
    if (hint) hint.textContent = box.k.length === 1 ? t('k.hint.one') : t('k.hint.all', { who: everyone(box.k.length) });
    box.k.forEach((k, i) => {
      const b = el('button', { class: 'who', 'aria-pressed': 'false', onclick: () => {
        if (here.has(i)) { here.delete(i); b.classList.remove('here'); b.setAttribute('aria-pressed', 'false'); return; }
        here.add(i); b.classList.add('here'); b.setAttribute('aria-pressed', 'true');
        S.tap(i); Folk.bounce(b);
        if (here.size === box.k.length) openTheBox();
      } }, face(k), el('div', { class: 'nm' }, k.n));
      list.append(b);
    });
  }

  function openTheBox() {
    $('gift').classList.add('opening');
    S.openFanfare();
    setTimeout(() => confetti(60), 500);
    setTimeout(() => { show('msg'); renderMsg(); }, 2300);
  }

  function renderMsg() {
    const sec = $('msg');
    setTimeout(() => S.koha(), 250);
    sec.replaceChildren(
      el('h1', { class: 'center' }, review ? [Folk.icon('pettiya'), ' ' + t('k.boxfrom', { date: PP.prettyDate(box.d) })] : [Folk.icon('ola'), ' ' + t('k.msg.title')]),
      el('div', { class: 'letter', style: 'margin-top:14px', lang: box.l || null }, box.m || t('k.msg.default'), el('div', { class: 'from' }, '— ' + t('appachchi'))),
      // Appachchi's words come exactly as he wrote them; say which language, so a grown-up knows to help
      box.l && box.l !== I18N.lang && box.m ? el('p', { class: 'muted center', style: 'margin:8px 0 0' }, t('k.wrotein', { lang: I18N.name(box.l) })) : null,
      el('p', { class: 'muted center' }, t('k.readaloud', { name: box.k[0].n })),
      el('div', { class: 'row center', style: 'margin-top:18px' },
        el('button', { class: 'btn', onclick: () => { step = 0; show('card'); renderCard(); } }, review ? t('k.seecards') : t('k.start')),
        review ? el('button', { class: 'btn ghost', onclick: goHome }, Folk.icon('house'), ' ' + t('home')) : null)
    );
  }

  /* ---------------- task cards ---------------- */
  function renderCard() {
    const sec = $('card');
    if (!review) S.turn();
    const n = N(), last = n;                 // steps 0..n-1 are the children, step n is the team card
    const isTeam = step === last;
    const sentCard = isTeam ? box.t : box.c[step];
    // a ready-made card carries its ID: the kids can tap 🌐 to read it in their own language, or as Appachchi sent it
    const mineCard = sentCard.i && I18N.card(sentCard.i);
    const canFlip = !!(mineCard && box.l && box.l !== I18N.lang);
    const card = canFlip && flipped[step] ? Object.assign({}, sentCard, mineCard) : sentCard;
    const kid = isTeam ? null : box.k[step];

    const dots = el('div', { class: 'dots', 'aria-hidden': 'true' },
      [...Array(n + 1).keys()].map(i => el('span', { class: i < step ? 'done' : i === step ? 'on' : '' })));

    const head = isTeam
      ? el('div', { class: 'turn' }, el('div', { class: 'face' }, '🤝'),
          el('div', {}, el('div', { class: 'nm' }, n === 1 ? t('k.familycard') : t('k.teamcard')),
            el('div', { class: 'sub' }, n === 1 ? t('k.familycard.sub') : box.k.map(k => k.n).join('  ·  '))))
      : el('div', { class: 'turn' }, face(kid),
          el('div', {}, el('div', { class: 'nm' }, t('k.turn', { name: kid.n })), el('div', { class: 'sub' }, n === 1 ? t('k.yourcard') : t('k.pass', { name: kid.n }))));

    // the youngest goes last: the older ones read the card to them
    const older = box.k.slice(0, n - 1).map(k => k.n);
    const helper = n >= 2 && step === n - 1 && box.k[n - 1] ? el('div', { class: 'helper' }, '📖 ' + t('k.helper', { older: older.length === 1 ? older[0] : t('k.and', { a: older.slice(0, -1).join(', '), b: older[older.length - 1] }), name: box.k[n - 1].n })) : null;

    const doneBtn = el('button', { class: 'btn teal', disabled: true }, '✔ ' + (step < last ? t('k.done.next') : t('k.done.finish')));
    let laterBtn = null;
    const ui = review ? null : buildResponse(card, (ready, auto) => {
      doneBtn.disabled = !ready;
      // a quiz answered right saves by itself after the confetti: no "Done" to find, and no "Later" to press by mistake
      if (auto && ready) {
        if (laterBtn) laterBtn.hidden = true;
        setTimeout(() => { if (!doneBtn.disabled && doneBtn.isConnected) doneBtn.click(); }, 1400);
      }
    });

    doneBtn.onclick = async () => {
      doneBtn.disabled = true;
      const r = await ui.get();
      if (CLOUD && box.row) {
        const label = doneBtn.textContent;
        doneBtn.textContent = t('k.sending');
        try { await Cloud.saveReply(box.row, step, r); }
        catch (e) {
          toast(t('k.sendfail'));
          doneBtn.textContent = label; doneBtn.disabled = false;
          return;
        }
      }
      r.gain = (isTeam ? 2 : 1) + (r.bonus ? 1 : 0);
      responses[step] = r;
      // count each card once, even if it was done again after going back
      earned = responses.reduce((n, x) => n + ((x && x.gain) || 0), 0);
      flyStar(doneBtn); S.star();
      // save this card's lamps now, so a box left half-way keeps them (the database never counts a card twice)
      if (CLOUD && box.row) {
        const at = step, g = r.gain;
        Cloud.cardLamps(box.row, at, g).then(total => {
          if (total == null) return;   // an older database: they are saved at the end instead
          savedGain[at] = Math.max(savedGain[at] || 0, g);
          cloud.stars = total;
        }).catch(() => { /* no signal: the end of the box saves what is left */ });
      }
      setTimeout(nextStep, 500);
    };

    // going back: a card that was already done can be kept as it is, or done again
    const back = step > 0 ? el('button', { class: 'btn ghost', onclick: prevStep }, t('k.back')) : null;
    const before = !review && responses[step] && responses[step].kind !== 'skip';
    const keep = before ? el('button', { class: 'btn', onclick: nextStep }, step < last ? t('k.keep.next') : t('k.keep.finish')) : null;
    const nav = review
      ? el('div', { class: 'row center' }, back,
          el('button', { class: 'btn', onclick: nextStep }, step < last ? t('k.nextcard') : [t('k.donehome') + ' ', Folk.icon('house')]))
      : el('div', { class: 'stack' },
          before ? el('p', { class: 'center muted', style: 'margin:0' }, t('k.already')) : null,
          el('div', { class: 'row center' }, back, keep, doneBtn),
          el('div', { class: 'row center' }, laterBtn = el('button', { class: 'linkbtn', onclick: () => {
            if (!before) {
              responses[step] = { kind: 'skip', gain: 0 };
              if (CLOUD && box.row) Cloud.saveReply(box.row, step, { kind: 'skip' }).catch(() => {});
            }
            nextStep();
          } }, t('k.later'))));

    const sent = review && reviewReplies ? el('div', { class: 'sent stack' }, el('p', { class: 'muted' }, '⏳')) : null;
    if (sent) fillSent(sent, step);
    sec.replaceChildren(dots, el('div', { class: 'panel' },
      head, helper,
      el('div', { class: 'row', style: 'gap:8px;justify-content:space-between' },
        el('span', { class: 'badge' }, PP.TYPE_LABELS[card.y]),
        canFlip ? el('button', { class: 'btn ghost small flipbtn', onclick: () => { flipped[step] = !flipped[step]; renderCard(); } },
          flipped[step] ? t('k.flip.sent', { lang: I18N.name(box.l) }) : t('k.flip.mine', { lang: I18N.name(I18N.lang) })) : null),
      el('div', { class: 'task', lang: canFlip && flipped[step] ? I18N.lang : (box.l || null) }, card.q || '...'),
      ui ? ui.node : null, sent,
      el('div', { style: 'height:16px' }),
      nav));
  }

  async function loadReviewReplies(row) {
    const list = await Cloud.replies([row]);
    const urls = await Cloud.fileUrls(list.map(r => r.file_path));
    return { list, urls };
  }
  async function fillSent(node, slot) {
    try {
      const { list, urls } = await reviewReplies;
      const mine = list.filter(r => r.slot === slot || (slot === N() && r.slot === N() + 1));
      node.replaceChildren(...(mine.length ? mine.map(r => replyView(r, urls)) : [el('p', { class: 'muted' }, t('k.nothingsent'))]));
    } catch (e) { node.replaceChildren(el('p', { class: 'muted' }, t('k.loadsentfail'))); }
  }
  function replyView(r, urls) {
    const url = r.file_path && urls[r.file_path];
    let main;
    if ((r.kind === 'drawing' || r.kind === 'photo') && url) main = el('img', { class: 'preview-img', alt: r.kind });
    else if (r.kind === 'voice' && url) main = el('audio', { controls: true });
    else if (r.kind === 'video' && url) main = el('video', { controls: true, playsinline: true });
    // locked media is unlocked here on the tablet with the family key; older files just use their link
    if (url && /^(drawing|photo|voice|video)$/.test(r.kind)) Cloud.media(r.file_path, url, r.kind).then(src => { main.src = src; }).catch(() => main.replaceWith(el('p', { class: 'muted' }, '🔒 ' + t('k.locked'))));
    else if (r.kind === 'text') main = el('div', { class: 'said' }, '“' + (r.body || '') + '”');
    else if (r.kind === 'quiz') main = el('div', { class: 'said' }, '✅ ' + (r.body || ''));
    else if (r.kind === 'done') main = el('div', { class: 'said' }, '✅ ' + t('k.r.done'));
    else main = el('div', { class: 'muted' }, '⏭️ ' + t('k.r.skipped'));
    return el('div', { class: 'sentitem' }, main, r.reaction ? el('div', { class: 'reaction' }, t('appachchi') + ': ' + r.reaction) : null);
  }

  function prevStep() {
    if (ui_cleanup) { ui_cleanup(); ui_cleanup = null; }
    if (step > 0) { step--; renderCard(); window.scrollTo(0, 0); }
  }

  function nextStep() {
    if (ui_cleanup) { ui_cleanup(); ui_cleanup = null; }
    if (step < N()) { step++; renderCard(); window.scrollTo(0, 0); return; }
    if (review) { goHome(); return; }
    finishBox();
  }

  let ui_cleanup = null;

  function buildResponse(card, onReady) {
    switch (card.y) {
      case 'draw': return drawUI(onReady);
      case 'photo': return photoUI(onReady);
      case 'voice': return voiceUI(onReady);
      case 'answer': return answerUI(onReady);
      case 'quiz': return quizUI(card, onReady);
      default: onReady(true); return { node: el('p', { class: 'muted' }, t('k.whenfinished')), get: async () => ({ kind: 'done' }) };
    }
  }

  function drawUI(onReady) {
    const W = 1200, H = 800;
    const canvas = el('canvas', { class: 'pad', width: W, height: H, 'aria-label': t('k.drawboard') });
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    let color = '#222222', size = 14, last = null, drew = false;

    const pos = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); last = pos(e); dot(last); });
    canvas.addEventListener('pointermove', e => {
      if (!last) return;
      const p = pos(e);
      ctx.strokeStyle = color; ctx.lineWidth = size;
      ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke();
      last = p; mark();
    });
    const up = () => { last = null; };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    function dot(p) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(p[0], p[1], size / 2, 0, Math.PI * 2); ctx.fill(); mark(); }
    function mark() { if (!drew) { drew = true; onReady(true); } }

    const colors = ['#222222', '#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', '#ec407a', '#8d6e63'];
    const pal = el('div', { class: 'palette' });
    const swatches = colors.map(c => {
      const s = el('button', { class: 'swatch' + (c === color ? ' sel' : ''), 'aria-label': t('k.colour') + ' ' + c, onclick: () => {
        color = c; swatches.forEach(x => x.classList.remove('sel')); s.classList.add('sel'); eraser.classList.remove('sel');
      } });
      s.style.background = c; return s;
    });
    const thin = el('button', { class: 'tool', title: t('k.thin'), onclick: () => { size = 8; thin.classList.add('sel'); thick.classList.remove('sel'); } }, '✏️');
    const thick = el('button', { class: 'tool sel', title: t('k.thick'), onclick: () => { size = 24; thick.classList.add('sel'); thin.classList.remove('sel'); } }, '🖌️');
    size = 24;
    const eraser = el('button', { class: 'tool', title: t('k.eraser'), onclick: () => { color = '#ffffff'; swatches.forEach(x => x.classList.remove('sel')); eraser.classList.add('sel'); } }, '🧽');
    const clear = el('button', { class: 'tool', title: t('k.clear'), onclick: () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); drew = false; onReady(false); } }, '🗑️');
    pal.append(...swatches, thin, thick, eraser, clear);

    return {
      node: el('div', {}, canvas, pal),
      // JPEG keeps a drawing at roughly a third of the PNG size; the page is white, so nothing is lost
      get: () => new Promise(res => canvas.toBlob(b => res(b ? { kind: 'drawing', blob: b, ext: 'jpg' } : null), 'image/jpeg', 0.85)).then(r => r || new Promise(res => canvas.toBlob(b => res({ kind: 'drawing', blob: b, ext: 'png' }), 'image/png')))
    };
  }

  function photoUI(onReady) {
    let file = null, url = null;
    const input = el('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: true });
    const img = el('img', { class: 'preview-img', alt: '', hidden: true });
    const btn = el('button', { class: 'btn', onclick: () => input.click() }, t('k.photo'));
    input.addEventListener('change', () => {
      if (!input.files || !input.files[0]) return;
      file = input.files[0];
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(file); img.src = url; img.hidden = false;
      btn.textContent = t('k.photo.again');
      onReady(true);
    });
    ui_cleanup = () => { if (url) URL.revokeObjectURL(url); };
    return {
      node: el('div', { class: 'center' }, input, btn, img),
      get: async () => ({ kind: 'photo', blob: file, ext: extFromType(file.type, 'jpg') })
    };
  }

  function voiceUI(onReady) {
    let rec = null, chunks = [], blob = null, stream = null, t0 = 0, tick = null, url = null;
    const timer = el('div', { class: 'timer' }, t('k.rec.tap'));
    const audio = el('audio', { controls: true, hidden: true });
    audio.addEventListener('play', () => S.duck(true));
    audio.addEventListener('pause', () => S.duck(false));
    const btn = el('button', { class: 'rec', 'aria-label': t('k.rec') }, '🎙️');
    const fallback = el('input', { type: 'file', accept: 'audio/*', capture: 'user', hidden: true });

    fallback.addEventListener('change', () => {
      if (fallback.files && fallback.files[0]) { blob = fallback.files[0]; showAudio(); }
    });

    function showAudio() {
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob); audio.src = url; audio.hidden = false;
      timer.textContent = t('k.rec.got');
      onReady(true);
    }
    function dropStream() { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; }
    function stopAll() {
      clearInterval(tick);
      // stop the recorder first; the microphone is let go in onstop, after the last piece of sound has arrived
      // (on the iPad, letting go of the mic straight away could leave the recording empty)
      if (rec && rec.state !== 'inactive') { try { rec.stop(); } catch (e) { dropStream(); } }
      else dropStream();
    }
    // the iPad records audio/mp4; Chrome and Android record webm
    const TYPES = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'];

    btn.onclick = async () => {
      if (rec && rec.state === 'recording') { stopAll(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { S.duckWhileAway(); fallback.click(); return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      } catch (e) {
        toast(e && (e.name === 'NotAllowedError' || e.name === 'SecurityError') ? t('k.rec.allow') : t('k.rec.fail'));
        return;
      }
      chunks = [];
      const type = TYPES.find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
      try { rec = new MediaRecorder(stream, type ? { mimeType: type } : {}); }
      catch (e) { try { rec = new MediaRecorder(stream); } catch (e2) { dropStream(); toast(t('k.rec.fail')); return; } }
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onerror = () => { stopAll(); toast(t('k.rec.fail')); };
      rec.onstop = () => {
        dropStream();
        S.duck(false);
        btn.classList.remove('on'); btn.textContent = '🎙️';
        if (chunks.length) { blob = new Blob(chunks, { type: (rec.mimeType || type || 'audio/webm').split(';')[0] }); showAudio(); }
        else { timer.textContent = t('k.rec.tap'); toast(t('k.rec.none')); }
      };
      // a piece of sound every second, so nothing is lost if the iPad stops the recording on its own
      try { rec.start(1000); } catch (e) { dropStream(); toast(t('k.rec.fail')); return; }
      S.duck(true);
      btn.classList.add('on'); btn.textContent = '⏹️';
      t0 = Date.now(); audio.hidden = true; onReady(false);
      tick = setInterval(() => {
        const s = Math.floor((Date.now() - t0) / 1000);
        timer.textContent = '🔴 ' + t('k.rec.secs', { s });
        if (s >= 90) stopAll();
      }, 250);
    };
    ui_cleanup = () => { stopAll(); if (url) URL.revokeObjectURL(url); };
    return {
      node: el('div', { class: 'center' }, btn, timer, fallback, audio),
      get: async () => ({ kind: 'voice', blob, ext: extFromType(blob.type, 'webm') })
    };
  }

  function answerUI(onReady) {
    const ta = el('textarea', { placeholder: t('k.write.ph'), maxlength: 1000, 'aria-label': t('k.write.aria') });
    ta.addEventListener('input', () => onReady(ta.value.trim().length > 0));
    return { node: ta, get: async () => ({ kind: 'text', text: ta.value.trim() }) };
  }

  function quizUI(card, onReady) {
    let tries = 0, solved = false;
    // (the option's words are 'txt', not 't': 't' is the translator, and hiding it broke the right-answer step)
    const order = PP.shuffle(card.o.map((txt, i) => ({ txt, i })));
    const wrap = el('div', { class: 'options' });
    order.forEach(({ txt, i }) => {
      const b = el('button', { class: 'opt', onclick: () => {
        if (solved) return;
        tries++;
        if (i === card.a) {
          solved = true; b.classList.add('right'); S.correct(); confetti(18);
          toast(tries === 1 ? t('k.correct.bonus', { reward: W(1) }) : t('k.correct'), 'araliya');
          onReady(true, true);
        } else {
          b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); S.wrong();
          toast(t('k.wrong'));
        }
      } }, txt);
      wrap.append(b);
    });
    return { node: wrap, get: async () => ({ kind: 'quiz', text: card.o[card.a], bonus: tries === 1 }) };
  }

  function extFromType(type, dflt) {
    if (!type) return dflt;
    if (type.includes('png')) return 'png';
    if (type.includes('jpeg') || type.includes('jpg')) return 'jpg';
    if (type.includes('heic')) return 'heic';
    if (type.includes('webp')) return 'webp';
    if (type.includes('mp4') || type.includes('m4a') || type.includes('aac')) return 'm4a';
    if (type.includes('ogg')) return 'ogg';
    if (type.includes('webm')) return 'webm';
    if (type.includes('mpeg')) return 'mp3';
    if (type.includes('quicktime')) return 'mov';
    return dflt;
  }

  /* ---------------- a little video recorder ----------------
     Records at most 30 seconds at tablet-call quality (about 640x480, 0.7 Mbit/s), so one video is
     roughly 2-3 MB instead of the 20-100 MB a camera app makes. That is what Appachchi's phone downloads.
     Resolves with the video, null if the kids cancel, or 'fallback' when this tablet can't record here. */
  const VIDEO_SECS = 30;
  function recordVideo() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) return Promise.resolve('fallback');
    return new Promise(async resolve => {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 30 } },
          audio: { echoCancellation: true, noiseSuppression: true }
        });
      } catch (e) { toast(t('k.rec.allow')); resolve('fallback'); return; }
      const type = ['video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
      let rec, chunks = [], tick = null, t0 = 0, closed = false;
      const live = el('video', { class: 'vrec-live', autoplay: true, muted: true, playsinline: true });
      live.muted = true; live.srcObject = stream;
      const timer = el('div', { class: 'vrec-time' }, t('k.vr.ready', { s: VIDEO_SECS }));
      const bar = el('div', { class: 'vrec-bar' }, el('i'));
      const go = el('button', { class: 'rec', 'aria-label': t('k.vr.start') }, '⏺️');
      const cancel = el('button', { class: 'btn ghost small' }, t('k.vr.cancel'));
      const ov = el('div', { class: 'vrec', role: 'dialog', 'aria-label': t('k.vr.title') },
        el('div', { class: 'vrec-card' }, live, bar, timer, el('div', { class: 'row center' }, go), el('div', { class: 'center' }, cancel)));
      document.body.append(ov);
      const close = blob => {
        if (closed) return; closed = true;
        clearInterval(tick);
        stream.getTracks().forEach(tr => tr.stop());
        ov.remove(); S.duck(false);
        resolve(blob);
      };
      cancel.onclick = () => { if (rec && rec.state === 'recording') { rec.onstop = null; rec.stop(); } close(null); };
      go.onclick = () => {
        if (rec && rec.state === 'recording') { rec.stop(); return; }
        try { rec = new MediaRecorder(stream, Object.assign(type ? { mimeType: type } : {}, { videoBitsPerSecond: 700000, audioBitsPerSecond: 64000 })); }
        catch (e) { rec = new MediaRecorder(stream); }
        rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = () => close(chunks.length ? new Blob(chunks, { type: (rec.mimeType || type || 'video/webm').split(';')[0] }) : null);
        rec.start(1000); S.duck(true);
        go.textContent = '⏹️'; go.classList.add('on'); go.setAttribute('aria-label', t('k.vr.stop'));
        t0 = Date.now();
        tick = setInterval(() => {
          const sec = Math.min(VIDEO_SECS, (Date.now() - t0) / 1000);
          timer.textContent = '🔴 ' + t('k.vr.left', { s: Math.ceil(VIDEO_SECS - sec) });
          bar.firstChild.style.width = (sec / VIDEO_SECS * 100) + '%';
          if (sec >= VIDEO_SECS && rec.state === 'recording') rec.stop();
        }, 200);
      };
    });
  }

  /* ---------------- end ---------------- */
  async function finishBox() {
    if (CLOUD && box.row) {
      // only what wasn't saved card by card is added now (usually nothing)
      const unsaved = Math.max(0, earned - Object.values(savedGain).reduce((n, g) => n + g, 0));
      try { cloud.stars = await Cloud.finishBox(box.row, unsaved); }
      catch (e) { toast(t('k.savefail', { reward: W(2) })); cloud.stars += unsaved; }
      cloud.current = null;
      refreshCloud();
    } else {
      state.stars += earned;
      state.done[box.id] = true;
      state.shelf = [{ box, earned, at: Date.now() }].concat(state.shelf.filter(s => s.box.id !== box.id)).slice(0, 60);
      save();
    }
    confetti(30); S.celebrate();
    renderEnd();
    show('end');
    if (window.Stroll) Stroll.finale();   // everyone comes to celebrate
    else setTimeout(() => Folk.parade(), 400);
  }

  function renderEnd() {
    const sec = $('end');
    const h = H();
    const useCloud = CLOUD && box.row;
    const vInput = el('input', { type: 'file', accept: 'video/*', capture: 'user', hidden: true });
    const vPrev = el('video', { controls: true, playsinline: true, hidden: true });
    const vStatus = el('p', { class: 'center muted', style: 'margin:0' });
    vPrev.addEventListener('play', () => S.duck(true));
    vPrev.addEventListener('pause', () => S.duck(false));
    async function gotVideo(blob) {
      groupVideo = blob;
      vPrev.src = URL.createObjectURL(groupVideo); vPrev.hidden = false;
      vBtn.textContent = t('k.v.again');
      if (useCloud) {
        if (blob.size > 45 * 1048576) { vStatus.textContent = t('k.v.long'); return; }
        vStatus.textContent = t('k.v.sending');
        try { await Cloud.saveReply(box.row, N() + 1, { kind: 'video', blob: groupVideo, ext: extFromType(blob.type, 'mp4') }); vStatus.textContent = t('k.v.got'); S.star(); }
        catch (e) { vStatus.textContent = /size|large|exceed/i.test(e.message || '') ? t('k.v.long') : t('k.v.fail'); }
      }
    }
    vInput.addEventListener('change', () => { if (vInput.files && vInput.files[0]) gotVideo(vInput.files[0]); });
    const vBtn = el('button', { class: 'btn ghost', onclick: async () => {
      // our own small recorder keeps the video short and light for Appachchi's phone; the camera app is the fallback
      const r = await recordVideo();
      if (r === 'fallback') { S.duckWhileAway(); vInput.click(); } else if (r) gotVideo(r);
    } }, N() === 1 ? t('k.v.one') : t('k.v.all', { who: everyone(N()) }));
    const files = el('div', { class: 'filelist' });

    let rewardLine = null, lampRow = null;
    if (h.reward) {
      const total = Math.min(h.reward.s, 10);
      const left = h.reward.s - h.stars;
      lampRow = Folk.lamps(total, Math.min(total, Math.floor(h.stars / h.reward.s * total)));
      lampRow.style.justifyContent = 'center';
      rewardLine = left <= 0
        ? el('p', { class: 'center', style: 'font-size:22px;font-weight:800' }, Folk.icon('lotus', 'mid'), ' ' + t('k.prizewon', { prize: h.reward.x }))
        : el('p', { class: 'center muted' }, Folk.icon('lotus'), ' ' + h.reward.x + ' — ' + t('k.more.light2', { n: left, reward: W(left) }));
    }

    sec.replaceChildren(
      el('div', { class: 'panel stack' },
        el('div', { class: 'starburst' }, Folk.lampIcon('huge')),
        el('div', { class: 'earned' }, t('k.todays', { reward: W(2), n: earned }), ' ', Folk.lampIcon('mid')),
        el('p', { class: 'center', style: 'font-size:20px' }, (N() === 1 ? t('k.great.one') : t('k.great.team')) + ' ' + t('k.youlit', { n: h.stars, reward: W(h.stars) })),
        rewardLine, lampRow,
        useCloud
          ? el('h2', { class: 'center', style: 'margin-top:22px' }, Folk.icon('ola'), ' ' + t('k.dadsees'))
          : el('h2', { class: 'center', style: 'margin-top:22px' }, Folk.icon('ola'), ' ' + t('k.letssend')),
        el('p', { class: 'center muted', style: 'margin:0' }, t('k.v.suggest')),
        el('div', { class: 'row center' }, vBtn), vInput, vPrev, vStatus,
        useCloud ? null : el('div', { class: 'row center' },
          el('button', { class: 'btn teal', onclick: () => shareAll(files) }, t('k.sendto'))),
        files,
        el('div', { class: 'row center' }, el('button', { class: 'btn ghost', onclick: goHome }, Folk.icon('house'), ' ' + t('home')))
      ));
  }

  function summaryText() {
    const lines = ['🎁 ' + t('appname') + ' — ' + PP.prettyDate(box.d), ''];
    const label = { drawing: '🎨 ' + t('k.s.drawing'), photo: '📷 ' + t('k.s.photo'), voice: '🎙️ ' + t('k.s.voice'), done: '✅ ' + t('k.r.done'), skip: '⏭️ ' + t('k.s.later') };
    [...Array(N() + 1).keys()].forEach(i => {
      const who = i === N() ? '🤝 ' + t('team') : box.k[i].e + ' ' + box.k[i].n;
      const r = responses[i] || { kind: 'skip' };
      const ans = r.kind === 'text' ? '“' + r.text + '”' : r.kind === 'quiz' ? '✅ ' + r.text : (label[r.kind] || '');
      lines.push(who + ': ' + ans);
    });
    lines.push('', '🪔 ' + t('k.s.total', { n: earned, reward: W(2), total: H().stars }));
    return lines.join('\n');
  }

  async function shareAll(listEl) {
    const out = [];
    responses.forEach((r, i) => {
      if (r && r.blob) {
        const who = i === N() ? 'team' : 'kid' + (i + 1);
        out.push(new File([r.blob], PP.today() + '-' + who + '-' + r.kind + '.' + r.ext, { type: r.blob.type || 'application/octet-stream' }));
      }
    });
    if (groupVideo) out.push(new File([groupVideo], PP.today() + '-team-video.' + extFromType(groupVideo.type, 'mp4'), { type: groupVideo.type || 'video/mp4' }));
    const text = summaryText();

    if (navigator.share) {
      try {
        if (out.length && navigator.canShare && navigator.canShare({ files: out })) {
          await navigator.share({ files: out, text });
          toast(t('sent'), 'ola');
          return;
        }
        if (!out.length) { await navigator.share({ text }); toast(t('sent'), 'ola'); return; }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    // Fallback: download each file, then send the summary on WhatsApp.
    listEl.replaceChildren(el('p', { class: 'muted' }, t('k.download')));
    out.forEach(f => {
      const a = el('a', { href: URL.createObjectURL(f), download: f.name }, '⬇️ ' + f.name);
      listEl.append(a);
    });
    listEl.append(el('a', { href: 'https://wa.me/?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener' }, t('k.summary.wa')));
  }

  function goHome() {
    renderHome(); show('home');
    if (target && target !== theme && gate.classList.contains('gone')) revealTheme();
  }

  /* ---------------- start ---------------- */
  function route() {
    const m = location.hash.match(/^#b=([A-Za-z0-9_-]+)$/);
    if (m) openCode(m[1]); else goHome();
  }
  Folk.applyTheme();
  $('gateBtn').prepend(Folk.icon('pettiya', 'mid'), ' ');
  // the box on the gate button wears the theme too
  Folk.onSkin(() => { const ic = $('gateBtn').querySelector('.fico'); if (ic) ic.replaceWith(Folk.icon('pettiya', 'mid')); });
  $('gift').innerHTML = Folk.SVG.pettiya();
  // when the theme dresses the app differently, redraw the box on the opening screen
  Folk.onSkin(() => { const gf = $('gift'); if (gf && !gf.classList.contains('opening')) gf.innerHTML = Folk.SVG.pettiya(); });
  /* ---------------- the theme: Appachchi can change the kids' world any time ----------------
     `theme` is what this tablet last showed; `target` is what Appachchi has picked now.
     When they differ, the next tap on the gate (or coming back home) plays that theme's surprise. */
  // the gate greets in the world the kids are in now (the new world stays a surprise until they tap)
  function greet(id) {
    const g = THEMES.greet(id);
    const ayu = document.querySelector('#gate .ayu');
    if (ayu) { ayu.textContent = g[0]; ayu.lang = g[1]; }
  }
  document.addEventListener('pp:theme', e => greet(e.detail));
  const THEME_KEY = 'pp.kids.theme';
  let theme = THEMES.DEFAULT, target = null, knownResolve;
  try { const t = localStorage.getItem(THEME_KEY); if (THEMES.valid(t)) theme = t; } catch (e) { /* ignore */ }
  const themeKnown = new Promise(r => { knownResolve = r; });
  function themeArrived(t) {
    target = THEMES.valid(t) ? t : THEMES.DEFAULT;
    knownResolve();
    // already playing on the home screen: show the surprise straight away
    if (target !== theme && gate.classList.contains('gone') && !$('home').hidden) revealTheme();
  }
  function revealTheme() {
    if (!target || target === theme || revealTheme.busy) return;
    revealTheme.busy = true;
    const next = target;
    // fetch the theme's files first (only the first time); if they can't load, keep the world we have
    Scene.load(next).then(ok => {
      if (!ok && next !== THEMES.DEFAULT) { revealTheme.busy = false; S.startMusic(); return; }
      theme = next;
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* ignore */ }
      Scene.reveal(theme, () => { scene = Scene.mount($('scene'), sceneOpts); renderHome(); }, () => { revealTheme.busy = false; S.startMusic(); });
    });
  }
  const sceneOpts = {
    get theme() { return theme; },
    onBox() {
      const h = H();
      if (h.current) { startBox(h.current, false); return; }
      S.dum(); toast(CLOUD ? t('k.nonew.cloud') : t('k.nonew.link'), 'pettiya');
    }
  };
  let scene = Scene.mount($('scene'), sceneOpts);
  // a theme other than the Perahera village loads its files first, then takes over (still behind the gate)
  if (theme !== THEMES.DEFAULT) Scene.load(theme).then(ok => { if (ok && scene.theme !== theme) scene = Scene.mount($('scene'), sceneOpts); });
  Folk.audioButton();
  Folk.armAudio();
  // the gate: browsers only allow sound after a tap, so the first tap starts the music, or Appachchi's surprise
  const gate = $('gate');
  const openGate = async () => {
    if (gate.classList.contains('gone') || openGate.busy) return;
    openGate.busy = true;
    S.unlock();
    if (!target) {   // still asking the database what Appachchi picked
      $('gateBtn').replaceChildren('⏳');
      await Promise.race([themeKnown, new Promise(r => setTimeout(r, 4000))]);
    }
    gate.classList.add('gone');
    setTimeout(() => gate.remove(), 700);
    if (target && target !== theme) revealTheme();
    else { S.startMusic(); S.drum('geta'); }
  };
  gate.addEventListener('click', openGate);

  window.addEventListener('hashchange', route);
  if (CLOUD) {
    show('home'); renderHome();
    Cloud.ensureLogin($('homeBody'), { role: 'kids' }).then(() => {
      route();
      refreshCloud();
      Cloud.watch(['boxes', 'family'], refreshCloud);
      setInterval(() => { if (!$('home').hidden && document.visibilityState === 'visible') refreshCloud(); }, 120000);
    });
  } else {
    if (window.PP_CONFIG && PP_CONFIG.supabaseUrl && !(window.Cloud && Cloud.libLoaded)) toast(t('k.linkmode'));
    route();
    if (!target) themeArrived(theme);
  }
  // the app reloads itself for an update only on the home screen (or the "box is still closed" screen), never mid-card
  PP.registerSW({ safe: () => !$('home').hidden || !$('closed').hidden });
})();
