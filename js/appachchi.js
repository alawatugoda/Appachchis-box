/* Appachchi's Box — box builder */
(function () {
  'use strict';
  const { el, toast } = PP;
  const CARDS = window.PP_CARDS;
  const STORE = 'pp.dad.v2';
  const EMOJIS = ['🦁', '🐯', '🐼', '🐰', '🦊', '🐨', '🐸', '🐵', '🦄', '🐧', '🐶', '🐱', '🐢', '🦋', '🐝', '🌟'];
  const GROUPS = { big: 'Big (~9)', mid: 'Middle (~7)', small: 'Little (~5)' };
  const EMAIL = /^[^\s@'"\\]+@[^\s@'"\\]+\.[^\s@'"\\]+$/;

  const s = PP.load(STORE, {
    kids: [
      { n: 'Tiger Baba', e: '🐯', g: 'big' },
      { n: 'Weera Baba', e: '🐱', g: 'mid' },
      { n: 'Bandi Baba', e: '🐰', g: 'small' }
    ],
    msg: '',
    slots: [null, null, null],
    team: null,
    reward: { x: '', s: '' },
    md: '',
    due: '',
    lang: 'en',
    giftUrl: '',
    giftLabel: '',
    theme_stack: { base: 'perahera', region: '', event: '', occasion: '' },
    theme: 'perahera',
    sent: 0
  });
  const persist = () => PP.save(STORE, s);

  function randomCard(group, notQ) {
    const pool = CARDS[group].filter(c => c.q !== notQ);
    return JSON.parse(JSON.stringify(pool[Math.floor(Math.random() * pool.length)]));
  }
  // children: 1 to 6, each with a name, an age group and a cartoon avatar (older saves get an animal that matches their emoji)
  const MAX_KIDS = 6;
  if (!Array.isArray(s.kids) || !s.kids.length) s.kids = [{ n: '', e: '⭐', g: 'mid' }];
  s.kids = s.kids.slice(0, MAX_KIDS);
  s.kids.forEach((k, i) => { if (!Avatars.valid(k.a)) k.a = Avatars.fromEmoji(k.e) || 'a:' + Avatars.ANIMALS[i % Avatars.ANIMALS.length]; });
  s.slots = s.kids.map((k, i) => (s.slots && s.slots[i]) || randomCard(k.g));
  s.team = s.team || randomCard('team');
  if (!s.msg) s.msg = window.PP_MESSAGES[0];

  const app = document.getElementById('app');
  const CLOUD = !!(window.Cloud && Cloud.enabled);
  const slotNodes = new Map();

  /* ---------- 1. kids ---------- */
  const kidsWrap = el('div', { class: 'panel' });
  const cardsWrap = el('div', { class: 'panel' });
  const kidName = (k, i) => (k.n || '').trim() || 'Kid ' + (i + 1);
  const avatarEl = (code, px) => { const sp = el('span', { class: 'av' }); sp.innerHTML = Avatars.svg(code, null, px || 44); return sp; };   // our own drawing

  // the avatar picker: animal friends, or a cartoon child with skin, hair and shirt to choose
  function avatarPicker(k, done) {
    const box = el('div', { class: 'avpick stack' });
    const pick = code => { k.a = code; persist(); done(); };
    box.append(el('div', { class: 'muted' }, 'An animal friend'),
      el('div', { class: 'avrow' }, Avatars.ANIMALS.map(id => { const btn = el('button', { class: 'avbtn' + (k.a === 'a:' + id ? ' sel' : ''), 'aria-label': id, onclick: () => pick('a:' + id) }); btn.innerHTML = Avatars.svg('a:' + id, null, 48); return btn; })));
    let [skin, hair, shirt] = /^k:/.test(k.a) ? k.a.split(':').slice(1).map(Number) : [1, 0, 0];
    const preview = el('span', { class: 'av' });
    const paint = () => { preview.innerHTML = Avatars.svg(`k:${skin}:${hair}:${shirt}`, null, 64); };
    const chips = (list, get, set, label, show) => el('div', { class: 'avrow' }, el('span', { class: 'muted', style: 'min-width:46px' }, label),
      list.map((v, i) => { const c = el('button', { class: 'chip' + (get() === i ? ' sel' : ''), 'aria-label': label + ' ' + (i + 1), onclick: () => { set(i); paint(); c.parentNode.querySelectorAll('.chip').forEach(x => x.classList.toggle('sel', x === c)); } }, show(v)); if (/^#/.test(v)) c.style.background = v; return c; }));
    paint();
    box.append(el('div', { class: 'muted' }, 'Or a cartoon child'),
      el('div', { class: 'row' }, preview, el('div', { class: 'stack', style: 'flex:1' },
        chips(Avatars.SKIN, () => skin, v => { skin = v; }, 'Skin', () => ''),
        chips(Avatars.HAIR, () => hair, v => { hair = v; }, 'Hair', v => v),
        chips(Avatars.SHIRT, () => shirt, v => { shirt = v; }, 'Shirt', () => ''))),
      el('button', { class: 'btn teal small', onclick: () => pick(`k:${skin}:${hair}:${shirt}`) }, 'Use this child'));
    return box;
  }

  function renderKids() {
    const rows = s.kids.map((k, i) => {
      const face = el('button', { class: 'avbtn big', 'aria-label': 'Change ' + kidName(k, i) + "'s picture" }, avatarEl(k.a, 52));
      const picker = el('div', { hidden: true });
      face.onclick = () => {
        if (!picker.hidden) { picker.hidden = true; return; }
        picker.replaceChildren(avatarPicker(k, () => { picker.hidden = true; face.replaceChildren(avatarEl(k.a, 52)); refreshHeads(); }));
        picker.hidden = false;
      };
      const nm = el('input', { type: 'text', value: k.n, maxlength: 30, placeholder: 'Name', 'aria-label': 'Name ' + (i + 1),
        oninput: e => { k.n = e.target.value; persist(); refreshHeads(); } });
      const grp = el('select', { class: 'grp', 'aria-label': 'Age group ' + (i + 1), onchange: e => { k.g = e.target.value; persist(); } },
        Object.entries(GROUPS).map(([v, t]) => el('option', { value: v, selected: v === k.g }, t)));
      const del = s.kids.length > 1 ? el('button', { class: 'btn ghost small', 'aria-label': 'Remove ' + kidName(k, i), onclick: () => {
        if (!confirm('Remove ' + kidName(k, i) + '?')) return;
        s.kids.splice(i, 1); s.slots.splice(i, 1); persist(); renderKids(); renderCards();
      } }, '✕') : null;
      return el('div', {}, el('div', { class: 'kidrow' }, face, nm, grp, del), picker);
    });
    const add = s.kids.length < MAX_KIDS ? el('button', { class: 'btn ghost small', onclick: () => {
      const g = 'small';
      s.kids.push({ n: '', e: '⭐', g, a: 'a:' + Avatars.ANIMALS[s.kids.length % Avatars.ANIMALS.length] });
      s.slots.push(randomCard(g)); persist(); renderKids(); renderCards();
    } }, '➕ Add a child') : null;
    kidsWrap.replaceChildren(el('h2', {}, '👧👦 The kids'),
      el('p', { class: 'muted', style: 'margin-top:0' }, 'Add each child once: a name, an age group and a picture. Tap a picture to change it. Saved on this phone only.'),
      ...rows, add);
  }
  function kidsPanel() { renderKids(); return kidsWrap; }

  /* ---------- 2. message ---------- */
  function msgPanel() {
    const ta = el('textarea', { maxlength: 600, oninput: e => { s.msg = e.target.value; persist(); } });
    ta.value = s.msg;
    const pick = el('select', { onchange: e => { if (e.target.value !== '') { ta.value = s.msg = window.PP_MESSAGES[+e.target.value]; persist(); e.target.value = ''; } } },
      el('option', { value: '' }, '💡 Pick a ready-made message...'),
      window.PP_MESSAGES.map((m, i) => el('option', { value: i }, m.slice(0, 50) + '…')));
    return el('div', { class: 'panel' }, el('h2', {}, Folk.icon('ola'), " Appachchi's message"), ta, el('div', { style: 'height:10px' }), pick,
      el('p', { class: 'muted', style: 'margin-bottom:0' }, '🎙️ Want to add a voice or video message? Send it separately on WhatsApp along with the link.'));
  }

  /* ---------- 3. cards ---------- */
  function slotEditor(idx) {
    // idx 0.. = each child, 'team' = the team card
    const isTeam = idx === 'team';
    const get = () => isTeam ? s.team : s.slots[idx];
    const set = c => { if (isTeam) s.team = c; else s.slots[idx] = c; persist(); };
    const node = el('div', { class: 'slot' });
    const head = el('div', { class: 'who-mini' });

    function render() {
      const c = get();
      const type = el('select', { onchange: e => { c.y = e.target.value; if (c.y === 'quiz' && !c.o) { c.o = ['', '', '']; c.a = 0; } set(c); render(); } },
        PP.TYPES.map(t => el('option', { value: t, selected: t === c.y }, PP.TYPE_LABELS[t])));
      type.style.width = 'auto';
      const q = el('textarea', { maxlength: 400, placeholder: 'What the card says...', oninput: e => { c.q = e.target.value; set(c); } });
      q.value = c.q || '';
      const dice = el('button', { class: 'btn ghost small', onclick: () => { set(randomCard(isTeam ? 'team' : s.kids[idx].g, c.q)); render(); } }, '🎲 Change');

      let quiz = null;
      if (c.y === 'quiz') {
        c.o = c.o || ['', '', '']; c.a = c.a || 0;
        quiz = el('div', { class: 'quizopts' }, el('div', { class: 'muted' }, 'Answers (select ● the correct one):'));
        const name = 'ans' + idx + '-' + Math.random().toString(36).slice(2, 6);
        for (let i = 0; i < 3; i++) {
          const inp = el('input', { type: 'text', maxlength: 80, placeholder: 'Answer ' + (i + 1), oninput: e => { c.o[i] = e.target.value; set(c); } });
          inp.value = c.o[i] || '';
          quiz.append(el('label', {},
            el('input', { type: 'radio', name, checked: c.a === i, onchange: () => { c.a = i; set(c); }, 'aria-label': 'Correct answer ' + (i + 1) }),
            inp));
        }
      }
      node.replaceChildren(...[el('div', { class: 'slot-head' }, head, el('div', { class: 'row' }, type, dice)), q, quiz].filter(Boolean));
      refreshHead();
    }
    function refreshHead() {
      if (isTeam) head.textContent = s.kids.length === 1 ? '🤝 Family card' : '🤝 Team card (' + (s.kids.length === 2 ? 'both' : 'all ' + s.kids.length) + ')';
      else head.replaceChildren(avatarEl(s.kids[idx].a, 30), ' ' + kidName(s.kids[idx], idx));
    }
    render();
    slotNodes.set(idx, { render, refreshHead });
    return node;
  }
  function refreshHeads() { slotNodes.forEach(n => n.refreshHead()); }

  function renderCards() {
    slotNodes.clear();
    const all = el('button', { class: 'btn ghost small', onclick: () => {
      s.slots = s.kids.map(k => randomCard(k.g)); s.team = randomCard('team'); persist();
      slotNodes.forEach(n => n.render()); toast('🎲 New cards!');
    } }, '🎲 Shuffle all');
    const n = s.kids.length;
    cardsWrap.replaceChildren(
      el('div', { class: 'slot-head' }, el('h2', { style: 'margin:0' }, "🃏 Today's cards"), all),
      el('p', { class: 'muted', style: 'margin-top:0' }, n === 1 ? 'One card for your child, then a family card to do together. Tap 🎲 to swap a card, or write your own.'
        : 'One card for each child, then one team card for everyone. Tap 🎲 to swap a card, or write your own.'),
      ...s.kids.map((_, i) => slotEditor(i)), slotEditor('team'));
  }
  function cardsPanel() { renderCards(); return cardsWrap; }

  /* ---------- 4. reward & meet date ---------- */
  function extrasPanel() {
    const rx = el('input', { type: 'text', maxlength: 120, placeholder: 'e.g. A beach day with Appachchi 🏖️', oninput: e => { s.reward.x = e.target.value; persist(); } });
    rx.value = s.reward.x || '';
    const rs = el('input', { type: 'number', min: 1, max: 999, placeholder: '30', inputmode: 'numeric', oninput: e => { s.reward.s = e.target.value; persist(); } });
    rs.value = s.reward.s || '';
    const md = el('input', { type: 'date', oninput: e => { s.md = e.target.value; persist(); } });
    md.value = s.md || '';
    const due = el('input', { type: 'date', oninput: e => { s.due = e.target.value; persist(); } });
    due.value = s.due || '';
    const lang = PP.languagePicker(value => {
      s.lang = value; persist();
      if (CLOUD) Cloud.setFamily({ language: value }).catch(e => toast(e.message));
    });
    lang.value = s.lang || PP.language();
    return el('div', { class: 'panel' }, el('h2', {}, Folk.icon('lotus'), ' Prize & meeting day'),
      el('p', { class: 'muted', style: 'margin-top:0' }, "Leave empty if you don't need them. Each finished card lights a ", el('span', { 'data-reward': 1 }, THEMES.word(nowTheme(), 1)), " for the kids."),
      el('label', { class: 'lbl' }, 'Prize (a real-world treat)'), rx,
      el('label', { class: 'lbl' }, PP.t('completeBy')), due,
      el('label', { class: 'lbl' }, PP.t('language')), lang,
      el('div', { class: 'two' },
        el('div', {}, el('label', { class: 'lbl' }, ['How many ', el('span', { 'data-reward': 2 }, THEMES.word(nowTheme(), 2)), ' 🪔']), rs),
        el('div', {}, el('label', { class: 'lbl' }, '✈️ Next time we meet'), md)));
  }

  /* ---------- the kids' world (theme): Appachchi can change it any time ----------
     Cloud mode: saved straight away for the family; the kids get it as a surprise the next time they open the app.
     Link mode: it travels with the next box link. */
  let liveTheme = null;   // what the family has now (cloud), from the family row
  let liveStack = null;
  const nowTheme = () => {
    const stack = CLOUD ? (liveStack || { base: liveTheme }) : (s.theme_stack || { base: s.theme });
    return THEMES.resolveStack(stack);
  };
  // the page's colours and the reward's name follow the kids' world
  const paintTheme = () => { document.body.dataset.theme = nowTheme(); document.querySelectorAll('[data-reward]').forEach(n => { n.textContent = THEMES.word(nowTheme(), +n.dataset.reward); }); };
  function themePanel() {
    const row = el('div', { class: 'row', role: 'radiogroup', 'aria-label': "The kids' world" });
    const getStack = () => Object.assign({ base: THEMES.DEFAULT, region: '', event: '', occasion: '' }, CLOUD ? (liveStack || {}) : (s.theme_stack || {}));
    const setStack = async patch => {
      const stack = Object.assign(getStack(), patch);
      const theme = THEMES.resolveStack(stack);
      if (!CLOUD) {
        s.theme_stack = stack; s.theme = theme; persist();
      } else {
        try {
          await Cloud.setFamily({ theme_stack: stack, theme });
          liveStack = stack; liveTheme = theme;
        } catch (e) {
          toast(e.message || "Couldn't save 📶");
          return;
        }
      }
      paint(); paintTheme();
      toast('🌍 Theme stack saved. The next event can replace the current one.');
    };
    const paint = () => {
      const stack = getStack();
      [...row.children].forEach(b => {
        const on = b.dataset.v === stack.base;
        b.classList.toggle('teal', on); b.classList.toggle('ghost', !on);
        b.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      regionSel.value = stack.region || '';
      eventSel.value = stack.event || '';
      occasionSel.value = stack.occasion || '';
      eventFrom.value = stack.eventFrom || '';
      eventTo.value = stack.eventTo || '';
      occasionFrom.value = stack.occasionFrom || '';
      occasionTo.value = stack.occasionTo || '';
    };
    THEMES.stackOptions('base').forEach(t => row.append(el('button', { class: 'btn small', role: 'radio', 'data-v': t.id, onclick: () => setStack({ base: t.id }) }, t.emoji + ' ' + t.label)));
    const select = (label, options, value, onChange) => {
      const sel = el('select', { onchange: e => onChange(e.target.value) },
        el('option', { value: '' }, 'None'),
        options.map(t => el('option', { value: t.id, selected: t.id === value }, t.emoji + ' ' + t.label)));
      return { node: el('label', { class: 'lbl' }, label, sel), sel };
    };
    const region = select('Region/country theme', THEMES.stackOptions('region'), getStack().region, value => setStack({ region: value }));
    const event = select('Festival/event theme', THEMES.stackOptions('event'), getStack().event, value => setStack({ event: value }));
    const occasion = select('Special occasion theme', THEMES.stackOptions('occasion'), getStack().occasion, value => setStack({ occasion: value }));
    const regionSel = region.sel, eventSel = event.sel, occasionSel = occasion.sel;
    const eventFrom = el('input', { type: 'date', onchange: e => setStack({ eventFrom: e.target.value }) });
    const eventTo = el('input', { type: 'date', onchange: e => setStack({ eventTo: e.target.value }) });
    const occasionFrom = el('input', { type: 'date', onchange: e => setStack({ occasionFrom: e.target.value }) });
    const occasionTo = el('input', { type: 'date', onchange: e => setStack({ occasionTo: e.target.value }) });
    const suggested = THEMES.suggest();
    const suggestBtn = suggested ? el('button', { class: 'btn ghost small', onclick: () => setStack({ event: suggested, eventFrom: PP.today(), eventTo: PP.today() }) }, '✨ Suggest: ' + THEMES.get(suggested).label) : null;
    paint();
    themePanel.paint = paint;
    return el('div', { class: 'panel' }, el('h2', {}, "🌍 The kids' world"),
      el('p', { class: 'muted', style: 'margin-top:0' }, CLOUD
        ? "Change it any time. When the kids next open the app, it starts with a surprise and their world has changed."
        : 'This goes with the next box link. When the kids open it, their world changes as a surprise.'),
      row,
      el('div', { class: 'two' }, region.node, event.node),
      el('div', { class: 'two' }, el('label', { class: 'lbl' }, 'Event starts', eventFrom), el('label', { class: 'lbl' }, 'Event ends', eventTo)),
      occasion.node,
      el('div', { class: 'two' }, el('label', { class: 'lbl' }, 'Occasion starts', occasionFrom), el('label', { class: 'lbl' }, 'Occasion ends', occasionTo)),
      suggestBtn);
  }

  /* ---------- 5. build & send ---------- */
  function sendPanel() {
    const out = el('div', { class: 'out stack', hidden: true });
    const make = el('button', { class: 'btn wide', onclick: build }, Folk.icon('pettiya'), CLOUD ? ' Send to the kids' : ' Make the box');

    async function build() {
      const cards = s.slots.concat([s.team]);
      for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        const team = i === s.kids.length;
        if (!c.q || !c.q.trim()) { toast((team ? 'The team' : kidName(s.kids[i], i) + "'s") + ' card is empty 😕'); return; }
        if (c.y === 'quiz') {
          const filled = (c.o || []).filter(x => x && x.trim());
          if (filled.length < 2 || !(c.o[c.a] || '').trim()) { toast('Add at least 2 answers and the correct one for the quiz'); return; }
        }
      }
      // keep the correct answer pointing at the same text after dropping empty options
      const clean = c => {
        if (c.y !== 'quiz') return { y: c.y, q: c.q.trim() };
        const right = c.o[c.a].trim();
        const o = c.o.map(x => (x || '').trim()).filter(Boolean);
        return { y: 'quiz', q: c.q.trim(), o, a: Math.max(0, o.indexOf(right)) };
      };
      const box = {
        v: 1, id: PP.uid(), d: PP.today(), m: (s.msg || '').trim(),
        k: s.kids.map((k, i) => ({ n: kidName(k, i), e: k.e || '⭐', a: k.a, g: k.g })),
        c: s.slots.map(clean), t: clean(s.team),
        r: s.reward.x && s.reward.x.trim() ? { x: s.reward.x.trim(), s: parseInt(s.reward.s, 10) || 30 } : null,
        md: s.md || null,
        due: s.due || null,
        lang: s.lang || PP.language(),
        theme_stack: s.theme_stack,
        th: !CLOUD && THEMES.valid(s.theme) && s.theme !== THEMES.DEFAULT ? s.theme : undefined
      };
      if (CLOUD) {
        make.disabled = true; make.textContent = '⏳ Sending…';
        try {
          await Cloud.sendBox(box);
          const patch = {};
          if (box.r) patch.reward = box.r;
          if (box.md) patch.meet = box.md;
          if (Object.keys(patch).length) await Cloud.setFamily(patch);
          s.sent++; persist();
          Folk.petals(30); Folk.Sound.unlock(); Folk.Sound.openFanfare();
          const appLink = new URL('./', location.href).href;
          out.replaceChildren(
            el('h2', { style: 'margin:0' }, '✅ Sent! The box is on the kids\' tab now.'),
            el('p', { class: 'muted', style: 'margin:0' }, 'Want to give them a little nudge too?'),
            el('a', { class: 'btn ghost wide', href: 'https://wa.me/?text=' + encodeURIComponent("🎁 A new box from Appachchi is waiting! Open Appachchi's Box together 👉 " + appLink), target: '_blank', rel: 'noopener' }, '💬 Tell them on WhatsApp')
          );
          out.hidden = false;
          out.scrollIntoView({ behavior: 'smooth', block: 'start' });
          loadFeed();
        } catch (e) {
          toast("Couldn't send 😕 " + (e.message || 'Check the internet'));
        }
        make.disabled = false; make.replaceChildren(Folk.icon('pettiya'), ' Send to the kids');
        return;
      }
      let code;
      try { code = await PP.encodeBox(box); } catch (e) { toast("Couldn't make the box 😕"); return; }
      const link = new URL('./', location.href).href + '#b=' + code;
      const text = "🎁 Appachchi's Box is here! Open it together 👇\n" + link;
      s.sent++; persist();

      const linkBox = el('textarea', { readonly: true, 'aria-label': 'Box link' }); linkBox.value = link;
      out.replaceChildren(
        el('h2', { style: 'margin:0' }, '✅ The box is ready!'),
        navigator.share ? el('button', { class: 'btn teal wide', onclick: async () => {
          try { await navigator.share({ title: "Appachchi's Box", text }); } catch (e) { /* cancelled */ }
        } }, '📤 Send (WhatsApp or any app)') : null,
        el('a', { class: 'btn wide', href: 'https://wa.me/?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener' }, '💬 Send on WhatsApp'),
        el('div', { class: 'row' },
          el('button', { class: 'btn ghost small', onclick: async () => {
            try { await navigator.clipboard.writeText(link); toast('Copied 📋'); } catch (e) { linkBox.select(); toast('Link selected, please copy it'); }
          } }, '📋 Copy link'),
          el('a', { class: 'btn ghost small', href: link, target: '_blank', rel: 'noopener' }, '👀 Preview the box')),
        linkBox,
        el('p', { class: 'muted', style: 'margin:0' }, '🔒 The box lives inside the link itself and is not saved on any server. Only send the link to the family chat.')
      );
      out.hidden = false;
      out.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    return el('div', { class: 'panel stack' }, make, out);
  }

  /* ---------- From the kids (cloud only) ---------- */
  const feedPanel = el('div', { class: 'panel' });
  const starsPanel = el('div', { class: 'panel' });
  const REACTS = ['❤️', '😂', '👏', '🥰', '🌟'];
  // replies are numbered: each child 0.., then the team card, then the group video (old boxes: 3 children → 3 and 4)
  const SLOT_NAME = (b, i) => {
    const n = b.k.length;
    if (i === n) return '🤝 Team';
    if (i === n + 1) return '🎥 Video';
    const k = b.k[i];
    return k ? [k.a ? avatarEl(k.a, 26) : (k.e + ' '), ' ' + k.n] : 'Kid ' + (i + 1);
  };

  const fill = (node, ...kids) => node.replaceChildren(...kids.flat(Infinity).filter(x => x != null && x !== false));

  async function loadFeed() {
    try {
      const [fam, boxes] = await Promise.all([Cloud.family(), Cloud.recentBoxes(8)]);
      const reps = await Cloud.replies(boxes.map(b => b.row));
      const urls = await Cloud.fileUrls(reps.map(r => r.file_path));
      renderStars(fam);
      liveTheme = fam.theme || null;
      liveStack = fam.theme_stack || null;
      if (fam.language) { s.lang = fam.language; PP.setLanguage(fam.language); persist(); }
      if (themePanel.paint) themePanel.paint(); paintTheme();
      renderFeed(boxes, reps, urls);
    } catch (e) {
      fill(feedPanel, el('h2', {}, Folk.icon('postbox'), ' From the kids'), el('p', { class: 'muted' }, "Couldn't load 📶 " + (e.message || '')));
    }
  }

  function renderStars(fam) {
    const r = fam.reward && fam.reward.x ? fam.reward : null;
    fill(starsPanel, 
      el('h2', {}, Folk.lampIcon('mid'), ' Team ', el('span', { 'data-reward': 2 }, THEMES.word(nowTheme(), 2)), ': ' + fam.stars),
      r ? el('p', { style: 'margin:0' }, Folk.icon('lotus'), ' ' + r.x + ' — ', fam.stars >= r.s ? [Folk.icon('araliya'), ' They reached it!'] : [(r.s - fam.stars) + ' more ', el('span', { 'data-reward': r.s - fam.stars }, THEMES.word(nowTheme(), r.s - fam.stars)), ' to go']) : el('p', { class: 'muted', style: 'margin:0' }, 'No prize set. Add one below when you send a box.'),
      fam.meet ? el('p', { class: 'muted', style: 'margin:6px 0 0' }, '✈️ Meeting day: ' + fam.meet) : null,
      el('div', { class: 'row', style: 'margin-top:12px' },
        el('button', { class: 'btn ghost small', onclick: async () => {
          if (!confirm('Prize given? This puts out all the ' + THEMES.word(nowTheme(), 2) + ' (back to 0) and clears the prize.')) return;
          try { await Cloud.setFamily({ stars: 0, reward: null }); toast('Pahan reset', 'araliya'); loadFeed(); } catch (e) { toast(e.message); }
        } }, Folk.icon('araliya'), ' Prize given — start again'),
        fam.meet ? el('button', { class: 'btn ghost small', onclick: async () => {
          try { await Cloud.setFamily({ meet: null }); loadFeed(); } catch (e) { toast(e.message); }
        } }, '✈️ Clear meeting day') : null)
    );
  }

  function renderFeed(boxes, reps, urls) {
    const items = boxes.map(b => {
      const mine = reps.filter(r => r.box_id === b.row);
      const status = b.finishedAt ? el('span', { class: 'status done' }, '✅ Done  +' + b.earned + ' ', Folk.lampIcon())
        : b.openedAt ? el('span', { class: 'status open' }, '📖 Opened') : el('span', { class: 'status' }, Folk.icon('pettiya'), ' Not opened yet');
      const rows = mine.map(r => {
        const url = r.file_path && urls[r.file_path];
        let main;
        if ((r.kind === 'drawing' || r.kind === 'photo') && url) main = el('img', { src: url, alt: r.kind, loading: 'lazy' });
        else if (r.kind === 'voice' && url) main = el('audio', { controls: true, src: url, preload: 'none' });
        else if (r.kind === 'video' && url) main = el('video', { controls: true, playsinline: true, src: url, preload: 'metadata' });
        else if (r.kind === 'text') main = el('div', { style: 'font-weight:700' }, '“' + (r.body || '') + '”');
        else if (r.kind === 'quiz') main = el('div', {}, '✅ Got it right: ' + (r.body || ''));
        else if (r.kind === 'done') main = el('div', {}, '✅ Done!');
        else main = el('div', { class: 'muted' }, '⏭️ Skipped');
        const reacts = r.kind === 'skip' ? null : el('div', { class: 'reacts' }, REACTS.map(em =>
          el('button', { class: r.reaction === em ? 'sel' : '', 'aria-label': 'React ' + em, onclick: async ev => {
            const next = r.reaction === em ? null : em;
            const group = ev.currentTarget.parentNode;
            try { await Cloud.react(r.id, next); r.reaction = next; group.querySelectorAll('button').forEach(x => x.classList.toggle('sel', x.textContent === next)); if (next) Folk.Sound.star(); }
            catch (e) { toast(e.message); }
          } }, em)));
        return el('div', { class: 'feedrow' }, el('div', { class: 'who-mini' }, SLOT_NAME(b, r.slot)), el('div', {}, main, reacts));
      });
      return el('div', { class: 'feedbox' },
        el('div', { class: 'feedhead' }, el('strong', {}, Folk.icon('pettiya'), ' ' + PP.prettyDate(b.d)), status),
        el('p', { class: 'muted', style: 'margin:6px 0 0;font-size:14px' }, (b.m || '').slice(0, 90) + ((b.m || '').length > 90 ? '…' : '')),
        b.due ? el('p', { class: 'muted', style: 'margin:6px 0 0;font-size:14px' }, '📅 Complete by ' + PP.prettyDate(b.due)) : null,
        rows.length ? rows : el('p', { class: 'muted', style: 'margin:8px 0 0' }, b.openedAt ? 'Nothing sent yet…' : 'Waiting for the kids 🙂'),
        el('div', { class: 'row', style: 'margin-top:10px' },
          el('button', { class: 'btn ghost small', onclick: () => shareReport(b, mine) }, '📄 ' + PP.t('pdfReport')),
          el('button', { class: 'btn ghost small', onclick: async () => {
            try { const copy = Object.assign({}, b); ['row', 'openedAt', 'finishedAt', 'earned', 'createdAt'].forEach(k => delete copy[k]); copy.id = PP.uid(); copy.d = PP.today(); await Cloud.sendBox(copy); toast('🔁 Sent again!'); loadFeed(); }
            catch (e) { toast(e.message); }
          } }, '🔁 Send again'),
          el('button', { class: 'btn ghost small', onclick: async () => {
            if (!confirm('Delete this box and everything the kids sent for it?')) return;
            try { await Cloud.deleteBox(b.row); toast('Deleted'); loadFeed(); } catch (e) { toast(e.message); }
          } }, '🗑️ Delete')));
    });
    fill(feedPanel, el('div', { class: 'feedhead' }, el('h2', { style: 'margin:0' }, Folk.icon('postbox'), ' From the kids'),
      el('button', { class: 'btn ghost small', onclick: loadFeed }, '🔄')),
      el('div', { style: 'height:10px' }),
      items.length ? items : el('p', { class: 'muted' }, 'No boxes yet. Make the first one below!'));
  }

  async function shareReport(box, replies) {
    if (!(window.html2canvas && window.jspdf && window.jspdf.jsPDF)) {
      toast('PDF tools are not available. Check the internet and try again.');
      return;
    }
    const waWindow = window.open('', '_blank');
    if (waWindow) waWindow.opener = null;
    const report = el('div', { class: 'pdf-report' },
      el('h1', {}, "Appachchi's Box — Task report"),
      el('p', {}, 'Date: ' + PP.prettyDate(box.d) + (box.due ? ' · Complete by: ' + PP.prettyDate(box.due) : '')),
      el('p', {}, 'Points earned: ' + (box.earned || 0)),
      box.m ? el('p', {}, 'Message: ' + box.m) : null,
      el('h2', {}, 'Tasks'),
      ...box.c.map((card, i) => {
        const response = replies.find(r => r.slot === i);
        const answer = response ? responseText(response) : 'Not completed yet';
        const reaction = response && response.reaction ? ' · Elder reaction: ' + response.reaction : '';
        return el('div', { class: 'pdf-task' },
          el('strong', {}, box.k[i].n + ': ' + card.q),
          el('p', {}, answer + reaction));
      }),
      el('div', { class: 'pdf-task' },
        el('strong', {}, 'Team task: ' + box.t.q),
        el('p', {}, responseText(replies.find(r => r.slot === box.k.length)) || 'Not completed yet')));
    report.style.cssText = 'position:fixed;left:-10000px;top:0;width:760px;padding:36px;background:#fff;color:#222;font-family:Arial,sans-serif;';
    document.body.append(report);
    try {
      const canvas = await html2canvas(report, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
      const pdf = new jspdf.jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const width = pageWidth;
      const height = canvas.height * width / canvas.width;
      let position = 0;
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, width, height);
      let remaining = height - pageHeight;
      while (remaining > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, width, height);
        remaining -= pageHeight;
      }
      const blob = pdf.output('blob');
      const file = new File([blob], 'appachchis-box-' + box.d + '.pdf', { type: 'application/pdf' });
      const text = "Task report from Appachchi's Box — " + PP.prettyDate(box.d);
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ title: 'Task report', text, files: [file] });
          if (waWindow) waWindow.close();
          toast('Report shared!', 'ola');
          return;
        }
        catch (e) {
          if (e && e.name === 'AbortError') {
            if (waWindow) waWindow.close();
            return;
          }
        }
      }
      const url = URL.createObjectURL(blob);
      const a = el('a', { href: url, download: file.name }); a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (waWindow) waWindow.location.href = 'https://wa.me/?text=' + encodeURIComponent(text);
      else window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
      toast('PDF downloaded. Attach it in WhatsApp.', 'ola');
    } catch (e) {
      if (waWindow) waWindow.close();
      toast("Couldn't create the PDF 😕 " + (e.message || ''));
    } finally {
      report.remove();
    }
  }

  function responseText(r) {
    if (!r) return '';
    if (r.kind === 'text' || r.kind === 'quiz') return r.body || '';
    if (r.kind === 'drawing' || r.kind === 'photo') return 'A drawing/photo was shared';
    if (r.kind === 'voice') return 'A voice message was shared';
    if (r.kind === 'video') return 'A video was shared';
    if (r.kind === 'done') return 'Completed';
    return 'Skipped';
  }

  const cfg = window.PP_CONFIG || {};
  const giftPanel = el('div', { class: 'panel stack' },
    el('h2', { style: 'margin:0' }, '🎁 Gift partner'),
    el('p', { class: 'muted', style: 'margin:0' }, 'Use a country-specific partner checkout. The app does not collect or store a delivery address.'));
  const giftUrl = el('input', { type: 'url', placeholder: 'https://gift-partner.example', 'aria-label': 'Gift partner URL', value: s.giftUrl || cfg.giftUrl || '' });
  const giftLabel = el('input', { type: 'text', maxlength: 60, placeholder: 'Gift partner name', 'aria-label': 'Gift partner name', value: s.giftLabel || cfg.giftLabel || '' });
  const giftOpen = el('button', { class: 'btn teal', onclick: () => {
    const url = (giftUrl.value || '').trim();
    if (!/^https?:\/\/\S+$/i.test(url)) { toast('Enter a valid https:// gift partner URL'); return; }
    s.giftUrl = url; s.giftLabel = giftLabel.value.trim(); persist();
    window.open(url, '_blank', 'noopener');
  } }, s.giftLabel || cfg.giftLabel || 'Open gift partner');
  giftUrl.addEventListener('input', () => { s.giftUrl = giftUrl.value.trim(); persist(); });
  giftLabel.addEventListener('input', () => { s.giftLabel = giftLabel.value.trim(); persist(); giftOpen.textContent = s.giftLabel || 'Open gift partner'; });
  giftPanel.append(el('div', { class: 'two' }, giftLabel, giftUrl), giftOpen);
  const adPanel = cfg.adUrl && /^https?:\/\/\S+$/i.test(cfg.adUrl)
    ? el('div', { class: 'panel center' }, el('a', { class: 'btn ghost', href: cfg.adUrl, target: '_blank', rel: 'noopener sponsored' }, cfg.adLabel || 'Advertisement'))
    : null;

  const elderPanel = el('div', { class: 'panel stack' });
  async function renderElders() {
    fill(elderPanel, el('h2', { style: 'margin:0' }, PP.t('elderAccess')),
      el('p', { class: 'muted', style: 'margin:0' }, 'Only the family owner can add or remove elder accounts. Existing Supabase users are authorized here.'));
    try {
      const owner = await Cloud.isOwner();
      if (!owner) {
        elderPanel.append(el('p', { class: 'muted' }, 'You are an authorized elder, but only the owner can manage access.'));
        return;
      }
      const list = await Cloud.elderList();
      const email = el('input', { type: 'email', placeholder: 'Elder e-mail', 'aria-label': 'Elder e-mail' });
      const add = el('button', { class: 'btn teal small', onclick: async () => {
        if (!EMAIL.test(email.value.trim())) { toast('Type a valid e-mail'); return; }
        try { await Cloud.inviteElder(email.value); email.value = ''; toast('Elder authorized'); renderElders(); }
        catch (e) { toast(e.message); }
      } }, PP.t('inviteElder'));
      elderPanel.append(el('div', { class: 'paste' }, email, add));
      list.forEach(row => elderPanel.append(el('div', { class: 'row' },
        el('span', {}, row.email + (row.is_owner ? ' (owner)' : '')),
        row.is_owner ? null : el('button', { class: 'btn ghost small', onclick: async () => {
          if (!confirm('Remove this elder account?')) return;
          try { await Cloud.removeElder(row.email); toast('Elder removed'); renderElders(); }
          catch (e) { toast(e.message); }
        } }, 'Remove'))));
    } catch (e) {
      elderPanel.append(el('p', { class: 'muted' }, "Owner controls need the latest setup SQL. " + (e.message || '')));
    }
  }

  const researchPanel = el('div', { class: 'panel stack' });
  let researchConsent = false;
  async function renderResearch() {
    fill(researchPanel, el('h2', { style: 'margin:0' }, PP.t('research')),
      el('p', { class: 'muted', style: 'margin:0' }, 'Export only anonymous aggregate task metrics. Nicknames, emails, addresses, and text responses are excluded.'));
    try {
      const fam = await Cloud.family();
      researchConsent = !!fam.research_consent;
      const consent = el('label', { class: 'lbl' },
        el('input', { type: 'checkbox', checked: researchConsent, onchange: async e => {
          researchConsent = e.target.checked;
          try { await Cloud.setFamily({ research_consent: researchConsent }); }
          catch (err) { toast(err.message); e.target.checked = !researchConsent; }
        } }), ' ' + PP.t('consent'));
      const exportBtn = el('button', { class: 'btn teal', disabled: !researchConsent, onclick: exportResearch }, '⬇️ Export anonymous CSV');
      consent.querySelector('input').addEventListener('change', () => { exportBtn.disabled = !consent.querySelector('input').checked; });
      researchPanel.append(consent, exportBtn);
    } catch (e) {
      researchPanel.append(el('p', { class: 'muted' }, "Research export needs the latest setup SQL. " + (e.message || '')));
    }

  }
  async function exportResearch() {
    try {
      const { boxes, replies } = await Cloud.researchRows();
      const rows = [['task_type', 'language', 'theme', 'age_group', 'completed', 'response_minutes']];
      boxes.forEach(box => {
        const data = box.data || {};
        const n = Array.isArray(data.k) ? data.k.length : 0;
        replies.filter(r => r.box_id === box.id).forEach(r => {
          const card = r.slot === n ? data.t : (data.c || [])[r.slot];
          const kid = data.k && data.k[r.slot];
          const minutes = Math.max(0, Math.round((new Date(r.created_at) - new Date(box.created_at)) / 60000));
          rows.push([
            card && card.y ? card.y : 'unknown',
            ['en', 'si', 'ta'].includes(data.lang) ? data.lang : 'en',
            THEMES.resolveStack(data.theme_stack || { base: data.th }),
            kid && kid.g ? kid.g : '',
            r.kind === 'skip' ? 0 : 1,
            minutes
          ]);
        });
      });
      const csv = rows.map(row => row.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = el('a', { href: url, download: 'anonymous-family-research.csv' }); a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Anonymous CSV downloaded');
    } catch (e) { toast(e.message || "Couldn't export"); }
  }

  Folk.applyTheme();
  document.getElementById('heroBox').innerHTML = Folk.SVG.pettiya();
  if (CLOUD) {
    const sub = document.querySelector('.hero p');
    if (sub) sub.textContent = "Make it and send it. It pops up on the kids' tab by itself.";
    Cloud.ensureLogin(app, { role: 'appachchi' }).then(() => {
      // set up (or set up again) the kids' tablet: a QR code that joins it to this family space
      const tabletPanel = el('details', { class: 'panel' }, el('summary', { style: 'font-weight:700;cursor:pointer' }, "📱 Set up the kids' tablet"),
        el('p', { class: 'muted' }, "Point the tablet's camera at this code, then log in there with the kids' e-mail."),
        el('div', { class: 'center' }, PP.qr(Cloud.joinLink('index.html'), 200)),
        el('div', { class: 'row center' }, el('button', { class: 'btn ghost small', onclick: async () => {
          const link = Cloud.joinLink('index.html');
          try { await navigator.clipboard.writeText(link); toast('Link copied'); } catch (e) { toast(link); }
        } }, '📋 Copy link')));
      app.append(...[starsPanel, themePanel(), feedPanel, kidsPanel(), msgPanel(), cardsPanel(), extrasPanel(), sendPanel(), tabletPanel, elderPanel, researchPanel, giftPanel, adPanel,
        el('div', { class: 'center' }, el('button', { class: 'linkbtn', onclick: async () => { await Cloud.logout(); location.reload(); } }, 'Log out'),
          ' · ', el('a', { class: 'linkbtn', href: 'setup.html' }, 'Family space'))].filter(Boolean));
      feedPanel.append(el('p', {}, '⏳ Loading…'));
      loadFeed();
      renderElders();
      renderResearch();
      Cloud.watch(['boxes', 'replies', 'family'], loadFeed);
    });
  } else {
    app.append(...[kidsPanel(), msgPanel(), cardsPanel(), extrasPanel(), themePanel(), sendPanel(), giftPanel, adPanel].filter(Boolean));
  }
  persist();
  PP.registerSW();
})();