// Local files and synthetic codes only. No requests to the deployed site.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const { createHash } = require("node:crypto");
const { chromium, webkit } = require("playwright");
const catalog = require("../docs/catalog.json");
const hash = value => createHash("sha256").update(value).digest("hex");
const codes = {
  age: { "3+": hash("B"), "5+": hash("B"), "6+": hash("B"), parent: hash("P") },
  stories: Object.fromEntries(catalog.map(item => [item.image, hash("R" + item.image)])),
};
const base = "https://book.test/";
let browser;
before(async () => { browser = process.env.BOOK_WEBKIT ? await webkit.launch() : await chromium.launch({ ...(process.env.BOOK_CHROME_PATH ? { executablePath: process.env.BOOK_CHROME_PATH } : { channel: "chrome" }), args: ["--disable-gpu"] }); });
after(async () => { await browser?.close(); });

async function setup(t, date = "2026-12-25T12:00:00", landscape = false) {
  const page = await browser.newPage({
    // Keep media stubs and route failures deterministic. The installed shell
    // has independent coverage in install.test.js.
    timezoneId: "America/New_York", hasTouch: true, isMobile: true, serviceWorkers: "block",
    viewport: landscape ? { width: 1024, height: 768 } : { width: 768, height: 1024 },
  });
  page.setDefaultTimeout(process.env.BOOK_CHROME_PATH ? 15000 : 4500);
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
    // Media seeking needs the same byte-range support as the deployed site.
    const range = /^bytes=(\d+)-(\d*)$/.exec(route.request().headers().range);
    if (range && file.endsWith(".mp3")) {
      const bytes = fs.readFileSync(path.join(__dirname, "../docs", file));
      const start = Number(range[1]);
      const end = Math.min(Number(range[2] || bytes.length - 1), bytes.length - 1);
      return route.fulfill({
        status: 206, contentType: "audio/mpeg",
        headers: { "accept-ranges": "bytes", "content-range": `bytes ${start}-${end}/${bytes.length}` },
        body: bytes.subarray(start, end + 1),
      });
    }
    return route.fulfill({ path: path.join(__dirname, "../docs", file) });
  });
  await page.clock.setFixedTime(new Date(date + "-05:00"));
  const click = async selector => {
    await page.locator(selector).first().tap();
    // The island flashes briefly before the destination appears.
    if (selector.startsWith(".pin")) await page.locator(".pin.entering").waitFor({state:"hidden"});
  };
  const pick = async player => {
    await click('[data-player="' + player + '"]');
    if (await page.evaluate(() => currentTheme === "night")) {
      assert.equal(await page.isVisible("#gift"), false);
      assert.equal(await page.isVisible("#kingdom"), false);
      await page.waitForSelector("#shelf-view");
    } else {
      await click("#gift-ok");
      await click(".pin:has-text('Story Portals')");
    }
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
  await click(".pin:has-text('Story Portals')");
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
  await click(".pin:has-text('Story Portals')");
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
  await wait("#rush-help");
  await age("6+");
  assert.equal(await page.locator(".tile:not(.greyed)").count(), 36);
  await click(".tile");
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  await click("#parent-exit");
  assert.equal(await page.isVisible("#rush-help"),false);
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
  await click(".pin:has-text('Story Portals')");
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
  await click(".pin:has-text('Story Portals')");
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
  await click(".pin:has-text('Story Portals')");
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

test("Day playback pauses with its music, seeks both ways, and rewards a finish once", async t => {
  const { page, pick, click, wait } = await setup(t, undefined, true);
  await page.goto(base);
  await pick("bell");
  await click(".tile");
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  await page.waitForFunction(() => playMusic && !playMusic.paused);
  assert.ok(await page.evaluate(() => playMusic.src.endsWith("daytime-play.mp3")));
  await click("#play-toggle");
  assert.ok(await page.evaluate(() => playAudio.paused && playMusic.paused));
  await click("#play-theme");
  assert.ok(await page.evaluate(() => !playMusic));
  await page.locator("#play-progress").fill("150");
  await page.waitForFunction(() => playAudio.currentTime >= 149);
  assert.equal(await page.locator("#elapsed").innerText(), "2:30");
  assert.ok(await page.evaluate(() => playSlideIndex > 1 && sentenceIndex > 1));
  assert.equal(await page.locator(".karaoke-sentence").count(), 1);
  await page.locator("#play-progress").press("ArrowLeft");
  assert.equal(await page.locator("#elapsed").innerText(), "2:29");
  await page.locator("#play-progress").press("Home");
  assert.equal(await page.evaluate(() => sentenceIndex), 0);
  assert.equal(await page.evaluate(() => playSlideIndex), 0);
  await click("#music-toggle");
  await click("#play-theme"); // Return to Day so the quiz can be offered.
  await click("#play-toggle");
  await wait("#play-toggle:has-text('Pause')");
  assert.equal(await page.evaluate(() => playMusic), null);
  for (let run = 0; run < 2; run++) {
    await page.evaluate(() => { playAudio.currentTime = playAudio.duration - 0.3; });
    await wait("#play-toggle:has-text('Play again')");
    assert.equal(await page.evaluate(() => localStorage.getItem("bell-nights-stars-bell")), "4");
    await wait("#story-prizes button:has-text('Play again')");
    assert.equal(await page.isVisible("#story-prizes:has-text('Story jewel saved')"), run === 0);
    assert.equal(await page.isVisible("#story-prizes:has-text('Moon Coins')"), run === 0);
    if (!run) {
      await click("#story-prizes button:has-text('Play again')");
      await wait("#play-toggle:has-text('Pause')");
    } else {
      await click("#celebrate-ok");
      await wait("#play-quiz");
    }
  }
  await click("#play-back");
  await wait(".story-moral");
  assert.ok(await page.evaluate(() => !playAudio && !playMusic));
});

test("Night mode recovers from missing timings and narration and falls back on a missing slide list", async t => {
  const { page, pick, click, wait } = await setup(t, "2026-12-25T21:00:00");
  await page.route("**/timings/*.json", route => route.abort(), { times: 1 });
  await page.route("**/audio/*.mp3", route => route.abort(), { times: 1 });
  await page.route("**/slides/*.json", route => route.fulfill({status: 503}));
  await page.goto(base);
  await pick("bell");
  await click(".tile");
  await click("#play-story");
  await wait("#play-toggle:has-text('Try again')");
  assert.ok(await page.evaluate(() => !playAudio && !playMusic));
  await click("#play-toggle");
  await page.waitForFunction(() => playbackFailed && playAudio?.error);
  await click("#play-toggle");
  await wait("#play-toggle:has-text('Pause')");
  await wait("#play-error:has-text('pictures')");
  assert.ok(await page.evaluate(() => playMusic.src.endsWith("bedtime-oud.mp3")));
  await click("#play-back");
  assert.ok(await page.evaluate(() => !playAudio && !playMusic));
});

test("leaving a slow story invalidates its delayed narration and captions", async t => {
  const { page, pick, click, wait } = await setup(t);
  let sendTimings;
  const gate = new Promise(resolve => { sendTimings = resolve; });
  await page.route("**/timings/005.json", async route => {
    await gate;
    await route.fallback();
  });
  await page.goto(base);
  await pick("bell");
  await click(".tile");
  await click("#play-story");
  await wait("#play-toggle:has-text('Loading')");
  assert.ok(await page.evaluate(() => !playAudio));
  await click("#play-back");
  await click("#back");
  await page.locator(".tile").nth(1).tap();
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  const second = await page.evaluate(() => playAudio.src);
  const oldResponse = page.waitForResponse("**/timings/005.json");
  sendTimings();
  await oldResponse;
  assert.equal(await page.evaluate(() => playAudio.src), second);
  assert.ok(!second.endsWith("005.mp3"));
});

test("iPad-sized Day and Night views keep the current words and controls reachable", async t => {
  const { page, pick, click, wait } = await setup(t);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(base);
  await pick("bell");
  await click(".tile");
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  await click("#play-toggle");
  for (const theme of ["day", "night"]) {
    if (theme === "night") await click("#play-theme");
    for (const [width, height] of [[768, 1024], [1024, 768]]) {
      await page.setViewportSize({width, height});
      await page.evaluate(() => {
        const long = sentences.reduce((a, b) => a.words.length > b.words.length ? a : b);
        const last = long.words.at(-1);
        playAudio.currentTime = (last.startMs + last.endMs) / 2000;
        updateKaraoke();
      });
      await wait(".karaoke-word--active");
      await page.waitForFunction(() => {
        const image = document.getElementById("play-scene-img");
        return image.complete && image.naturalWidth && image.getAttribute("src") === playSlides[playSlideIndex].src;
      });
      if (process.env.BOOK_SCREENSHOTS) {
        await page.screenshot({fullPage: true, animations: "disabled", path: path.join(process.env.BOOK_SCREENSHOTS, theme + width + ".png")});
      }
      await page.locator("#play-toggle").click({trial:true});
      const layout = await page.evaluate(() => {
        const rect = selector => document.querySelector(selector).getBoundingClientRect();
        return {
          controls: rect("#play-controls").bottom, image: rect("#play-stage").height,
          clipped: rect(".karaoke-word--active").bottom > rect("#caption-line").bottom + 1,
          motion: getComputedStyle(document.querySelector("#play-scene-img")).animationName,
        };
      });
      assert.ok(layout.controls <= height && layout.image > 130 && !layout.clipped, JSON.stringify(layout));
      assert.equal(layout.motion, "none");
    }
  }
});

test("a missing illustration keeps the story playable and the next slide recovers", async t => {
  const { page, pick, click, wait } = await setup(t);
  await page.route("**/slides/v2/005-slide-1.jpg", route => route.abort());
  await page.goto(base);
  await pick("bell");
  await click(".tile");
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  await wait("#play-error:has-text('picture')");
  assert.ok(await page.evaluate(() => !playAudio.paused));
  await click("#play-toggle");
  await page.locator("#play-progress").fill("72");
  await wait('#play-scene-img[src$="005-slide-2.jpg"]');
  await click("#play-back");
  await wait("#play-story");
});

test("reading recovers after a failed story fetch and music can be retried separately", async t => {
  const { page, pick, click, wait } = await setup(t);
  await page.route("**/stories/005.json", route => route.abort(), { times: 1 });
  await page.route("**/music/quiet/daytime-play.mp3", route => route.abort(), { times: 1 });
  await page.goto(base);
  await pick("bell");
  await click(".tile");
  await wait("#shelf-status:has-text('try again')");
  await click(".tile");
  await click("#play-story");
  await wait("#music-toggle:has-text('Retry')");
  await click("#music-toggle");
  await page.waitForFunction(() => playMusic && !playMusic.paused && !playAudio.paused);
  await click("#play-theme");
  await page.waitForFunction(() => playMusic && !playMusic.paused && playMusic.src.endsWith("/quiet/bedtime-oud.mp3"));
  await page.evaluate(() => playAudio.pause());
  await wait("#play-toggle:has-text('Play!')");
  assert.ok(await page.evaluate(() => playMusic.paused));
});

test("a continuous Night story reaches every slide and the spoken moral", { timeout: 65000 }, async t => {
  const { page, pick, click, wait } = await setup(t, "2026-12-25T21:00:00", true);
  await page.goto(base);
  await pick("bell");
  await click("#rush-open");
  await wait('#game [data-mode="calm"]');
  assert.deepEqual(await page.locator("#game [data-mode]").evaluateAll(nodes => nodes.map(n => n.dataset.mode)), ["calm"]);
  await click("#game-back");
  await page.getByRole("button", { name: "The Ivory Tube", exact: true }).tap();
  // The first scene starts 102 ms in. Observe the displayed images before
  // tapping Play so WebKit cannot advance past the cover before we subscribe.
  await page.evaluate(() => {
    window.seenSlides = new Set();
    const image = document.getElementById("play-scene-img");
    image.addEventListener("load", () => seenSlides.add(image.getAttribute("src")));
  });
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  await page.evaluate(() => {
    window.sawMoral = false;
    playAudio.addEventListener("timeupdate", () => {
      if (captionLine.querySelector(".karaoke-word--role-moral")) sawMoral = true;
    });
    playAudio.playbackRate = 12;
  });
  await page.waitForSelector("#celebrate-ok", {timeout: 55000});
  assert.deepEqual(await page.evaluate(() => [...seenSlides]),
    require("../docs/slides/908.json").map(slide => slide.src));
  assert.ok(await page.evaluate(() => sawMoral && playMusic.paused && playAudio.ended));
  await wait("#story-prizes button:has-text('Play again')");
  assert.doesNotMatch(await page.locator("#story-prizes").innerText(), /quiz|plaza|Moon Coins/i);
  assert.equal(await page.isVisible("#play-quiz"), false);
  await click("#celebrate-ok");
  await click("#play-back");
  await wait(".story-moral");
  await click("#back");
  await wait("#badge-list:has-text('Night owl')");
  await wait("#badge-list:has-text('First story')");
  await wait("#hud-stars:has-text('4 stars')");
});

test("the Great Bird keeps the correct bundle illustration if its cue sheet is missing", async t => {
  const { page, pick, age, click, submit, wait } = await setup(t);
  await page.route("**/slides/425.json", route => route.abort());
  await page.goto(base);
  await pick("bell");
  await click("#parent-toggle");
  await submit("P");
  await age("6+");
  await page.getByRole("button", { name: "Sewn Up for the Great Bird", exact: true }).tap();
  await wait('#story img.scene[src$="425-slide-4.jpg"]');
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  await click("#play-toggle");
  await page.locator("#play-progress").fill("15");
  await wait('#play-scene-img[src$="425-slide-4.jpg"]');
});

async function fitsGame(page) {
  const sizes = await page.locator("#game").evaluate(el => ({
    width: el.scrollWidth - el.clientWidth, height: el.scrollHeight - el.clientHeight,
    targets: Array.from(el.querySelectorAll("button:not([hidden])")).every(b => b.offsetHeight >= 44)
  }));
  assert.deepEqual(sizes, {width:0,height:0,targets:true});
}

// Inspect the generated model in the test page only. Option labels may be
// translated words, numbers, pictures, or whole mathematical expressions.
async function observeRush(page, types = []) {
  await page.evaluate(types => {
    const create = PuzzleRush.create;
    PuzzleRush.create = (...args) => {
      const run = create(...args);
      window.rushState = run.state;
      const next = run.next;
      run.next = books => {
        if (!types.length || (["match","order"].includes(types[0]) && books.length < 2)) return next(books);
        const type = types.shift();
        for (let i=0;i<500;i++) {
          const q = next(books);
          if (q.type === type) return q;
        }
        throw Error("Could not generate " + type);
      };
      return run;
    };
  },types);
}
async function answerIndex(page) {
  return page.evaluate(() => {
    const {q,step} = window.rushState;
    return q.options.indexOf(q.type==="order" ? q.answer[step] : q.answer);
  });
}

test("Rush tablet play, languages, pause, silver, and reader separation", async t => {
  const {page, click, pick, wait} = await setup(t, undefined, true);
  await page.goto(base);
  await pick("bell");
  await observeRush(page);
  await click("#rush-open");
  await fitsGame(page);
  await click('[data-mode="clock"]');
  const selected = async lang => {
    await wait('.languages [data-lang="'+lang+'"][aria-pressed=true]');
    assert.equal(await page.locator(".languages [aria-pressed=true]").count(),1);
    await wait("#prompt[lang=en]");
  };
  await selected("en");
  await click('.languages [data-lang=ko]');
  await selected("ko");
  await fitsGame(page);
  await page.locator("#answers button").nth(await answerIndex(page)).tap();
  await wait("#answers button:enabled");
  assert.equal(await page.evaluate(()=>rushState.q.lang),"ko");
  await click("#game-back");
  await click("#rush-open");
  await click('[data-mode="both"]');
  await selected("ko");
  const options = await page.evaluate(()=>rushState.q.options);
  await click('.languages [data-lang=es]');
  await click('.languages [data-lang=es]');
  await selected("es");
  assert.deepEqual(await page.evaluate(()=>rushState.q.options),options);
  await click('.languages [data-lang=en]');
  await selected("en");
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  await wait("#game-pause:has-text('Resume')");
  await click("#game-pause");
  await page.setViewportSize({width:768,height:1024});
  await fitsGame(page);
  await page.locator("#answers button").nth(await answerIndex(page)).tap();
  await wait("#result:has-text('silver')");
  await click("#game-back");
  await wait("#hud-stars:has-text('1 star')");
  await click("#switch-player");
  await pick("finn");
  assert.equal(await page.isVisible("#rush-open"),false);
  await click(".tile");
  await click(".story-actions button");
  assert.equal(await page.isVisible(".story-actions button:has-text('Quiz')"),false);
});

test("Story quiz allows retries and one gold star across reloads", async t => {
  const {page, click, pick, wait} = await setup(t);
  await page.goto(base);
  await pick("bell");
  await click(".tile");
  await click(".story-actions button");
  await wait("#story-prizes:has-text('Story jewel saved')");
  await click("#story-prizes button:has-text('Play quiz')");
  await fitsGame(page);
  const correct = await page.evaluate(() => StoryQuiz[lastStoryItem.image][1]);
  const wrong = await page.evaluate(() => StoryQuiz[lastStoryItem.image][2]);
  await page.getByRole("button",{name:wrong,exact:true}).tap();
  await wait("#game:has-text('Try another')");
  await page.getByRole("button",{name:correct,exact:true}).tap();
  await wait("#game:has-text('+1 gold')");
  await click("#game-back");
  await page.reload();
  await click(".pin:has-text('Story Portals')");
  await click(".tile");
  await click(".story-actions button:has-text('Quiz')");
  await page.getByRole("button",{name:correct,exact:true}).tap();
  await wait("#game:has-text('already')");
  await click("#game-back");
  await wait("#hud-stars:has-text('3 stars')");
});

test("Rush picture puzzles only use finished accessible books", async t => {
  const {page,click,pick,wait} = await setup(t, undefined, true);
  await page.goto(base);
  await pick("bell");
  await observeRush(page, ["order","match"]);
  await page.evaluate(() => {
    localStorage.setItem("bell-nights-played-bell",JSON.stringify([5,148,149,4]));
    saveProfile(p=>p.hidden.push(149));
  });
  await click("#rush-open");
  await click('[data-mode="strikes"]');
  for (let i=0;i<8;i++) {
    await wait("#answers button:not([disabled])");
    const type = await page.locator("#clue").getAttribute("class");
    await fitsGame(page);
    if (type === "order" || type === "match") {
      const urls = await page.locator("#game img").evaluateAll(imgs=>imgs.map(img=>img.src));
      assert.ok(urls.every(url=>/005|148/.test(url)));
      if (type === "match") return;
      await page.locator("#answers button").nth(await answerIndex(page)).tap();
      await wait("[data-step]");
    }
    await page.locator("#answers button").nth(await answerIndex(page)).tap();
  }
  assert.fail("No matching puzzle appeared");
});

test("Cozy play, clock controls, hints, badges and sticker purchases survive reload", async t => {
  const {page,click,pick,wait} = await setup(t,undefined,true);
  const wallet = () => page.evaluate(() => JSON.parse(localStorage.getItem("bell-nights-rush-v1-bell")));
  await page.goto(base);
  await pick("bell");
  await observeRush(page);
  for (const mode of ["clock","both"]) {
    await click("#rush-open");
    await click('[data-mode="'+mode+'"]');
    await click("#clock");
    const time = await page.locator("#clock").textContent();
    await page.waitForTimeout(1150);
    assert.equal(await page.locator("#clock").textContent(),time);
    await click("#game-pause");
    await page.waitForFunction(old => document.querySelector("#clock").textContent !== old,time);
    await click("#clock");
    await click('#game button:has-text("No clock")');
    assert.equal(await page.isVisible("#clock"),false);
    await click("#game-back");
  }
  await click("#rush-open");
  await click('[data-mode="calm"]');
  for (let i=0;i<5;i++) {
    await wait("#answers button:enabled");
    const lang = ["ko","es","en","ko","en"][i];
    await click('.languages [data-lang="'+lang+'"]');
    const index = await answerIndex(page);
    if (!i) {
      await page.locator("#answers button").nth(index===0 ? 1 : 0).tap();
      await wait("#answers .hint");
      assert.equal((await wallet()).coins,"0");
    }
    await page.locator("#answers button").nth(index).tap();
    await wait("#result:has-text('silver')");
  }
  await wait("#game:has-text('Well done')");
  assert.equal((await wallet()).coins,"2100000000");
  assert.equal((await wallet()).silver,6);
  await click('#game button:has-text("Sticker shop")');
  await fitsGame(page);
  await click('#game button:has-text("🏰")');
  assert.equal((await wallet()).coins,"310000000");
  await click('#game button:has-text("Take off")');
  await click('#game button:has-text("Wear")');
  await page.reload();
  await click(".pin:has-text('Story Portals')");
  await wait('#rush-open:has-text("🏰")');
  assert.equal((await wallet()).coins,"310000000");
  await click("#rush-open");
  await wait('#game:has-text("Five in a row")');
  await fitsGame(page);
  await click("#game-back");
  await click("#plaza-home");
  await click("footer button:has-text('My stats')");
  await wait("#album .win-count:has-text('1 Cozy Five win')");
  await wait("#challenge-records .record:has-text('Cozy Five'):has-text('Best 5')");
  await wait("#challenge-records:has-text('5 puzzles solved')");
  assert.deepEqual(await page.locator(".puzzle-languages span").allTextContents(),["2 English","2 Korean","1 Spanish"]);
  assert.equal(await page.locator(".earlier-solves").count(),0);
  await wait("#album .loot .sticker:has-text('🏰')");
  assert.equal((await wallet()).cozyWins,1);
  await click("#back-plaza");
  await click(".pin:has-text('Story Portals')");
  await click("#switch-player");
  await pick("finn");
  assert.equal(await page.evaluate(()=>localStorage.getItem("bell-nights-rush-v1-finn")),null);
});

test("Rush switches number words in place and the third miss ends competitive play", async t => {
  const {page,click,pick,wait} = await setup(t,undefined,true);
  await page.goto(base);
  await pick("bell");
  await observeRush(page,["translate","story"]);
  await page.evaluate(()=>localStorage.setItem("bell-nights-rush-v1-bell",
    JSON.stringify({day:todayKey(),es:false,ko:false})));
  for (const [mode,lang] of [["strikes","ko"],["both","es"]]) {
    await click("#rush-open");
    await click('[data-mode="'+mode+'"]');
    await click(".languages [data-lang="+lang+"]");
    await wait("#prompt[lang=en]");
    await wait(".languages [data-lang="+lang+"][aria-pressed=true]");
    await fitsGame(page);
    const before = await page.evaluate(()=>JSON.stringify(rushState.q));
    const original = await page.locator("#clue").textContent();
    const labels = await page.locator("#answers button").allTextContents();
    await click(".languages [data-lang=en]");
    await wait("#prompt[lang=en]");
    assert.equal(await page.evaluate(()=>JSON.stringify(rushState.q)),before);
    assert.equal(await page.evaluate(()=>rushState.score),0);
    assert.equal(await page.getAttribute(".languages [data-lang="+lang+"]","aria-pressed"),"false");
    if (mode==="strikes") assert.notDeepEqual(await page.locator("#answers button").allTextContents(),labels);
    else assert.notEqual(await page.locator("#clue").textContent(),original);
    const correct = await answerIndex(page);
    for (let i=0;i<4;i++) {
      if (i!==correct) await page.locator("#answers button").nth(i).tap();
    }
    await wait("#game:has-text('Nice try!')");
    assert.equal(await page.locator("#answers").count(),0);
    await click("#game-back");
  }
});

for (const width of [1024,390]) {
  test("Treasure Kingdom real wallet and reader routes at " + width, async t => {
    const {page,click,wait,pick} = await setup(t,undefined,true);
    await page.setViewportSize({width,height:width===1024?768:844});
    const key = "bell-nights-rush-v1-bell";
    const wallet = () => page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
    await page.goto(base);
    await page.evaluate(k=>localStorage.setItem(k,JSON.stringify({
      sticker:"🐉",owned:["🐉"],coins:"721000000",silver:0,best:{both:12},ko:false
    })),key);
    await click('[data-player="bell"]');
    await click("#gift-ok");
    await wait("#kingdom[open]");
    const world = await page.locator(".world").boundingBox();
    for (let i=0;i<4;i++) {
      const x=world.x+world.width*(.5+(i%2?1:-1)*(width===390?.26:.2));
      const y=world.y+world.height*(i<2?.26:.72);
      assert.equal(await page.evaluate(([x,y])=>Array.from(document.querySelectorAll(".pin")).indexOf(
        document.elementFromPoint(x,y)?.closest(".pin")),[x,y]),i);
    }
    if (process.env.KINGDOM_SHOTS) await page.screenshot({path:"/tmp/kingdom-"+width+".jpg"});
    await observeRush(page);
    await click(".pin:has-text('Puzzle Arena')");
    await click('[data-mode="calm"]');
    await wait("#answers button:enabled");
    await page.locator("#answers button").nth(await answerIndex(page)).tap();
    await wait("#result:has-text('silver')");
    await click("#game-back");
    assert.equal((await wallet()).coins,"1038000000");
    await click(".pin:has-text('Treasure Bazaar')");
    await click(".cards button:has-text('Tiger')");
    await click(".cards button:has-text('Tiger')");
    assert.equal((await wallet()).coins,"599000000");
    await click("#back-plaza");
    await wait(".gear");
    await click(".pin:has-text('My Kingdom')");
    await click('.tray [data-item="70"]');
    await click('.tray [data-item="70"]');
    assert.equal((await wallet()).coins,"282000000");
    await page.reload();
    await wait(".gear");
    await click(".pin:has-text('My Kingdom')");
    assert.equal(await page.locator(".slot img").count(),2);
    const data = await wallet();
    assert.equal(data.sticker,"🐉");
    assert.ok(data.owned.includes("🐉"));
    assert.equal(data.best.both,12);
    assert.equal(data.ko,false);
    await click("#back-plaza");
    await click(".pin:has-text('Story Portals')");
    await click(".tile");
    await wait("#play-story");
    await click("#back");
    await click("#plaza-home");
    await click('#kingdom header button:has-text("Switch reader")');
    await pick("finn");
    assert.equal(await page.isVisible("#kingdom"),false);
    assert.equal(await page.isVisible("#plaza-home"),true);
    assert.equal(await page.evaluate(()=>localStorage.getItem("bell-nights-rush-v1-finn")),null);
    assert.deepEqual(await wallet(),data);
  });
}

test("Bell's Christmas QR preserves real wallet, purchases and profile; friend codes cannot claim it", async t => {
  const {page,click,wait} = await setup(t,undefined,true);
  const key = "bell-nights-rush-v1-bell";
  const original = {coins:"25", silver:2, best:{both:8}, owned:["kingdom-73"], places:[73,null,null], treasure:null, es:false};
  await page.addInitScript(({key,original})=>{
    if (localStorage.getItem(key) === null) {
      localStorage.setItem(key, JSON.stringify(original));
      localStorage.setItem("bell-nights-player","finn");
      localStorage.setItem("bell-nights-stars-bell","14");
      localStorage.setItem("bell-nights-read-bell","[5]");
      localStorage.setItem("bell-nights-gift-day-bell","2026-12-25");
    }
  }, {key,original});
  await page.goto(base+"?gift=bell");
  await wait("#christmas-gift[open]");
  assert.equal(await page.evaluate(()=>currentPlayer),"bell");
  assert.equal(await page.locator("#christmas-promise").textContent(),"Your gift is 1 trillion Moon Coins!");
  const redeem = async code => {
    await page.fill("#christmas-code", code);
    await click("#christmas-gift button[type=submit]");
  };
  const wallet = () => page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  await redeem("GOLD-TIGER");
  await wait("#christmas-status:has-text('doesn’t match')");
  assert.deepEqual(await wallet(), original);
  await redeem("bell-1001");
  await wait("#christmas-status:has-text('1 trillion')");
  // Even before the gift closes, the counter is current and preserves exact coins.
  assert.equal(await page.locator("#kingdom .coin strong").textContent(),"1 trillion");
  assert.equal(await page.locator("#kingdom .coin strong").getAttribute("title"),"1,000,000,000,025 Moon Coins");
  await click(".unwrap");
  await wait(".unwrap:has-text('North Star')");
  const result = await wallet();
  assert.equal(result.coins,"1000000000025");
  assert.equal(result.northStar,true);
  for (const [field,value] of Object.entries(original)) if(field!=="coins") assert.deepEqual(result[field],value);
  assert.equal(await page.evaluate(()=>localStorage.getItem("bell-nights-stars-bell")),"14");
  assert.equal(await page.evaluate(()=>localStorage.getItem("bell-nights-read-bell")),"[5]");
  await click("#christmas-play");
  await wait("#kingdom .coin strong:has-text('1 trillion')");
  await page.reload();
  await wait("#kingdom[open]");
  assert.equal(await page.isVisible("#christmas-gift"),false);
  await click("#claim-gift");
  await redeem("BELL-1001");
  await wait("#christmas-status:has-text('already')");
  assert.deepEqual(await wallet(), result);
  await click("#christmas-play");
  await wait(".north-star");
  await click("footer button:has-text('My stats')");
  await click("#album button:has-text('Put away North Star')");
  assert.equal(await page.isVisible(".north-star"),false);
  await click("footer button:has-text('My stats')");
  await click("#album button:has-text('Wear North Star')");
  await wait(".north-star");
  assert.equal((await wallet()).coins,result.coins);
});

for(const width of [1024,390]) {
  test("friend invitation on a fresh browser is a playable, isolated Guest world at "+width, async t=>{
    const {page,click,wait} = await setup(t,undefined,true);
    await page.setViewportSize({width,height:width===1024?768:844});
    await page.goto(base+"?gift=friend");
    await click('#friend-reader-list [data-player="guest"]');
    await wait("#christmas-gift[open]");
    assert.equal(await page.evaluate(()=>currentPlayer),"guest");
    assert.equal(await page.isVisible("#picker"),false);
    const family = () => page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>/(-bell$|-finn$|access-v2$|bell-nights-player$)/.test(k))));
    const wallet = () => page.evaluate(()=>JSON.parse(localStorage.getItem("bell-nights-rush-v1-guest")));
    assert.deepEqual(await family(),{});
    const redeem = async code => {
      await page.fill("#christmas-code",code);
      await click("#christmas-gift button[type=submit]");
    };
    await redeem("BELL-1001");
    await wait("#christmas-status:has-text('doesn’t match')");
    await redeem("MOON-OWL");
    await wait("#christmas-status:has-text('400 billion')");
    await click("#christmas-play");
    await wait("#kingdom .coin strong:has-text('400 billion')");
    assert.equal(await page.locator("#grown-ups").count(),0);
    await observeRush(page);
    await click(".pin:has-text('Puzzle Arena')");
    await click('[data-mode="calm"]');
    await wait("#answers button:enabled");
    await page.locator("#answers button").nth(await answerIndex(page)).tap();
    await wait("#result:has-text('silver')");
    assert.equal((await wallet()).coins,"400317000000");
    await click("#game-back");
    await click(".pin:has-text('Treasure Bazaar')");
    await click(".cards button:has-text('Tiger')");
    assert.equal((await wallet()).coins,"399878000000");
    await click("#back-plaza");
    await click(".pin:has-text('My Kingdom')");
    await click('.tray [data-item="70"]');
    assert.equal((await wallet()).coins,"399561000000");
    await page.reload();
    await wait("#kingdom[open]");
    assert.equal(await page.evaluate(()=>currentPlayer),"guest");
    await click(".pin:has-text('My Kingdom')");
    assert.equal(await page.locator(".slot img").count(),1);
    await click("#back-plaza");
    await click("#claim-gift");
    await redeem("RUBY-CROWN");
    await wait("#christmas-status:has-text('already')");
    assert.equal((await wallet()).coins,"399561000000");
    await click("#christmas-play");
    await click(".pin:has-text('Story Portals')");
    assert.deepEqual(await page.locator("#ages button").allTextContents(),["2+","3+"]);
    assert.equal(await page.isVisible("#parent-toggle"),false);
    assert.equal(await page.isVisible("#switch-player"),true);
    assert.equal(await page.locator("#leaderboard-list li").count(),1);
    assert.match(await page.locator("#leaderboard-list").textContent(),/^Guest/);
    await click(".tile");
    await wait("#play-story");
    await click(".story-actions button:has-text('I read it!')");
    await wait("#story-prizes button:has-text('Play quiz')");
    await click("#celebrate-ok");
    await wait(".story-actions button:has-text('Quiz')");
    assert.deepEqual(await family(),{});
  });
}

