// Service Worker: speichert die Website beim ersten Aufruf, danach läuft sie ohne Netz.
// Bei jeder Änderung an index.html die Version erhöhen (v7 -> v8 -> ...).
const VERSION = 'v8';
const CACHE = 'kesselklang-' + VERSION;
const CORE = ['./', './index.html'];                                            // Pflicht: ohne diese Dateien kein Offline-Betrieb
const EXTRA = ['./manifest.webmanifest', './icon-192.png', './icon-512.png'];   // Optional: fehlen sie, läuft die Seite trotzdem
const TIMEOUT = 3000; // Nach 3 Sekunden ohne Antwort aus dem Netz die gespeicherte Seite zeigen (schwaches Netz auf dem Gelände)

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    await cache.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    await Promise.allSettled(EXTRA.map(f => cache.add(new Request(f, { cache: 'reload' }))));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('kesselklang-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function cachedPage() { return caches.match('./index.html', { ignoreSearch: true }); }

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  // Live-Daten (aenderungen.json, wartezeiten.json) nie aus dem Speicher: die Seite holt sie selbst frisch.
  if (url.pathname.endsWith('.json')) return;
  const isPage = req.mode === 'navigate' || req.destination === 'document';
  if (isPage) {
    // Netz zuerst (immer aktuell), aber höchstens 3 Sekunden warten; ohne Netz die gespeicherte Seite.
    event.respondWith(new Promise(resolve => {
      let done = false;
      const finish = res => { if (!done && res) { done = true; resolve(res); } };
      const timer = setTimeout(() => cachedPage().then(finish), TIMEOUT);
      fetch(req, { cache: 'no-store' }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); }
        clearTimeout(timer); finish(res);
      }).catch(() => cachedPage().then(hit => { clearTimeout(timer); finish(hit || Response.error()); }));
    }));
    return;
  }
  // Icons und Manifest: Speicher zuerst, sonst Netz.
  event.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
});
