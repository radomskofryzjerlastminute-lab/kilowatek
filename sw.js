// Kilowatek: działanie bez internetu. Po każdej zmianie plików podbij numer wersji.
const CACHE = 'kilowatek-v9';
// duże pliki czytnika rachunków: pobierane raz, przy pierwszym użyciu (zmień numer, gdy podmienisz pliki w ocr/)
const OCR = 'kilowatek-ocr-1';
const PLIKI = ['./', 'index.html', 'style.css', 'app.js', 'asystent.js', 'dane.js', 'ikony.js', 'ocz.js', 'dodaj.js', 'licznik.js', 'manifest.webmanifest', 'ikona.svg', 'ikona-192.png', 'minutek-stoi.webp', 'font-barlow-latin-500.woff2', 'font-barlow-latin-700.woff2', 'font-barlow-latin-ext-500.woff2', 'font-barlow-latin-ext-700.woff2', 'font-barlow-condensed-latin-700.woff2', 'font-barlow-condensed-latin-ext-700.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(PLIKI.map(u => c.add(new Request(u, { cache:'reload' })).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kilowatek-') && x !== CACHE && x !== OCR).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/ocr/')) { e.respondWith(caches.open(OCR).then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })))); return; }
  e.respondWith(fetch(e.request, { cache:'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch:true }).then(r => r || caches.match('./'))));
});
