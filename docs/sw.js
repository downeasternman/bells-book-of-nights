// Bump the release here and in index.html together for each deployment.
const RELEASE = "kingdom3";
const ROOT = self.registration.scope;
const PREFIX = "bell-nights:" + ROOT + ":";
const CACHE = PREFIX + RELEASE;
const INDEX = new URL("index.html", ROOT).href;

const code = [
  "styles.css", "games.css", "kingdom.css", "install.js",
  "puzzle-languages.js", "puzzle-generator.js", "puzzle-rush.js", "story-quiz.js",
  "guest-readers.js", "christmas-gift.js", "adventure.js", "games.js",
  "access.js", "read-along.js", "kingdom.js", "app.js"
];
const assets = new Set([
  ...code.map(file => file + "?v=" + RELEASE),
  "catalog.json", "unlocks.json", "app.webmanifest", "friends.webmanifest",
  "icons/chest-180.png", "icons/chest-192.png", "icons/chest-512.png",
  "kingdom/finn.webp", "kingdom/ruby.webp", "kingdom/violet.webp",
  ...[2,5,6,70,71,72,73,74,75,76,77,78,80,81,82,83,84,85,86,87,88].map(id => "kingdom/" + id + ".webp"),
  ...["005","148","149","151","908"].map(id => "tiles/" + id + ".jpg")
].map(path => new URL(path, ROOT).href));

async function releaseOf(page) {
  if (!page.ok) return null;
  const html = await page.clone().text();
  if (!html.includes('id="picker"') || !html.includes('src="app.js') || !html.includes("</html>")) return null;
  return html.match(/src="install\.js\?v=([^"]+)"/)?.[1] || "legacy";
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const page = await fetch(INDEX, { cache: "reload" });
    if (await releaseOf(page) !== RELEASE) throw Error("Waiting for a complete release");
    const cache = await caches.open(CACHE);
    await cache.addAll([...assets].map(url => new Request(url, { cache: "reload" })));
    await cache.put(INDEX, page);
  })());
});

// Let existing tabs finish on their own version. Never evict another Pages site's data.
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(PREFIX) && key !== CACHE)
    .map(key => caches.delete(key)))));
});

async function launch(request) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  let page;
  try {
    page = await fetch(request, { cache: "no-cache", signal: controller.signal });
    const release = await releaseOf(page);
    if (release === RELEASE) return page;
    if (release === "legacy") {
      // A deliberate revert to a pre-worker build has no sw.js to update us.
      await self.registration.unregister();
      return page;
    }
  } catch {
    // A timeout or a dropped connection should still open the installed game.
  } finally {
    clearTimeout(timer);
  }
  // A new worker can install in parallel. Use one complete release at a time.
  return await caches.match(INDEX, { cacheName: CACHE }) || page || Response.error();
}

self.addEventListener("fetch", event => {
  const request = event.request;
  // Let Safari and Chrome negotiate media seeking directly with Pages.
  if (request.method !== "GET" || request.headers.has("range")) return;
  const url = new URL(request.url);
  url.search = "";
  if (request.mode === "navigate" && (url.href === ROOT || url.href === INDEX)) {
    // Keys are query-free. The browser retains the original gift or reader URL.
    event.respondWith(launch(request));
  } else if (assets.has(request.url)) {
    event.respondWith(caches.match(request, { cacheName: CACHE })
      .then(hit => hit || fetch(request)));
  }
});