test("a friend's QR on an existing family browser leaves both reader profiles and wallets untouched", async t=>{
  const {page,click,wait} = await setup(t,undefined,true);
  const original = {
    "bell-nights-player":"finn",
    "bell-nights-access-v2":JSON.stringify({bell:{rank:5,earned:[4],hidden:[],firstUnlock:true},finn:{rank:2,earned:[],hidden:[],firstUnlock:false}}),
    "bell-nights-rush-v1-bell":JSON.stringify({coins:"1001",owned:["🐉"]}),
    "bell-nights-rush-v1-finn":JSON.stringify({coins:"2"}),
    "bell-nights-stars-bell":"16",
    "bell-nights-stars-finn":"8",
    "bell-nights-theme":"night"
  };
  await page.addInitScript(data=>{for(const [k,v] of Object.entries(data)) if(localStorage.getItem(k)===null) localStorage.setItem(k,v)},original);
  await page.goto(base+"?gift=friend");
    await click('#friend-reader-list [data-player="guest"]');
  await wait("#christmas-gift[open]");
  await page.fill("#christmas-code","PALACE-KEY");
  await click("#christmas-gift button[type=submit]");
  await wait("#christmas-status:has-text('400 billion')");
  await click("#christmas-play");
  await click(".pin:has-text('Story Portals')");
  assert.equal(await page.locator("#leaderboard-list").textContent(),"Guest: 1 star, 0 stories");
  await click("#theme-toggle");
  assert.deepEqual(await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(original)),original);
  await page.goto(base);
  await wait("#hud-name:has-text('Finn')");
  assert.equal(await page.evaluate(()=>currentPlayer),"finn");
});

