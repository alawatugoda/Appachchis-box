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

  // already set up on this device?
  if (Cloud.space.own) {
    app.append(el('div', { class: 'panel stack' },
      el('h2', { style: 'margin:0' }, '🏠 This device is set up'),
      p('It uses your family space ', b(Cloud.space.ref.slice(0, 6) + '…'), '.'),
      el('div', { class: 'row' },
        el('a', { class: 'btn teal small', href: 'appachchi.html' }, "Open Appachchi's page"),
        el('a', { class: 'btn ghost small', href: 'index.html' }, "Open the kids' page"),
        el('button', { class: 'btn ghost small', onclick: () => {
          if (!window.confirm('Forget this family space on this device? (Nothing is deleted in Supabase.)')) return;
          Cloud.clearSpace(); location.reload();
        } }, 'Use a different space'))));
  }

  // 1. a Supabase project
  app.append(step(1, 'Make a free Supabase project',
    p('Go to ', b('supabase.com'), ', sign up for free, and press ', b('New project'), '.'),
    tip('Any name is fine (for example "appachchis-box"). Pick the region closest to you, like Singapore or Sydney. It takes about 2 minutes to get ready.')));

  // 2. two log-ins
  const dadEmail = el('input', { type: 'email', placeholder: "Appachchi's e-mail", 'aria-label': "Appachchi's e-mail", autocomplete: 'off' });
  const kidsEmail = el('input', { type: 'email', placeholder: "The kids' e-mail", 'aria-label': "The kids' e-mail", autocomplete: 'off' });
  app.append(step(2, 'Make two log-ins',
    p('In Supabase open ', b('Authentication → Users → Add user → Create new user'), '. Make one for Appachchi and one for the kids, each with an e-mail and a password, and tick ', b('Auto Confirm User'), '.'),
    tip('The kids share one log-in, however many children you have. Keep both passwords safe.'),
    el('label', { class: 'lbl' }, 'Type the same two e-mails here:'), dadEmail, kidsEmail));

  // 3. the SQL script, with the two e-mails filled in
  const copyBtn = el('button', { class: 'btn teal', disabled: true }, '📋 Copy the setup script');
  let sql = null;
  fetch('supabase/setup.sql').then(r => r.ok ? r.text() : Promise.reject()).then(t => { sql = t; check(); })
    .catch(() => toast("Couldn't load the setup script 📶 Try again in a moment."));
  function check() {
    copyBtn.disabled = !(sql && EMAIL.test(dadEmail.value.trim()) && EMAIL.test(kidsEmail.value.trim()) && dadEmail.value.trim().toLowerCase() !== kidsEmail.value.trim().toLowerCase());
  }
  [dadEmail, kidsEmail].forEach(i => i.addEventListener('input', check));
  copyBtn.addEventListener('click', async () => {
    const text = sql.replace("lower('appachchi@example.com')", "lower('" + dadEmail.value.trim() + "')")
      .replace("lower('kids@example.com')", "lower('" + kidsEmail.value.trim() + "')");
    try { await navigator.clipboard.writeText(text); toast('Copied! Now paste it in Supabase.', 'ola'); }
    catch (e) {
      const ta = el('textarea', { rows: 8, readonly: true, 'aria-label': 'Setup script' }); ta.value = text;
      copyBtn.after(ta); ta.select(); toast('Select all of it and copy it.');
    }
  });
  app.append(step(3, 'Run the setup script',
    copyBtn,
    p('In Supabase open ', b('SQL Editor → New query'), ', paste it, and press ', b('Run'), '.'),
    tip('At the bottom you should see 2 rows: one "appachchi" and one "kids". If not, check the e-mails in step 2 and run it again.')));

  // 4. connect this app
  const urlIn = el('input', { type: 'url', placeholder: 'https://xxxxxxxx.supabase.co', 'aria-label': 'Project URL', autocomplete: 'off' });
  const keyIn = el('input', { type: 'text', placeholder: 'sb_publishable_…', 'aria-label': 'Publishable key', autocomplete: 'off', spellcheck: 'false' });
  const saveBtn = el('button', { class: 'btn wide' }, '🔌 Test and connect');
  saveBtn.addEventListener('click', async () => {
    const u = urlIn.value.trim().replace(/\/$/, ''), k = keyIn.value.trim();
    if (/secret|service_role/i.test(k)) { toast('That is the secret key! Please use the publishable key instead.'); return; }
    if (!Cloud.urlOk(u)) { toast('The Project URL should look like https://xxxxxxxx.supabase.co'); return; }
    if (!Cloud.keyOk(k)) { toast('The key should start with sb_publishable_'); return; }
    saveBtn.disabled = true; saveBtn.textContent = '⏳ Testing…';
    try {
      const r = await fetch(u + '/auth/v1/settings', { headers: { apikey: k } });
      if (!r.ok) throw new Error();
      Cloud.saveSpace(u, k);
      toast('Connected! 🎉', 'araliya');
      setTimeout(() => location.reload(), 700);
    } catch (e) {
      toast("Couldn't reach that project. Check the URL and key 😕");
      saveBtn.disabled = false; saveBtn.textContent = '🔌 Test and connect';
    }
  });
  app.append(step(4, 'Connect this phone',
    p('In Supabase open ', b('Project Settings → API Keys'), ' (or the ', b('Connect'), ' button). Copy the ', b('Project URL'), ' and the ', b('publishable'), ' key.'),
    tip('Never use the "secret" key. The publishable key is made to be shared: your log-ins and Supabase\'s rules keep your family\'s things private.'),
    urlIn, keyIn, saveBtn));

  // 5. the kids' tablet
  if (Cloud.space.own) {
    const link = Cloud.joinLink('index.html');
    app.append(step(5, "Set up the kids' tablet",
      p('Open the iPad camera and point it at this code, or send the link to the tablet:'),
      el('div', { class: 'center' }, PP.qr(link, 220)),
      el('div', { class: 'row center' },
        el('button', { class: 'btn ghost small', onclick: async () => { try { await navigator.clipboard.writeText(link); toast('Link copied', 'ola'); } catch (e) { toast(link); } } }, '📋 Copy link'),
        el('a', { class: 'btn ghost small', href: 'https://wa.me/?text=' + encodeURIComponent("Appachchi's Box for the kids: " + link), target: '_blank', rel: 'noopener' }, '💬 Send on WhatsApp')),
      tip("On the tablet, log in with the kids' e-mail. Then use Share → Add to Home Screen, so it opens like an app."),
      tip('An app on the Home Screen keeps its own settings. If it shows the log-in page without your family space, open "Got a family link from Appachchi?" at the bottom and paste the link.'),
      el('div', { class: 'row center' },
        el('button', { class: 'btn ghost small', onclick: async () => { const l = Cloud.joinLink('appachchi.html'); try { await navigator.clipboard.writeText(l); toast("Appachchi's link copied", 'ola'); } catch (e) { toast(l); } } }, "📋 Copy the link for Appachchi's phone")),
      el('a', { class: 'btn teal wide', href: 'appachchi.html' }, "Now open Appachchi's page ➜")));
  }
  PP.registerSW();
})();
