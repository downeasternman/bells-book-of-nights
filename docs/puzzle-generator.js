// The question stores numbers and meanings. Presentation can change language
// without changing the correct choice, the timer or the order of the buttons.
const PuzzleGenerator = (() => {
  const types = ["number", "count", "multiply", "add", "subtract", "divide",
    "missing", "sequence", "compare", "odd", "translate", "money", "story"];
  const pictures = ["order", "match"];
  const key = (lang, type) => lang + ":" + type;
  const initial = lang => lang === "en" ? 3 : 0;
  const ceiling = lang => lang === "en" ? 8 : 4;
  function create(prefs, random, mix) {
    prefs.skills ??= {};
    prefs.recent ??= [];
    prefs.review ??= [];
    prefs.turns ??= 0;
    const pick = values => values[Math.floor(random() * values.length)];
    const int = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1));
    const level = (lang, type) => prefs.skills[key(lang, type)]?.level ?? initial(lang);

    function math(type, lang, pair) {
      const rank = level(lang, type);
      const english = lang === "en";
      const max = english ? [10,20,30,50,65,80,90,95,100][rank] : [10,12,15,20,30][rank];
      const factor = english ? Math.min(12, 4 + rank) : 3 + rank;
      let a = int(1, max);
      let b = int(1, max);
      let value, options, sequence, rule, limit = max;
      const near = [];
      switch (type) {
        case "number":
        case "translate":
          value = a;
          near.push(value + 10, value - 10, Number(String(value).split("").reverse().join("")));
          break;
        case "count":
          limit = english ? Math.min(20, 6 + rank * 2) : 5 + rank;
          value = int(1, limit);
          break;
        case "add":
          a = int(1, max - 1);
          b = int(1, max - a);
          value = a + b;
          near.push(Math.abs(a-b), value - 10, value + 10);
          break;
        case "subtract":
          a = pair ? pair[0] : int(2, max);
          b = pair ? pair[1] : int(1, a - 1);
          value = a - b;
          near.push(a+b, value+10, value-10);
          break;
        case "multiply":
        case "divide":
        case "missing":
        case "money":
        case "story": {
          const x = int(2, factor);
          const y = int(1, factor);
          if (type === "multiply") {
            a = x; b = y; value = x*y;
            limit = factor * factor;
            near.push(value-x, value+x, value-y, value+y, x+y);
          } else {
            a = x*y; b = x; value = y;
            limit = Math.max(4, factor);
            near.push(x, a-x);
          }
          break;
        }
        case "sequence": {
          const doubling = english && rank >= 3 && random() < 0.25;
          b = doubling ? 2 : int(1, Math.min(factor, Math.floor((max-1)/4)));
          a = int(1, doubling ? Math.floor(max/16) : max - b*4);
          sequence = Array.from({length:5}, (_, i) => doubling ? a * 2 ** i : a + b*i);
          value = sequence.pop();
          near.push(value-b, value+b, value-2*b);
          break;
        }
        case "compare": {
          rule = pick(["larger", "smaller"]);
          if (english && rank >= 3) {
            a = int(2, factor);
            b = int(2, factor);
            const product = a*b;
            const c = int(2, factor);
            let d = int(2, factor);
            if (product === c*d) d = d === factor ? d-1 : d+1;
            const left = a + " × " + b;
            const right = c + " × " + d;
            options = mix([left, right]);
            value = (rule === "larger") === (product > c*d) ? left : right;
          } else {
            if (a === b) b = a % max + 1;
            options = mix([a,b]);
            value = rule === "larger" ? Math.max(a,b) : Math.min(a,b);
          }
          break;
        }
        case "odd": {
          const parity = int(0,1);
          const pool = Array.from({length:max}, (_,i)=>i+1);
          value = pick(pool.filter(n=>n%2 === parity));
          options = mix([value, ...mix(pool.filter(n=>n%2 !== parity)).slice(0,3)]);
          rule = parity ? "odd" : "even";
          break;
        }
      }
      if (!options) {
        const candidates = [...mix(near), ...mix([value-1,value+1,value-2,value+2,value-3,value+3])];
        const wrong = [...new Set(candidates)].filter(n=>n>0 && n<=limit && n!==value);
        options = mix([value, ...wrong.slice(0,3)]);
      }
      let signature;
      if (["multiply","add"].includes(type)) signature = [Math.min(a,b), Math.max(a,b)];
      else if (["count","number","translate"].includes(type)) signature = [value];
      else if (type === "sequence") signature = sequence;
      else if (type === "compare" || type === "odd") signature = [rule,...[...options].sort()];
      else signature = [a,b];
      return { type, lang, a, b, rule, sequence, answer:value, options,
        id:type + ":" + signature.join(",") };
    }

    function picture(type, lang, books) {
      const rank = level(lang,type);
      if (type === "match") {
        const choices = mix(books).slice(0, rank >= 4 ? 3 : 2);
        const book = pick(choices);
        const scene = pick(book.scenes);
        return { type, lang, scene, answer:book.tile, options:choices.map(b=>b.tile), id:"match:"+scene };
      }
      const scenes = pick(books).scenes;
      const n = rank >= 6 ? 4 : rank >= 4 ? 3 : 2;
      const selected = mix(scenes).slice(0,n);
      const answer = scenes.filter(src=>selected.includes(src));
      return { type, lang, answer, options:mix(answer), id:"order:"+answer.join(",") };
    }

    function next(lang, books, mathOnly = false) {
      const recent = new Set(prefs.recent);
      // A miss can return after 50 other puzzles, in its original language.
      const due = prefs.review.find(q => q.lang === lang && !recent.has(q.id) &&
        q.due <= prefs.turns && q.rank <= level(lang,q.type));
      if (due && random() < 0.25) return {...due, options:mix(due.options), review:true};
      const available = [...types];
      if (!mathOnly && books.length) available.push("order");
      if (!mathOnly && books.length > 1) available.push("match");
      // Random groups keep coverage broad. History spans restarts and modes.
      const last = prefs.recent.slice(-3).map(id=>id.split(":")[0]);
      const candidates = mix(available.filter(t=>!last.includes(t)));
      const recentTypes = prefs.recent.slice(-8).map(id=>id.split(":")[0]);
      candidates.sort((a,b)=>Number(recentTypes.includes(a))-Number(recentTypes.includes(b)));
      for (const type of candidates) {
        for (let i=0;i<20;i++) {
          const q = pictures.includes(type) ? picture(type,lang,books) : math(type,lang);
          if (!recent.has(q.id)) return q;
        }
      }
      // Exhaustive fallback for a degenerate RNG. These 90 distinct prompts
      // fit even the easiest range, so the last 50 can never exhaust them.
      for (let a=2; a<=10; a++) {
        for (let b=1; b<a; b++) {
          if (!recent.has("subtract:"+a+","+b)) return math("subtract",lang,[a,b]);
          if (!recent.has("compare:larger,"+[a,b].sort().join(","))) {
            return { type:"compare", rule:"larger", lang, options:mix([a,b]), answer:a,
              id:"compare:larger,"+[a,b].sort().join(",") };
          }
        }
      }
    }
    function remember(q) {
      prefs.turns++;
      prefs.recent = [...prefs.recent, q.id].slice(-50);
      prefs.review = prefs.review.filter(item=>item.id!==q.id || item.lang!==q.lang);
    }
    function assess(q, correct) {
      const skill = prefs.skills[key(q.lang,q.type)] ??= {level:initial(q.lang), streak:0};
      if (correct) {
        if (++skill.streak >= 3) {
          skill.level = Math.min(ceiling(q.lang),skill.level+1);
          skill.streak = 0;
        }
      } else {
        skill.streak = 0;
        skill.level = Math.max(0,skill.level-1);
        if (!pictures.includes(q.type)) {
          prefs.review.push({...q, due:prefs.turns+51, rank:skill.level});
          prefs.review = prefs.review.slice(-24);
        }
      }
    }
    return { next, remember, assess };
  }
  return { create, types };
})();
if (typeof module !== "undefined") module.exports = PuzzleGenerator;
