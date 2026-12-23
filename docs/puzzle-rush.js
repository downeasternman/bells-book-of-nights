const PuzzleRush = (() => {
  const generator = typeof module !== "undefined" ? require("./puzzle-generator.js") : PuzzleGenerator;
  function shuffle(items, random = Math.random) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function create(mode, day, prefs, now = () => performance.now(), random = Math.random) {
    const state = {
      mode, day, goal: 5, score: 0, combo: 0, silver: 0,
      lives: ["clock","calm"].includes(mode) ? Infinity : 3, ms: ["strikes","calm"].includes(mode) ? Infinity : 60000,
      over: false, active: false, lang: ["es","ko"].includes(prefs.numberLanguage) ? prefs.numberLanguage : "en", step: 0,
    };
    let start = null;
    let assessed = false;
    const mix = items => shuffle(items, random);
    const practice = generator.create(prefs, random, mix);
    function selectLanguage(lang) {
      if (!["en","es","ko"].includes(lang) || state.lang === lang) return;
      // Seeing the same puzzle in two languages can be a hint. It still
      // earns coins, but should not count toward independent mastery.
      if (state.active) state.hinted = true;
      state.lang = prefs.numberLanguage = lang;
    }
    function tick() {
      if (start === null) return;
      const time = now();
      state.ms = Math.max(0, state.ms - (time - start));
      start = time;
      if (!state.ms) state.over = true;
    }
    function pause() {
      tick();
      start = null;
    }
    function resume() {
      if (state.active && !state.over && start === null) start = now();
    }
    function relax() {
      state.ms = state.lives = Infinity;
      state.mode = "calm";
      state.goal = state.score + 5;
      state.over = false;
      resume();
    }
    function next(books) {
      return practice.next(state.lang, books);
    }
    function begin(q) {
      state.q = q;
      // A language button can be tapped while a picture is decoding.
      state.hinted = q.lang !== state.lang;
      assessed = false;
      practice.remember(q);
      state.step = 0;
      state.active = true;
      resume();
    }
    function answer(value) {
      tick();
      if (state.over || !state.active || start === null) return;
      const q = state.q;
      if (!q.options.includes(value)) return;
      const order = q.type === "order";
      if (order && q.answer.indexOf(value) < state.step) return;
      const right = value === (order ? q.answer[state.step] : q.answer);
      if (right && order && ++state.step < q.answer.length) return "step";
      pause();
      state.active = false;
      // Retries still earn stars. Only an independent first attempt advances a skill.
      if (!assessed && state.lang === q.lang && !state.hinted) practice.assess(q, right);
      assessed = true;
      if (right) {
        state.score++;
        state.combo++;
        if (state.mode === "calm" && state.score === state.goal) state.over = true;
        state.silver += state.combo % 5 === 0 ? 2 : 1;
      } else {
        state.combo = 0;
        state.active = true;
        if (--state.lives === 0) state.over = true;
        else resume();
      }
      return right ? "right" : "wrong";
    }
    return { state, relax, tick, pause, resume, selectLanguage, next, begin, answer, fallback: () => practice.next(state.lang, [], true) };
  }
  return { create, shuffle };
})();
if (typeof module !== "undefined") module.exports = PuzzleRush;
