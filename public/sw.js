/**
 * Service worker: siteyi çevrimdışı da açılabilir yapar.
 *  - Sayfalar (HTML): önce ağ, ağ yoksa son kaydedilen kopya → yeni sürüm yayınlanınca hemen görünür
 *  - /_next/static/ (adında sürüm özeti olan JS/CSS): önce önbellek, değişmezler
 *  - diğerleri (simgeler, sayfa verisi): önbellekten hemen ver, arkada güncelle
 * Bir kez açılan her sayfa sonra internetsiz de açılır. Veriler zaten IndexedDB'de, ağa hiç gitmez.
 */
const CACHE = "study-english-v1";
const SCOPE = self.registration.scope; // örn. https://…github.io/Study-English/

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.add(SCOPE))
      .catch(() => {})
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch {
    return (await cache.match(request, { ignoreSearch: true })) || (await cache.match(SCOPE)) || Response.error();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  const fresh = fetch(request)
    .then((res) => {
      if (res.ok) cache.put(request, res.clone());
      return res;
    })
    .catch(() => hit || Response.error());
  return hit || fresh;
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !req.url.startsWith(SCOPE)) return;

  if (req.mode === "navigate") event.respondWith(networkFirst(req));
  else if (url.pathname.includes("/_next/static/")) event.respondWith(cacheFirst(req));
  else event.respondWith(staleWhileRevalidate(req));
});
