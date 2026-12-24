/* Appachchi's Box — box builder */
(function () {
  'use strict';
  const { el, toast } = PP;
  const CARDS = window.PP_CARDS;
  const STORE = 'pp.dad.v2';
  const EMOJIS = ['🦁', '🐯', '🐼', '🐰', '🦊', '🐨', '🐸', '🐵', '🦄', '🐧', '🐶', '🐱', '🐢', '🦋', '🐝', '🌟'];
  const GROUPS = { big: t('a.g.big'), mid: t('a.g.mid'), small: t('a.g.small') };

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
    theme: 'perahera',
    sent: 0
  });
  const persist = () => PP.save(STORE, s);

  // a ready-made card, in Appachchi's language, carrying its ID ('big.3') so the kids can read it in theirs
  function randomCard(group, notQ) {
    const all = CARDS[group].map((c, i) => Object.assign(JSON.parse(JSON.stringify(c)), I18N.card(group + '.' + i) || {}, { i: group + '.' + i }));
    const pool = all.filter(c => c.q !== notQ);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const MESSAGES = (window.PP_LANG[I18N.lang] && PP_LANG[I18N.lang].messages) || window.PP_MESSAGES;
  // children: 1 to 6, each with a name, an age group and a cartoon avatar (older saves get an animal that matches their emoji)
  const MAX_KIDS = 6;
  if (!Array.isArray(s.kids) || !s.kids.length) s.kids = [{ n: '', e: '⭐', g: 'mid' }];
  s.kids = s.kids.slice(0, MAX_KIDS);
  s.kids.forEach((k, i) => { if (!Avatars.valid(k.a)) k.a = Avatars.fromEmoji(k.e) || 'a:' + Avatars.ANIMALS[i % Avatars.ANIMALS.length]; });
  s.slots = s.kids.map((k, i) => (s.slots && s.slots[i]) || randomCard(k.g));
  s.team = s.team || randomCard('team');
  if (!s.msg) s.msg = MESSAGES[0];

  const app = document.getElementById('app');
  const CLOUD = !!(window.Cloud && Cloud.enabled);
  const slotNodes = new Map();

  /* ---------- 1. kids ---------- */
  const kidsWrap = el('div', { class: 'panel' });
  const cardsWrap = el('div', { class: 'panel' });
  const kidName = (k, i) => (k.n || '').trim() || t('a.kidn', { n: i + 1 });
  const avatarEl = (code, px) => { const sp = el('span', { class: 'av' }); sp.innerHTML = Avatars.svg(code, null, px || 44); return sp; };   // our own drawing

  // the avatar picker: animal friends, or a cartoon child with skin, hair and shirt to choose
  function avatarPicker(k, done) {
    const box = el('div', { class: 'avpick stack' });
    const pick = code => { k.a = code; persist(); done(); };
    box.append(el('div', { class: 'muted' }, t('a.av.animal')),
      el('div', { class: 'avrow' }, Avatars.ANIMALS.map(id => { const btn = el('button', { class: 'avbtn' + (k.a === 'a:' + id ? ' sel' : ''), 'aria-label': id, onclick: () => pick('a:' + id) }); btn.innerHTML = Avatars.svg('a:' + id, null, 48); return btn; })));
    let [skin, hair, shirt] = /^k:/.test(k.a) ? k.a.split(':').slice(1).map(Number) : [1, 0, 0];
    const preview = el('span', { class: 'av' });
    const paint = () => { preview.innerHTML = Avatars.svg(`k:${skin}:${hair}:${shirt}`, null, 64); };
    const chips = (list, get, set, label, show) => el('div', { class: 'avrow' }, el('span', { class: 'muted', style: 'min-width:46px' }, label),
      list.map((v, i) => { const c = el('button', { class: 'chip' + (get() === i ? ' sel' : ''), 'aria-label': label + ' ' + (i + 1), onclick: () => { set(i); paint(); c.parentNode.querySelectorAll('.chip').forEach(x => x.classList.toggle('sel', x === c)); } }, show(v)); if (/^#/.test(v)) c.style.background = v; return c; }));
    paint();
    box.append(el('div', { class: 'muted' }, t('a.av.kid')),
      el('div', { class: 'row' }, preview, el('div', { class: 'stack', style: 'flex:1' },
        chips(Avatars.SKIN, () => skin, v => { skin = v; }, t('a.av.skin'), () => ''),
        chips(Avatars.HAIR, () => hair, v => { hair = v; }, t('a.av.hair'), v => t('a.hair.' + v)),
        chips(Avatars.SHIRT, () => shirt, v => { shirt = v; }, t('a.av.shirt'), () => ''))),
      el('button', { class: 'btn teal small', onclick: () => pick(`k:${skin}:${hair}:${shirt}`) }, t('a.av.use')));
    return box;
  }

  function renderKids() {
    const rows = s.kids.map((k, i) => {
      const face = el('button', { class: 'avbtn big', 'aria-label': t('a.changepic', { name: kidName(k, i) }) }, avatarEl(k.a, 52));
      const picker = el('div', { hidden: true });
      face.onclick = () => {
        if (!picker.hidden) { picker.hidden = true; return; }
        picker.replaceChildren(avatarPicker(k, () => { picker.hidden = true; face.replaceChildren(avatarEl(k.a, 52)); refreshHeads(); }));
        picker.hidden = false;
      };
      const nm = el('input', { type: 'text', value: k.n, maxlength: 30, placeholder: t('a.name'), 'aria-label': t('a.name') + ' ' + (i + 1),
        oninput: e => { k.n = e.target.value; persist(); refreshHeads(); } });
      const grp = el('select', { class: 'grp', 'aria-label': t('a.agegroup') + ' ' + (i + 1), onchange: e => { k.g = e.target.value; persist(); } },
        Object.entries(GROUPS).map(([v, t]) => el('option', { value: v, selected: v === k.g }, t)));
      const del = s.kids.length > 1 ? el('button', { class: 'btn ghost small', 'aria-label': t('a.remove', { name: kidName(k, i) }), onclick: () => {
        if (!confirm(t('a.remove.ask', { name: kidName(k, i) }))) return;
        s.kids.splice(i, 1); s.slots.splice(i, 1); persist(); renderKids(); renderCards();
      } }, '✕') : null;
      return el('div', {}, el('div', { class: 'kidrow' }, face, nm, grp, del), picker);
    });
    const add = s.kids.length < MAX_KIDS ? el('button', { class: 'btn ghost small', onclick: () => {
      const g = 'small';
      s.kids.push({ n: '', e: '⭐', g, a: 'a:' + Avatars.ANIMALS[s.kids.length % Avatars.ANIMALS.length] });
      s.slots.push(randomCard(g)); persist(); renderKids(); renderCards();
    } }, t('a.addkid')) : null;
    kidsWrap.replaceChildren(el('h2', {}, t('a.kids.title')),
      el('p', { class: 'muted', style: 'margin-top:0' }, t('a.kids.help')),
      ...rows, add);
  }
  function kidsPanel() { renderKids(); return kidsWrap; }

  /* ---------- 2. message ---------- */
  function msgPanel() {
    const ta = el('textarea', { maxlength: 600, oninput: e => { s.msg = e.target.value; persist(); } });
    ta.value = s.msg;
    const pick = el('select', { onchange: e => { if (e.target.value !== '') { ta.value = s.msg = MESSAGES[+e.target.value]; persist(); e.target.value = ''; } } },
      el('option', { value: '' }, t('a.msg.pick')),
      MESSAGES.map((m, i) => el('option', { value: i }, m.slice(0, 50) + '…')));
    return el('div', { class: 'panel' }, el('h2', {}, Folk.icon('ola'), ' ' + t('a.msg.title')), ta, el('div', { style: 'height:10px' }), pick,
      el('p', { class: 'muted', style: 'margin-bottom:0' }, t(CLOUD ? 'a.msg.voice.cloud' : 'a.msg.voice')));   // no link to send it with in cloud mode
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
      const q = el('textarea', { maxlength: 400, placeholder: t('a.card.ph'), oninput: e => { c.q = e.target.value; delete c.i; set(c); } });
      q.value = c.q || '';
      const dice = el('button', { class: 'btn ghost small', onclick: () => { set(randomCard(isTeam ? 'team' : s.kids[idx].g, c.q)); render(); } }, t('a.card.change'));

      let quiz = null;
      if (c.y === 'quiz') {
        c.o = c.o || ['', '', '']; c.a = c.a || 0;
        quiz = el('div', { class: 'quizopts' }, el('div', { class: 'muted' }, t('a.quiz.answers')));
        const name = 'ans' + idx + '-' + Math.random().toString(36).slice(2, 6);
        for (let i = 0; i < 3; i++) {
          const inp = el('input', { type: 'text', maxlength: 80, placeholder: t('a.quiz.answer', { n: i + 1 }), oninput: e => { c.o[i] = e.target.value; delete c.i; set(c); } });
          inp.value = c.o[i] || '';
          quiz.append(el('label', {},
            el('input', { type: 'radio', name, checked: c.a === i, onchange: () => { c.a = i; set(c); }, 'aria-label': t('a.quiz.correct', { n: i + 1 }) }),
            inp));
        }
      }
      node.replaceChildren(...[el('div', { class: 'slot-head' }, head, el('div', { class: 'row' }, type, dice)), q, quiz].filter(Boolean));
      refreshHead();
    }
    function refreshHead() {
      if (isTeam) head.textContent = s.kids.length === 1 ? t('a.familycard') : (s.kids.length === 2 ? t('a.teamcard.2') : t('a.teamcard.n', { n: s.kids.length }));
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
      slotNodes.forEach(n => n.render()); toast(t('a.newcards'));
    } }, t('a.shuffle'));
    const n = s.kids.length;
    cardsWrap.replaceChildren(
      el('div', { class: 'slot-head' }, el('h2', { style: 'margin:0' }, t('a.cards.title')), all),
      el('p', { class: 'muted', style: 'margin-top:0' }, n === 1 ? t('a.cards.help1') : t('a.cards.helpn')),
      ...s.kids.map((_, i) => slotEditor(i)), slotEditor('team'));
  }
  function cardsPanel() { renderCards(); return cardsWrap; }

  /* ---------- 4. reward & meet date ---------- */
  function extrasPanel() {
    const rx = el('input', { type: 'text', maxlength: 120, placeholder: t('a.prize.ph'), oninput: e => { s.reward.x = e.target.value; persist(); } });
    rx.value = s.reward.x || '';
    const rs = el('input', { type: 'number', min: 1, max: 999, placeholder: '30', inputmode: 'numeric', oninput: e => { s.reward.s = e.target.value; persist(); } });
    rs.value = s.reward.s || '';
    const md = el('input', { type: 'date', oninput: e => { s.md = e.target.value; persist(); } });
    md.value = s.md || '';
    return el('div', { class: 'panel' }, el('h2', {}, Folk.icon('lotus'), ' ' + t('a.prize.title')),
      el('p', { class: 'muted', style: 'margin-top:0', 'data-rt': 'a.prize.help', 'data-rn': 1 }, t('a.prize.help', { reward: THEMES.word(nowTheme(), 1) })),
      el('label', { class: 'lbl' }, t('a.prize.label')), rx,
      el('div', { class: 'two' },
        el('div', {}, el('label', { class: 'lbl' }, [el('span', { 'data-rt': 'a.prize.howmany', 'data-rn': 2 }, t('a.prize.howmany', { reward: THEMES.word(nowTheme(), 2) })), ' ', Folk.lampIcon()]), rs),
        el('div', {}, el('label', { class: 'lbl' }, [Folk.icon('meet'), ' ' + t('a.meet.label')]), md)));
  }

  /* ---------- the kids' world (theme): Appachchi can change it any time ----------
     Cloud mode: saved straight away for the family; the kids get it as a surprise the next time they open the app.
     Link mode: it travels with the next box link. */
  let liveTheme = null;   // what the family has now (cloud), from the family row
  const nowTheme = () => CLOUD ? (THEMES.valid(liveTheme) ? liveTheme : THEMES.DEFAULT) : (THEMES.valid(s.theme) ? s.theme : THEMES.DEFAULT);
  // the page's colours and the reward's name follow the kids' world
  const paintTheme = () => {
    const id = nowTheme();
    document.body.dataset.theme = id;
    document.querySelectorAll('[data-reward]').forEach(n => { n.textContent = THEMES.word(id, +n.dataset.reward); });
    document.querySelectorAll('[data-rt]').forEach(n => { const k = +n.dataset.rn; n.textContent = t(n.dataset.rt, { reward: THEMES.word(id, k), n: k }); });
    // Appachchi's page wears the kids' world too: the box, the pahan, the prize and meeting-day icons
    if (!window.Scene) return;
    Scene.load(id).then(() => { if (nowTheme() === id) Folk.setSkin(Scene.skin(id)); });
  };
  function themePanel() {
    const row = el('div', { class: 'row', role: 'radiogroup', 'aria-label': t('a.world') });
    const cur = nowTheme;
    const paint = () => [...row.children].forEach(b => { const on = b.dataset.v === cur(); b.classList.toggle('teal', on); b.classList.toggle('ghost', !on); b.setAttribute('aria-checked', on ? 'true' : 'false'); });
    THEMES.list.forEach(th => row.append(el('button', { class: 'btn small', role: 'radio', 'data-v': th.id, onclick: async () => {
      if (!CLOUD) { s.theme = th.id; persist(); paint(); paintTheme(); return; }
      if (th.id === cur()) return;
      try {
        await Cloud.setFamily({ theme: th.id });
        liveTheme = th.id; paint(); paintTheme();
        toast(th.emoji + ' ' + t('a.world.done'));
      } catch (e) {
        toast(/theme/.test(e.message || '') ? t('a.world.sql') : (e.message || t('a.savefail')));
      }
    } }, th.preview
      ? [el('img', { class: 'theme-preview', src: th.preview, alt: '', 'aria-hidden': 'true' }), el('span', { class: 'theme-choice-text' }, th.emoji + ' ' + THEMES.label(th.id))]
      : th.emoji + ' ' + THEMES.label(th.id))));
    paint();
    themePanel.paint = paint;
    return el('div', { class: 'panel' }, el('h2', {}, '🌍 ' + t('a.world')),
      el('p', { class: 'muted', style: 'margin-top:0' }, CLOUD
        ? t('a.world.help.cloud')
        : t('a.world.help.link')),
      row);
  }

  /* ---------- 5. build & send ---------- */
  function sendPanel() {
    const out = el('div', { class: 'out stack', hidden: true });
    const make = el('button', { class: 'btn wide', onclick: build }, Folk.icon('pettiya'), CLOUD ? ' ' + t('a.send') : ' ' + t('a.make'));

    async function build() {
      const cards = s.slots.concat([s.team]);
      for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        const team = i === s.kids.length;
        if (!c.q || !c.q.trim()) { toast(team ? t('a.empty.team') : t('a.empty.kid', { name: kidName(s.kids[i], i) })); return; }
        if (c.y === 'quiz') {
          const filled = (c.o || []).filter(x => x && x.trim());
          if (filled.length < 2 || !(c.o[c.a] || '').trim()) { toast(t('a.quiz.need')); return; }
        }
      }
      // keep the correct answer pointing at the same text after dropping empty options
      // a ready-made card keeps its ID, so the kids can tap 🌐 and read it in their own language
      const clean = c => {
        const id = c.i ? { i: c.i } : {};
        if (c.y !== 'quiz') return Object.assign({ y: c.y, q: c.q.trim() }, id);
        const right = c.o[c.a].trim();
        const o = c.o.map(x => (x || '').trim()).filter(Boolean);
        return Object.assign({ y: 'quiz', q: c.q.trim(), o, a: Math.max(0, o.indexOf(right)) }, id);
      };
      const box = {
        v: 1, id: PP.uid(), d: PP.today(), m: (s.msg || '').trim(),
        l: I18N.lang,   // the language Appachchi wrote in: his words go exactly as written
        k: s.kids.map((k, i) => ({ n: kidName(k, i), e: k.e || '⭐', a: k.a })),
        c: s.slots.map(clean), t: clean(s.team),
        r: s.reward.x && s.reward.x.trim() ? { x: s.reward.x.trim(), s: parseInt(s.reward.s, 10) || 30 } : null,
        md: s.md || null,
        th: !CLOUD && THEMES.valid(s.theme) && s.theme !== THEMES.DEFAULT ? s.theme : undefined
      };
      if (CLOUD) {
        make.disabled = true; make.textContent = t('a.sending');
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
            el('h2', { style: 'margin:0' }, t('a.sent')),
            el('p', { class: 'muted', style: 'margin:0' }, t('a.nudge')),
            el('a', { class: 'btn ghost wide', href: 'https://wa.me/?text=' + encodeURIComponent(t('a.wa.nudge') + ' ' + appLink), target: '_blank', rel: 'noopener' }, t('a.wa.tell'))
          );
          out.hidden = false;
          out.scrollIntoView({ behavior: 'smooth', block: 'start' });
          loadFeed();
        } catch (e) {
          toast(t('a.sendfail') + ' ' + (e.message || t('a.checknet')));
        }
        make.disabled = false; make.replaceChildren(Folk.icon('pettiya'), ' ' + t('a.send'));
        return;
      }
      let code;
      try { code = await PP.encodeBox(box); } catch (e) { toast(t('a.makefail')); return; }
      const link = new URL('./', location.href).href + '#b=' + code;
      const text = t('a.link.text') + '\n' + link;
      s.sent++; persist();

      const linkBox = el('textarea', { readonly: true, 'aria-label': t('k.paste.aria') }); linkBox.value = link;
      out.replaceChildren(
        el('h2', { style: 'margin:0' }, t('a.ready')),
        navigator.share ? el('button', { class: 'btn teal wide', onclick: async () => {
          try { await navigator.share({ title: t('appname'), text }); } catch (e) { /* cancelled */ }
        } }, t('a.share')) : null,
        el('a', { class: 'btn wide', href: 'https://wa.me/?text=' + encodeURIComponent(text), target: '_blank', rel: 'noopener' }, t('a.wa.send')),
        el('div', { class: 'row' },
          el('button', { class: 'btn ghost small', onclick: async () => {
            try { await navigator.clipboard.writeText(link); toast(t('a.copied')); } catch (e) { linkBox.select(); toast(t('a.selected')); }
          } }, t('a.copylink')),
          el('a', { class: 'btn ghost small', href: link, target: '_blank', rel: 'noopener' }, t('a.preview'))),
        linkBox,
        el('p', { class: 'muted', style: 'margin:0' }, t('a.linkprivacy'))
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
    if (i === n) return '🤝 ' + t('team');
    if (i === n + 1) return '🎥 ' + t('a.video');
    const k = b.k[i];
    return k ? [k.a ? avatarEl(k.a, 26) : (k.e + ' '), ' ' + k.n] : t('a.kidn', { n: i + 1 });
  };

  const fill = (node, ...kids) => node.replaceChildren(...kids.flat(Infinity).filter(x => x != null && x !== false));

  async function loadFeed() {
    try {
      const [fam, boxes] = await Promise.all([Cloud.family(), Cloud.recentBoxes(8)]);
      const reps = await Cloud.replies(boxes.map(b => b.row));
      const urls = await Cloud.fileUrls(reps.map(r => r.file_path));
      const vids = reps.filter(r => (r.kind === 'video' || (r.kind === 'voice' && Cloud.locked(r.file_path))) && r.file_path).map(r => r.file_path);
      const sizes = vids.length ? await Cloud.fileSizes(vids) : {};
      renderStars(fam);
      liveTheme = fam.theme || null; if (themePanel.paint) themePanel.paint(); paintTheme();
      renderFeed(boxes, reps, urls, sizes);
      // the tablet is still sending unlocked media after this phone got the key: it needs the new QR code
      const since = Cloud.keySince();
      const plainAfter = Cloud.keyState() === 'ok' && reps.some(r => r.file_path && !Cloud.locked(r.file_path) && Date.parse(r.created_at) > since + 60000);
      if (plainAfter) feedPanel.insertBefore(el('p', { class: 'note warn' }, '🔓 ' + t('a.lock.tablet')), feedPanel.children[1] || null);
    } catch (e) {
      fill(feedPanel, el('h2', {}, Folk.icon('postbox'), ' ' + t('a.feed.title')), el('p', { class: 'muted' }, t('a.loadfail') + ' ' + (e.message || '')));
    }
  }

  function renderStars(fam) {
    const r = fam.reward && fam.reward.x ? fam.reward : null;
    fill(starsPanel, 
      el('h2', {}, Folk.lampIcon('mid'), ' ', el('span', { 'data-rt': 'a.teamstars', 'data-rn': 2 }, t('a.teamstars', { reward: THEMES.word(nowTheme(), 2) })), ': ' + fam.stars),
      r ? el('p', { style: 'margin:0' }, Folk.icon('lotus'), ' ' + r.x + ' — ', fam.stars >= r.s ? [Folk.icon('araliya'), ' ' + t('a.reached')] : [el('span', { 'data-rt': 'a.togo', 'data-rn': r.s - fam.stars }, t('a.togo', { n: r.s - fam.stars, reward: THEMES.word(nowTheme(), r.s - fam.stars) }))]) : el('p', { class: 'muted', style: 'margin:0' }, t('a.noprize')),
      fam.meet ? el('p', { class: 'muted', style: 'margin:6px 0 0' }, Folk.icon('meet'), ' ' + t('a.meetday', { date: fam.meet })) : null,
      el('div', { class: 'row', style: 'margin-top:12px' },
        el('button', { class: 'btn ghost small', onclick: async () => {
          if (!confirm(t('a.reset.ask', { reward: THEMES.word(nowTheme(), 2) }))) return;
          try { await Cloud.setFamily({ stars: 0, reward: null }); toast(t('a.reset.done'), 'araliya'); loadFeed(); } catch (e) { toast(e.message); }
        } }, Folk.icon('araliya'), ' ' + t('a.reset')),
        fam.meet ? el('button', { class: 'btn ghost small', onclick: async () => {
          try { await Cloud.setFamily({ meet: null }); loadFeed(); } catch (e) { toast(e.message); }
        } }, Folk.icon('meet'), ' ' + t('a.meet.clear')) : null)
    );
  }

  /* A video downloads only when Appachchi taps it, and the button says how big it is first,
     so a video can't quietly use up the phone's data package. */
  const mb = bytes => bytes >= 1048576 ? (bytes / 1048576).toFixed(bytes >= 10485760 ? 0 : 1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB';
  /* The card a reply answers: one card per child, then the team card. The group video has none. */
  const cardOf = (b, slot) => slot < b.k.length ? b.c[slot] : slot === b.k.length ? b.t : null;
  // the question as Appachchi sent it (his own words, as written)
  const cardText = c => (c && c.q) || (c && c.i && I18N.card(c.i)) || '';
  function askLine(c) {
    return el('div', { class: 'askline' }, el('span', { class: 'asktype' }, PP.TYPE_LABELS[c.y] || ''), ' ', cardText(c),
      // the quiz's own right answer, said plainly so it isn't read as the child's pick (that shows under the child's name)
      c.y === 'quiz' && c.o ? el('div', { class: 'askright' }, t('a.quiz.rightis', { a: c.o[c.a] })) : null);
  }
  // 📦 What I sent: the whole message and every card, each with where it stands
  function sentBox(b, mine) {
    const status = slot => {
      const rs = mine.filter(r => r.slot === slot);
      if (rs.some(r => r.kind !== 'skip')) return ['✅', t('a.sent.done')];
      if (rs.length) return ['⏭️', t('k.r.skipped')];
      return ['⏳', t('a.sent.notyet')];
    };
    const line = (who, c, slot) => {
      const [ic, word] = status(slot);
      return el('li', {}, el('div', { class: 'sentwho' }, who, el('span', { class: 'sentstat' }, ic + ' ' + word)), askLine(c));
    };
    const n = b.k.length;
    const vid = status(n + 1);
    return el('details', { class: 'sentbox' },
      el('summary', {}, '📦 ' + t('a.sent.title')),
      b.m ? el('p', { class: 'sentmsg' }, b.m) : null,
      el('ul', {}, ...b.k.map((k, i) => line(SLOT_NAME(b, i), b.c[i], i)), line(SLOT_NAME(b, n), b.t, n),
        el('li', {}, el('div', { class: 'sentwho' }, SLOT_NAME(b, n + 1), el('span', { class: 'sentstat' }, (vid[0] === '⏭️' ? '⏳' : vid[0]) + ' ' + (vid[0] === '✅' ? vid[1] : t('a.sent.notyet')))))));
  }

  const lockMsg = e => el('p', { class: 'muted' }, '🔒 ' + t(/nokey|badkey/.test(e && e.message) ? 'a.lock.nokey' : 'a.lock.fail'));
  // a video (or a locked voice note) downloads only when tapped
  function playButton(r, url, bytes) {
    const video = r.kind === 'video';
    const btn = el('button', { class: 'btn ghost videobtn' }, '▶️ ' + t(video ? 'a.video.play' : 'a.voice.play') + (bytes ? ' (' + mb(bytes) + ')' : ''));
    btn.onclick = async () => {
      btn.disabled = true;
      try {
        const src = await Cloud.media(r.file_path, url, r.kind);
        btn.replaceWith(video ? el('video', { controls: true, playsinline: true, autoplay: true, src, preload: 'auto' }) : el('audio', { controls: true, autoplay: true, src }));
      } catch (e) { btn.replaceWith(lockMsg(e)); }
    };
    return el('div', {}, btn, video && bytes > 15 * 1048576 ? el('p', { class: 'muted', style: 'margin:4px 0 0;font-size:14px' }, t('a.video.big')) : null);
  }
  // a locked photo or drawing: unlocked on this phone when it scrolls into view
  function lockedImg(r, url) {
    const img = el('img', { alt: r.kind, class: 'lockedimg' });
    const go = () => Cloud.media(r.file_path, url, r.kind).then(src => { img.src = src; img.classList.remove('lockedimg'); }).catch(e => img.replaceWith(lockMsg(e)));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); go(); } }, { rootMargin: '300px' });
      io.observe(img);
    } else go();
    return img;
  }

  // which boxes Appachchi opened or folded, kept while the page is open (the feed redraws when replies arrive)
  const openBoxes = new Set(), closedBoxes = new Set();
  function renderFeed(boxes, reps, urls, sizes) {
    sizes = sizes || {};
    const items = boxes.map((b, bi) => {
      const mine = reps.filter(r => r.box_id === b.row);
      const status = b.finishedAt ? el('span', { class: 'status done' }, '✅ ' + t('a.st.done', { n: b.earned }) + ' ', Folk.lampIcon())
        : b.openedAt ? el('span', { class: 'status open' }, '📖 ' + t('a.st.opened')) : el('span', { class: 'status' }, Folk.icon('pettiya'), ' ' + t('a.st.notyet'));
      const asked = new Set();
      const bySlot = mine.slice().sort((x, y) => x.slot - y.slot || Date.parse(x.created_at) - Date.parse(y.created_at));
      const makeRows = () => bySlot.map(r => {
        const url = r.file_path && urls[r.file_path];
        let main;
        if ((r.kind === 'drawing' || r.kind === 'photo') && url) main = Cloud.locked(r.file_path) ? lockedImg(r, url) : el('img', { src: url, alt: r.kind, loading: 'lazy' });
        else if (r.kind === 'voice' && url) main = Cloud.locked(r.file_path) ? playButton(r, url, sizes[r.file_path]) : el('audio', { controls: true, src: url, preload: 'none' });
        else if (r.kind === 'video' && url) main = playButton(r, url, sizes[r.file_path]);
        else if (r.kind === 'text') main = el('div', { style: 'font-weight:700' }, '“' + (r.body || '') + '”');
        else if (r.kind === 'quiz') main = el('div', {}, '✅ ' + t('a.r.right', { a: r.body || '' }));
        else if (r.kind === 'done') main = el('div', {}, '✅ ' + t('k.r.done'));
        else main = el('div', { class: 'muted' }, '⏭️ ' + t('k.r.skipped'));
        const reacts = r.kind === 'skip' ? null : el('div', { class: 'reacts' }, REACTS.map(em =>
          el('button', { class: r.reaction === em ? 'sel' : '', 'aria-label': t('a.react') + ' ' + em, onclick: async ev => {
            const next = r.reaction === em ? null : em;
            const group = ev.currentTarget.parentNode;
            try { await Cloud.react(r.id, next); r.reaction = next; group.querySelectorAll('button').forEach(x => x.classList.toggle('sel', x.textContent === next)); if (next) Folk.Sound.star(); }
            catch (e) { toast(e.message); }
          } }, em)));
        // the question this answers, once per child (the same card done again shows only its answers)
        const c = cardOf(b, r.slot);
        const ask = c && !asked.has(r.slot) ? askLine(c) : null;
        asked.add(r.slot);
        return el('div', { class: 'feedrow' }, el('div', { class: 'who-mini' }, SLOT_NAME(b, r.slot)), el('div', {}, ask, main, reacts));
      });
      /* Older boxes fold away so the page doesn't pile up: the newest is open, the rest show one line.
         A folded box draws its photos only when opened, so it costs no data until then. */
      const count = k => mine.filter(r => (Array.isArray(k) ? k : [k]).includes(r.kind)).length;
      const tally = [['🖼️', count(['photo', 'drawing'])], ['🎤', count('voice')], ['🎥', count('video')], ['💬', count('text')]]
        .filter(x => x[1]).map(x => x[0] + ' ' + x[1]).join('  ');
      const isOpen = openBoxes.has(b.row) || (bi === 0 && !closedBoxes.has(b.row));
      const body = el('div', { class: 'feedbody' });
      const fillBody = () => {
        if (body.childElementCount) return;
        const rows = makeRows();
        body.append(rows.length ? el('div', {}, ...rows) : el('p', { class: 'muted', style: 'margin:8px 0 0' }, b.openedAt ? t('a.nothingyet') : t('a.waiting')), sentBox(b, mine), actions);
      };
      const box = el('details', { class: 'feedbox', open: isOpen },
        el('summary', {},
          el('div', { class: 'feedhead' }, el('strong', {}, el('span', { class: 'chev', 'aria-hidden': 'true' }, '▸'), ' ', Folk.icon('pettiya'), ' ' + PP.prettyDate(b.d)), status),
          el('p', { class: 'muted', style: 'margin:6px 0 0;font-size:14px' }, (b.m || '').slice(0, 90) + ((b.m || '').length > 90 ? '…' : '')),
          tally ? el('p', { class: 'tally' }, tally) : null),
        body);
      // remember only what Appachchi taps (a box drawn open must not stay open once a newer one arrives)
      box.firstChild.addEventListener('click', () => {
        if (!box.open) { openBoxes.add(b.row); closedBoxes.delete(b.row); fillBody(); }
        else { openBoxes.delete(b.row); closedBoxes.add(b.row); }
      });
      const actions = el('div', { class: 'row', style: 'margin-top:10px' },
          el('button', { class: 'btn ghost small', onclick: async () => {
            try { const copy = Object.assign({}, b); ['row', 'openedAt', 'finishedAt', 'earned', 'createdAt'].forEach(k => delete copy[k]); copy.id = PP.uid(); copy.d = PP.today(); await Cloud.sendBox(copy); toast(t('a.sentagain')); loadFeed(); }
            catch (e) { toast(e.message); }
          } }, t('a.sendagain')),
          el('button', { class: 'btn ghost small', onclick: async () => {
            if (!confirm(t('a.delete.ask'))) return;
            try { await Cloud.deleteBox(b.row); toast(t('a.deleted')); loadFeed(); } catch (e) { toast(e.message); }
          } }, t('a.delete')));
      if (isOpen) fillBody();
      return box;
    });
    fill(feedPanel, el('div', { class: 'feedhead' }, el('h2', { style: 'margin:0' }, Folk.icon('postbox'), ' ' + t('a.feed.title')),
      el('button', { class: 'btn ghost small', onclick: loadFeed }, '🔄')),
      el('div', { style: 'height:10px' }),
      items.length ? items : el('p', { class: 'muted' }, t('a.noboxes')));
  }

  Folk.applyTheme();
  document.getElementById('heroBox').innerHTML = Folk.SVG.pettiya();
  Folk.onSkin(() => { document.getElementById('heroBox').innerHTML = Folk.SVG.pettiya(); });   // the big box at the top changes with the theme
  if (!CLOUD) paintTheme();
  if (CLOUD) {
    const sub = document.querySelector('.hero p');
    // switch the key too, or the language system puts the old link-mode line back when it fills in the page
    if (sub) { sub.dataset.i18n = 'a.hero.cloud'; sub.textContent = t('a.hero.cloud'); }
    Cloud.ensureLogin(app, { role: 'appachchi' }).then(() => Cloud.ensureMediaKey()).then(keyState => {
      // set up (or set up again) the kids' tablet: a QR code that joins it to this family space
      const tabletPanel = el('details', { class: 'panel' }, el('summary', { style: 'font-weight:700;cursor:pointer' }, t('a.tablet.title')),
        el('p', { class: 'muted' }, t('a.tablet.help')),
        el('div', { class: 'center' }, PP.qr(Cloud.joinLink('index.html'), 200)),
        el('div', { class: 'row center' }, el('button', { class: 'btn ghost small', onclick: async () => {
          const link = Cloud.joinLink('index.html');
          try { await navigator.clipboard.writeText(link); toast(t('a.linkcopied')); } catch (e) { toast(link); }
        } }, t('a.copylink'))));
      // the family key: lives only on this phone and the tablet; this is how it moves to a new phone
      const keyPanel = el('details', { class: 'panel' + (keyState === 'ok' ? '' : ' warnpanel'), open: keyState !== 'ok' },
        el('summary', { style: 'font-weight:700;cursor:pointer' }, '🔑 ' + t('a.key.title')),
        keyState === 'ok' ? [
          el('p', { class: 'muted' }, t('a.key.help')),
          el('p', { class: 'muted' }, t('a.key.newphone')),
          el('div', { class: 'center' }, PP.qr(Cloud.joinLink('appachchi.html'), 180)),
          el('div', { class: 'row center' }, el('button', { class: 'btn ghost small', onclick: async () => {
            const link = Cloud.joinLink('appachchi.html');
            try { await navigator.clipboard.writeText(link); toast(t('a.linkcopied')); } catch (e) { toast(link); }
          } }, t('a.copylink'))),
          el('p', { class: 'note warn' }, '⚠️ ' + t('a.key.warn'))
        ] : (() => {
          const inp = el('input', { type: 'text', placeholder: t('l.join.ph'), autocomplete: 'off', 'aria-label': t('a.key.paste') });
          return [el('p', {}, t(keyState === 'other' ? 'a.key.other' : 'a.key.missing')), inp, el('div', { class: 'row' }, el('button', { class: 'btn small', onclick: async () => {
            if (await Cloud.useFamilyKey(inp.value)) { toast(t('a.key.got')); setTimeout(() => location.reload(), 600); }
            else toast(t('a.key.bad'));
          } }, t('a.key.paste')))];
        })());
      app.append(starsPanel, themePanel(), feedPanel, kidsPanel(), msgPanel(), cardsPanel(), extrasPanel(), sendPanel(), tabletPanel, keyPanel,
        el('div', { class: 'center' }, el('button', { class: 'linkbtn', onclick: async () => { await Cloud.logout(); location.reload(); } }, t('logout')),
          ' · ', el('a', { class: 'linkbtn', href: 'setup.html' }, t('a.space')), ' · ', I18N.picker()));
      feedPanel.append(el('p', {}, t('loading')));
      loadFeed();
      Cloud.watch(['boxes', 'replies', 'family'], loadFeed);
    });
  } else {
    app.append(kidsPanel(), msgPanel(), cardsPanel(), extrasPanel(), themePanel(), sendPanel(), el('div', { class: 'center' }, I18N.picker()));
  }
  persist();
  PP.registerSW();
})();