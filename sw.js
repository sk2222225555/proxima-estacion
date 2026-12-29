// This file makes the app work without internet. It saves all the files at the first visit, and then the app uses the saved files.
// If you change a file of the app, change this version name too. Then phones get the new files.
const VERSION = 'proxima-2eeca802';
const FILES = ['./', 'app.css', 'app.js', 'course.js', 'fonts/fonts.css', 'fonts/figtree-400.woff2', 'fonts/figtree-600.woff2', 'fonts/gabarito-700.woff2', 'icons/180.png', 'icons/192.png', 'icons/512.png', 'icons/512-mask.png', 'manifest.webmanifest'];

addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); }); // the app says when no lesson is open
addEventListener('activate', e => {
  e.waitUntil(clients.claim());
  caches.keys().then(a => a.forEach(k => { if (k.startsWith('proxima-') && k !== VERSION) caches.delete(k); })); // remove the old files; the app does not wait for this
});
addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(r.mode === 'navigate' ? './' : r, { ignoreSearch: true })).then(x => x || fetch(r)));
});
