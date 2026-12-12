/* Appachchi's Box — Supabase data layer (used only when js/config.js is filled in) */
(function (g) {
  'use strict';
  const cfg = g.PP_CONFIG || {};
  const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  const libLoaded = !!(g.supabase && typeof g.supabase.createClient === 'function');
  const enabled = configured && libLoaded;
  const BUCKET = 'pettiya';
  let sb = null;
  if (enabled) {
    sb = g.supabase.createClient(cfg.supabaseUrl.trim(), cfg.supabaseAnonKey.trim(), {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pp.auth' }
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

    async session() { return must(await sb.auth.getSession()).session; },
    async login(email, password) { must(await sb.auth.signInWithPassword({ email: email.trim(), password })); },
    async logout() { await sb.auth.signOut(); },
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

    /* a simple log-in card; resolves once logged in with the expected role */
    loginScreen(mount, opts) {
      const { el, toast } = PP;
      return new Promise(resolve => {
        const email = el('input', { type: 'email', autocomplete: 'username', placeholder: 'E-mail', 'aria-label': 'E-mail' });
        const pw = el('input', { type: 'password', autocomplete: 'current-password', placeholder: 'Password', 'aria-label': 'Password' });
        const btn = el('button', { class: 'btn wide', type: 'submit' }, '🔓 Log in');
        const form = el('form', { class: 'panel stack login' },
          el('h2', {}, opts.title),
          el('p', { class: 'muted', style: 'margin:0' }, opts.hint),
          email, pw, btn);
        form.addEventListener('submit', async e => {
          e.preventDefault();
          btn.disabled = true; btn.textContent = '⏳ ...';
          try {
            await Cloud.login(email.value, pw.value);
            const role = await Cloud.role();
            if (!role) { await Cloud.logout(); throw new Error('This account is not in the family list yet (see the setup guide).'); }
            if (opts.role && role !== opts.role) { await Cloud.logout(); throw new Error(opts.wrongRole); }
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

    /* make sure we are logged in with the right role (shows the log-in card if needed) */
    async ensureLogin(mount, opts) {
      try {
        const s = await Cloud.session();
        if (s) {
          const role = await Cloud.role();
          if (role && (!opts.role || role === opts.role)) return role;
          await Cloud.logout();
        }
      } catch (e) { /* fall through to the form */ }
      return Cloud.loginScreen(mount, opts);
    }
  };

  g.Cloud = Cloud;
})(window);
