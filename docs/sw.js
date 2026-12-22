const CACHE = "bell-nights-grok-v1";
const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./games.css",
  "./kingdom.css",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./catalog.json",
  "./adventure.js",
  "./app.js",
  "./games.js",
  "./kingdom.js",
  "./christmas-gift.js",
  "./guest-readers.js",
  "./access.js",
  "./read-along.js",
  "./story-quiz.js",
  "./puzzle-rush.js",
  "./puzzle-generator.js",
  "./puzzle-languages.js"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request).then(response => {
    const copy = response.clone();
    if (response.ok && new URL(event.request.url).origin === location.origin) {
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => hit)));
});
