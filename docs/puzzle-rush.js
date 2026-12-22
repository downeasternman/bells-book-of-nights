const PuzzleRush = (() => {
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
      mode, day, goal: 5, english: prefs.day !== day, score: 0, combo: 0, silver: 0,
      lives: ["clock","calm"].includes(mode) ? Infinity : 3, ms: ["strikes","calm"].includes(mode) ? Infinity : 60000,
      over: false, active: false, lang: "en", step: 0,
    };
    let start = null;
    let deck = [];
    const pick = items => items[Math.floor(random() * items.length)];
    const mix = items => shuffle(items, random);
    const languages = () => state.english ? ["en"] : ["en", "es", "ko"].filter(l => l === "en" || prefs[l]);
    function toggle(lang) {
      if (lang === "en") {
        state.lang = "en";
        return;
      }
      prefs[lang] = !prefs[lang];
      if (state.english) return;
      if (prefs[lang]) state.lang = lang;
      else if (state.lang === lang) state.lang = pick(languages());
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
    function math(type) {
      const level = Math.floor(state.score / 4);
      const max = type === "count" ? Math.min(20, 5 + level * 5) : Math.min(100, 10 + level * 15);
      let value = 1 + Math.floor(random() * max);
      let factors;
      if (type === "multiply") {
        const a = pick([2, 5, 10, 3, 4, 6, 7, 8, 9, 11, 12].slice(0, 3 + level * 2));
        const b = 1 + Math.floor(random() * Math.min(12, 5 + level * 2));
        value = a * b;
        factors = [a, b];
      }
      const limit = factors ? 144 : max;
      const wrong = Array.from({length: limit}, (_, i) => i + 1)
        .filter(n => n !== value && Math.abs(n - value) <= (factors ? 12 : 5));
      return { type, factors, answer: value, options: mix([value, ...mix(wrong).slice(0, 3)]) };
    }
    function next(books) {
      if (!deck.length) {
        deck = mix(["number", "count", "multiply"]);
        if (books.length) deck.splice(1, 0, "order");
        if (books.length > 1) deck.push("match");
      }
      const type = deck.shift();
      if (type === "match" && books.length > 1) {
        const choices = mix(books).slice(0, state.score < 5 ? 2 : 3);
        const book = pick(choices);
        return { type, scene: pick(book.scenes), answer: book.tile, options: choices.map(b => b.tile) };
      }
      if (type === "order" && books.length) {
        const scenes = pick(books).scenes;
        const count = Math.min(scenes.length, 2 + Math.min(2, Math.floor(state.score / 6)));
        const answer = Array.from({length: count}, (_, i) => scenes[Math.round(i * (scenes.length - 1) / (count - 1))]);
        const options = mix(answer);
        if (options.every((v,i) => v === answer[i])) options.reverse();
        return { type, answer, options };
      }
      return math(["number", "count", "multiply"].includes(type) ? type : "number");
    }
    function begin(q) {
      state.q = q;
      state.lang = pick(languages());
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
    return { state, relax, tick, pause, resume, toggle, next, begin, answer, fallback: () => math("number") };
  }
  return { create, shuffle };
})();
if (typeof module !== "undefined") module.exports = PuzzleRush;
