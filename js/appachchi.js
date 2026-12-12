/* Appachchi's Box — box builder */
(function () {
  'use strict';
  const { el, toast } = PP;
  const CARDS = window.PP_CARDS;
  const STORE = 'pp.dad.v2';
  const EMOJIS = ['🦁', '🐯', '🐼', '🐰', '🦊', '🐨', '🐸', '🐵', '🦄', '🐧', '🐶', '🐱', '🐢', '🦋', '🐝', '🌟'];
  const GROUPS = { big: 'Big (~9)', mid: 'Middle (~7)', small: 'Little (~5)' };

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
    sent: 0
  });
  const persist = () => PP.save(STORE, s);

  function randomCard(group, notQ) {
    const pool = CARDS[group].filter(c => c.q !== notQ);
    return JSON.parse(JSON.stringify(pool[Math.floor(Math.random() * pool.length)]));
  }
  s.slots = s.slots.map((c, i) => c || randomCard(s.kids[i].g));
  s.team = s.team || randomCard('team');
  if (!s.msg) s.msg = window.PP_MESSAGES[0];

  const app = document.getElementById('app');
  const CLOUD = !!(window.Cloud && Cloud.enabled);
  const slotNodes = [];

  /* ---------- 1. kids ---------- */
  function kidsPanel() {
    const panel = el('div', { class: 'panel' }, el('h2', {}, '🐯🐱🐰 The kids'),
      el('p', { class: 'muted', style: 'margin-top:0' }, 'Set names and pictures once. They are saved on this phone only.'));
    s.kids.forEach((k, i) => {
      const emo = el('select', { 'aria-label': 'Picture ' + (i + 1), onchange: e => { k.e = e.target.value; persist(); refreshHeads(); } },
        EMOJIS.map(x => el('option', { value: x, selected: x === k.e }, x)));
      emo.style.fontSize = '24px'; emo.style.padding = '8px 4px';
      const nm = el('input', { type: 'text', value: k.n, maxlength: 30, 'aria-label': 'Name ' + (i + 1),
        oninput: e => { k.n = e.target.value; persist(); refreshHeads(); } });
      const grp = el('select', { class: 'grp', 'aria-label': 'Age group ' + (i + 1), onchange: e => { k.g = e.target.value; persist(); } },
        Object.entries(GROUPS).map(([v, t]) => el('option', { value: v, selected: v === k.g }, t)));
      panel.append(el('div', { class: 'kidrow' }, emo, nm, grp));
    });
    return panel;
  }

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
    // idx 0..2 = kids, 3 = team
    const isTeam = idx === 3;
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
      head.textContent = isTeam ? '🤝 Team card (all three)' : s.kids[idx].e + ' ' + (s.kids[idx].n || 'Kid ' + (idx + 1));
    }
    render();
    slotNodes[idx] = { render, refreshHead };
    return node;
  }
  function refreshHeads() { slotNodes.forEach(n => n && n.refreshHead()); }

  function cardsPanel() {
    const all = el('button', { class: 'btn ghost small', onclick: () => {
      s.slots = s.kids.map(k => randomCard(k.g)); s.team = randomCard('team'); persist();
      slotNodes.forEach(n => n.render()); toast('🎲 New cards!');
    } }, '🎲 Shuffle all');
    return el('div', { class: 'panel' },
      el('div', { class: 'slot-head' }, el('h2', { style: 'margin:0' }, "🃏 Today's cards"), all),
      el('p', { class: 'muted', style: 'margin-top:0' }, 'One card for each kid, then one team card for all three. Tap 🎲 to swap a card, or write your own.'),
      slotEditor(0), slotEditor(1), slotEditor(2), slotEditor(3));
  }

  /* ---------- 4. reward & meet date ---------- */
  function extrasPanel() {
    const rx = el('input', { type: 'text', maxlength: 120, placeholder: 'e.g. A beach day with Appachchi 🏖️', oninput: e => { s.reward.x = e.target.value; persist(); } });
    rx.value = s.reward.x || '';
    const rs = el('input', { type: 'number', min: 1, max: 999, placeholder: '30', inputmode: 'numeric', oninput: e => { s.reward.s = e.target.value; persist(); } });
    rs.value = s.reward.s || '';
    const md = el('input', { type: 'date', oninput: e => { s.md = e.target.value; persist(); } });
    md.value = s.md || '';
    return el('div', { class: 'panel' }, el('h2', {}, Folk.icon('lotus'), ' Prize & meeting day'),
      el('p', { class: 'muted', style: 'margin-top:0' }, "Leave empty if you don't need them. Each finished card lights a pahana 🪔 for the kids."),
      el('label', { class: 'lbl' }, 'Prize (a real-world treat)'), rx,
      el('div', { class: 'two' },
        el('div', {}, el('label', { class: 'lbl' }, 'Pahan needed 🪔'), rs),
        el('div', {}, el('label', { class: 'lbl' }, '✈️ Next time we meet'), md)));
  }

  /* ---------- 5. build & send ---------- */
  function sendPanel() {
    const out = el('div', { class: 'out stack', hidden: true });
    const make = el('button', { class: 'btn wide', onclick: build }, Folk.icon('pettiya'), CLOUD ? ' Send to the kids' : ' Make the box');

    async function build() {
      const cards = s.slots.concat([s.team]);
      for (let i = 0; i < 4; i++) {
        const c = cards[i];
        if (!c.q || !c.q.trim()) { toast((i === 3 ? 'The team' : s.kids[i].n + "'s") + ' card is empty 😕'); return; }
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
        k: s.kids.map(k => ({ n: (k.n || '').trim(), e: k.e })),
        c: s.slots.map(clean), t: clean(s.team),
        r: s.reward.x && s.reward.x.trim() ? { x: s.reward.x.trim(), s: parseInt(s.reward.s, 10) || 30 } : null,
        md: s.md || null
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
      const text = "🎁 Appachchi's Box is here! Open it together, all three of you 👇\n" + link;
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
  const SLOT_NAME = i => i === 3 ? '🤝 Team' : i === 4 ? '🎥 Video' : s.kids[i].e + ' ' + (s.kids[i].n || 'Kid ' + (i + 1));

  const fill = (node, ...kids) => node.replaceChildren(...kids.flat(Infinity).filter(x => x != null && x !== false));

  async function loadFeed() {
    try {
      const [fam, boxes] = await Promise.all([Cloud.family(), Cloud.recentBoxes(8)]);
      const reps = await Cloud.replies(boxes.map(b => b.row));
      const urls = await Cloud.fileUrls(reps.map(r => r.file_path));
      renderStars(fam);
      renderFeed(boxes, reps, urls);
    } catch (e) {
      fill(feedPanel, el('h2', {}, Folk.icon('postbox'), ' From the kids'), el('p', { class: 'muted' }, "Couldn't load 📶 " + (e.message || '')));
    }
  }

  function renderStars(fam) {
    const r = fam.reward && fam.reward.x ? fam.reward : null;
    fill(starsPanel, 
      el('h2', {}, Folk.lampIcon('mid'), ' Team pahan: ' + fam.stars),
      r ? el('p', { style: 'margin:0' }, Folk.icon('lotus'), ' ' + r.x + ' — ', fam.stars >= r.s ? [Folk.icon('araliya'), ' They reached it!'] : (r.s - fam.stars) + ' more pahan to go') : el('p', { class: 'muted', style: 'margin:0' }, 'No prize set. Add one below when you send a box.'),
      fam.meet ? el('p', { class: 'muted', style: 'margin:6px 0 0' }, '✈️ Meeting day: ' + fam.meet) : null,
      el('div', { class: 'row', style: 'margin-top:12px' },
        el('button', { class: 'btn ghost small', onclick: async () => {
          if (!confirm('Prize given? This puts out all the pahan (back to 0) and clears the prize.')) return;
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
        return el('div', { class: 'feedrow' }, el('div', { class: 'who-mini' }, SLOT_NAME(r.slot)), el('div', {}, main, reacts));
      });
      return el('div', { class: 'feedbox' },
        el('div', { class: 'feedhead' }, el('strong', {}, Folk.icon('pettiya'), ' ' + PP.prettyDate(b.d)), status),
        el('p', { class: 'muted', style: 'margin:6px 0 0;font-size:14px' }, (b.m || '').slice(0, 90) + ((b.m || '').length > 90 ? '…' : '')),
        rows.length ? rows : el('p', { class: 'muted', style: 'margin:8px 0 0' }, b.openedAt ? 'Nothing sent yet…' : 'Waiting for the kids 🙂'),
        el('div', { class: 'row', style: 'margin-top:10px' },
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

  Folk.applyTheme();
  document.getElementById('heroBox').innerHTML = Folk.SVG.pettiya();
  if (CLOUD) {
    const sub = document.querySelector('.hero p');
    if (sub) sub.textContent = "Make it and send it. It pops up on the kids' tab by itself.";
    Cloud.ensureLogin(app, {
      title: '🔓 Appachchi, please log in',
      hint: 'Use the Appachchi account you made in Supabase. You only need to do this once on this phone.',
      role: 'appachchi',
      wrongRole: "That's the kids' account. Please log in with Appachchi's account here."
    }).then(() => {
      app.append(starsPanel, feedPanel, kidsPanel(), msgPanel(), cardsPanel(), extrasPanel(), sendPanel(),
        el('div', { class: 'center' }, el('button', { class: 'linkbtn', onclick: async () => { await Cloud.logout(); location.reload(); } }, 'Log out')));
      feedPanel.append(el('p', {}, '⏳ Loading…'));
      loadFeed();
      Cloud.watch(['boxes', 'replies', 'family'], loadFeed);
    });
  } else {
    app.append(kidsPanel(), msgPanel(), cardsPanel(), extrasPanel(), sendPanel());
  }
  persist();
  PP.registerSW();
})();
