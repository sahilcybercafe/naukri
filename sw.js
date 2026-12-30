// OneSignal ka hissa: nayi naukri ki suchna (push notification) isi se aati hai.
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}

// Suchna aane par app ke icon par nishaan (jahan phone ise maanta hai).
self.addEventListener('push', () => { if (self.navigator.setAppBadge) self.navigator.setAppBadge(1).catch(() => {}); });

// Sirf page ki file phone mein rakhta hai, taaki app jaldi khule.
// Naukriyon ki jaankari hamesha sheet se taaza aati hai, kabhi purani nahi.
const C = 'naukri-portal-v4';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // API ko kabhi cache nahi karte
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(m => m || caches.match('./index.html'))));
});