test("named friend readers from QR have independent gifts, purchases, game and story progress", async t=>{
  const {page,click,wait} = await setup(t,undefined,true);
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+"?gift=friend");
  await wait("#picker:not([hidden])");
  assert.equal(await page.isVisible("#family-readers"),false);
  assert.equal(await page.isVisible("#add-reader"),true);
  const create = async name=>{
    await click("#add-reader");
    await page.fill("#reader-name",name);
    await click('#reader-form button[type="submit"]');
  };
  const redeem = async code=>{
    await page.fill("#christmas-code",code);
    await click('#christmas-gift button[type="submit"]');
  };
  const id = ()=>page.evaluate(()=>currentPlayer);
  const wallet = player=>page.evaluate(p=>JSON.parse(localStorage.getItem("bell-nights-rush-v1-"+p)||"{}"),player);
  await create("  Ava  ");
  await wait("#christmas-gift[open]");
  const ava = await id();
  assert.match(ava,/^guest-[0-9a-f]{32}$/);
  await redeem("BELL-1001");
  await wait("#christmas-status:has-text('doesn’t match')");
  await redeem("GOLD-TIGER");
  await wait("#christmas-status:has-text('400 billion')");
  await click("#christmas-play");
  await wait("#kingdom footer:has-text('Welcome, Ava!')");
  await observeRush(page);
  await click(".pin:has-text('Puzzle Arena')");
  await click('[data-mode="calm"]');
  await wait("#answers button:enabled");
  await page.locator("#answers button").nth(await answerIndex(page)).tap();
  await wait("#result:has-text('silver')");
  await click("#game-back");
  await click(".pin:has-text('My Kingdom')");
  await click('.tray [data-item="70"]');
  await click("#back-plaza");
  await click(".pin:has-text('Story Portals')");
  await click(".tile");
  await wait("#play-story");
  await click(".story-actions button:has-text('I read it!')");
  await wait("#story-prizes button:has-text('Play quiz')");
  await click("#celebrate-ok");
  await wait(".story-actions button:has-text('Quiz')");
  await click("#back");
  assert.equal(await page.locator("#hud-name").textContent(),"Ava");
  const original = await wallet(ava);
  assert.equal(original.coins,String(400_000_000_000n + 29_285_000_000n));
  assert.equal(original.christmasGiftCode2026,"GOLD-TIGER");
  assert.equal(original.silver,1);
  assert.equal(original.places[0],70);
  const read = await page.evaluate(p=>localStorage.getItem("bell-nights-read-"+p),ava);
  assert.ok(JSON.parse(read).length);
  await click("#switch-player");
  await wait("#picker:not([hidden])");
  await create("Kai");
  await click("#gift-ok");
  await wait("#kingdom footer:has-text('Welcome, Kai!')");
  await click("footer button:has-text('My stats')");
  await wait("#stats-title:has-text('Kai')");
  assert.equal(await page.locator("#album .jewels button, #album .loot [data-item]").count(),0);
  await click("#back-plaza");
  const kai = await id();
  assert.notEqual(kai,ava);
  await click("#claim-gift");
  await redeem("GOLD-TIGER");
  await wait("#christmas-status:has-text('another reader')");
  await redeem("BELL-1001");
  await wait("#christmas-status:has-text('doesn’t match')");
  await redeem("MOON-OWL");
  await wait("#christmas-status:has-text('400 billion')");
  await redeem("RUBY-CROWN");
  await wait("#christmas-status:has-text('already')");
  await click("#christmas-play");
  assert.equal((await wallet(kai)).coins,"400000000000");
  assert.deepEqual((await wallet(kai)).places,[null,null,null]);
  assert.deepEqual(await wallet(ava),original);
  assert.equal(await page.evaluate(p=>localStorage.getItem("bell-nights-read-"+p),kai),null);
  await page.reload();
  await wait("#kingdom footer:has-text('Welcome, Kai!')");
  assert.equal(await id(),kai);
  await click('#kingdom header button:has-text("Switch reader")');
  await click('#friend-reader-list [data-player="'+ava+'"]');
  await wait("#kingdom footer:has-text('Welcome, Ava!')");
  assert.equal(await id(),ava);
  await click(".pin:has-text('My Kingdom')");
  assert.equal(await page.locator(".slot img").count(),1);
  assert.deepEqual(await wallet(ava),original);
  assert.equal(await page.evaluate(p=>localStorage.getItem("bell-nights-read-"+p),ava),read);
  assert.equal(await page.evaluate(()=>localStorage.getItem("bell-nights-access-v2")),null);
});

