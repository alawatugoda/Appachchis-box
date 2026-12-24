/* Offline cache for the app files. Bump VERSION after changing any file, and VERSION in js/common.js to the same. */
const VERSION = 'pettiya-v65';
const MEDIA = 'pp-media';   // the kids' photos and drawings, kept so each one downloads only once
const FILES = [
  './', 'index.html', 'appachchi.html', 'setup.html', 'manifest.json', 'js/setup.js', 'js/vendor/qrcode.js',
  'css/style.css', 'js/common.js', 'js/cards.js', 'js/kids.js', 'js/appachchi.js', 'js/folk.js', 'js/config.js', 'js/cloud.js', 'js/i18n.js', 'js/lang/en.js', 'js/lang/si.js', 'js/themes.js',
  'js/avatars.js', 'js/chibi.js', 'js/scene.js', 'js/stroll.js', 'js/nineties.js', 'js/theme-nineties.js',
  'images/nineties/school-adventurer.png', 'images/nineties/boy-and-dog.png', 'images/nineties/island-castle.png',
  'images/nineties/cliff-castle.png', 'images/nineties/island-adventure-map.png', 'images/nineties/faraway-tree.png',
  'images/nineties/midnight-feast.png', 'images/nineties/island-adventure.png',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Network first (so updates arrive), cache when offline. */
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // A photo or drawing from the kids (a signed Supabase Storage link). The file never changes (each upload gets
  // a new name), so once it is here we show it from the phone, even when the link's token is different.
  if (req.method === 'GET' && req.destination === 'image' && url.pathname.includes('/storage/v1/object/sign/')) {
    e.respondWith(mediaFirst(req, url));
    return;
  }
  // a theme's music file: big and never changing, so it is kept with the media and downloads only once
  if (req.method === 'GET' && url.origin === location.origin && url.pathname.endsWith('.mp3')) {
    e.respondWith(caches.open(MEDIA).then(c => c.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {   // ask the website each time (a quick "not changed" if it is the same)
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./')))
  );
});

async function mediaFirst(req, url) {
  const key = url.origin + url.pathname;   // the file's own address, without the token
  const cache = await caches.open(MEDIA);
  const hit = await cache.match(key);
  if (hit) return hit;
  try {
    const res = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
    if (res.ok) {
      await cache.put(key, res.clone());
      // keep the newest 150 pictures; older ones download again only if someone scrolls back to them
      const keys = await cache.keys();
      for (let i = 0; i < keys.length - 150; i++) await cache.delete(keys[i]);
    }
    return res;
  } catch (e) {
    return fetch(req);
  }
}
