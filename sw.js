// Local cache for repeat visits. GitHub Pages lets a browser keep a file for only ten minutes,
// so without this every image is asked for again on each visit.
//   pages          network first, cached copy when offline
//   ?v= scripts    cached for good: a new version has a new address
//   images         cached copy at once, refreshed in the background for next time
const CACHE = "portfolio-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});
async function fromNetwork(request, cache) {
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin || request.headers.has("range")) return;
  const versioned = url.searchParams.has("v") && /\.(js|css|png)$/.test(url.pathname);
  const image = /\.(webp|png|jpe?g|svg)$/.test(url.pathname);
  const page = request.mode === "navigate";
  if (!versioned && !image && !page) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (page) return fromNetwork(request, cache).catch(() => cached || cache.match(request, { ignoreSearch: true }));
    if (versioned) {
      if (cached) return cached;
      // An older version of the same file is no longer needed.
      for (const key of await cache.keys()) if (new URL(key.url).pathname === url.pathname) cache.delete(key);
      return fromNetwork(request, cache);
    }
    const fresh = fromNetwork(request, cache);
    if (!cached) return fresh;
    event.waitUntil(fresh.catch(() => {}));
    return cached;
  })());
});
