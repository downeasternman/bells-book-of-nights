// Local files and synthetic codes only. No requests to the deployed site.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { chromium } = require("playwright");
const catalog = require("../docs/catalog.json");
const hash = value => createHash("sha256").update(value).digest("hex");
const codes = {
  age: { "3+": hash("B"), "5+": hash("B"), "6+": hash("B"), parent: hash("P") },
  stories: Object.fromEntries(catalog.map(item => [item.image, hash("R" + item.image)])),
};
const base = "https://book.test/";
let browser;
before(async () => { browser = await chromium.launch({ channel: "chrome" }); });
after(async () => { await browser?.close(); });

async function setup(t, date = "2026-12-25T12:00:00", landscape = false) {
  const page = await browser.newPage({
    timezoneId: "America/New_York", hasTouch: true, isMobile: true,
    viewport: landscape ? { width: 1024, height: 768 } : { width: 768, height: 1024 },
  });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.route("**/*", route => {
    const url = route.request().url();
    if (!url.startsWith(base)) return route.abort();
    const file = new URL(url).pathname.slice(1) || "index.html";
    if (file === "unlocks.json") return route.fulfill({ json: codes });
    return route.fulfill({ path: path.join(__dirname, "../docs", file) });
  });
  await page.clock.setFixedTime(new Date(date + "-05:00"));
  const click = selector => page.locator(selector).first().tap();
  const pick = async player => {
    await click('[data-player="' + player + '"]');
    await click("#gift-ok");
  };
  const age = label => page.locator("#ages button").filter({hasText:label}).tap();
  const submit = async code => {
    await page.fill("#lock-input", code);
    await click("#lock-form button[type=submit]");
  };
  const state = () => page.evaluate(() => JSON.parse(localStorage.getItem("bell-nights-access-v2")));
  const wait = selector => page.waitForSelector(selector);
  return { page, click, age, pick, submit, state, wait };
}

test("Bell opens a shelf, previews, redeems one title and switches to Finn", async t => {
  const { page, click, age, pick, submit, state, wait } = await setup(t);
  await page.goto(base);
  await pick("bell");
  assert.equal(await page.locator(".tile:not(.greyed)").count(), 5);
  assert.equal(await page.locator(".mini-badge").count(), 0);
  await age("5+");
  await click(".greyed");
  await submit("unknown");
  await wait("#lock-feedback:not(:empty)");
  await submit("B");
  await wait("#lock-message:has-text('good-deed')");
  assert.equal(await page.locator(".tile:not(.greyed)").count(), 17);
  assert.equal(await page.locator(".greyed").count(), 38);
  await click("#lock-preview");
  await wait("#unlock-story");
  assert.equal(await page.locator("#play-story").count(), 0);
  assert.equal(await page.locator(".story-moral").count(), 0);
  await click("#unlock-story");
  await submit("R4");
  await click("#celebrate-ok");
  await wait("#play-story");
  await click("#back");
  assert.equal(await page.locator(".tile:not(.greyed)").count(), 18);
  await click(".greyed");
  await submit("R4");
  await wait("#lock-feedback:has-text('already used')");
  await click("#lock-cancel");
  await page.reload();
  await wait("#ages button");
  assert.deepEqual((await state()).bell.earned, [4]);
  await click(".tile");
  await click(".hide-quiet");
  await click("#hide-yes");
  assert.equal(await page.locator(".tile").count(), 4);
  await click("#switch-player");
  await pick("finn");
  assert.equal(await page.locator(".tile").count(), 5);
  assert.equal(await page.locator(".mini-badge").count(), 0);
  await age("5+");
  await click(".greyed");
  await submit("B");
  await wait("#lock-feedback:has-text('Try another')");
  assert.deepEqual((await state()).finn.earned, []);
  await click("#lock-cancel");
  await click("#switch-player");
  await click('[data-player="bell"]');
  await click("#restore");
  assert.equal(await page.locator(".tile").count(), 5);
});

test("parent access ends during playback, switching, leaving and reloading without progress changes", async t => {
  const { page, click, age, pick, submit, state, wait } = await setup(t, undefined, true);
  await page.goto(base);
  await pick("finn");
  const start = await state();
  const enter = async () => {
    await click("#parent-toggle");
    await submit("P");
    await wait('#parent-toggle[aria-pressed="true"]');
  };
  await enter();
  await age("6+");
  assert.equal(await page.locator(".tile:not(.greyed)").count(), 36);
  await click(".tile");
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  await click("#parent-exit");
  await wait(".greyed");
  assert.equal(await page.evaluate(() => playAudio === null), true);
  assert.equal(await page.evaluate(() => localStorage.getItem("bell-nights-continue-finn")), null);
  assert.equal(await page.evaluate(() => localStorage.getItem("bell-nights-stars-finn")), "1");
  await enter();
  await click("#switch-player");
  await pick("bell");
  await wait('#parent-toggle[aria-pressed="false"]');
  await enter();
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await wait('#parent-toggle[aria-pressed="false"]');
  await enter();
  await page.reload();
  await wait('#parent-toggle[aria-pressed="false"]');
  assert.deepEqual(await state(), start);
});

