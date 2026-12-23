// Simulate a Pages subdirectory, including failures, without touching live readers.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = "https://book.test/bells-book-of-nights/";
const read = file => fs.readFileSync(path.join(__dirname, "../docs", file));
const html = read("index.html").toString();

test("family and friend shortcuts launch inside Pages without replaying a gift", () => {
  for (const search of ["", "?gift=bell", "?gift=friend", "?guest=1", "?guest=1&add=1"]) {
    const friend = /friend|guest/.test(search);
    const events = {}, note = {}, links = [];
    let registration;
    const navigator = { onLine: false, serviceWorker: {
      async register(src, options) { registration = [new URL(src, root).href, new URL(options.scope, root).href]; }
    }};
    vm.runInNewContext(read("install.js").toString(), {
      URLSearchParams, navigator, location: {search},
      document: {
        createElement: () => ({}), head: {append: el => links.push(el)},
        getElementById: () => note
      },
      window: { isSecureContext: true, addEventListener: (key, handler) => events[key] = handler }
    });
    events.load();
    assert.deepEqual(registration, [root + "sw.js", root]);
    assert.equal(note.hidden, false);
    navigator.onLine = true;
    events.online();
    assert.equal(note.hidden, true);
    const link = links.find(el => el.rel === "manifest");
    const manifest = JSON.parse(read(link.href));
    assert.match(html, /<title>Bell’s 1001 Worlds<\/title>/);
    assert.equal(manifest.name, "Bell’s 1001 Worlds" + (friend ? " · Friends" : ""));
    assert.match(manifest.description, /Treasure Kingdom/);
    assert.equal(manifest.display, "standalone");
    assert.equal(new URL(manifest.scope, root).href, root);
    assert.equal(new URL(manifest.start_url, root).href, root + (friend ? "?guest=1&choose=1" : ""));
    assert.deepEqual(manifest.icons.map(i => i.sizes), ["192x192", "512x512"]);
    for (const icon of [...manifest.icons, {src:"icons/chest-180.png", sizes:"180x180"}]) {
      const png = read(icon.src);
      assert.equal(png.toString("ascii", 1, 4), "PNG");
      assert.equal(png.readUInt32BE(16) + "x" + png.readUInt32BE(20), icon.sizes);
    }
  }
});

function worker() {
  const events = {}, buckets = new Map();
  const registration = {scope: root, async unregister() { this.removed = true; }};
  const urlOf = input => typeof input === "string" ? input : input.url;
  let network = request => new Response(read(new URL(urlOf(request)).pathname.slice(new URL(root).pathname.length)));
  const caches = {
    keys: async () => [...buckets.keys()],
    delete: async name => buckets.delete(name),
    match: async (request, {cacheName}) => buckets.get(cacheName)?.get(urlOf(request))?.clone(),
    async open(name) {
      const bucket = new Map();
      buckets.set(name, bucket);
      return {
        put: async (url, page) => bucket.set(url, page),
        async addAll(requests) {
          for (const request of requests) bucket.set(request.url, await network(request));
        }
      };
    }
  };
  vm.runInNewContext(read("sw.js").toString(), {
    URL, Request, Response, AbortController, setTimeout, clearTimeout, caches,
    fetch: request => network(request),
    self: {registration, addEventListener: (key, handler) => events[key] = handler}
  });
  function dispatch(type, request) {
    let pending;
    const respond = value => pending = value;
    events[type]({request, waitUntil: respond, respondWith: respond});
    return pending;
  }
  return {
    buckets, registration, dispatch, connect: fn => {network = fn;},
    get(url, fields) {
      return dispatch("fetch", {url: new URL(url, root).href, method:"GET", headers:new Headers(), ...fields});
    }
  };
}

test("one complete small game installs, launches offline and ignores media, ranges and other projects", async () => {
  const w = worker();
  await w.dispatch("install");
  const [[key, files]] = w.buckets;
  const old = key.slice(0, key.lastIndexOf(":")) + ":old";
  w.buckets.set(old, new Map());
  w.buckets.set("other-site", new Map());
  await w.dispatch("activate");
  assert.equal(w.buckets.has(old), false);
  assert.equal(w.buckets.has("other-site"), true);

  let bytes = 0;
  for (const [url, response] of files) {
    assert.ok(url.startsWith(root));
    assert.doesNotMatch(url, /\/(audio|music|stories|slides|timings)\//);
    bytes += (await response.clone().arrayBuffer()).byteLength;
  }
  assert.ok(bytes < 4 * 1024 * 1024);
  w.connect(() => { throw Error("Offline"); });
  for (const [,src] of html.matchAll(/(?:href|src)="([^"]+\.(?:css|js)\?[^"]+)"/g)) {
    assert.ok((await w.get(src)).ok, src);
  }
  for (const url of ["catalog.json", "unlocks.json", "kingdom/5.webp", "kingdom/6.webp", "kingdom/2.webp", "kingdom/finn.webp", "kingdom/ruby.webp", "kingdom/violet.webp", "friends.webmanifest", "app.webmanifest"]) {
    assert.ok((await w.get(url)).ok, url);
  }
  for (const url of ["", "?gift=bell", "index.html?gift=friend", "?guest=1&choose=1"]) {
    assert.equal(await (await w.get(url, {mode:"navigate"})).text(), html);
  }
  assert.equal(w.get("kingdom/5.webp", {headers: new Headers({Range:"bytes=0-1"})}), undefined);
  assert.equal(w.get("catalog.json", {method:"POST"}), undefined);
  assert.equal(w.get("audio/005.mp3"), undefined);
  assert.equal(w.get("../other-project/", {mode:"navigate"}), undefined);
  assert.equal(w.get("app.js?v=next"), undefined);
});

test("navigation checks the network and a partial deployment cannot replace a complete game", async () => {
  const w = worker();
  await w.dispatch("install");
  const navigate = async () => (await w.get("", {mode:"navigate"})).text();
  w.connect(() => new Response(html + "<!--fresh-->"));
  assert.equal(await navigate(), html + "<!--fresh-->");
  w.connect(() => new Response("Oops", {status:503}));
  assert.equal(await navigate(), html);
  w.connect(() => new Response(html.replace("install.js?v=", "install.js?v=next-")));
  assert.equal(await navigate(), html);
  await assert.rejects(w.dispatch("install"), /complete release/);
});

test("a rollback to the pre-installable game can retire the worker", async () => {
  const w = worker();
  await w.dispatch("install");
  w.connect(() => new Response("<html>network error</html>"));
  assert.equal(await (await w.get("", {mode:"navigate"})).text(), html);
  assert.ok(!w.registration.removed);
  const previous = html.replace(/<script src="install\.js[^<]+<\/script>/, "");
  w.connect(() => new Response(previous));
  assert.equal(await (await w.get("", {mode:"navigate"})).text(), previous);
  assert.ok(w.registration.removed);
});