test("legacy anonymous Guest survives named readers and family Add Reader keeps saved Bell and Finn", async t=>{
  const {page,click,wait}=await setup(t,undefined,true);
  const oldWallet={coins:"123456",owned:["kingdom-73"],places:[73,null,null],silver:12,christmasGift2026:true};
  const family={bell:{rank:5,earned:[4],hidden:[],firstUnlock:true},finn:{rank:2,earned:[],hidden:[],firstUnlock:false}};
  await page.addInitScript(({oldWallet,family})=>{
    const values={"bell-nights-rush-v1-guest":JSON.stringify(oldWallet),"bell-nights-gift-day-guest":"2026-12-25","bell-nights-stars-guest":"19","bell-nights-access-v2":JSON.stringify(family),"bell-nights-rush-v1-bell":JSON.stringify({coins:"42"}),"bell-nights-rush-v1-finn":JSON.stringify({coins:"24"})};
    for(const [k,v] of Object.entries(values)) if(localStorage.getItem(k)===null) localStorage.setItem(k,v);
  },{oldWallet,family});
  await page.goto(base);
  await wait("#picker:not([hidden])");
  assert.equal(await page.isVisible("#add-reader"),true);
  assert.equal(await page.isVisible("#family-readers"),true);
  await click("#add-reader");
  await wait("#reader-form:not([hidden])");
  assert.equal(await page.isVisible("#family-readers"),false);
  await page.fill("#reader-name","Nova <3");
  await click('#reader-form button[type="submit"]');
  await click("#gift-ok");
  await wait("#kingdom footer:has-text('Welcome, Nova <3!')");
  await click('#kingdom header button:has-text("Switch reader")');
  await click('#friend-reader-list [data-player="guest"]');
  await wait("#kingdom .coin strong:has-text('123,456')");
  await click("#claim-gift");
  await page.fill("#christmas-code","PALACE-KEY");
  await click('#christmas-gift button[type="submit"]');
  await wait("#christmas-status:has-text('already')");
  await click("#christmas-play");
  await click('#kingdom header button:has-text("Switch reader")');
  await click("#back-family");
  await wait("#family-readers");
  assert.equal(await page.isVisible("#friend-readers"),false);
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem("bell-nights-rush-v1-guest"))),oldWallet);
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem("bell-nights-access-v2"))),family);
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("bell-nights-rush-v1-bell")).coins),"42");
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("bell-nights-rush-v1-finn")).coins),"24");
});

