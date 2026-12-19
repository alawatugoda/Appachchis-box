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
  /* The family media key. Photos, drawings, voice and video are locked with it on the device before upload,
     so Supabase (or anyone who gets a storage link) only ever holds unreadable bytes. The key lives only on the
     family's own devices: it is made on Appachchi's phone and travels to the tablet inside the join link's
     #part, which browsers never send to a server. It is never uploaded. Losing every device that has it means
     the locked media can't be opened again (the family chose this, for the strongest privacy). */
  const MK_KEY = 'pp.mediakey', MK_AT = 'pp.mediakey.at';
  const mkOk = m => typeof m === 'string' && /^[A-Za-z0-9_-]{43}$/.test(m);
  function saveMediaKey(m) {
    if (!mkOk(m) || localStorage.getItem(MK_KEY) === m) return;
    localStorage.setItem(MK_KEY, m); localStorage.setItem(MK_AT, String(Date.now()));
  }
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
        if (s.m) saveMediaKey(s.m);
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
      if (s.m) saveMediaKey(s.m);
      return true;
    } catch (e) { return false; }
  }
  const own = readSpace();
  const cfg = own ? { supabaseUrl: own.u, supabaseAnonKey: own.k } : (g.PP_CONFIG || {});
  const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  const libLoaded = !!(g.supabase && typeof g.supabase.createClient === 'function');
  const enabled = configured && libLoaded;
  const BUCKET = 'pettiya';
  const URLS_KEY = 'pp.fileurls';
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
  const MAGIC = 'PPE1';   // file = "PPE1" + 12-byte IV + AES-256-GCM ciphertext (with its tag)
  const shown = new Map();   // path → blob: link already unlocked in this page
  let keyMemo = null;
  function mediaKey() {
    const m = localStorage.getItem(MK_KEY);
    if (!mkOk(m) || !(g.crypto && crypto.subtle)) return Promise.resolve(null);
    if (!keyMemo || keyMemo.m !== m) {
      const raw = Uint8Array.from(atob(m.replace(/-/g, '+').replace(/_/g, '/') + '='), c => c.charCodeAt(0));
      keyMemo = { m, p: crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']).catch(() => null) };
    }
    return keyMemo.p;
  }
  async function lock(blob, key) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, await blob.arrayBuffer());
    return new Blob([new TextEncoder().encode(MAGIC), iv, ct], { type: blob.type });
  }
  function typeOf(path, kind) {
    const ext = path.replace(/\.e1$/, '').split('.').pop().toLowerCase();
    const av = kind === 'voice' ? 'audio' : 'video';
    return { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', heic: 'image/heic', m4a: 'audio/mp4',
      mp4: av + '/mp4', webm: av + '/webm', mov: 'video/quicktime', ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav' }[ext] || 'application/octet-stream';
  }

  // the key's fingerprint: SHA-256 over a label and the key, first 32 hex digits. Safe to store: it can't give the key back.
  async function fingerprint(m) {
    m = m || localStorage.getItem(MK_KEY);
    if (!mkOk(m)) return null;
    const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('pettiya-media-key-v1:' + m));
    return [...new Uint8Array(d)].slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('');
  }
  async function claimKey(fp) {
    const rows = must(await sb.from('family').update({ key_id: fp, updated_at: new Date().toISOString() }).eq('id', 1).is('key_id', null).select('id'));
    return rows.length > 0;
  }
  // the tablet locks only with the family's own key; a stale key would make media Appachchi can't open
  let famKeyMemo = null;
  async function keyForUpload() {
    const key = await mediaKey();
    if (!key) return null;
    if (!famKeyMemo) famKeyMemo = Cloud.family().then(f => (f && f.key_id) || null).catch(() => null);
    const want = await famKeyMemo;
    if (want && want !== await fingerprint()) return null;
    return key;
  }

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
      const o = { u: cfg.supabaseUrl.trim().replace(/\/$/, ''), k: cfg.supabaseAnonKey.trim() };
      const m = localStorage.getItem(MK_KEY);
      if (mkOk(m)) o.m = m;   // the family media key rides along in the #part, never sent to any server
      return base + (page || '') + '#join=' + b64.enc(o);
    },
    joinText: text => joinFromText(text),

    /* the family media key: 'ok' when this device has it, else 'missing' */
    keyState: () => mkOk(localStorage.getItem(MK_KEY)) && !!(g.crypto && crypto.subtle) ? 'ok' : 'missing',
    keySince: () => +localStorage.getItem(MK_AT) || 0,
    /* Appachchi's phone makes the key the first time. The family row keeps only the key's fingerprint
       (a hash that can't be turned back into the key), so a second phone sees that a key already exists
       and asks for it, instead of making a different one. Returns 'ok', 'missing' or 'other' (this phone
       has a key, but not the family's). */
    async ensureMediaKey() {
      if (!(g.crypto && crypto.subtle)) return 'missing';
      let fam = null;
      try { fam = await Cloud.family(); } catch (e) { fam = null; }
      const hasCol = !!fam && 'key_id' in fam;   // false until the key_id SQL line has been run
      if (Cloud.keyState() === 'ok') {
        if (!hasCol) return 'ok';
        const fp = await fingerprint();
        if (!fam.key_id) { try { await claimKey(fp); } catch (e) { /* try again next time */ } return 'ok'; }
        return fam.key_id === fp ? 'ok' : 'other';
      }
      if (hasCol && fam.key_id) return 'missing';
      let locked = [];
      try { locked = must(await sb.from('replies').select('id').like('file_path', '%.e1').limit(1)); } catch (e) { return 'missing'; }
      if (locked.length) return 'missing';
      const raw = crypto.getRandomValues(new Uint8Array(32));
      const m = btoa(String.fromCharCode(...raw)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      if (!hasCol) { saveMediaKey(m); return Cloud.keyState(); }
      // claim the family's key slot only if it is still empty (two phones at once: the first one wins)
      const fp = await fingerprint(m);
      const won = await claimKey(fp).catch(() => false);
      if (!won) return 'missing';
      saveMediaKey(m);
      return Cloud.keyState();
    },
    // forget this phone's key and use the family's (from a key link); for the 'other' case
    async useFamilyKey(text) {
      const before = localStorage.getItem(MK_KEY);
      localStorage.removeItem(MK_KEY);
      if (joinFromText(text) && Cloud.keyState() === 'ok') {
        try { const fam = await Cloud.family(); if (fam.key_id && fam.key_id !== await fingerprint()) throw new Error('wrong'); } catch (e) { if (e.message === 'wrong') { if (before) localStorage.setItem(MK_KEY, before); return false; } }
        shown.clear();
        return true;
      }
      if (before) localStorage.setItem(MK_KEY, before);
      return false;
    },
    locked: path => /\.e1$/.test(path || ''),
    /* a locked file → a local blob: link to show it. Plain (older) files just keep their signed link.
       The locked bytes are kept in the 'pp-media' cache, so each file still downloads only once. */
    async media(path, url, kind) {
      if (!Cloud.locked(path)) return url;
      if (shown.has(path)) return shown.get(path);
      const key = await mediaKey();
      if (!key) throw new Error('nokey');
      let res = null, cache = null;
      const ck = /^https?:/.test(url) ? new URL(url).origin + new URL(url).pathname : null;
      try { if (ck && g.caches) { cache = await caches.open('pp-media'); res = await cache.match(ck); } } catch (e) { cache = null; }
      if (!res) {
        res = await fetch(url, { mode: 'cors', credentials: 'omit' });
        if (!res.ok) throw new Error('fetch ' + res.status);
        if (cache && ck) { try { await cache.put(ck, res.clone()); } catch (e) { /* cache full: fine */ } }
      }
      const buf = new Uint8Array(await res.arrayBuffer());
      if (String.fromCharCode(...buf.slice(0, 4)) !== MAGIC) throw new Error('badfile');
      let plain;
      try { plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(4, 16) }, key, buf.slice(16)); }
      catch (e) { throw new Error('badkey'); }
      const u = URL.createObjectURL(new Blob([plain], { type: typeOf(path, kind) }));
      shown.set(path, u);
      return u;
    },

    async session() { return must(await sb.auth.getSession()).session; },
    async login(email, password) { must(await sb.auth.signInWithPassword({ email: email.trim(), password })); },
    async logout() {
      await sb.auth.signOut();
      // a shared phone shouldn't keep the kids' photos after logging out
      try { localStorage.removeItem(URLS_KEY); } catch (e) { /* fine */ }
      try { if (window.caches) await caches.delete('pp-media'); } catch (e) { /* fine */ }
    },
    async role() { return must(await sb.rpc('my_role')); },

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
    async sendBox(box) { return rowToBox(must(await sb.from('boxes').insert({ data: box }).select().single())); },
    async openBox(row) { must(await sb.rpc('open_box', { p_box: row })); },
    async finishBox(row, earned) { return must(await sb.rpc('finish_box', { p_box: row, p_earned: earned })); },
    // a card's lamps, saved the moment it is done; returns the new family total, or null if the
    // database doesn't have card_lamps yet (then the lamps are saved at the end of the box, as before)
    async cardLamps(row, slot, gain) {
      const { data, error } = await sb.rpc('card_lamps', { p_box: row, p_slot: slot, p_gain: gain });
      if (error) {
        if (/card_lamps|PGRST202|42883|function/i.test((error.code || '') + ' ' + (error.message || ''))) return null;
        throw error;
      }
      return data;
    },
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
        let body = blob;
        const key = await keyForUpload();
        if (key) { body = await lock(blob, key); path += '.e1'; }   // locked on this tablet before it leaves
        must(await sb.storage.from(BUCKET).upload(path, body, { contentType: type, upsert: false }));
      }
      must(await sb.from('replies').insert({ box_id: row, slot, kind: r.kind, body: r.text || null, file_path: path }));
    },
    async replies(rows) {
      if (!rows.length) return [];
      return must(await sb.from('replies').select('*').in('box_id', rows).order('created_at', { ascending: true }));
    },
    async react(id, emoji) { must(await sb.from('replies').update({ reaction: emoji }).eq('id', id)); },
    /* Signed links to the kids' photos, voice and video. A link stays good for 6 hours, so we keep it and use
       the same one again: the same link means the phone (and sw.js) can show the photo from what it already
       downloaded, instead of fetching it again every time the feed refreshes. Saves Appachchi's data. */
    async fileUrls(paths) {
      paths = [...new Set(paths.filter(Boolean))];
      if (!paths.length) return {};
      const LIFE = 60 * 60 * 6, now = Date.now();
      let kept = {};
      try { kept = JSON.parse(localStorage.getItem(URLS_KEY) || '{}'); } catch (e) { kept = {}; }
      const out = {}, need = [];
      paths.forEach(p => { const k = kept[p]; if (k && k[1] - now > 30 * 60 * 1000) out[p] = k[0]; else need.push(p); });
      if (need.length) {
        const data = must(await sb.storage.from(BUCKET).createSignedUrls(need, LIFE));
        data.forEach(d => { if (d.signedUrl) { out[d.path] = d.signedUrl; kept[d.path] = [d.signedUrl, now + LIFE * 1000]; } });
      }
      // forget links that ran out, so the list doesn't grow forever
      Object.keys(kept).forEach(p => { if (kept[p][1] < now) delete kept[p]; });
      try { localStorage.setItem(URLS_KEY, JSON.stringify(kept)); } catch (e) { /* storage full or off: fine */ }
      return out;
    },

    /* how big each file is (bytes), so Appachchi sees "4 MB" before he plays a video */
    async fileSizes(paths) {
      const out = {}, folders = [...new Set(paths.filter(Boolean).map(p => p.split('/')[0]))];
      await Promise.all(folders.map(async f => {
        try {
          const { data } = await sb.storage.from(BUCKET).list(f, { limit: 200 });
          (data || []).forEach(it => { if (it.metadata && it.metadata.size) out[f + '/' + it.name] = it.metadata.size; });
        } catch (e) { /* no size: the button just doesn't show it */ }
      }));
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

    /* the log-in card. On the kids' page you pick who you are (the installed app always opens the kids' page, so this is
       how Appachchi gets to his page); Appachchi's page takes only Appachchi's account. An account that is not the one
       picked is not let in: we log it straight out again and say so.
       opts: { role: this page's role, here: this page's file, title, hint } */
    loginScreen(mount, opts) {
      const { el, toast } = PP;
      const WHO = {
        kids: { label: t('l.kids'), hint: t('l.kids.hint') },
        appachchi: { label: '👴 ' + t('appachchi'), hint: t('l.dad.hint') }
      };
      return new Promise(resolve => {
        let who = opts.role || 'kids';
        const email = el('input', { type: 'email', autocomplete: 'username', placeholder: t('l.email'), 'aria-label': t('l.email') });
        const pw = el('input', { type: 'password', autocomplete: 'current-password', placeholder: t('l.password'), 'aria-label': t('l.password') });
        const btn = el('button', { class: 'btn wide', type: 'submit' }, t('l.login'));
        const hint = el('p', { class: 'muted', style: 'margin:0' });
        const pick = el('div', { class: 'row whopick', role: 'radiogroup', 'aria-label': t('l.who') });
        const paint = () => {
          hint.textContent = WHO[who].hint;
          pick.querySelectorAll('button').forEach(b => { const on = b.dataset.v === who; b.classList.toggle('sel', on); b.setAttribute('aria-checked', on); });
        };
        const fixed = opts.role === 'appachchi';   // Appachchi's page: no choice, only his account
        if (!fixed) Object.entries(WHO).forEach(([v, w]) => pick.append(el('button', { type: 'button', class: 'btn small ghost', role: 'radio', 'data-v': v, onclick: () => { who = v; paint(); email.focus(); } }, w.label)));
        paint();
        const form = el('form', { class: 'panel stack login' },
          el('h2', {}, t('l.title')),
          fixed ? null : el('p', { style: 'margin:0;font-weight:700' }, t('l.who')), fixed ? null : pick,
          hint,
          email, pw, btn,
          el('p', { class: 'muted center', style: 'margin:6px 0 0;font-size:15px' },
            own ? [] : [t('l.newfamily') + ' ', el('a', { href: 'setup.html' }, t('l.setup')), ' ' + t('l.setup.time')]),
          el('div', { class: 'center' }, I18N.picker()),
          joinBox());
        function joinBox() {
          const inp = el('input', { type: 'text', placeholder: t('l.join.ph'), 'aria-label': t('l.join.aria'), autocomplete: 'off' });
          return el('details', { class: 'muted', style: 'font-size:15px' }, el('summary', { style: 'cursor:pointer' }, t('l.join.label')),
            el('div', { class: 'paste', style: 'margin-top:8px' }, inp, el('button', { class: 'btn teal small', type: 'button', onclick: () => {
              if (joinFromText(inp.value)) { toast(t('l.joined')); setTimeout(() => location.reload(), 600); }
              else toast(t('l.join.bad'));
            } }, t('l.join'))));
        }
        form.addEventListener('submit', async e => {
          e.preventDefault();
          btn.disabled = true; btn.textContent = '⏳ ...';
          try {
            await Cloud.login(email.value, pw.value);
            const role = await Cloud.role();
            if (!role) { await Cloud.logout(); throw new Error(t('l.notmember')); }
            if (role !== who) {   // the right password, but not the person picked (or the kids' account on Appachchi's page)
              await Cloud.logout();
              throw new Error(fixed ? t('l.notdad') : t('l.notwho'));
            }
            if (Cloud.goToPageFor(role, opts)) return;     // Appachchi picked on the kids' page: off to his page
            mount.replaceChildren();
            resolve(role);
          } catch (err) {
            toast(/Invalid login/i.test(err.message) ? t('l.wrong') : err.message);
            btn.disabled = false; btn.textContent = t('l.login');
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
          // the kids are logged in on this device and someone opens Appachchi's page: ask for Appachchi's log-in
          // (without logging the kids out; they stay logged in unless Appachchi logs in here)
          if (role && opts.role === 'appachchi') return Cloud.loginScreen(mount, opts);
          if (role && Cloud.goToPageFor(role, opts)) return new Promise(() => {});   // Appachchi's account on the kids' page: his page
          await Cloud.logout();
        }
      } catch (e) { /* fall through to the form */ }
      return Cloud.loginScreen(mount, opts);
    }
  };

  g.Cloud = Cloud;
})(window);