test("both birthday prompts change while open at local midnight", async t => {
  const { page, click, age, pick, submit, wait, state } = await setup(t, "2027-03-04T23:59:59");
  await page.goto(base);
  await pick("finn");
  await age("3+");
  await click(".greyed");
  await wait(".countdown-tiles");
  await page.clock.setFixedTime(new Date("2027-03-05T00:00:00-05:00"));
  await wait("#play-story");
  await click("#switch-player");
  await page.clock.setFixedTime(new Date("2027-05-13T23:59:59-04:00"));
  await pick("bell");
  await age("6+");
  await click(".greyed");
  await wait("#lock-message .countdown-tiles");
  const id = catalog.find(i => i.age === "6+").image;
  await submit("R" + id);
  await wait("#lock-feedback:not(:empty)");
  await page.clock.setFixedTime(new Date("2027-05-14T00:00:00-04:00"));
  await wait("#lock-message:has-text('good-deed')");
  assert.deepEqual((await state()).bell.earned, []);
  await submit("R" + id);
  await click("#celebrate-ok");
  await wait("#play-story");
  assert.deepEqual((await state()).bell.earned, [id]);
});

test("blocked storage displays a recovery message", async t => {
  const { page, wait } = await setup(t);
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", { get() { throw Error("disabled"); } });
  });
  await page.goto(base);
  await wait("#shelf-status:has-text('Check browser storage')");
});

test("a former full unlock retains history while rewards reset only once", async t => {
  const { page, click, wait, age, submit, state } = await setup(t);
  await page.addInitScript(ids => {
    if (localStorage.getItem("bell-nights-access-v2")) return;
    localStorage.setItem("bell-nights-player", "bell");
    localStorage.setItem("bell-nights-unlock-bell", "6");
    localStorage.setItem("bell-nights-unlock-finn", "6");
    localStorage.setItem("bell-nights-unlocked", JSON.stringify(ids));
    localStorage.setItem("bell-nights-gift-day-bell", "2026-12-25");
    localStorage.setItem("bell-nights-stars-bell", "27");
    localStorage.setItem("bell-nights-played-bell", "[5,4]");
    localStorage.setItem("bell-nights-continue-bell", "4");
  }, catalog.map(i => i.image));
  await page.goto(base);
  await wait("#badge-list:has-text('First unlock')");
  await wait("#hud-stars:has-text('27 stars')");
  assert.equal((await state()).bell.rank, 2);
  assert.equal((await state()).finn.rank, 2);
  await age("5+");
  await click(".greyed");
  await submit("B");
  await wait("#lock-message:has-text('good-deed')");
  await page.fill("#lock-input", "R4");
  await page.evaluate(() => {
    const form = document.getElementById("lock-form");
    form.requestSubmit();
    form.requestSubmit();
  });
  await click("#celebrate-ok");
  await page.reload();
  await wait("#ages button");
  await age("5+");
  assert.deepEqual((await state()).bell.earned, [4]);
  assert.equal(await page.locator(".tile:not(.greyed)").count(), 18);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("bell-nights-before-access-v2"))["bell-nights-played-bell"]), "[5,4]");
});

test("an abandoned code check cannot leak into another reader's session", async t => {
  const { page, click, wait, age, pick, submit, state } = await setup(t);
  await page.goto(base);
  await pick("bell");
  await age("3+");
  await click(".greyed");
  await page.evaluate(() => {
    const digest = crypto.subtle.digest.bind(crypto.subtle);
    crypto.subtle.digest = (...args) => new Promise(resolve => {
      window.finishCheck = () => resolve(digest(...args));
    });
  });
  await submit("P");
  await click("#lock-cancel");
  await click("#switch-player");
  await pick("finn");
  await page.evaluate(() => window.finishCheck());
  await age("3+");
  await wait(".tile.greyed");
  assert.equal((await state()).finn.rank, 2);
  assert.equal(await page.locator("#parent-toggle").getAttribute("aria-pressed"), "false");
});

test("returning after sleep refreshes a locked preview on the birthday", async t => {
  const { page, click, wait, pick, age } = await setup(t);
  await page.goto(base);
  await pick("finn");
  await age("3+");
  await click(".greyed");
  await click("#lock-preview");
  await wait(".paywall .countdown-tiles");
  await page.clock.setFixedTime(new Date("2027-03-05T07:00:00-05:00"));
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await wait("#play-story");
  assert.equal(await page.locator(".paywall").count(), 0);
});