test("Story jewels, quiz and palace islands keep independent progress", async t=>{
  const {page,click,wait,pick} = await setup(t,undefined,true);
  const wallet = () => page.evaluate(()=>Games.wallet());
  await page.goto(base);
  await pick("bell");
  await click(".tile");
  await click(".story-actions button");
  assert.equal((await wallet()).coins,"29285000000");
  await click("#story-prizes button:has-text('Play quiz')");
  const answer = await page.evaluate(()=>StoryQuiz[lastStoryItem.image][1]);
  await page.getByRole("button",{name:answer,exact:true}).tap();
  await click("#game-back");
  assert.equal((await wallet()).coins,"54370000000");
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  await page.evaluate(()=>{playAudio.currentTime=playAudio.duration-10});
  await page.waitForFunction(()=>playSlideIndex>=2);
  await click("#play-toggle");
  await click("#picture-hunt");
  await wait("#side-game[open]");
  await click("#side-game > button");
  await page.evaluate(()=>{playAudio.currentTime=playAudio.duration-1});
  await click("#play-toggle");
  await click("#story-prizes button:has-text('My plaza')");
  assert.equal((await wallet()).coins,"54370000000");
  await click("footer button:has-text('My stats')");
  await wait("#album .book-count:has-text('1 story')");
  await wait("#album h3:has-text('1 of 5 open stories')");
  await wait("#challenge-records:has-text('1 quiz won')");
  await wait("#album .book-actions:has-text('Read · Heard · Quiz')");
  assert.equal(await page.locator("#album .jewels button").count(),1);
  assert.equal(await page.locator("#album .jewels img").getAttribute("alt"), "005 The Bull Who Wanted a Day Off");
  assert.equal(await page.locator("#album .book-name").textContent(),"005 The Bull Who Wanted a Day Off");
  await click(".jewels button");
  await wait(".jewel");
  for (const island of ["Palace","Oasis","Sky"]) {
    await click(".islands button:has-text('"+island+"')");
    await click('.tray [data-item="70"]');
  }
  assert.equal((await wallet()).coins,"54053000000");
  await page.reload();
  await click(".pin:has-text('My Kingdom')");
  for (const island of ["Palace","Oasis","Sky"]) {
    await click(".islands button:has-text('"+island+"')");
    await wait(".slot img");
  }
});

