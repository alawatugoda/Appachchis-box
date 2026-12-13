/* Offline cache for the app files. Bump VERSION after changing any file. */
const VERSION = 'pettiya-v35';
const FILES = [
  './', 'index.html', 'appachchi.html', 'setup.html', 'manifest.json', 'js/setup.js', 'js/vendor/qrcode.js',
  'css/style.css', 'js/common.js', 'js/locales.js', 'js/cards.js', 'js/kids.js', 'js/appachchi.js', 'js/folk.js', 'js/config.js', 'js/cloud.js', 'js/themes.js',
  'js/avatars.js', 'js/chibi.js', 'js/scene.js', 'js/stroll.js',
  'js/avurudu.js', 'js/theme-avurudu.js', 'js/xmas.js', 'js/theme-christmas.js',
  'js/aussie.js', 'js/theme-aussie.js', 'js/desert.js', 'js/theme-desert.js',
  'js/theme-vesak.js', 'js/theme-nallur.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Network first (so updates arrive), cache when offline. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./')))
  );
});
