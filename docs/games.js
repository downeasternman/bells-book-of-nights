// The modal keeps shelf and playback controls inert while a game is open.
const Games = (() => {
  const get = id => document.getElementById(id);
  const dialog = get("game");
  const content = get("game-content");
  const back = get("game-back");
  const pause = get("game-pause");
  const launch = get("rush-open");
  const modes = { calm: "Cozy Five", clock: "Beat the Clock", strikes: "Three Strikes", both: "Extreme" };
  const key = player => "bell-nights-rush-v1-" + player;
  let prefs, run, interval, delay, books, paused, generation = 0;
  function load(player) {
    return { silver: 0, best: {}, coins: "0", owned: [], sticker: "", ...JSON.parse(localStorage.getItem(key(player)) || "{}") };
  }
  function save() {
    localStorage.setItem(key(currentPlayer), JSON.stringify(prefs));
  }
  function button(text, action) {
    const b = document.createElement("button");
    b.textContent = text;
    b.onclick = action;
    return b;
  }
  const stickers = Adventure.stickers;
  const amount = Adventure.label;
  function shop() {
    prefs = load(currentPlayer);
    content.innerHTML = '<h3>Choose a shelf sticker</h3><p role="status"></p><div class="rush-modes"></div>';
    content.querySelector("p").textContent = amount(prefs.coins) + " Moon Coins";
    for (const [icon, price] of stickers) {
      const owned = prefs.owned.includes(icon);
      const label = owned ? (prefs.sticker === icon ? "Take off" : "Wear") : "Buy · " + amount(price);
      const b = button(icon + " " + label, () => {
        if (!owned) {
          if (BigInt(prefs.coins) < price) return;
          prefs.coins = String(BigInt(prefs.coins) - price);
          prefs.owned.push(icon);
        }
        prefs.sticker = prefs.sticker === icon ? "" : icon;
        save();
        renderScores();
        shop();
        Kingdom.cheer(content.querySelector("h3"), "sparkle");
      });
      b.disabled = !owned && BigInt(prefs.coins) < price;
      content.querySelector(".rush-modes").append(b);
    }
    content.append(button("Back to games", menu));
  }
  const cozy = button("No clock", () => {
    run.relax();
    setPaused(false);
    stats();
  });
  cozy.hidden = true;
  pause.after(cozy);
  function renderScores() {
    launch.hidden = !kingdomPlayer() || parentMode;
    const stats = load(currentPlayer || "bell");
    launch.querySelector("span").textContent = stats.sticker + " ★ " + stats.silver + " silver";
    const scores = visiblePlayers().map(player => ({ player, silver: load(player).silver }));
    get("silver-list").replaceChildren(...scores.sort((a,b) => b.silver - a.silver).map(row => {
      const li = document.createElement("li");
      li.textContent = PLAYER_NAMES[row.player] + " · " + row.silver;
      return li;
    }));
  }
  function stop() {
    generation++;
    clearInterval(interval);
    clearTimeout(delay);
    if (dialog.open) window.speechSynthesis?.cancel();
    run = null;
    cozy.hidden = pause.hidden = true;
    paused = false;
    content.inert = false;
    pause.textContent = "Pause";
    dialog.classList.remove("paused");
  }
  function close() {
    stop();
    dialog.close();
    Kingdom.refresh();
    content.replaceChildren();
    renderScores();
  }
  function reset() {
    if (dialog.open) close();
    get("play-quiz").hidden = true;
  }
  back.onclick = close;
  dialog.oncancel = e => { e.preventDefault(); close(); };
  function open(title, isQuiz) {
    get("game-title").textContent = title;
    back.textContent = isQuiz ? "← Back" : get("kingdom").open ? "← Plaza" : "← Shelf";
    dialog.classList.toggle("quiz", isQuiz);
    dialog.showModal();
  }
  function offerQuiz(item, trigger) {
    if (!kingdomPlayer() || parentMode || !storyUnlocked(item)) return;
    const quizKey = playerKey("quiz");
    trigger.hidden = false;
    trigger.textContent = loadSet(quizKey).has(item.image) ? "Quiz ✓" : "Quiz +1 ★";
    trigger.onclick = () => {
      if (parentMode || !kingdomPlayer() || !storyUnlocked(item)) return;
      playAudio?.pause();
      const [prompt, ...choices] = StoryQuiz[item.image];
      content.innerHTML = '<h3></h3><div class="quiz-options"></div><p role="status"></p>';
      content.querySelector("h3").textContent = prompt;
      const status = content.querySelector("p");
      const options = content.querySelector(".quiz-options");
      for (const choice of PuzzleRush.shuffle(choices)) {
        const b = button(choice, () => {
          b.disabled = true;
          if (choice !== choices[0]) {
            b.classList.add("miss");
            status.textContent = "Try another answer!";
            return;
          }
          for (const other of options.children) other.disabled = true;
          b.classList.add("hit");
          const won = loadSet(quizKey);
          if (won.has(item.image)) status.textContent = "✓ Correct! You already have this star.";
          else {
            won.add(item.image);
            saveSet(quizKey, won);
            addStars(1);
            const coins = storyBonus(item,"quiz");
            Kingdom.cheer(b,"star");
            trigger.textContent = "Quiz ✓";
            status.textContent = "✓ Correct! +1 gold star" + (coins ? " · +" + amount(coins) + " Moon Coins" : "");
          }
          content.append(button("Done", close));
        });
        options.append(b);
      }
      open("Story Quiz", true);
    };
  }

  function menu() {
    stop();
    content.innerHTML = '<h3>Pick a challenge</h3><div class="rush-modes"></div><p id="daily"></p><p>Solve five puzzles to open a chest. Get five in a row for an extra star!</p>';
    get("daily").textContent = "Choose a number language any time. Directions stay in English.";
    if (Adventure.progress(prefs) === Adventure.limit) {
      get("daily").nextElementSibling.textContent = "All 1,001 chests found! Keep playing for stars.";
    }
    const badges = [prefs.silver && "🌱 Starter", prefs.comboBadge && "🔥 Five in a row", prefs.owned.length && "🎨 Collector"].filter(Boolean);
    if (currentTheme !== "night") content.append(button("Sticker shop · " + amount(prefs.coins) + " Moon Coins", shop));
    if (badges.length) {
      const line = document.createElement("p");
      line.textContent = badges.join("  ·  ");
      content.append(line);
    }
    const bedtime = currentTheme === "night";
    if (bedtime) {
      content.querySelector("h3").textContent = "☾ A bedtime puzzle";
      get("daily").nextElementSibling.textContent = "You can stop whenever you like.";
    }
    const hints = { calm: "5 puzzles · No timer · Take your time", clock: "60 seconds", strikes: "3 lives · No timer", both: "60 seconds · 3 lives" };
    for (const [id, name] of Object.entries(modes)) {
      if (bedtime && id !== "calm") continue;
      const b = button(name, () => start(id));
      b.dataset.mode = id;
      const label = document.createElement("small");
      label.textContent = bedtime ? hints[id] : hints[id] + " • Best " + (prefs.best[id] || 0);
      b.append(label);
      content.querySelector(".rush-modes").append(b);
    }
  }
  function arena(stickerShop = false) {
    if (parentMode || !kingdomPlayer()) return;
    stopPlay();
    prefs = load(currentPlayer);
    if (stickerShop) shop();
    else menu();
    open("Puzzle Rush", false);
  }
  launch.onclick = () => arena();
  function start(mode) {
    stop();
    const id = generation;
    books = [];
    const played = finishedSet();
    const read = readSet();
    const hidden = profile().hidden;
    for (const item of catalog) {
      if (!(played.has(item.image) || read.has(item.image)) || hidden.includes(item.image) || !storyUnlocked(item)) continue;
      loadSlides(item).then(slides => {
        if (id !== generation) return;
        const scenes = slides.filter(s => s.paragraph).map(s => s.src);
        if (scenes.length >= 2) books.push({ tile: item.tile, scenes });
      });
    }
    run = PuzzleRush.create(mode, todayKey(), prefs);
    pause.hidden = false;
    content.innerHTML = `
      <div class="rush-stats"><span id="score"></span><span id="combo"></span><button id="clock" aria-label="Pause clock"></button><span id="lives"></span></div>
      <div class="rush-board">
        <div><strong id="prompt"></strong> <button id="listen" aria-label="Hear the question">▶ Listen</button></div>
        <div id="clue"></div><div id="answers"></div>
        <div id="result" role="status"></div>
      </div>
      <div class="languages" role="group" aria-label="Number language">
        <button data-lang="en">English</button>
        <button data-lang="es">Spanish</button>
        <button data-lang="ko">Korean</button>
      </div>`;
    for (const b of content.querySelectorAll(".languages button")) {
      b.onclick = () => {
        run.selectLanguage(b.dataset.lang);
        translate();
        save();
      };
    }
    translate();
    get("clock").onclick = () => setPaused(true);
    get("clock").hidden = !Number.isFinite(run.state.ms);
    get("listen").hidden = !window.speechSynthesis;
    get("listen").onclick = speak;
    interval = setInterval(() => {
      if (paused) return;
      run.tick();
      if (run.state.over && run.state.mode !== "calm") finish();
      else updateClock();
    }, 100);
    question();
  }
  function updateClock() {
    const seconds = Math.ceil(run.state.ms / 1000);
    get("clock").hidden = !Number.isFinite(seconds);
    const time = Number.isFinite(seconds) ? seconds + "s" : "";
    if (get("clock").textContent !== time) get("clock").textContent = time;
  }
  function stats() {
    const s = run.state;
    get("score").textContent = s.mode === "calm" ? "Cozy · " + s.score + " / " + s.goal : "Score " + s.score;
    get("combo").textContent = "Combo " + s.combo + " · " + "●".repeat(s.combo % 5) + "○".repeat(5 - s.combo % 5);
    get("lives").textContent = Number.isFinite(s.lives) ? "♥".repeat(s.lives) : "";
    updateClock();
  }
  function translate() {
    window.speechSynthesis?.cancel();
    const { lang, q } = run.state;
    for (const b of content.querySelectorAll(".languages button")) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang);
    }
    if (!q) return;
    const text = PuzzleLanguages.describe(q, lang);
    const prompt = get("prompt");
    prompt.lang = "en";
    prompt.classList.toggle("word-problem", Boolean(text.problem));
    if (text.problem) {
      const action = document.createElement("strong");
      action.textContent = text.problem.verb;
      prompt.replaceChildren(text.problem.lead, action, "?");
    } else prompt.textContent = text.prompt;
    const clue = get("clue");
    clue.dataset.language = lang;
    if (text.parts.length) {
      clue.replaceChildren(...text.parts.map(part => {
        const tag = part.role === "quantity" ? "u" : part.role === "verb" ? "strong" : null;
        if (!tag && part.lang === "en") return part.text;
        const word = document.createElement(tag || "span");
        word.lang = part.lang;
        word.textContent = part.text;
        return word;
      }));
    }
    if (q.type === "order" || q.type === "match") return;
    get("answers").classList.toggle("words",text.answerLang !== "en" || q.type === "translate");
    Array.from(get("answers").children).forEach((b,i) => {
      b.lang = text.answerLang;
      b.textContent = text.labels[i];
    });
  }
  function speak() {
    const { lang, q } = run.state;
    if (!q) return;
    speechSynthesis.cancel();
    const voices = speechSynthesis.getVoices();
    for (const part of PuzzleLanguages.describe(q,lang).spoken) {
      const utterance = new SpeechSynthesisUtterance(part.text);
      utterance.lang = {en:"en-US", es:"es-ES", ko:"ko-KR"}[part.lang];
      utterance.voice = voices.find(v => v.lang.startsWith(part.lang)) || null;
      utterance.rate = 0.85;
      speechSynthesis.speak(utterance);
    }
  }
  async function question() {
    const id = generation;
    const q = run.next(books);
    let puzzle = q;
    const images = new Map();
    if (q.type === "order" || q.type === "match") {
      const sources = q.scene ? [q.scene, ...q.options] : q.options;
      const ready = Promise.all(sources.map(src => {
        const img = new Image();
        img.src = src;
        img.alt = "";
        images.set(src, img);
        return img.decode();
      }));
      let timeout;
      try {
        await Promise.race([ready, new Promise((_, reject) => { timeout = setTimeout(reject, 3500); })]);
      } catch {
        if (id !== generation) return;
        puzzle = run.fallback();
      } finally { clearTimeout(timeout); }
    }
    if (id !== generation) return;
    const clue = get("clue");
    clue.replaceChildren();
    clue.className = puzzle.type;
    if (puzzle.scene) clue.append(images.get(puzzle.scene));

    if (puzzle.type === "count") {
      for (let i = 0; i < puzzle.answer; i++) {
        const star = document.createElement("span");
        star.textContent = "★";
        clue.append(star);
      }
    }
    const answers = get("answers");
    answers.replaceChildren();
    answers.classList.remove("words");
    for (const [i, value] of puzzle.options.entries()) {
      const b = button(value, () => choose(b, value));
      if (images.has(value)) {
        b.replaceChildren(images.get(value));
        b.setAttribute("aria-label", "Picture " + (i + 1));
      }
      answers.append(b);
    }
    get("result").textContent = "";
    run.begin(puzzle);
    save();
    if (paused) run.pause();
    translate();
    stats();
  }
  function choose(b, value) {
    const s = run.state;
    const result = run.answer(value);
    if (result) {
      for (const option of get("answers").children) option.classList.remove("hint", "miss");
    }
    if (!result) return;
    window.speechSynthesis?.cancel();
    prefs.day = s.day;
    b.disabled = true;
    b.classList.add(result === "wrong" ? "miss" : "hit");
    if (s.q.type === "order" && result !== "wrong") b.dataset.step = s.step;
    if (result === "step") { save(); return; }
    if (result === "wrong") {
      Kingdom.nudge(b);
      if (s.over) return finish();
      const correct = s.q.type === "order" ? s.q.answer[s.step] : s.q.answer;
      // Later pictures must still be selectable after the current step.
      if (s.q.type === "order") b.disabled = false;
      get("answers").children[s.q.options.indexOf(correct)].classList.add("hint");
      get("result").textContent = "Try the glowing one!";
      save();
      stats();
      return;
    }
    const reward = s.combo % 5 ? 1 : 2;
    const coins = Adventure.puzzle(prefs, todayKey(), s.lang);
    if (s.over && s.mode === "calm") prefs.cozyWins = (prefs.cozyWins || 0) + 1;
    if (reward === 2) prefs.comboBadge = true;
    prefs.silver += reward;
    const modeScore = s.mode === "calm" ? s.score - (s.goal - 5) : s.score;
    prefs.best[s.mode] = Math.max(modeScore, prefs.best[s.mode] || 0);
    save();
    stats();
    for (const option of get("answers").children) option.disabled = true;
    const chest = coins > Adventure.stepPay;
    get("result").textContent = (reward === 2 ? "Five in a row! " : "✓ ") + "+" + reward + " silver ★" +
      (coins && currentTheme !== "night" ? (chest ? " · 🎁 Chest! +" : " · +") + amount(coins) + " Moon Coins" : "");
    Kingdom.cheer(b, reward === 2 ? "sparkle" : "pop", get("score"));
    delay = setTimeout(() => {
      if (s.over) finish();
      else question();
    }, 850);
  }
  function finish() {
    const s = run.state;
    stop();
    content.innerHTML = '<h3></h3><p></p><div class="rush-modes"></div>';
    const title = s.over && s.mode !== "calm" ? "Nice try!" : "Well done!";
    content.querySelector("h3").textContent = title + " · " + s.score + " right";
    const night = currentTheme === "night";
    content.querySelector("p").textContent = night ? "Sweet dreams!" :
      "Best " + (prefs.best[s.mode] || 0) + " · You earned " + s.silver + " silver ★ · " + amount(prefs.coins) + " Moon Coins saved";
    const options = content.querySelector(".rush-modes");
    options.append(button("Play again", () => start(s.mode)));
    if (!night) {
      options.prepend(button("🏰 Build now", () => { close(); Kingdom.build(); }));
      options.append(button("Change mode", menu), button("Sticker shop", shop));
    } else options.append(button("Done", close));
    renderScores();
  }
  function setPaused(value) {
    if (!run) return;
    paused = value;
    cozy.hidden = !paused || !Number.isFinite(run.state.ms) || run.state.over;
    if (paused) {
      run.pause();
      window.speechSynthesis?.cancel();
    } else run.resume();
    pause.textContent = paused ? "Resume" : "Pause";
    content.inert = paused;
    dialog.classList.toggle("paused", paused);
  }
  pause.onclick = () => setPaused(!paused);
  document.addEventListener("visibilitychange", () => { if (document.hidden) setPaused(true); });
  window.addEventListener("pagehide", () => setPaused(true));
  // Read fresh before each purchase and retain existing Rush fields.
  function wallet() {
    return { places: [null, null, null], treasure: null, ...load(currentPlayer) };
  }
  function storyBonus(item, event, first = true) {
    if (!plazaPlayer() || parentMode || !storyUnlocked(item)) return 0n;
    const data = wallet();
    const coins = Adventure.credit(data,event,item.image,todayKey(),first,currentPlayer === "finn");
    localStorage.setItem(key(currentPlayer), JSON.stringify(data));
    return coins;
  }
  function changeKingdom(change) {
    if (!plazaPlayer() || parentMode || dialog.open) return false;
    try {
      const data = wallet();
      if (!change(data)) return false;
      const value = JSON.stringify(data);
      localStorage.setItem(key(currentPlayer), value);
      return localStorage.getItem(key(currentPlayer)) === value;
    } catch { return false; }
  }
  function recordPicture() {
    changeKingdom(data => {
      data.pictureWins = (data.pictureWins || 0) + 1;
      return true;
    });
  }
  function finnWin(game) {
    if (currentPlayer !== "finn") return 0n;
    let coins = 0n;
    const saved = changeKingdom(data => {
      coins = Adventure.match(data,todayKey(),game);
      return true;
    });
    return saved ? coins : 0n;
  }
  function upgrade(id) {
    if (!kingdomPlayer()) return false;
    return changeKingdom(data => Adventure.upgrade(data, id));
  }
  function validSpot(spot) {
    return Number.isInteger(spot) && spot >= 0 && spot < 9;
  }
  function clearSpot(spot) {
    return changeKingdom(data => {
      if (!validSpot(spot) || !data.places[spot]) return false;
      data.places[spot] = null;
      return true;
    });
  }
  function collect(id, spot) {
    const price = currentPlayer === "finn" ? Adventure.finnPrices[id] : Adventure.price(id);
    if (!price || (id < 80 ? !validSpot(spot) : spot !== null)) return false;
    return changeKingdom(data => {
      const item = "kingdom-" + id;
      if (!data.owned.includes(item)) {
        if (BigInt(data.coins) < price) return false;
        data.coins = String(BigInt(data.coins) - price);
        data.owned.push(item);
      } else if (spot === null) {
        data.treasure = data.treasure === id ? null : id;
      }
      if (spot !== null) {
        data.places[spot] = id;
        if (currentPlayer !== "finn") Adventure.mark(data,todayKey(),"placed");
      }
      return true;
    });
  }
  function toggleStar() {
    if (!kingdomPlayer() || parentMode) return;
    const data = wallet();
    if (!data.christmasGift2026) return;
    data.northStar = !data.northStar;
    localStorage.setItem(key(currentPlayer), JSON.stringify(data));
  }
  // These denominations are public. Only the temporary parent session can
  // authorize a refill, and only for the reader shown at review time.
  const refills = new Map([
    ["CARE-1T", 10n ** 12n], ["CARE-100T", 10n ** 14n],
    ["CARE-1Q", 10n ** 15n], ["CARE-1QT", 10n ** 18n]
  ]);
  const refill = get("refill"), refillForm = get("refill-form");
  const codeInput = get("refill-code"), confirmRefill = get("refill-add");
  const message = get("refill-status");
  let recipient = null, pending = 0n;
  function canRefill() {
    return parentMode && PLAYERS.includes(currentPlayer) && !dialog.open;
  }
  function clearReview() {
    pending = 0n;
    codeInput.value = "";
    confirmRefill.hidden = true;
    refillForm.hidden = false;
    message.textContent = "";
  }
  get("refill-open").onclick = () => {
    if (!canRefill() || refill.open) return;
    clearReview();
    recipient = currentPlayer;
    get("refill-title").textContent = "Refill coins for " + PLAYER_NAMES[recipient];
    refill.showModal();
    codeInput.focus();
  };
  get("refill-close").onclick = () => refill.close();
  refill.onclose = () => {
    recipient = null;
    clearReview();
  };
  refillForm.onsubmit = event => {
    event.preventDefault();
    if (!canRefill() || !refill.open || recipient !== currentPlayer || pending) return;
    pending = refills.get(codeInput.value.trim().toUpperCase()) || 0n;
    codeInput.value = "";
    if (!pending) {
      message.textContent = "Enter a caregiver refill code. Gift cards are separate.";
      codeInput.focus();
      return;
    }
    message.textContent = "Add " + amount(pending) + " (" + pending.toLocaleString("en-US") +
      ") Moon Coins to " + PLAYER_NAMES[recipient] + "’s wallet?";
    refillForm.hidden = true;
    confirmRefill.hidden = false;
    get("refill-close").focus();
  };
  confirmRefill.onclick = () => {
    if (!canRefill() || !refill.open || !pending || currentPlayer !== recipient) return;
    const credit = pending;
    clearReview(); // Consume the confirmation before a second tap can run.
    try {
      const id = key(recipient);
      const data = JSON.parse(localStorage.getItem(id) ?? "{}");
      const balance = String(data.coins ?? "0");
      if (Array.isArray(data) || typeof data !== "object" || !/^\d+$/.test(balance)) throw Error("Invalid wallet");
      data.coins = String(BigInt(balance) + credit);
      const saved = JSON.stringify(data);
      localStorage.setItem(id, saved);
      if (localStorage.getItem(id) !== saved) throw Error("Could not verify wallet");
      message.textContent = "Added " + amount(credit) + ". " + PLAYER_NAMES[recipient] +
        " now has " + BigInt(data.coins).toLocaleString("en-US") + " Moon Coins.";
    } catch {
      message.textContent = "Couldn’t confirm the refill. Check the wallet before trying again.";
    }
    get("refill-close").focus();
  };

  function claimGift(code) {
    if (!kingdomPlayer() || parentMode) return { status: "wrong" };
    const data = wallet();
    let result;
    try {
      const used = GuestReaders.isGuest(currentPlayer) ? GuestReaders.usedGiftCodes(localStorage) : [];
      result = ChristmasGift.redeem(currentPlayer, data, code, used);
    } catch { return {status: "unavailable"}; }
    if (result.status === "success") {
      // Store the credit and the claim marker together: no partial credit or
      // separate 'used' flag if the browser cannot save.
      try { localStorage.setItem(key(currentPlayer), JSON.stringify(data)); }
      catch { return { status: "unavailable" }; }
    }
    return result;
  }
  return { modes, finnWin, recordPicture, reset, offerQuiz, renderScores, arena, wallet, collect, upgrade, clearSpot, storyBonus, toggleStar, claimGift };
})();