test("Finn can match a friendly animal for three coins",async t=>{
  const {page,click,pick} = await setup(t);
  await page.goto(base);
  await pick("finn");
  await click("#little-pals");
  const animal = await page.locator("#side-game > img").getAttribute("alt");
  await click('#side-game div img[alt="'+animal+'"]');
  await click("#side-game button:has-text('Again')");
  await click("#side-game button:has-text('Back')");
  assert.equal(await page.evaluate(()=>Games.wallet().coins),"3");
});

// A control can be in the DOM yet covered by the Bazaar or outside the
// viewport. Test what a finger actually hits before allowing auto-scroll.
async function tapVisible(page, selector) {
  const target = page.locator(selector);
  const shown = await target.evaluate(el => {
    const r = el.getBoundingClientRect();
    const center = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2);
    return r.width >= 44 && r.height >= 44 && r.top >= 0 && r.left >= 0 &&
      r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1 && el.contains(center);
  });
  assert.ok(shown,selector + " needs a reachable 44px tap target");
  await target.tap();
}

for (const [width,height] of [[1024,768],[768,1024],[390,844]]) {
  test("Wallet returns to the same screen, both Bazaar exits work and grown-ups require a code at " + width, async t => {
    const {page,click,wait,submit} = await setup(t);
    await page.setViewportSize({width,height});
    await page.goto(base);
    await page.evaluate(() => localStorage.setItem("bell-nights-rush-v1-bell",JSON.stringify({coins:"1000000000025"})));
    await click('[data-player="bell"]');
    await click("#gift-ok");
    const inspectWallet = async underlying => {
      await tapVisible(page,"#kingdom button.coin");
      await wait("#moon-wallet[open]");
      assert.equal(await page.locator("#moon-wallet .exact-balance").textContent(),"1,000,000,000,025");
      await click("#moon-wallet .wallet-close");
      await page.locator("#moon-wallet").waitFor({state:"hidden"});
      await wait(underlying);
    };
    await inspectWallet("#kingdom.map");
    await click("#kingdom button.coin");
    await click("#moon-wallet .view-stats");
    await wait("#stats-title:has-text('Bell')");
    assert.equal(await page.isVisible("#moon-wallet"),false);
    await click("#back-plaza");
    await click(".pin:has-text('Treasure Bazaar')");
    await wait(".cards");
    await page.evaluate(() => {
      window.purchaseSounds = [];
      const original = playSfx;
      playSfx = name => { window.purchaseSounds.push(name); original(name); };
    });
    await click('.cards [data-item="88"]'); // Insufficient funds for the shield.
    await wait("#kingdom section [role=status]:has-text('earn more')");
    assert.equal(await page.evaluate(() => window.purchaseSounds.includes("sparkle")),false);
    assert.equal(await page.evaluate(() => Games.wallet().owned.length),0);
    await inspectWallet("#kingdom.bazaar .cards");
    await tapVisible(page,"#back-plaza");
    await wait("#kingdom.map");
    await click(".pin:has-text('Treasure Bazaar')");
    await click("#kingdom section .back-plaza");
    await wait("#kingdom.map");
    await click(".pin:has-text('Story Portals')");
    await wait("#shelf-view .tile");
    assert.equal(await page.isVisible("#lock"),false);
    await click("#plaza-home");
    await tapVisible(page,"#grown-ups");
    await wait("#lock-title:has-text('Parent mode')");
    assert.equal(await page.isVisible("#lock-preview"),false);
    await submit("wrong");
    await wait("#lock-feedback:has-text('Try another')");
    await submit("P");
    await wait('#parent-toggle[aria-pressed="true"]');
    assert.equal(await page.isVisible("#kingdom"),false);
    await click("#parent-toggle");
    await wait('#parent-toggle[aria-pressed="false"]');
    assert.equal(await page.evaluate(() => Games.wallet().coins),"1000000000025");
  });
}

test("Unwrap the North Star, build a Dome, upgrade, put away and redecorate for free",async t => {
  const {page,click,wait} = await setup(t,undefined,true);
  const wallet = () => page.evaluate(() => Games.wallet());
  await page.goto(base+"?gift=bell");
  await page.fill("#christmas-code","BELL-1001");
  await click("#christmas-gift button[type=submit]");
  await click(".unwrap");
  await click(".build-gift");
  await wait("#kingdom.palace");
  assert.equal((await wallet()).northStar,true);
  const prices = await page.locator(".tray [data-item]").evaluateAll(nodes =>
    nodes.map(node=>Number(Adventure.price(Number(node.dataset.item)))));
  assert.equal(prices.length,9);
  assert.deepEqual(prices,[...prices].sort((a,b)=>a-b));
  await click('.tray [data-item="70"]');
  assert.equal((await wallet()).coins,"999683000000");
  await click('.tray [aria-label="Level up Dome"]');
  assert.equal((await wallet()).coins,"999683000000");
  await click(".level-up .confirm-upgrade");
  await wait(".slot .rank:has-text('2')");
  assert.equal((await wallet()).coins,"926383000000");
  await click('.tray [aria-label="Level up Dome"]');
  assert.equal(await page.locator(".level-up .confirm-upgrade").isDisabled(),true);
  await click(".level-up button:has-text('Back')");
  await click('.slot[aria-label^="Spot 1 "]');
  await click(".tray .put-away");
  assert.equal((await wallet()).places[0],null);
  await click(".islands button:has-text('Sky')");
  await click('.tray [data-item="70"]');
  assert.equal((await wallet()).places[6],70);
  assert.equal((await wallet()).coins,"926383000000");
  await page.reload();
  await click("footer button:has-text('My stats')");
  await wait("#stats-title:has-text('Bell')");
  await wait('#album .loot [data-item="70"] .rank:has-text("2")');
  await click("#back-plaza");
  await click(".pin:has-text('My Kingdom')");
  await click(".islands button:has-text('Sky')");
  await wait('.slot[aria-label="Spot 7 Dome · Level 2"]');
  await tapVisible(page, "#kingdom button.coin");
  await wait("#moon-wallet[open]");
  assert.equal(await page.locator("#moon-wallet .exact-balance").textContent(),"926,383,000,000");
  await click("#moon-wallet .wallet-close");
  await wait('.slot[aria-label="Spot 7 Dome · Level 2"]');
  assert.equal((await wallet()).coins,"926383000000");
});

