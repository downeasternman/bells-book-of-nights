// The modal keeps shelf and playback controls inert while a game is open.
const Games = (() => {
  const get = id => document.getElementById(id);
  const dialog = get("game");
  const content = get("game-content");
  const back = get("game-back");
  const pause = get("game-pause");
  const launch = get("rush-open");
  const modes = { clock: "Beat the Clock", strikes: "Three Strikes", both: "Both" };
  const key = player => "bell-nights-rush-v1-" + player;
  let prefs, run, interval, delay, books, paused, generation = 0;
  function load(player) {
    return { es: true, ko: true, silver: 0, best: {}, ...JSON.parse(localStorage.getItem(key(player)) || "{}") };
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
  function renderScores() {
    launch.hidden = currentPlayer !== "bell" || parentMode;
    launch.querySelector("span").textContent = "★ " + load("bell").silver + " silver";
    const scores = PLAYERS.map(player => ({ player, silver: load(player).silver }));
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
    pause.hidden = true;
    paused = false;
    content.inert = false;
    pause.textContent = "Pause";
    dialog.classList.remove("paused");
  }
  function close() {
    stop();
    dialog.close();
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
    back.textContent = isQuiz ? "← Back" : "← Shelf";
    dialog.classList.toggle("quiz", isQuiz);
    dialog.showModal();
  }
  function offerQuiz(item, trigger) {
    if (currentPlayer !== "bell" || parentMode || !storyUnlocked(item)) return;
    const quizKey = playerKey("quiz");
    trigger.hidden = false;
    trigger.textContent = loadSet(quizKey).has(item.image) ? "Quiz ✓" : "Quiz +1 ★";
    trigger.onclick = () => {
      if (parentMode || currentPlayer !== "bell" || !storyUnlocked(item)) return;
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
            playSfx("star");
            trigger.textContent = "Quiz ✓";
            status.textContent = "✓ Correct! +1 gold star";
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
    content.innerHTML = '<h3>Pick a challenge</h3><div class="rush-modes"></div><p id="daily"></p><p>Earn a silver star for each answer you get right. Get five in a row for a bonus!</p>';
    get("daily").textContent = prefs.day !== todayKey() ? "First rush today · English only" : "Mix languages as you play";
    const hints = { clock: "60 seconds", strikes: "3 lives · No timer", both: "60 seconds · 3 lives" };
    for (const [id, name] of Object.entries(modes)) {
      const b = button(name, () => start(id));
      b.dataset.mode = id;
      const label = document.createElement("small");
      label.textContent = hints[id] + " • Best " + (prefs.best[id] || 0);
      b.append(label);
      content.querySelector(".rush-modes").append(b);
    }
  }
  launch.onclick = () => {
    if (parentMode || currentPlayer !== "bell") return;
    stopPlay();
    prefs = load(currentPlayer);
    menu();
    open("Puzzle Rush", false);
  };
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
      <div class="rush-stats"><span id="score"></span><span id="combo"></span><span id="clock"></span><span id="lives"></span></div>
      <div class="rush-board">
        <div><strong id="prompt"></strong> <button id="listen" aria-label="Hear the question">▶ Listen</button></div>
        <div id="clue"></div><div id="answers"></div>
        <div id="result" role="status"></div>
      </div>
      <div class="languages"><span></span><button lang="es">Español</button><button lang="ko">한국어</button></div>`;
    content.querySelector(".languages span").textContent = run.state.english ? "Next rush" : "English +";
    for (const b of content.querySelectorAll(".languages button")) {
      b.onclick = () => {
        run.toggle(b.lang);
        save();
        translate();
      };
    }
    get("listen").hidden = !window.speechSynthesis;
    get("listen").onclick = speak;
    interval = setInterval(() => {
      if (paused) return;
      run.tick();
      if (run.state.over) finish();
      else updateClock();
    }, 100);
    question();
  }
  function updateClock() {
    const seconds = Math.ceil(run.state.ms / 1000);
    const time = Number.isFinite(seconds) ? seconds + "s" : "";
    if (get("clock").textContent !== time) get("clock").textContent = time;
  }
  function stats() {
    const s = run.state;
    get("score").textContent = "Score " + s.score;
    get("combo").textContent = "Combo " + s.combo + " · " + "●".repeat(s.combo % 5) + "○".repeat(5 - s.combo % 5);
    get("lives").textContent = Number.isFinite(s.lives) ? "♥".repeat(s.lives) : "";
    updateClock();
  }
  function translate() {
    window.speechSynthesis?.cancel();
    const { lang, q } = run.state;
    for (const b of content.querySelectorAll(".languages button")) b.setAttribute("aria-pressed", prefs[b.lang]);
    if (!q) return;
    get("prompt").lang = lang;
    get("prompt").textContent = PuzzleLanguages.words[lang][q.type];
    if (q.type === "number") {
      get("clue").lang = lang;
      get("clue").textContent = PuzzleLanguages.number(q.answer, lang);
    }
  }
  function speak() {
    const { lang, q } = run.state;
    if (!q) return;
    const locale = {en:"en-US", es:"es-ES", ko:"ko-KR"}[lang];
    const extra = q.type === "number" ? get("clue").textContent :
      q.factors ? q.factors.map(n => PuzzleLanguages.number(n, lang)).join(" " + PuzzleLanguages.words[lang].times + " ") : "";
    const utterance = new SpeechSynthesisUtterance(get("prompt").textContent + ". " + extra);
    utterance.lang = locale;
    utterance.voice = speechSynthesis.getVoices().find(v => v.lang.startsWith(lang)) || null;
    utterance.rate = 0.85;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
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
    if (puzzle.factors) clue.textContent = puzzle.factors.join(" × ") + " = ?";
    if (puzzle.type === "count") {
      for (let i = 0; i < puzzle.answer; i++) {
        const star = document.createElement("span");
        star.textContent = "★";
        clue.append(star);
      }
    }
    const answers = get("answers");
    answers.replaceChildren();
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
    if (paused) run.pause();
    translate();
    stats();
  }
  function choose(b, value) {
    const s = run.state;
    const result = run.answer(value);
    if (!result) return;
    window.speechSynthesis?.cancel();
    prefs.day = s.day;
    b.disabled = true;
    b.classList.add(result === "wrong" ? "miss" : "hit");
    if (s.q.type === "order" && result !== "wrong") b.dataset.step = s.step;
    if (result === "step") { save(); return; }
    const right = result === "right";
    const reward = right ? (s.combo % 5 ? 1 : 2) : 0;
    prefs.silver += reward;
    prefs.best[s.mode] = Math.max(s.score, prefs.best[s.mode] || 0);
    save();
    stats();
    for (const option of get("answers").children) option.disabled = true;
    get("result").textContent = right ? "✓ +" + reward + " silver ★" : "✗ Keep going!";
    if (!right) {
      const q = s.q;
      q.options.forEach((v, i) => {
        const option = get("answers").children[i];
        if (q.type === "order") option.dataset.step = q.answer.indexOf(v) + 1;
        else if (q.answer === v) option.classList.add("hit");
      });
    }
    if (s.over) return finish();
    delay = setTimeout(question, right ? 450 : 1050);
  }
  function finish() {
    const s = run.state;
    stop();
    content.innerHTML = '<h3></h3><p></p><div class="rush-modes"></div>';
    content.querySelector("h3").textContent = modes[s.mode] + " · " + s.score + " right";
    content.querySelector("p").textContent = "Best " + (prefs.best[s.mode] || 0) + " · +" + s.silver + " silver ★";
    content.querySelector(".rush-modes").append(button("Play again", () => start(s.mode)), button("Change mode", menu));
    renderScores();
  }
  function setPaused(value) {
    if (!run) return;
    paused = value;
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
  return { reset, offerQuiz, renderScores };
})();
