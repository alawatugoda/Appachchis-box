/* Appachchi's Box — a family sets up its own space (its own free Supabase project), step by step,
   without help: two log-ins, one SQL script, then this phone and the kids' tablet are connected. */
(function () {
  'use strict';
  const { el, toast } = PP;
  const app = document.getElementById('app');
  Folk.applyTheme();
  document.getElementById('heroBox').innerHTML = Folk.SVG.pettiya();

  const EMAIL = /^[^\s@'"\\]+@[^\s@'"\\]+\.[^\s@'"\\]+$/;
  const step = (n, title, ...body) => el('div', { class: 'panel stack' }, el('h2', { style: 'margin:0' }, n + '. ' + title), ...body);
  const p = (...t) => el('p', { style: 'margin:0' }, ...t);
  const tip = t => el('p', { class: 'muted', style: 'margin:0;font-size:15px' }, t);
  const b = t => el('strong', {}, t);

  // a sentence with bold parts, in this device's language: 'Go to {0}, sign up…' with {0} drawn in bold
  const pb = (key, ...bold) => p(...t(key).split(/\{(\d)\}/).map((part, i) => (i % 2 ? b(bold[+part]) : part)));

  // already set up on this device?
  if (Cloud.space.own) {
    app.append(el('div', { class: 'panel stack' },
      el('h2', { style: 'margin:0' }, t('s.done.title')),
      pb('s.done.uses', Cloud.space.ref.slice(0, 6) + '…'),
      el('div', { class: 'row' },
        el('a', { class: 'btn teal small', href: 'appachchi.html' }, t('s.open.dad')),
        el('a', { class: 'btn ghost small', href: 'index.html' }, t('s.open.kids')),
        el('button', { class: 'btn ghost small', onclick: () => {
          if (!window.confirm(t('s.forget.ask'))) return;
          Cloud.clearSpace(); location.reload();
        } }, t('s.other')))));
  }

  // 1. a Supabase project
  app.append(step(1, t('s.1.title'),
    pb('s.1.text', 'supabase.com', 'New project'),
    tip(t('s.1.tip'))));

  // 2. two log-ins
  const dadEmail = el('input', { type: 'email', placeholder: t('s.dademail'), 'aria-label': t('s.dademail'), autocomplete: 'off' });
  const kidsEmail = el('input', { type: 'email', placeholder: t('s.kidsemail'), 'aria-label': t('s.kidsemail'), autocomplete: 'off' });
  app.append(step(2, t('s.2.title'),
    pb('s.2.text', 'Authentication → Users → Add user → Create new user', 'Auto Confirm User'),
    tip(t('s.2.tip')),
    el('label', { class: 'lbl' }, t('s.2.label')), dadEmail, kidsEmail));

  // 3. the SQL script, with the two e-mails filled in
  const copyBtn = el('button', { class: 'btn teal', disabled: true }, t('s.3.copy'));
  let sql = null;
  fetch('supabase/setup.sql').then(r => r.ok ? r.text() : Promise.reject()).then(t => { sql = t; check(); })
    .catch(() => toast(t('s.3.loadfail')));
  function check() {
    copyBtn.disabled = !(sql && EMAIL.test(dadEmail.value.trim()) && EMAIL.test(kidsEmail.value.trim()) && dadEmail.value.trim().toLowerCase() !== kidsEmail.value.trim().toLowerCase());
  }
  [dadEmail, kidsEmail].forEach(i => i.addEventListener('input', check));
  copyBtn.addEventListener('click', async () => {
    const text = sql.replace("lower('appachchi@example.com')", "lower('" + dadEmail.value.trim() + "')")
      .replace("lower('kids@example.com')", "lower('" + kidsEmail.value.trim() + "')");
    try { await navigator.clipboard.writeText(text); toast(t('s.3.copied'), 'ola'); }
    catch (e) {
      const ta = el('textarea', { rows: 8, readonly: true, 'aria-label': t('s.3.script') }); ta.value = text;
      copyBtn.after(ta); ta.select(); toast(t('s.3.select'));
    }
  });
  app.append(step(3, t('s.3.title'),
    copyBtn,
    pb('s.3.text', 'SQL Editor → New query', 'Run'),
    tip(t('s.3.tip'))));

  // 4. connect this app
  const urlIn = el('input', { type: 'url', placeholder: 'https://xxxxxxxx.supabase.co', 'aria-label': t('s.url'), autocomplete: 'off' });
  const keyIn = el('input', { type: 'text', placeholder: 'sb_publishable_…', 'aria-label': t('s.key'), autocomplete: 'off', spellcheck: 'false' });
  const saveBtn = el('button', { class: 'btn wide' }, t('s.4.test'));
  saveBtn.addEventListener('click', async () => {
    const u = urlIn.value.trim().replace(/\/$/, ''), k = keyIn.value.trim();
    if (/secret|service_role/i.test(k)) { toast(t('s.4.secret')); return; }
    if (!Cloud.urlOk(u)) { toast(t('s.4.badurl')); return; }
    if (!Cloud.keyOk(k)) { toast(t('s.4.badkey')); return; }
    saveBtn.disabled = true; saveBtn.textContent = t('s.4.testing');
    try {
      const r = await fetch(u + '/auth/v1/settings', { headers: { apikey: k } });
      if (!r.ok) throw new Error();
      Cloud.saveSpace(u, k);
      toast(t('s.4.ok'), 'araliya');
      setTimeout(() => location.reload(), 700);
    } catch (e) {
      toast(t('s.4.fail'));
      saveBtn.disabled = false; saveBtn.textContent = t('s.4.test');
    }
  });
  app.append(step(4, t('s.4.title'),
    pb('s.4.text', 'Project Settings → API Keys', 'Connect', 'Project URL', 'publishable'),
    tip(t('s.4.tip')),
    urlIn, keyIn, saveBtn));

  // 5. the kids' tablet
  if (Cloud.space.own) {
    const link = Cloud.joinLink('index.html');
    app.append(step(5, t('s.5.title'),
      p(t('s.5.text')),
      el('div', { class: 'center' }, PP.qr(link, 220)),
      el('div', { class: 'row center' },
        el('button', { class: 'btn ghost small', onclick: async () => { try { await navigator.clipboard.writeText(link); toast(t('a.linkcopied'), 'ola'); } catch (e) { toast(link); } } }, t('a.copylink')),
        el('a', { class: 'btn ghost small', href: 'https://wa.me/?text=' + encodeURIComponent(t('s.5.wa') + ' ' + link), target: '_blank', rel: 'noopener' }, t('a.wa.send'))),
      tip(t('s.5.tip1')),
      tip(t('s.5.tip2')),
      el('div', { class: 'row center' },
        el('button', { class: 'btn ghost small', onclick: async () => { const l = Cloud.joinLink('appachchi.html'); try { await navigator.clipboard.writeText(l); toast(t('s.5.dadcopied'), 'ola'); } catch (e) { toast(l); } } }, t('s.5.dadlink'))),
      el('a', { class: 'btn teal wide', href: 'appachchi.html' }, t('s.5.next'))));
  }
  app.append(el('div', { class: 'center' }, I18N.picker()));
  PP.registerSW();
})();