for (const [width,height] of [[1024,768],[390,844]]) {
  test("Bell avatar, pet and Crown upgrades through 101 at "+width,async t=>{
    const {page,click,wait}=await setup(t,undefined,true);
    await page.setViewportSize({width,height});
    const key="bell-nights-rush-v1-bell";
    const crown = '[data-item="80"]';
    const next = '.confirm-upgrade';
    const wallet=()=>page.evaluate(()=>Games.wallet());
    const cost6 = 768000000000000000n, cost100 = cost6 * 2n**94n;
    await page.goto(base);
    await page.evaluate(({key,coins})=>{
      localStorage.setItem(key,JSON.stringify({coins,owned:["kingdom-80","kingdom-84"],treasure:84,levels:{80:5},cozyWins:3,best:{calm:5},solved:17}));
      localStorage.setItem("bell-nights-played-bell","[5]");
    },{key,coins:String(cost6)});
    await click('[data-player="bell"]');
    await click("#gift-ok");
    await page.emulateMedia({reducedMotion:"reduce"});
    await click(".bell .gear");
    await wait("#kingdom footer:has-text('Purr!')");
    await click(".bell");
    await wait("#stats-title:has-text('Bell')");
    await wait(".book-count:has-text('1 story')");
    await wait(".win-count:has-text('3 Cozy Five')");
    await wait("#challenge-records:has-text('17 puzzles')");
    await wait(".earlier-solves:has-text('17')");
    assert.deepEqual(await page.locator(".puzzle-languages span").allTextContents(),["0 English","0 Korean","0 Spanish"]);
    await wait("#challenge-records:has-text('Best 5')");
    await click("#album "+crown);
    await click(next);
    assert.equal((await wallet()).levels[80],6);
    assert.equal((await wallet()).coins,"0");
    await page.reload();
    await click(".pin:has-text('Treasure Bazaar')");
    await click(".cards "+crown+" + .upgrade");
    await wait("#level-title:has-text('Level 6')");
    assert.equal(await page.locator(next).isDisabled(),true);
    await click(".level-up button:has-text('Back')");
    await click("#back-plaza");
    await click(".bell");
    await wait("#album "+crown+" .rank:has-text('6')");
    await click("#album "+crown);
    await wait(".confirm-upgrade:has-text('Level 7')");
    const seed = coins => page.evaluate(({key,coins})=>{
      const data=Games.wallet();
      data.levels[80]=99;
      localStorage.setItem(key,JSON.stringify({...data,coins}));
    },{key,coins:String(coins)});
    for(const coins of [cost100-1n,cost100]){
      await seed(coins);
      await page.reload();
      await click(".pin:has-text('Treasure Bazaar')");
      await click(".cards "+crown+" + .upgrade");
      await wait(".confirm-upgrade:has-text('Level 100')");
      assert.equal(await page.locator(next).getAttribute("title"),cost100.toLocaleString("en-US")+" Moon Coins");
      await click(".level-up summary");
      assert.ok(await page.locator(".level-up").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      if(coins<cost100) {
        assert.ok(await page.locator(next).isDisabled());
        assert.equal((await wallet()).coins,String(coins));
        assert.equal((await wallet()).levels[80],99);
      } else await click(next);
    }
    await page.reload();
    await click(".bell");
    assert.equal((await wallet()).coins,"0");
    assert.equal((await wallet()).levels[80],100);
    await click("#album "+crown);
    await wait(".confirm-upgrade:has-text('Level 101')");
  });
}
test("Finn earns, spends and reuses a dome without touching Bell’s wallet",async t=>{
  const {page,click,wait}=await setup(t,undefined,true);
  const bell=JSON.stringify({coins:"123456789",owned:["kingdom-84"]});
  await page.goto(base);
  await page.evaluate(s=>localStorage.setItem("bell-nights-rush-v1-bell",s),bell);
  await click('[data-player="finn"]');
  await click("#gift-ok");
  await wait(".tiger .bell img[alt='Finn'][src='kingdom/finn.webp']");
  await page.emulateMedia({reducedMotion:"reduce"});
  await click(".bell");
  await wait("#album img[src='kingdom/finn.webp']");
  assert.equal(await page.locator("#album .avatar-choices").count(),0);
  await click("#back-plaza");
  assert.equal(await page.isVisible("#claim-gift"),false);
  await click(".pin:has-text('Animal Friends')");
  for (let i=0;i<4;i++) {
    if(i) await click("#side-game button:has-text('Again')");
    const animal=await page.locator("#side-game > img").getAttribute("alt");
    await click('#side-game div img[alt="'+animal+'"]');
    assert.equal(await page.evaluate(()=>Games.wallet().coins),String(3*(i+1)));
  }
  await click("#side-game button:has-text('Build')");
  await wait(".tray");
  assert.equal(await page.locator(".tray [data-item]").count(),3);
  await click('.tray [data-item="70"]');
  assert.equal(await page.evaluate(()=>Games.wallet().coins),"0");
  await page.reload();
  await click(".pin:has-text('Treasure Bazaar')");
  await click('.cards [data-item="70"]');
  await wait(".slot img");
  assert.equal(await page.evaluate(()=>Games.wallet().coins),"0");
  assert.equal(await page.evaluate(()=>localStorage.getItem("bell-nights-rush-v1-bell")),bell);
});
test("Finish today's adventure by placing, once per day, and return to a quiet shelf",async t=>{
  const {page,click,wait,pick}=await setup(t,undefined,true);
  await page.goto(base);
  await pick("bell");
  await page.evaluate(()=>localStorage.setItem("bell-nights-rush-v1-bell",JSON.stringify({
    owned:["kingdom-70"],coins:"0",adventure:{day:todayKey(),story:true,puzzles:5}
  })));
  await click("#plaza-home");
  await click(".pin:has-text('My Kingdom')");
  await click('.tray [data-item="70"]');
  await wait(".tray:has-text('Bonus chest')");
  await click('.tray [data-item="70"]');
  assert.equal(await page.evaluate(()=>Games.wallet().coins),"2100000000");
  await click("#back-plaza");
  await page.emulateMedia({reducedMotion:"reduce"});
  await click(".bell");
  await wait(".daily-progress:has-text('Bonus chest')");
  await wait('.achievement[data-grade="Bronze"]');
  await click("#back-plaza");
  await click(".pin:has-text('Story Portals')");
  await click("#theme-toggle");
  assert.equal(await page.isVisible("#plaza-home"),false);
  await page.reload();
  await wait(".tile");
  assert.equal(await page.isVisible("#kingdom"),false);
  assert.equal(await page.isVisible("#little-pals"),false);
  assert.equal(await page.evaluate(()=>Games.wallet().steps),5);
  await click("#theme-toggle");
  await wait("#plaza-home");
});

for(const [width,height] of [[1024,768],[390,844]]) {
  test("parent-only refills confirm the selected child and exact balance at "+width,async t=>{
    const {page,click,wait,submit}=await setup(t,undefined,true);
    await page.setViewportSize({width,height});
    const original={coins:"9007199254740993",owned:["kingdom-80"],levels:{80:7},steps:32,christmasGift2026:true};
    const key="bell-nights-rush-v1-bell";
    const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
    await page.goto(base);
    await page.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key,original]);
    await click("[data-player=bell]");
    await click("#gift-ok");
    await page.evaluate(()=>document.getElementById("refill-open").click());
    assert.equal(await page.isVisible("#refill"),false);
    await click("#grown-ups");
    await submit("CARE-1T");
    await wait("#lock-feedback:has-text('Try another')");
    await submit("P");
    await click("#refill-open");
    await wait("#refill-title:has-text('Bell')");
    const review=async code=>{
      await page.fill("#refill-code",code);
      await click("#refill-form button");
    };
    await review("BELL-1001");
    await wait("#refill-status:has-text('caregiver')");
    assert.equal(await page.isVisible("#refill-add"),false);
    assert.deepEqual(await read(),original);
    let balance=BigInt(original.coins);
    for (const [code,credit] of [["CARE-1T",10n**12n],["CARE-100T",10n**14n],["care-1q",10n**15n],["CARE-1QT",10n**18n],["CARE-1QT",10n**18n]]) {
      await review(code);
      await wait("#refill-add");
      const message=await page.locator("#refill-status").textContent();
      assert.ok(message.includes("Bell") && message.includes(credit.toLocaleString("en-US")));
      assert.equal((await read()).coins,String(balance));
      assert.ok(await page.locator("#refill").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      await click("#refill-add");
      await page.evaluate(()=>document.getElementById("refill-add").click());
      balance+=credit;
      assert.deepEqual(await read(),{...original,coins:String(balance)});
    }
    await review("CARE-100T");
    await click("#refill-close");
    await click("#refill-open");
    assert.equal(await page.isVisible("#refill-add"),false);
    await review("CARE-1QT");
    await page.evaluate(()=>window.dispatchEvent(new Event("pagehide")));
    assert.equal(await page.isVisible("#refill"),false);
    await page.evaluate(()=>document.getElementById("refill-add").click());
    await click("#switch-player");
    await click("[data-player=finn]");
    await click("#gift-ok");
    await click("#grown-ups");
    await submit("P");
    await click("#refill-open");
    await wait("#refill-title:has-text('Finn')");
    await review("CARE-1T");
    await click("#refill-add");
    await click("#refill-close");
    await click("#parent-toggle");
    await page.reload();
    await wait("#kingdom.map");
    assert.equal(await page.evaluate(()=>Games.wallet().coins),"1000000000000");
    assert.deepEqual(await read(),{...original,coins:String(balance)});
  });
}

