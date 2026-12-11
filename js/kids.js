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

  const SCREENS = ['home', 'closed', 'msg', 'card', 'end'];
  const $ = id => document.getElementById(id);
  function show(id) { SCREENS.forEach(s => { $(s).hidden = s !== id; }); window.scrollTo(0, 0); }

  let box = null;        // the box being opened
  let review = false;    // reopening a finished box: no stars
  let step = 0;          // 0..3 (3 = team card)
  let responses = [];    // per step: { kind, blob, ext, text, ok }
  let earned = 0;
  let groupVideo = null;

  /* ---------------- sounds & effects ---------------- */
  let actx;
  function chime(notes) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      let t = actx.currentTime;
      notes.forEach(f => {
        const o = actx.createOscillator(), gn = actx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        gn.gain.setValueAtTime(0.0001, t);
        gn.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
        gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        o.connect(gn).connect(actx.destination); o.start(t); o.stop(t + 0.4);
        t += 0.11;
      });
    } catch (e) { /* no audio, fine */ }
  }
  function confetti(n) {
    const bits = ['🎉', '⭐', '🎈', '💖', '✨', '🎊', '🌟'];
    for (let i = 0; i < (n || 60); i++) {
      const s = el('span', { class: 'confetti' }, bits[i % bits.length]);
      s.style.left = Math.random() * 100 + 'vw';
      s.style.animationDuration = 2 + Math.random() * 2.2 + 's';
      s.style.animationDelay = Math.random() * 0.6 + 's';
      document.body.append(s);
      setTimeout(() => s.remove(), 5200);
    }
  }
  function flyStar(fromEl) {
    const r = (fromEl || document.body).getBoundingClientRect();
    const s = el('span', { class: 'flystar' }, '⭐');
    s.style.left = r.left + r.width / 2 - 23 + 'px';
    s.style.top = r.top - 10 + 'px';
    document.body.append(s);
    setTimeout(() => s.remove(), 1000);
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    const body = $('homeBody');
    body.replaceChildren();

    if (state.current && !state.done[state.current.id]) {
      body.append(el('div', { class: 'panel newbox stack' },
        el('div', { class: 'giftmini', style: 'font-size:64px' }, '🎁'),
        el('h2', {}, 'A new box from Appachchi is here!'),
        el('button', { class: 'btn', onclick: () => startBox(state.current, false) }, "Let's open it! ➜")
      ));
    }

    const stats = el('div', { class: 'stats' });
    const starStat = el('div', { class: 'stat' },
      el('div', { class: 'muted' }, 'Our team stars'),
      el('div', { class: 'big' }, '⭐ ' + state.stars));
    if (state.reward) {
      const pct = Math.min(100, Math.round(state.stars / state.reward.s * 100));
      const bar = el('div', { class: 'progress' }, el('div'));
      bar.firstChild.style.width = pct + '%';
      starStat.append(
        el('div', { style: 'margin-top:8px;font-weight:700' }, '🎁 ' + state.reward.x),
        bar,
        el('div', { class: 'muted', style: 'margin-top:6px' },
          state.stars >= state.reward.s ? '🎉 You won the prize! Tell Appachchi!' : (state.reward.s - state.stars) + ' more stars to go!')
      );
    }
    stats.append(starStat);
    const days = PP.daysUntil(state.meet);
    if (days !== null && days >= 0) {
      stats.append(el('div', { class: 'stat' },
        el('div', { class: 'muted' }, 'Until we see Appachchi'),
        el('div', { class: 'big' }, days === 0 ? '✈️ Today!' : '✈️ ' + days + (days === 1 ? ' day' : ' days'))));
    }
    body.append(stats);

    if (!state.current || state.done[state.current.id]) {
      body.append(el('div', { class: 'panel center' },
        el('div', { style: 'font-size:56px' }, '📭'),
        el('p', { style: 'font-size:20px;font-weight:700;margin:6px 0' }, "Today's box hasn't arrived yet."),
        el('p', { class: 'muted', style: 'margin:0' }, 'Appachchi will send a link on WhatsApp. Just tap it!')
      ));
    }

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

    if (state.shelf.length) {
      const shelf = el('div', { class: 'shelf' });
      state.shelf.forEach(entry => {
        shelf.append(el('button', { onclick: () => startBox(entry.box, true) },
          el('div', { class: 'em' }, '📦'),
          el('div', { style: 'font-weight:700' }, PP.prettyDate(entry.box.d)),
          el('div', { class: 'muted', style: 'font-size:14px' }, '⭐ ' + (entry.earned || 0))));
      });
      body.append(el('div', { class: 'panel' }, el('h2', {}, '📚 Box shelf'), shelf));
    }
  }

  /* ---------------- opening a box ---------------- */
  async function openCode(code) {
    try {
      const b = await PP.decodeBox(code);
      history.replaceState(null, '', location.pathname + location.search);
      if (state.done[b.id]) {
        toast("You already opened this box. Let's look again! 📦");
        startBox(b, true);
        return;
      }
      state.current = b;
      if (b.r) state.reward = b.r;
      if (b.md) state.meet = b.md;
      save();
      startBox(b, false);
    } catch (e) {
      toast(e.message === 'no-decompress' ? 'This browser is too old. Please update Chrome / Safari.' : "This link doesn't work 😕");
      renderHome(); show('home');
    }
  }

  function startBox(b, isReview) {
    box = b; review = isReview; step = 0; responses = []; earned = 0; groupVideo = null;
    if (isReview) { show('msg'); renderMsg(); return; }
    renderClosed(); show('closed');
  }

  function renderClosed() {
    const here = new Set();
    const list = $('whoList');
    list.replaceChildren();
    const gift = $('gift');
    gift.classList.remove('opening');
    gift.onclick = () => { chime([523]); toast('All three of you, tap your pictures below 👇'); };
    box.k.forEach((k, i) => {
      const b = el('button', { class: 'who', 'aria-pressed': 'false', onclick: () => {
        if (here.has(i)) { here.delete(i); b.classList.remove('here'); b.setAttribute('aria-pressed', 'false'); return; }
        here.add(i); b.classList.add('here'); b.setAttribute('aria-pressed', 'true');
        chime([440 + i * 120]);
        if (here.size === 3) openTheBox();
      } }, el('div', { class: 'face' }, k.e), el('div', { class: 'nm' }, k.n));
      list.append(b);
    });
  }

  function openTheBox() {
    $('gift').classList.add('opening');
    chime([523, 659, 784, 1047]);
    setTimeout(() => { confetti(70); show('msg'); renderMsg(); }, 850);
  }

  function renderMsg() {
    const sec = $('msg');
    sec.replaceChildren(
      el('h1', { class: 'center' }, review ? '📦 Box from ' + PP.prettyDate(box.d) : '💌 A message from Appachchi'),
      el('div', { class: 'letter', style: 'margin-top:14px' }, box.m || 'Love you, my little ones! 💕', el('div', { class: 'from' }, '— Appachchi')),
      el('p', { class: 'muted center' }, box.k[0].n + ', read this out loud for everyone 📖'),
      el('div', { class: 'row center', style: 'margin-top:18px' },
        el('button', { class: 'btn', onclick: () => { step = 0; show('card'); renderCard(); } }, review ? "Let's see the cards ➜" : "Let's start! ➜"),
        review ? el('button', { class: 'btn ghost', onclick: goHome }, '🏠 Home') : null)
    );
  }

  /* ---------------- task cards ---------------- */
  function renderCard() {
    const sec = $('card');
    const isTeam = step === 3;
    const card = isTeam ? box.t : box.c[step];
    const kid = isTeam ? null : box.k[step];

    const dots = el('div', { class: 'dots', 'aria-hidden': 'true' },
      [0, 1, 2, 3].map(i => el('span', { class: i < step ? 'done' : i === step ? 'on' : '' })));

    const head = isTeam
      ? el('div', { class: 'turn' }, el('div', { class: 'face' }, '🤝'),
          el('div', {}, el('div', { class: 'nm' }, 'Team card!'), el('div', { class: 'sub' }, box.k.map(k => k.e + ' ' + k.n).join('  ·  '))))
      : el('div', { class: 'turn' }, el('div', { class: 'face' }, kid.e),
          el('div', {}, el('div', { class: 'nm' }, kid.n + "'s turn!"), el('div', { class: 'sub' }, 'Pass the tab to ' + kid.n + ' 👉')));

    const helper = step === 2 ? el('div', { class: 'helper' }, '📖 ' + box.k[0].n + ' and ' + box.k[1].n + ', please read this to ' + box.k[2].n + '. You can help too!') : null;

    const doneBtn = el('button', { class: 'btn teal', disabled: true }, '✔ Done! ' + (step < 3 ? 'Next' : 'Finish'));
    const ui = review ? null : buildResponse(card, ready => { doneBtn.disabled = !ready; });

    doneBtn.onclick = async () => {
      doneBtn.disabled = true;
      const r = await ui.get();
      responses[step] = r;
      const gain = (isTeam ? 2 : 1) + (r.bonus ? 1 : 0);
      earned += gain;
      flyStar(doneBtn); chime([660, 880]);
      setTimeout(nextStep, 500);
    };

    const nav = review
      ? el('div', { class: 'row center' },
          el('button', { class: 'btn', onclick: nextStep }, step < 3 ? 'Next card ➜' : 'Done 🏠'))
      : el('div', { class: 'row center' }, doneBtn,
          el('button', { class: 'linkbtn', onclick: () => { responses[step] = { kind: 'skip' }; nextStep(); } }, 'Not now, maybe later'));

    sec.replaceChildren(dots, el('div', { class: 'panel' },
      head, helper,
      el('span', { class: 'badge' }, PP.TYPE_LABELS[card.y]),
      el('div', { class: 'task' }, card.q || '...'),
      ui ? ui.node : null,
      el('div', { style: 'height:16px' }),
      nav));
  }

  function nextStep() {
    if (ui_cleanup) { ui_cleanup(); ui_cleanup = null; }
    if (step < 3) { step++; renderCard(); window.scrollTo(0, 0); return; }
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
      if (!navigator.mediaDevices || !window.MediaRecorder) { fallback.click(); return; }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e) { toast('Please allow the microphone 🎙️'); return; }
      chunks = [];
      rec = new MediaRecorder(stream);
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        btn.classList.remove('on'); btn.textContent = '🎙️';
        if (chunks.length) { blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' }); showAudio(); }
      };
      rec.start();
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
          solved = true; b.classList.add('right'); chime([523, 784]); confetti(18);
          toast(tries === 1 ? '🎉 Correct! Bonus star!' : '🎉 Correct!');
          onReady(true);
        } else {
          b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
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
  function finishBox() {
    state.stars += earned;
    state.done[box.id] = true;
    state.shelf = [{ box, earned, at: Date.now() }].concat(state.shelf.filter(s => s.box.id !== box.id)).slice(0, 60);
    save();
    confetti(90); chime([523, 659, 784, 1047, 1319]);
    renderEnd();
    show('end');
  }

  function renderEnd() {
    const sec = $('end');
    const vInput = el('input', { type: 'file', accept: 'video/*', capture: 'user', hidden: true });
    const vPrev = el('video', { controls: true, playsinline: true, hidden: true });
    vInput.addEventListener('change', () => {
      if (vInput.files && vInput.files[0]) {
        groupVideo = vInput.files[0];
        vPrev.src = URL.createObjectURL(groupVideo); vPrev.hidden = false;
        vBtn.textContent = '🔄 Record again';
      }
    });
    const vBtn = el('button', { class: 'btn ghost', onclick: () => vInput.click() }, '🎥 Record a video of all three');
    const files = el('div', { class: 'filelist' });

    let rewardLine = null;
    if (state.reward) {
      rewardLine = state.stars >= state.reward.s
        ? el('p', { class: 'center', style: 'font-size:22px;font-weight:800' }, '🏆 Prize won: ' + state.reward.x + '!')
        : el('p', { class: 'center muted' }, '🎁 ' + state.reward.x + ' — ' + (state.reward.s - state.stars) + ' more stars to go');
    }

    sec.replaceChildren(
      el('div', { class: 'panel stack' },
        el('div', { class: 'starburst' }, '🌟'),
        el('div', { class: 'earned' }, "Today's stars +" + earned + ' ⭐'),
        el('p', { class: 'center', style: 'font-size:20px' }, 'Great job, team! You now have ' + state.stars + ' stars.'),
        rewardLine,
        el('h2', { class: 'center', style: 'margin-top:22px' }, "💌 Let's send it to Appachchi"),
        el('p', { class: 'center muted', style: 'margin:0' }, 'If you like, record a little video message for Appachchi together!'),
        el('div', { class: 'row center' }, vBtn), vInput, vPrev,
        el('div', { class: 'row center' },
          el('button', { class: 'btn teal', onclick: () => shareAll(files) }, '📤 Send to Appachchi')),
        files,
        el('div', { class: 'row center' }, el('button', { class: 'btn ghost', onclick: goHome }, '🏠 Home'))
      ));
  }

  function summaryText() {
    const lines = ["🎁 Appachchi's Box — " + PP.prettyDate(box.d), ''];
    const label = { drawing: '🎨 drawing', photo: '📷 photo', voice: '🎙️ voice message', done: '✅ Done!', skip: '⏭️ Will do later' };
    [0, 1, 2, 3].forEach(i => {
      const who = i === 3 ? '🤝 Team' : box.k[i].e + ' ' + box.k[i].n;
      const r = responses[i] || { kind: 'skip' };
      const ans = r.kind === 'text' ? '“' + r.text + '”' : r.kind === 'quiz' ? '✅ ' + r.text : (label[r.kind] || '');
      lines.push(who + ': ' + ans);
    });
    lines.push('', '⭐ Today +' + earned + '  |  Total stars ' + state.stars);
    return lines.join('\n');
  }

  async function shareAll(listEl) {
    const out = [];
    responses.forEach((r, i) => {
      if (r && r.blob) {
        const who = i === 3 ? 'team' : 'kid' + (i + 1);
        out.push(new File([r.blob], PP.today() + '-' + who + '-' + r.kind + '.' + r.ext, { type: r.blob.type || 'application/octet-stream' }));
      }
    });
    if (groupVideo) out.push(new File([groupVideo], PP.today() + '-team-video.' + extFromType(groupVideo.type, 'mp4'), { type: groupVideo.type || 'video/mp4' }));
    const text = summaryText();

    if (navigator.share) {
      try {
        if (out.length && navigator.canShare && navigator.canShare({ files: out })) {
          await navigator.share({ files: out, text });
          toast('Sent! 💌');
          return;
        }
        if (!out.length) { await navigator.share({ text }); toast('Sent! 💌'); return; }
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

  function goHome() { renderHome(); show('home'); }

  /* ---------------- start ---------------- */
  function route() {
    const m = location.hash.match(/^#b=([A-Za-z0-9_-]+)$/);
    if (m) openCode(m[1]); else goHome();
  }
  window.addEventListener('hashchange', route);
  route();
  PP.registerSW();
})();
