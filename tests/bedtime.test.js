// Exercise the actual story and game handlers with in-memory storage. No real
// media, network, clock changes or browser installation needed for these tests.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function reader(theme, player = "bell") {
  const nodes = new Map(), saved = new Map(), sounds = [], routes = [];
  function element() {
    return {
      children: [], dataset: {}, firstChild: {}, nextElementSibling: {},
      classList: { toggle() {}, remove() {} },
      addEventListener(event, callback) { this["on" + event] = callback; },
      click() { this.onclick?.(); }, focus() {}, close() {}, showModal() {}, setAttribute() {},
      querySelector: get, append(...items) { this.children.push(...items); },
      after(item) { if (item.id) nodes.set(item.id, item); },
      remove() { nodes.delete(this.id); }, prepend() {},
    };
  }
  function get(id) {
    if (!nodes.has(id)) nodes.set(id, element());
    return nodes.get(id);
  }
  const context = vm.createContext({
    document: { getElementById: get, createElement: element, querySelectorAll: () => [], body: element(), addEventListener() {} },
    window: { addEventListener() {} }, URLSearchParams, location: { search: "" },
    fetch: () => new Promise(() => {}), clearInterval, clearTimeout,
    localStorage: { getItem: key => saved.get(key) ?? null, setItem: (k,v) => saved.set(k,v) },
    Image: element, Audio: function (src) { sounds.push(src); this.play = async () => {}; },
    matchMedia: () => ({ matches: true }), Adventure: require("../docs/adventure"),
    BookAccess: require("../docs/access"), GuestReaders: require("../docs/guest-readers"),
    Kingdom: { home() { routes.push("plaza"); }, openGift() { routes.push("claim"); } },
    books: require("../docs/catalog.json").filter(i => i.age === "2+"), player, theme,
  });
  const run = code => vm.runInContext(code, context);
  for (const file of ["games", "app"]) run(fs.readFileSync(path.join(__dirname, "../docs", file + ".js"), "utf8"));
  run(`catalog = books; currentPlayer = player; applyTheme(theme, false);
    profiles[player] = {rank:2, earned:[], hidden:[]};
    renderLeaderboard = renderHud = showShelf = scheduleBirthday = () => {};
    gift.hidden = celebrate.hidden = true;`);
  const finish = listened => {
    run(`finishStory(books[0], ${listened}, document.getElementById("play-quiz"))`);
    return get("story-prizes").children.map(node => node.textContent).join(" ");
  };
  return { run, finish, get, sounds, routes, saved };
}

test("Night opens the shelf, quietly awards the daily star and offers only Cozy Five", () => {
  const { run, get, sounds, routes } = reader("night");
  run("choosePlayer(player); choosePlayer(player)");
  assert.deepEqual(routes, []);
  assert.equal(run("starsFor(player)"), 1);
  assert.equal(get("gift").hidden, true);
  run("Games.arena()");
  assert.deepEqual(get(".rush-modes").children.map(b => b.dataset.mode), ["calm"]);
  assert.deepEqual(sounds, []);
});

test("A direct Christmas scan still opens the claim at bedtime", () => {
  const { run, routes } = reader("night");
  run("choosePlayer(player, true)");
  assert.deepEqual(routes, ["plaza", "claim"]);
});

test("Manual reading and replay show the card, award a single jewel and never double pay", () => {
  for (const firstListen of [true, false]) {
    const { finish, run, get } = reader("day");
    const first = finish(firstListen);
    const coins = run("Games.wallet().coins");
    assert.ok(BigInt(coins) > 0n);
    assert.match(first, /Story jewel saved!.*Moon Coins.*Play again.*Next story.*Play quiz.*My plaza/);
    for (const listen of [firstListen, !firstListen, !firstListen]) {
      get("celebrate-ok").click();
      assert.equal(get("app").inert, false);
      const replay = finish(listen);
      assert.equal(get("celebrate").hidden, false);
      assert.match(replay, /Play again/);
      assert.doesNotMatch(replay, /jewel saved|Moon Coins/);
      assert.equal(run("Games.wallet().coins"), coins);
      assert.equal(run("storyCount()"), 1);
    }
    assert.equal(run("starsFor(player)"), 4);
  }
});

test("Bedtime cards skip shopping and quiz prompts. Finn keeps a separate book-only experience", () => {
  for (const player of ["bell", "finn", "guest"]) {
    const { finish, get, sounds, saved } = reader("night", player);
    const card = finish(true);
    assert.match(get("celebrate-text").textContent, /Good night/);
    assert.match(card, /Play again.*Next story/);
    assert.doesNotMatch(card, /Play quiz|plaza|Moon Coins/);
    assert.deepEqual(sounds, []);
    assert.equal(saved.has("bell-nights-rush-v1-" + player), player !== "finn");
    if (player === "finn") assert.doesNotMatch(card, /jewel/);
  }
});

test("No completion for previews or parent mode", () => {
  const { run, finish, get } = reader("day");
  run("parentMode = true");
  finish(true);
  run('parentMode = false; books[0] = {...books[0], age: "5+"}');
  finish(false);
  assert.equal(get("celebrate").hidden, true);
  assert.equal(run("storyCount()"), 0);
  assert.equal(run("Games.wallet().coins"), "0");
});

test("Play again reuses the prepared controls and Day keeps all four games", () => {
  const { finish, get, run } = reader("day");
  const launched = [];
  for (const listened of [false, true]) {
    const target = listened ? "play-toggle" : "play-story";
    get(target).onclick = () => launched.push(target);
    finish(listened);
    get("story-prizes").children.find(b => b.textContent === "Play again").click();
    assert.equal(get("celebrate").hidden, true);
    assert.equal(get("app").inert, false);
  }
  assert.deepEqual(launched, ["play-story", "play-toggle"]);
  run("Games.arena()");
  assert.deepEqual(get(".rush-modes").children.map(b => b.dataset.mode), ["calm", "clock", "strikes", "both"]);
});