test("old 1B named claim stays spent and guests cannot open a refill",async t=>{
  const {page,click,wait}=await setup(t);
  await page.goto(base+"?guest=1&choose=1");
  const id=await page.evaluate(()=>{
    const id=GuestReaders.add(localStorage,"Sky").reader.id;
    localStorage.setItem("bell-nights-rush-v1-"+id,JSON.stringify({
      coins:"1000000000",christmasGift2026:true,christmasGiftCode2026:"GOLD-TIGER",owned:["kingdom-84"]
    }));
    return id;
  });
  await page.goto(base+"?gift=friend");
  await click('[data-player="'+id+'"]');
  await wait("#christmas-promise:has-text('already added')");
  await page.fill("#christmas-code","MOON-OWL");
  await click("#christmas-gift button[type=submit]");
  await wait("#christmas-status:has-text('already')");
  await click("#christmas-play");
  await click(".pin:has-text('Story Portals')");
  await page.evaluate(()=>document.getElementById("refill-open").click());
  assert.equal(await page.isVisible("#refill"),false);
  assert.equal(await page.isVisible("#refill-open"),false);
  assert.equal(await page.evaluate(()=>Games.wallet().coins),"1000000000");
  assert.equal(await page.evaluate(()=>localStorage.getItem("bell-nights-access-v2")),null);
});

for (const [width,height] of [[1024,768],[390,844]]) {
  test("four avatars follow their own reader on the shelf, map and after reload at "+width,async t=>{
    const {page,click,wait}=await setup(t,undefined,true);
    await page.setViewportSize({width,height});
    await page.goto(base);
    await wait('#family-readers [data-player=bell] img[src="kingdom/2.webp"]');
    await wait('#family-readers [data-player=finn] img[src="kingdom/finn.webp"]');
    await click("#add-reader");
    await wait("#reader-form .avatar-choices");
    assert.equal(await page.locator("#reader-form .avatar-choices input").count(),4);
    assert.ok(await page.locator("#reader-form .avatar-choices").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await page.locator("#reader-form .avatar-choices img").evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
    await page.fill("#reader-name","Sky");
    await click('#reader-form [value="ruby"] + span');
    await click('#reader-form button[type=submit]');
    await click("#gift-ok");
    await wait('.bell > img[src="kingdom/ruby.webp"]');
    const id=await page.evaluate(()=>currentPlayer);
    // Tap the middle of the floating character while it is still moving.
    const box = await page.locator(".bell").boundingBox();
    await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
    await click('#album [value="violet"] + span');
    await wait(".avatar-status:has-text('Saved')");
    await click("#back-plaza");
    await wait('.bell > img[src="kingdom/violet.webp"]');
    await click(".pin:has-text('Story Portals')");
    await wait('#hud-face img[src="kingdom/violet.webp"]');
    await page.reload();
    await wait('.bell > img[src="kingdom/violet.webp"]');
    await click("header button:has-text('Switch reader')");
    await wait('[data-player="'+id+'"] img[src="kingdom/violet.webp"]');
    await click('#friend-reader-list [data-player="guest"]');
    await click("#gift-ok");
    await wait('.bell > img[src="kingdom/2.webp"]');
    await click("footer button:has-text('My stats')");
    await click('#album [value="finn"] + span');
    await click("#back-plaza");
    await wait('.bell > img[src="kingdom/finn.webp"]');
    await wait(".pin:has-text('Puzzle Arena')");
    assert.equal(await page.evaluate(()=>currentPlayer),"guest");
    await click("header button:has-text('Switch reader')");
    await click('[data-player="'+id+'"]');
    await wait('.bell > img[src="kingdom/violet.webp"]');
  });
}

test("Finn stacks five and five, earns once, then starts fresh",async t=>{
  const {page,click}=await setup(t);
  await page.goto(base);
  await click('[data-player="finn"]');
  await click("#gift-ok");
  await click(".count-launch");
  for (let i=1;i<=10;i++) {
    await click(i%2 ? ".tower-sky" : ".tower-next");
    assert.equal(await page.locator(".tower-total").textContent(),String(i));
    assert.equal(await page.locator(".moon-block").count(),i);
    assert.equal(await page.locator(".crowned").count(),Math.floor(i/5));
    assert.equal(await page.evaluate(()=>Games.wallet().coins),i===10?"3":"0");
  }
  assert.ok(await page.locator(".tower-sky").isDisabled());
  await click(".tower-next");
  assert.equal(await page.locator(".moon-block").count(),0);
  await click(".magic-towers > button");
  assert.equal(await page.evaluate(()=>Games.wallet().counts),1);
  assert.equal(await page.evaluate(()=>Games.wallet().coins),"3");
});

test("stable story IDs appear once on the shelf, preview, page and player", async t => {
  const { page, click, age, pick, submit, wait, state } = await setup(t, undefined, true);
  await page.goto(base);
  await pick("bell");
  await wait('.tile[aria-label="908 The Ivory Tube"]');
  assert.match(await page.locator("#featured").textContent(), /005 The Bull Who Wanted a Day Off/);
  await age("5+");
  await wait('.tile[aria-label="004 Shahrazad’s Brave Offer, locked"]');
  const title = "046 The Wrong Boat";
  await click('.tile[aria-label="046 The Wrong Boat, locked"]');
  assert.equal(await page.locator("#lock-title").textContent(), title);
  await submit("B");
  await click("#lock-preview");
  await wait("#unlock-story");
  assert.equal(await page.locator(".story-head h2").textContent(), title);
  assert.equal(await page.locator("#play-story").count(), 0);
  await click("#unlock-story");
  await submit("R46");
  await click("#celebrate-ok");
  await wait("#play-story");
  assert.deepEqual((await state()).bell.earned,[46]);
  assert.equal(await page.locator(".pic-caption").first().textContent(), title);
  await click("#play-story");
  await wait("#play-toggle:has-text('Pause')");
  assert.equal(await page.locator("#play-title").textContent(), title);
  assert.ok(await page.evaluate(()=>playAudio.src.endsWith("/audio/046.mp3")));
  assert.deepEqual(await page.evaluate(()=>[playItem.title,storyTitle(playItem,storyTitle(playItem))]),["The Wrong Boat",title]);
});
