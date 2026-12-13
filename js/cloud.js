/* Appachchi's Box — Supabase data layer (used only when js/config.js is filled in) */
(function (g) {
  'use strict';
  /* ---------- the family space: which Supabase project this device talks to ----------
     js/config.js holds the default one. A family that set up its own project (setup.html) saves it
     on each device, or opens a join link (…#join=…) that saves it; that one is used instead. */
  const SPACE_KEY = 'pp.space';
  const URL_OK = u => /^https:\/\/[a-z0-9-]{6,40}\.supabase\.co\/?$/.test(u || '');
  function keyOk(k) {
    k = k || '';
    if (/secret|service_role/i.test(k)) return false;   // never a secret key
    if (/^sb_publishable_[A-Za-z0-9_-]{10,}$/.test(k)) return true;
    if (/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(k)) {   // an older "anon" key: check its role
      try { return JSON.parse(atob(k.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'anon'; } catch (e) { return false; }
    }
    return false;
  }
  const b64 = { enc: o => btoa(JSON.stringify(o)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
    dec: s => JSON.parse(atob(s.replace(/-/g, '+').replace(/_/g, '/'))) };
  function readSpace() {
    try { const s = JSON.parse(localStorage.getItem(SPACE_KEY) || 'null'); return s && URL_OK(s.u) && keyOk(s.k) ? s : null; } catch (e) { return null; }
  }
  // a join link from Appachchi: save the family space on this device, then tidy the address bar
  try {
    const m = (location.hash || '').match(/^#join=([A-Za-z0-9_-]{20,1200})$/);
    if (m) {
      const s = b64.dec(m[1]);
      if (s && URL_OK(s.u) && keyOk(s.k)) {
        const old = readSpace();
        if (!old || old.u !== s.u) localStorage.setItem(SPACE_KEY, JSON.stringify({ u: s.u.replace(/\/$/, ''), k: s.k }));
        g.PP_JOINED = true;
      }
      history.replaceState(null, '', location.pathname + location.search);
    }
  } catch (e) { /* a broken link: ignore it */ }
  // a pasted join link (an app added to the Home Screen keeps its own storage, so it may need the link again)
  function joinFromText(text) {
    const m = (text || '').match(/#join=([A-Za-z0-9_-]{20,1200})/);
    if (!m) return false;
    try {
      const s = b64.dec(m[1]);
      if (!(s && URL_OK(s.u) && keyOk(s.k))) return false;
      localStorage.setItem(SPACE_KEY, JSON.stringify({ u: s.u.replace(/\/$/, ''), k: s.k }));
      return true;
    } catch (e) { return false; }
  }
  const own = readSpace();
  const cfg = own ? { supabaseUrl: own.u, supabaseAnonKey: own.k } : (g.PP_CONFIG || {});
  const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  const libLoaded = !!(g.supabase && typeof g.supabase.createClient === 'function');
  const enabled = configured && libLoaded;
  const BUCKET = 'pettiya';
  const ref = configured ? (cfg.supabaseUrl.match(/^https:\/\/([a-z0-9-]+)\./) || [])[1] || '' : '';
  let sb = null;
  if (enabled) {
    sb = g.supabase.createClient(cfg.supabaseUrl.trim(), cfg.supabaseAnonKey.trim(), {
      // each family space keeps its own log-in, so switching spaces never mixes them up
      auth: { persistSession: true, autoRefreshToken: true, storageKey: own ? 'pp.auth.' + ref : 'pp.auth' }
    });
  }

  function must(res) { if (res.error) throw res.error; return res.data; }

  function rowToBox(r) {
    const b = PP.validateBox(r.data);
    b.row = r.id;
    b.openedAt = r.opened_at;
    b.finishedAt = r.finished_at;
    b.earned = r.earned || 0;
    b.createdAt = r.created_at;
    return b;
  }

  /* photos from phones are big: shrink to ~1600px JPEG before upload */
  async function shrink(blob) {
    if (!blob || !/^image\/(jpeg|png|webp|heic|heif)/.test(blob.type || '') || blob.size < 400 * 1024) return blob;
    try {
      const bmp = await createImageBitmap(blob);
      const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas');
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      const out = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.82));
      return out && out.size < blob.size ? out : blob;
    } catch (e) { return blob; }
  }
  function extFor(type, fallback) {
    type = type || '';
    if (type.includes('png')) return 'png';
    if (type.includes('jpeg') || type.includes('jpg')) return 'jpg';
    if (type.includes('webp')) return 'webp';
    if (type.includes('heic')) return 'heic';
    if (type.includes('mp4') && type.startsWith('audio')) return 'm4a';
    if (type.includes('mp4')) return 'mp4';
    if (type.includes('quicktime')) return 'mov';
    if (type.includes('webm')) return 'webm';
    if (type.includes('ogg')) return 'ogg';
    if (type.includes('mpeg')) return 'mp3';
    return fallback || 'bin';
  }

  const Cloud = {
    configured, enabled, libLoaded,

    /* the family space */
    space: { ref, own: !!own },
    spaceOk: (u, k) => URL_OK((u || '').trim()) && keyOk((k || '').trim()),
    keyOk, urlOk: URL_OK,
    saveSpace(u, k) { localStorage.setItem(SPACE_KEY, JSON.stringify({ u: u.trim().replace(/\/$/, ''), k: k.trim() })); },
    clearSpace() { localStorage.removeItem(SPACE_KEY); },
    // the link (and QR code) that sets up the kids' tablet for this family space
    joinLink(page) {
      const base = location.href.replace(/[#?].*$/, '').replace(/[^/]*$/, '');
      return base + (page || '') + '#join=' + b64.enc({ u: cfg.supabaseUrl.trim().replace(/\/$/, ''), k: cfg.supabaseAnonKey.trim() });
    },

    async session() { return must(await sb.auth.getSession()).session; },
    async login(email, password) { must(await sb.auth.signInWithPassword({ email: email.trim(), password })); },
    async logout() { await sb.auth.signOut(); },
    async role() { return must(await sb.rpc('my_role')); },
    async isOwner() { return must(await sb.rpc('my_owner')); },
    async elderList() { return must(await sb.rpc('family_elder_list')); },
    async inviteElder(email) { must(await sb.rpc('invite_elder', { p_email: email.trim() })); },
    async removeElder(email) { must(await sb.rpc('remove_elder', { p_email: email.trim() })); },

    async family() { return must(await sb.from('family').select('*').eq('id', 1).single()); },
    async setFamily(patch) { must(await sb.from('family').update(Object.assign({ updated_at: new Date().toISOString() }, patch)).eq('id', 1)); },

    async latestOpenBox() {
      const rows = must(await sb.from('boxes').select('*').is('finished_at', null).order('created_at', { ascending: false }).limit(1));
      return rows[0] ? rowToBox(rows[0]) : null;
    },
    async recentBoxes(limit, onlyFinished) {
      let q = sb.from('boxes').select('*').order('created_at', { ascending: false }).limit(limit || 30);
      if (onlyFinished) q = q.not('finished_at', 'is', null);
      return must(await q).map(rowToBox);
    },
    async researchRows() {
      const boxes = must(await sb.from('boxes').select('id,created_at,data').order('created_at', { ascending: true }));
      if (!boxes.length) return { boxes: [], replies: [] };
      const replies = must(await sb.from('replies').select('box_id,slot,kind,created_at').in('box_id', boxes.map(b => b.id)).order('created_at', { ascending: true }));
      return { boxes, replies };
    },
    async sendBox(box) { return rowToBox(must(await sb.from('boxes').insert({ data: box }).select().single())); },
    async openBox(row) { must(await sb.rpc('open_box', { p_box: row })); },
    async finishBox(row, earned) { return must(await sb.rpc('finish_box', { p_box: row, p_earned: earned })); },
    async deleteBox(row) {
      const reps = must(await sb.from('replies').select('file_path').eq('box_id', row));
      const paths = reps.map(r => r.file_path).filter(Boolean);
      if (paths.length) await sb.storage.from(BUCKET).remove(paths);
      must(await sb.from('boxes').delete().eq('id', row));
    },

    /* r = { kind, blob?, text? } from the kids' screen */
    async saveReply(row, slot, r) {
      let path = null;
      if (r.blob) {
        const blob = r.kind === 'photo' ? await shrink(r.blob) : r.blob;
        const type = blob.type || (r.kind === 'voice' ? 'audio/webm' : r.kind === 'video' ? 'video/mp4' : 'image/png');
        path = row + '/' + slot + '-' + r.kind + '-' + Date.now() + '.' + extFor(type, r.ext);
        must(await sb.storage.from(BUCKET).upload(path, blob, { contentType: type, upsert: false }));
      }
      must(await sb.from('replies').insert({ box_id: row, slot, kind: r.kind, body: r.text || null, file_path: path }));
    },
    async replies(rows) {
      if (!rows.length) return [];
      return must(await sb.from('replies').select('*').in('box_id', rows).order('created_at', { ascending: true }));
    },
    async react(id, emoji) { must(await sb.from('replies').update({ reaction: emoji }).eq('id', id)); },
    async fileUrls(paths) {
      paths = [...new Set(paths.filter(Boolean))];
      if (!paths.length) return {};
      const data = must(await sb.storage.from(BUCKET).createSignedUrls(paths, 60 * 60 * 6));
      const out = {};
      data.forEach(d => { if (d.signedUrl) out[d.path] = d.signedUrl; });
      return out;
    },

    /* live updates; cb runs (debounced) when any of the tables change */
    watch(tables, cb) {
      let t = null;
      const fire = () => { clearTimeout(t); t = setTimeout(cb, 400); };
      const ch = sb.channel('pp-' + Math.random().toString(36).slice(2));
      tables.forEach(table => ch.on('postgres_changes', { event: '*', schema: 'public', table }, fire));
      ch.subscribe();
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') fire(); });
      return ch;
    },

    /* one log-in card for everyone: pick who you are, log in, and the app goes to the right page for that account.
       opts: { role: this page's role, here: this page's file, title, hint } */
    loginScreen(mount, opts) {
      const { el, toast } = PP;
      const WHO = {
        kids: { label: "🧒 Kids' tablet", email: PP.t('kidsLogin'), hint: "Type the kids' e-mail and password once. The tablet stays logged in." },
        appachchi: { label: '👴 Appachchi', email: PP.t('appachchiLogin'), hint: 'Use the Appachchi e-mail and password. You only need to do this once on this phone.' }
      };
      return new Promise(resolve => {
        let who = opts.role || 'kids';
        const email = el('input', { type: 'email', autocomplete: 'username', placeholder: PP.t('appachchiLogin'), 'aria-label': PP.t('appachchiLogin') });
        const pw = el('input', { type: 'password', autocomplete: 'current-password', placeholder: PP.t('password'), 'aria-label': PP.t('password') });
        const btn = el('button', { class: 'btn wide', type: 'submit' }, '🔓 Log in');
        const hint = el('p', { class: 'muted', style: 'margin:0' });
        const pick = el('div', { class: 'row whopick', role: 'radiogroup', 'aria-label': 'Who is logging in?' });
        const paint = () => {
          hint.textContent = WHO[who].hint;
          email.placeholder = WHO[who].email;
          email.setAttribute('aria-label', WHO[who].email);
          pick.querySelectorAll('button').forEach(b => { const on = b.dataset.v === who; b.classList.toggle('sel', on); b.setAttribute('aria-checked', on); });
        };
        Object.entries(WHO).forEach(([v, w]) => pick.append(el('button', { type: 'button', class: 'btn small ghost', role: 'radio', 'data-v': v, onclick: () => { who = v; paint(); email.focus(); } }, w.label)));
        paint();
        const form = el('form', { class: 'panel stack login' },
          el('h2', {}, '🔓 ' + PP.t('login')),
          el('p', { style: 'margin:0;font-weight:700' }, 'Who is logging in?'), pick,
          hint,
          email, pw, btn,
          el('p', { class: 'muted center', style: 'margin:6px 0 0;font-size:15px' },
            own ? ['🏠 Family space: ' + ref.slice(0, 6) + '… · ', el('a', { href: 'setup.html' }, 'change')]
              : ['New family? ', el('a', { href: 'setup.html' }, 'Set up your own family space'), ' (about 15 minutes, free)']),
          joinBox());
        function joinBox() {
          const inp = el('input', { type: 'text', placeholder: 'Paste the link here', 'aria-label': 'Family link', autocomplete: 'off' });
          return el('details', { class: 'muted', style: 'font-size:15px' }, el('summary', { style: 'cursor:pointer' }, 'Got a family link from Appachchi? Paste it here'),
            el('div', { class: 'paste', style: 'margin-top:8px' }, inp, el('button', { class: 'btn teal small', type: 'button', onclick: () => {
              if (joinFromText(inp.value)) { toast('Joined your family space! 🎉'); setTimeout(() => location.reload(), 600); }
              else toast("That doesn't look like a family link 😕");
            } }, 'Join')));
        }
        form.addEventListener('submit', async e => {
          e.preventDefault();
          btn.disabled = true; btn.textContent = '⏳ ...';
          try {
            await Cloud.login(email.value, pw.value);
            const role = await Cloud.role();
            if (!role) { await Cloud.logout(); throw new Error('This account is not in the family list yet (see the setup guide).'); }
            if (Cloud.goToPageFor(role, opts)) return;     // the other page is the right one for this account
            mount.replaceChildren();
            resolve(role);
          } catch (err) {
            toast(/Invalid login/i.test(err.message) ? 'Wrong e-mail or password 😕' : err.message);
            btn.disabled = false; btn.textContent = '🔓 Log in';
          }
        });
        mount.replaceChildren(form);
      });
    },

    /* Appachchi's account belongs on appachchi.html and the kids' account on index.html.
       This also lets the installed app (which always opens the kids' page) reach Appachchi's page. */
    goToPageFor(role, opts) {
      if (!opts.role || role === opts.role) return false;
      const page = { appachchi: 'appachchi.html', kids: './' }[role];
      if (!page) return false;
      location.replace(new URL(page, location.href).href);
      return true;
    },

    /* make sure we are logged in with the right role (shows the log-in card if needed) */
    async ensureLogin(mount, opts) {
      try {
        const s = await Cloud.session();
        if (s) {
          const role = await Cloud.role();
          if (role && (!opts.role || role === opts.role)) return role;
          if (role && Cloud.goToPageFor(role, opts)) return new Promise(() => {});   // on our way to the other page
          await Cloud.logout();
        }
      } catch (e) { /* fall through to the form */ }
      return Cloud.loginScreen(mount, opts);
    }
  };

  g.Cloud = Cloud;
})(window);
