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
      if (fam.language) PP.setLanguage(fam.language);
      themeArrived(THEMES.resolveStack(fam.theme_stack || { base: fam.theme }));
      cloud.current = current;
      cloud.shelf = shelf.map(b => ({ box: b, earned: b.earned }));
      cloud.ready = true;
      if (!$('home').hidden) {
        renderHome();
        if (!first && current && current.row !== hadBox) { S.koha(); Folk.petals(25); toast('A new box from Appachchi!', 'pettiya'); }
      }
    } catch (e) {
      toast('No internet? Trying again soon… 📶');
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
  const everyone = n => n === 1 ? 'you' : n === 2 ? 'both of you' : n === 3 ? 'all three of you' : 'all of you';

  const SCREENS = ['home', 'closed', 'msg', 'card', 'end'];
  const $ = id => document.getElementById(id);
  function show(id) {
    SCREENS.forEach(s => { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
    if (window.Stroll) Stroll.screen(id);   // friends walk across the page while the kids do their cards
  }

  let box = null;        // the box being opened
  let review = false;    // reopening a finished box: no stars
  let step = 0;          // 0..3 (3 = team card)
  let responses = [];    // per step: { kind, blob, ext, text, ok }
  let earned = 0;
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
    if (!h.ready) { body.append(el('div', { class: 'panel center' }, el('p', {}, '⏳ Loading…'))); return; }

    if (h.current) {
      body.append(el('div', { class: 'panel newbox stack' },
        el('div', { class: 'giftmini' }, Folk.icon('pettiya', 'huge')),
        el('h2', {}, PP.t('newBox')),
        h.current.due ? el('p', { class: 'muted', style: 'margin:0' }, '📅 ' + PP.t('completeBy').replace(' (optional)', '') + ' ' + PP.prettyDate(h.current.due)) : null,
        el('button', { class: 'btn', onclick: () => startBox(h.current, false) }, "Let's open it! ➜")
      ));
    }

    const stats = el('div', { class: 'stats' });
    const starStat = el('div', { class: 'stat' },
      el('div', { class: 'muted' }, "Our team's " + W(2)),
      el('div', { class: 'big' }, Folk.lampIcon('mid'), ' ' + h.stars));
    if (h.reward) {
      const total = Math.min(h.reward.s, 10);
      const lit = Math.min(total, Math.floor(h.stars / h.reward.s * total));
      const left = h.reward.s - h.stars;
      starStat.append(
        el('div', { style: 'margin-top:8px;font-weight:700' }, Folk.icon('lotus'), ' ' + h.reward.x),
        Folk.lamps(total, lit),
        el('div', { class: 'muted', style: 'margin-top:6px' },
          left <= 0 ? [Folk.icon('araliya'), ' You won the prize! Tell Appachchi!'] : left + ' more ' + W(left) + ' to light!')
      );
    }
    stats.append(starStat);
    const days = PP.daysUntil(h.meet);
    if (days !== null && days >= 0) {
      stats.append(el('div', { class: 'stat' },
        el('div', { class: 'muted' }, 'Until we see Appachchi'),
        el('div', { class: 'big' }, days === 0 ? '✈️ Today!' : '✈️ ' + days + (days === 1 ? ' day' : ' days'))));
    }
    body.append(stats);

    if (!h.current) {
      body.append(el('div', { class: 'panel center' },
        el('div', {}, Folk.icon('postbox', 'huge')),
        el('p', { style: 'font-size:20px;font-weight:700;margin:6px 0' }, "Today's box hasn't arrived yet."),
        el('p', { class: 'muted', style: 'margin:0' }, CLOUD ? "When Appachchi sends it, it will pop up right here!" : 'Appachchi will send a link on WhatsApp. Just tap it!')
      ));
    }

    if (!CLOUD) {
      const input = el('input', { type: 'text', placeholder: 'Paste the box link here', inputmode: 'url', 'aria-label': 'Box link' });
      body.append(el('div', { class: 'panel' },
        el('label', { class: 'lbl', style: 'margin-top:0' }, "🔗 Link didn't open when you tapped it?"),
        el('div', { class: 'paste' }, input,
          el('button', { class: 'btn teal small', onclick: () => {
            const m = input.value.match(/#b=([A-Za-z0-9_-]+)/) || input.value.trim().match(/^([zj][A-Za-z0-9_-]{10,})$/);
            if (!m) { toast("That's not a box link 😕"); return; }
            openCode(m[1]);
          } }, 'Open'))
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
      body.append(el('div', { class: 'panel' }, el('h2', {}, '📚 Box shelf'), shelf));
    }

    if (CLOUD) {
      body.append(el('div', { class: 'center' }, el('button', { class: 'linkbtn', onclick: async () => {
        if (!confirmSafe('Log out of this tab?')) return;
        await Cloud.logout(); location.reload();
      } }, 'Log out')));
    }
  }
  function confirmSafe(msg) { try { return window.confirm(msg); } catch (e) { return true; } }

  /* ---------------- opening a box ---------------- */
  async function openCode(code) {
    try {
      const b = await PP.decodeBox(code);
      history.replaceState(null, '', location.pathname + location.search);
      if (state.done[b.id]) {
        toast("You already opened this box. Let's look again!", 'pettiya');
        startBox(b, true);
        return;
      }
      state.current = b;
      themeArrived(THEMES.resolveStack(b.theme_stack || { base: b.th }));
      if (b.r) state.reward = b.r;
      if (b.md) state.meet = b.md;
      save();
      startBox(b, false);
    } catch (e) {
      toast(e.message === 'no-decompress' ? 'This browser is too old. Please update Chrome / Safari.' : "This link doesn't work 😕");
      renderHome(); show('home');
    }
  }

  let reviewReplies = null;
  function startBox(b, isReview) {
    box = b; review = isReview; step = 0; responses = []; earned = 0; groupVideo = null; reviewReplies = null;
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
    gift.onclick = () => { S.dum(); gift.classList.remove('knock'); void gift.offsetWidth; gift.classList.add('knock'); toast(box.k.length === 1 ? 'Tap your picture below 👇' : 'Everyone, tap your pictures below 👇'); };
    const hint = $('closed').querySelector('.who-hint');
    if (hint) hint.textContent = box.k.length === 1 ? 'Tap your picture and the box opens!' : 'When ' + everyone(box.k.length) + ' tap your own picture, the box opens!';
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
      el('h1', { class: 'center' }, review ? [Folk.icon('pettiya'), ' Box from ' + PP.prettyDate(box.d)] : [Folk.icon('ola'), ' A message from Appachchi']),
      el('div', { class: 'letter', style: 'margin-top:14px' }, box.m || 'Love you, my little ones! 💕', el('div', { class: 'from' }, '— Appachchi')),
      el('p', { class: 'muted center' }, box.k[0].n + ', read this out loud for everyone 📖'),
      el('div', { class: 'row center', style: 'margin-top:18px' },
        el('button', { class: 'btn', onclick: () => { step = 0; show('card'); renderCard(); } }, review ? "Let's see the cards ➜" : "Let's start! ➜"),
        review ? el('button', { class: 'btn ghost', onclick: goHome }, Folk.icon('house'), ' Home') : null)
    );
  }

  /* ---------------- task cards ---------------- */
  function renderCard() {
    const sec = $('card');
    if (!review) S.turn();
    const n = N(), last = n;                 // steps 0..n-1 are the children, step n is the team card
    const isTeam = step === last;
    const card = isTeam ? box.t : box.c[step];
    const kid = isTeam ? null : box.k[step];

    const dots = el('div', { class: 'dots', 'aria-hidden': 'true' },
      [...Array(n + 1).keys()].map(i => el('span', { class: i < step ? 'done' : i === step ? 'on' : '' })));

    const head = isTeam
      ? el('div', { class: 'turn' }, el('div', { class: 'face' }, '🤝'),
          el('div', {}, el('div', { class: 'nm' }, n === 1 ? 'Family card!' : 'Team card!'),
            el('div', { class: 'sub' }, n === 1 ? 'Do this one 💕' : box.k.map(k => k.n).join('  ·  '))))
      : el('div', { class: 'turn' }, face(kid),
          el('div', {}, el('div', { class: 'nm' }, kid.n + "'s turn!"), el('div', { class: 'sub' }, n === 1 ? "It's your card 👉" : 'Pass the tab to ' + kid.n + ' 👉')));

    // the youngest goes last: the older ones read the card to them
    const older = box.k.slice(0, n - 1).map(k => k.n);
    const helper = n >= 2 && step === n - 1 && box.k[n - 1] ? el('div', { class: 'helper' }, '📖 ' + (older.length === 1 ? older[0] : older.slice(0, -1).join(', ') + ' and ' + older[older.length - 1]) + ', please read this to ' + box.k[n - 1].n + '. You can help too!') : null;

    const doneBtn = el('button', { class: 'btn teal', disabled: true }, '✔ Done! ' + (step < last ? 'Next' : 'Finish'));
    const ui = review ? null : buildResponse(card, ready => { doneBtn.disabled = !ready; });

    doneBtn.onclick = async () => {
      doneBtn.disabled = true;
      const r = await ui.get();
      if (CLOUD && box.row) {
        const label = doneBtn.textContent;
        doneBtn.textContent = '📤 Sending to Appachchi…';
        try { await Cloud.saveReply(box.row, step, r); }
        catch (e) {
          toast("Couldn't send 😕 Check the internet and tap again.");
          doneBtn.textContent = label; doneBtn.disabled = false;
          return;
        }
      }
      r.gain = (isTeam ? 2 : 1) + (r.bonus ? 1 : 0);
      responses[step] = r;
      // count each card once, even if it was done again after going back
      earned = responses.reduce((n, x) => n + ((x && x.gain) || 0), 0);
      flyStar(doneBtn); S.star();
      setTimeout(nextStep, 500);
    };

    // going back: a card that was already done can be kept as it is, or done again
    const back = step > 0 ? el('button', { class: 'btn ghost', onclick: prevStep }, '⬅ Back') : null;
    const before = !review && responses[step] && responses[step].kind !== 'skip';
    const keep = before ? el('button', { class: 'btn', onclick: nextStep }, step < last ? 'Keep it, next ➜' : 'Keep it, finish ➜') : null;
    const nav = review
      ? el('div', { class: 'row center' }, back,
          el('button', { class: 'btn', onclick: nextStep }, step < last ? 'Next card ➜' : ['Done ', Folk.icon('house')]))
      : el('div', { class: 'stack' },
          before ? el('p', { class: 'center muted', style: 'margin:0' }, '✅ You already did this one! Keep it, or do it again.') : null,
          el('div', { class: 'row center' }, back, keep, doneBtn),
          el('div', { class: 'row center' }, el('button', { class: 'linkbtn', onclick: () => {
            if (!before) {
              responses[step] = { kind: 'skip', gain: 0 };
              if (CLOUD && box.row) Cloud.saveReply(box.row, step, { kind: 'skip' }).catch(() => {});
            }
            nextStep();
          } }, 'Not now, maybe later')));

    const sent = review && reviewReplies ? el('div', { class: 'sent stack' }, el('p', { class: 'muted' }, '⏳')) : null;
    if (sent) fillSent(sent, step);
    sec.replaceChildren(dots, el('div', { class: 'panel' },
      head, helper,
      el('span', { class: 'badge' }, PP.TYPE_LABELS[card.y]),
      el('div', { class: 'task' }, card.q || '...'),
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
      node.replaceChildren(...(mine.length ? mine.map(r => replyView(r, urls)) : [el('p', { class: 'muted' }, 'Nothing was sent for this card.')]));
    } catch (e) { node.replaceChildren(el('p', { class: 'muted' }, "Couldn't load what you sent 📶")); }
  }
  function replyView(r, urls) {
    const url = r.file_path && urls[r.file_path];
    let main;
    if ((r.kind === 'drawing' || r.kind === 'photo') && url) main = el('img', { class: 'preview-img', src: url, alt: r.kind });
    else if (r.kind === 'voice' && url) main = el('audio', { controls: true, src: url });
    else if (r.kind === 'video' && url) main = el('video', { controls: true, playsinline: true, src: url });
    else if (r.kind === 'text') main = el('div', { class: 'said' }, '“' + (r.body || '') + '”');
    else if (r.kind === 'quiz') main = el('div', { class: 'said' }, '✅ ' + (r.body || ''));
    else if (r.kind === 'done') main = el('div', { class: 'said' }, '✅ Done!');
    else main = el('div', { class: 'muted' }, '⏭️ Skipped');
    return el('div', { class: 'sentitem' }, main, r.reaction ? el('div', { class: 'reaction' }, 'Appachchi: ' + r.reaction) : null);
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
      default: onReady(true); return { node: el('p', { class: 'muted' }, 'When you are finished, tap ✔ 👇'), get: async () => ({ kind: 'done' }) };
    }
  }

  function drawUI(onReady) {
    const W = 1200, H = 800;
    const canvas = el('canvas', { class: 'pad', width: W, height: H, 'aria-label': 'Drawing board' });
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
      const s = el('button', { class: 'swatch' + (c === color ? ' sel' : ''), 'aria-label': 'Colour ' + c, onclick: () => {
        color = c; swatches.forEach(x => x.classList.remove('sel')); s.classList.add('sel'); eraser.classList.remove('sel');
      } });
      s.style.background = c; return s;
    });
    const thin = el('button', { class: 'tool', title: 'Thin', onclick: () => { size = 8; thin.classList.add('sel'); thick.classList.remove('sel'); } }, '✏️');
    const thick = el('button', { class: 'tool sel', title: 'Thick', onclick: () => { size = 24; thick.classList.add('sel'); thin.classList.remove('sel'); } }, '🖌️');
    size = 24;
    const eraser = el('button', { class: 'tool', title: 'Eraser', onclick: () => { color = '#ffffff'; swatches.forEach(x => x.classList.remove('sel')); eraser.classList.add('sel'); } }, '🧽');
    const clear = el('button', { class: 'tool', title: 'Clear all', onclick: () => { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); drew = false; onReady(false); } }, '🗑️');
    pal.append(...swatches, thin, thick, eraser, clear);

    return {
      node: el('div', {}, canvas, pal),
      get: () => new Promise(res => canvas.toBlob(b => res({ kind: 'drawing', blob: b, ext: 'png' }), 'image/png'))
    };
  }

  function photoUI(onReady) {
    let file = null, url = null;
    const input = el('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: true });
    const img = el('img', { class: 'preview-img', alt: '', hidden: true });
    const btn = el('button', { class: 'btn', onclick: () => input.click() }, '📷 Take a photo');
    input.addEventListener('change', () => {
      if (!input.files || !input.files[0]) return;
      file = input.files[0];
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(file); img.src = url; img.hidden = false;
      btn.textContent = '🔄 Take another photo';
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
    const timer = el('div', { class: 'timer' }, 'Tap 🎙️ to record');
    const audio = el('audio', { controls: true, hidden: true });
    audio.addEventListener('play', () => S.duck(true));
    audio.addEventListener('pause', () => S.duck(false));
    const btn = el('button', { class: 'rec', 'aria-label': 'Record' }, '🎙️');
    const fallback = el('input', { type: 'file', accept: 'audio/*', capture: 'user', hidden: true });

    fallback.addEventListener('change', () => {
      if (fallback.files && fallback.files[0]) { blob = fallback.files[0]; showAudio(); }
    });

    function showAudio() {
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob); audio.src = url; audio.hidden = false;
      timer.textContent = '✅ Got it! Tap 🎙️ to record again';
      onReady(true);
    }
    function stopAll() {
      clearInterval(tick);
      if (rec && rec.state !== 'inactive') rec.stop();
      if (stream) stream.getTracks().forEach(t => t.stop());
      stream = null;
    }

    btn.onclick = async () => {
      if (rec && rec.state === 'recording') { stopAll(); return; }
      if (!navigator.mediaDevices || !window.MediaRecorder) { S.duckWhileAway(); fallback.click(); return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e) { toast('Please allow the microphone 🎙️'); return; }
      chunks = [];
      rec = new MediaRecorder(stream);
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        S.duck(false);
        btn.classList.remove('on'); btn.textContent = '🎙️';
        if (chunks.length) { blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }); showAudio(); }
      };
      rec.start(); S.duck(true);
      btn.classList.add('on'); btn.textContent = '⏹️';
      t0 = Date.now(); audio.hidden = true; onReady(false);
      tick = setInterval(() => {
        const s = Math.floor((Date.now() - t0) / 1000);
        timer.textContent = '🔴 ' + s + 's — tap ⏹️ to stop';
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
    const ta = el('textarea', { placeholder: 'Write here...', maxlength: 1000, 'aria-label': 'Answer' });
    ta.addEventListener('input', () => onReady(ta.value.trim().length > 0));
    return { node: ta, get: async () => ({ kind: 'text', text: ta.value.trim() }) };
  }

  function quizUI(card, onReady) {
    let tries = 0, solved = false;
    const order = PP.shuffle(card.o.map((t, i) => ({ t, i })));
    const wrap = el('div', { class: 'options' });
    order.forEach(({ t, i }) => {
      const b = el('button', { class: 'opt', onclick: () => {
        if (solved) return;
        tries++;
        if (i === card.a) {
          solved = true; b.classList.add('right'); S.correct(); confetti(18);
          toast(tries === 1 ? 'Correct! A bonus ' + W(1) + '!' : 'Correct!', 'araliya');
          onReady(true);
        } else {
          b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong'); S.wrong();
          toast('Oops! Try again 🤔');
        }
      } }, t);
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

  /* ---------------- end ---------------- */
  async function finishBox() {
    if (CLOUD && box.row) {
      try { cloud.stars = await Cloud.finishBox(box.row, earned); }
      catch (e) { toast("Couldn't save the " + W(2) + " 😕 They'll be added when the internet is back."); cloud.stars += earned; }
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
    vInput.addEventListener('change', async () => {
      if (!(vInput.files && vInput.files[0])) return;
      groupVideo = vInput.files[0];
      vPrev.src = URL.createObjectURL(groupVideo); vPrev.hidden = false;
      vBtn.textContent = '🔄 Record again';
      if (useCloud) {
        vStatus.textContent = '📤 Sending the video to Appachchi…';
        try { await Cloud.saveReply(box.row, N() + 1, { kind: 'video', blob: groupVideo, ext: 'mp4' }); vStatus.textContent = '✅ Appachchi got your video!'; S.star(); }
        catch (e) { vStatus.textContent = /size|large|exceed/i.test(e.message || '') ? '😕 That video is too long. Try a shorter one!' : "😕 Couldn't send the video. Try again."; }
      }
    });
    const vBtn = el('button', { class: 'btn ghost', onclick: () => { S.duckWhileAway(); vInput.click(); } }, N() === 1 ? '🎥 Record a video for Appachchi' : '🎥 Record a video of ' + everyone(N()));
    const files = el('div', { class: 'filelist' });

    let rewardLine = null, lampRow = null;
    if (h.reward) {
      const total = Math.min(h.reward.s, 10);
      const left = h.reward.s - h.stars;
      lampRow = Folk.lamps(total, Math.min(total, Math.floor(h.stars / h.reward.s * total)));
      lampRow.style.justifyContent = 'center';
      rewardLine = left <= 0
        ? el('p', { class: 'center', style: 'font-size:22px;font-weight:800' }, Folk.icon('lotus', 'mid'), ' Prize won: ' + h.reward.x + '!')
        : el('p', { class: 'center muted' }, Folk.icon('lotus'), ' ' + h.reward.x + ' — ' + left + ' more ' + W(left) + ' to light');
    }

    sec.replaceChildren(
      el('div', { class: 'panel stack' },
        el('div', { class: 'starburst' }, Folk.lampIcon('huge')),
        el('div', { class: 'earned' }, "Today's " + W(2) + ' +' + earned, ' ', Folk.lampIcon('mid')),
        el('p', { class: 'center', style: 'font-size:20px' }, (N() === 1 ? 'Great job! ' : 'Great job, team! ') + 'You have lit ' + h.stars + ' ' + W(h.stars) + '.'),
        rewardLine, lampRow,
        useCloud
          ? el('h2', { class: 'center', style: 'margin-top:22px' }, Folk.icon('ola'), ' Appachchi can see everything now!')
          : el('h2', { class: 'center', style: 'margin-top:22px' }, Folk.icon('ola'), " Let's send it to Appachchi"),
        el('p', { class: 'center muted', style: 'margin:0' }, 'If you like, record a little video message for Appachchi together!'),
        el('div', { class: 'row center' }, vBtn), vInput, vPrev, vStatus,
        useCloud ? null : el('div', { class: 'row center' },
          el('button', { class: 'btn teal', onclick: () => shareAll(files) }, '📤 Send to Appachchi')),
        files,
        el('div', { class: 'row center' }, el('button', { class: 'btn ghost', onclick: goHome }, Folk.icon('house'), ' Home'))
      ));
  }

  function summaryText() {
    const lines = ["🎁 Appachchi's Box — " + PP.prettyDate(box.d), ''];
    const label = { drawing: '🎨 drawing', photo: '📷 photo', voice: '🎙️ voice message', done: '✅ Done!', skip: '⏭️ Will do later' };
    [...Array(N() + 1).keys()].forEach(i => {
      const who = i === N() ? '🤝 Team' : box.k[i].e + ' ' + box.k[i].n;
      const r = responses[i] || { kind: 'skip' };
      const ans = r.kind === 'text' ? '“' + r.text + '”' : r.kind === 'quiz' ? '✅ ' + r.text : (label[r.kind] || '');
      lines.push(who + ': ' + ans);
    });
    lines.push('', '🪔 Today +' + earned + '  |  Total ' + W(2) + ' ' + H().stars);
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
          toast('Sent!', 'ola');
          return;
        }
        if (!out.length) { await navigator.share({ text }); toast('Sent!', 'ola'); return; }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    // Fallback: download each file, then send the summary on WhatsApp.
    listEl.replaceChildren(el('p', { class: 'muted' }, 'Download these files and send them to Appachchi on WhatsApp:'));
    out.forEach(f => {
      const a = el('a', { href: URL.createObjectURL(f), download: f.name }, '⬇️ ' + f.name);
      listEl.append(a);
    });
    listEl.append(el('a', { href: 'https://wa.me/?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener' }, '💬 Send the summary on WhatsApp'));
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
    const g = (THEMES.get(id).greet) || ['ආයුබෝවන්! 🙏', 'si'];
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
      S.dum(); toast(CLOUD ? "No new box yet. Appachchi's next box will pop up here!" : "No new box yet. Tap Appachchi's WhatsApp link when it comes!", 'pettiya');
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
    if (window.PP_CONFIG && PP_CONFIG.supabaseUrl && !(window.Cloud && Cloud.libLoaded)) toast('📶 Database not reachable, using link mode');
    route();
    if (!target) themeArrived(theme);
  }
  PP.registerSW();
})();
