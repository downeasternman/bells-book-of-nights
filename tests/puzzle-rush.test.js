const test = require("node:test");
const assert = require("node:assert/strict");
const {create} = require("../docs/puzzle-rush.js");
const {number} = require("../docs/puzzle-languages.js");
const catalog = require("../docs/catalog.json");
const fs = require("node:fs");
const vm = require("node:vm");

test("91 stories have unique questions with three distinct choices", () => {
  const questions = vm.runInNewContext(fs.readFileSync(require.resolve("../docs/story-quiz.js"), "utf8") + ";StoryQuiz");
  assert.equal(new Set(Object.values(questions).map(q => q[0])).size, 91);
  for (const book of catalog) {
    const row = questions[book.image];
    assert.equal(row.length, 4);
    assert.equal(new Set(row.slice(1)).size, 3);
  }
});
test("all numbers are distinct and complete in each language", () => {
  for (const lang of ["en","es","ko"]) {
    const values = Array.from({length:144}, (_, i) => number(i+1,lang));
    assert.equal(new Set(values).size, 144);
    assert.ok(values.every(v => v && !v.includes("undefined")));
  }
  assert.deepEqual([10,11,20,42,100].map(n => number(n,"ko")), ["십","십일","이십","사십이","백"]);
  assert.deepEqual([16,22,26,42,100].map(n => number(n,"es")), ["dieciséis","veintidós","veintiséis","cuarenta y dos","cien"]);
});
test("paused time is free, expired answers do not count, all end conditions work", () => {
  for (const mode of ["both","clock","strikes"]) {
    let t = 0;
    const r = create(mode, "d", {}, () => t);
    const q = r.next([]);
    r.begin(q);
    r.pause();
    t += 90000;
    assert.equal(r.answer(q.answer), undefined);
    r.resume();
    assert.equal(r.answer(q.answer), "right");
    assert.equal(r.answer(q.answer), undefined);
    assert.equal(r.state.score,1);
    r.begin(q);
    t += 60001;
    r.answer(q.answer);
    assert.equal(r.state.over, mode !== "strikes");
    const other = create(mode, "d", {});
    for (let i=0;i<3;i++) {
      other.begin(q);
      other.answer(q.options.find(v => v !== q.answer));
    }
    assert.equal(other.state.over, mode !== "clock");
  }
});
test("language changes preserve the puzzle, first rush and combo rewards", () => {
  const prefs = {day:"today",es:true,ko:true};
  const r = create("clock","today",prefs,()=>0);
  for (let i=0;i<10;i++) {
    const q = r.next([]);
    assert.equal(new Set(q.options).size,q.type === "compare" ? 2 : 4);
    r.begin(q);
    r.toggle("ko");
    r.toggle("ko");
    assert.equal(r.state.lang,"ko");
    assert.equal(r.state.q,q);
    r.answer(q.answer);
  }
  assert.equal(r.state.silver,12);
  const first = create("both","tomorrow",prefs);
  first.begin(first.next([]));
  first.toggle("es");
  assert.equal(first.state.lang,"en");
});
test("story order takes all steps and rejects repeated taps", () => {
  const r = create("both","a",{});
  const books = [{scenes:["a","b","c"], tile:"x"},{scenes:["d","e"], tile:"y"}];
  let q;
  for (let i=0;i<500 && q?.type!=="order";i++) q = r.next(books);
  assert.equal(q.type,"order");
  r.begin(q);
  assert.equal(r.answer(q.answer[0]),"step");
  assert.equal(r.answer(q.answer[0]),undefined);
  assert.equal(r.state.silver,0);
  assert.equal(r.answer(q.answer[1]),"right");
  assert.equal(r.state.silver,1);
});

test("switching out of Extreme preserves the current puzzle and earned rewards", () => {
  let now = 0;
  const r = create("both","today",{},()=>now);
  for (let i=0;i<3;i++) {
    const q = r.next([]);
    r.begin(q);
    r.answer(q.answer);
  }
  const q = r.next([]);
  r.begin(q);
  r.pause();
  r.relax();
  now += 90000;
  assert.equal(r.state.q,q);
  assert.equal(r.state.silver,3);
  for (let i=0;i<4;i++) {
    assert.equal(r.answer(q.options.find(v=>v!==q.answer)),"wrong");
    assert.equal(r.state.over,false);
  }
  assert.equal(r.answer(q.answer),"right");
  assert.equal(r.state.silver,4);
  assert.equal(r.state.ms,Infinity);
  assert.equal(r.state.goal,8);
});

const { describe } = require("../docs/puzzle-languages.js");
const generator = require("../docs/puzzle-generator.js");
const { shuffle } = require("../docs/puzzle-rush.js");
function seeded() {
  let seed = 123;
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

test("all skills generate solvable puzzles with distinct translations and no repeats across restarts", () => {
  const random = seeded();
  const prefs = {day:"today",es:true,ko:true};
  const seen = new Set();
  for (let i=0;i<1000;i++) {
    const r = create("calm","today",prefs,()=>0,random);
    for (let j=0;j<5;j++) {
      const q = r.next([]);
      assert.ok(!prefs.recent.includes(q.id),q.id);
      seen.add(q.lang+":"+q.type);
      const {a,b,answer,options,type} = q;
      assert.ok(options.includes(answer));
      for (const lang of ["en","es","ko"]) {
        const text = describe(q,lang);
        assert.ok(text.prompt && !text.speech.includes("undefined"));
        assert.equal(new Set(text.labels).size,options.length);
      }
      if (type==="add") assert.equal(answer,a+b);
      if (type==="subtract") assert.equal(answer,a-b);
      if (type==="multiply") assert.equal(answer,a*b);
      if (["missing","money","story","divide"].includes(type)) assert.equal(answer*b,a);
      if (type==="sequence") {
        const [x,y,z,t] = q.sequence;
        assert.equal(answer, z-y===y-x ? t+y-x : 2*t);
      }
      if (type==="compare") {
        const value = v=>String(v).split(" × ").reduce((a,b)=>a*Number(b),1);
        assert.notEqual(value(options[0]),value(options[1]));
        assert.equal(value(answer), (q.rule==="larger" ? Math.max : Math.min)(...options.map(value)));
      }
      if (type==="odd") assert.deepEqual(options.filter(v=>v%2===Number(q.rule==="odd")),[answer]);
      if (q.lang!=="en" && ["number","translate"].includes(type)) assert.ok(answer<=30);
      r.begin(q);
      assert.equal(r.answer(answer),"right");
    }
    assert.equal(prefs.recent.length,Math.min(50,(i+1)*5));
  }
  assert.equal(seen.size,generator.types.length*3);
});
test("misses ease one skill, hints and retries cannot increase mastery, missed questions return later", () => {
  const random = seeded();
  const prefs = {day:"today",es:true,ko:true};
  const g = generator.create(prefs,random,values=>shuffle(values,random));
  const q = g.next("ko",[]);
  const key = "ko:"+q.type;
  for (let i=0;i<3;i++) g.assess(q,true);
  assert.equal(prefs.skills[key].level,1);
  const r = create("clock","today",prefs,()=>0,random);
  r.begin(q);
  r.hint();
  assert.equal(r.state.lang,"en");
  assert.equal(r.state.q,q);
  assert.ok(prefs.ko);
  r.answer(q.answer);
  assert.equal(prefs.skills[key].streak,0);
  r.begin(q);
  r.answer(q.options.find(v=>v!==q.answer));
  r.answer(q.answer);
  assert.deepEqual(prefs.skills[key],{level:0,streak:0});
  for (let i=0;i<51;i++) {
    const next = g.next("ko",[]);
    assert.notEqual(next.id,q.id);
    g.remember(next);
  }
  let due;
  for (let i=0;i<100 && !due?.review;i++) due = g.next("ko",[]);
  assert.ok(due.review);
  assert.equal(due.id,q.id);
  g.remember(due);
  assert.equal(prefs.review.length,0);
});
test("two-picture order varies the position of the earliest scene", () => {
  const random = seeded();
  const r = create("calm","a",{},()=>0,random);
  const first = new Set();
  for (let i=0;i<1000;i++) {
    const q = r.next([{tile:"x",scenes:["a","b","c"]}]);
    if (q.type==="order") first.add(q.options.indexOf(q.answer[0]));
  }
  assert.equal(first.size,2);
});

test("skill levels persist by subject and language across reloads", () => {
  const random = seeded();
  const prefs = {};
  const g = generator.create(prefs, random, values=>shuffle(values,random));
  for (const lang of ["en","ko","es"]) {
    const q = {type:"number",lang};
    for (let i=0;i<(lang==="en" ? 6 : lang==="ko" ? 3 : 0);i++) g.assess(q,true);
  }
  const stored = JSON.parse(JSON.stringify(prefs));
  const resumed = generator.create(stored,random,values=>shuffle(values,random));
  assert.equal(stored.skills["en:number"].level,5);
  assert.equal(stored.skills["ko:number"].level,1);
  assert.equal(stored.skills["es:number"],undefined);
  const maxima = {};
  for (const lang of ["en","ko","es"]) {
    for (let i=0;i<2000;i++) {
      const q = resumed.next(lang,[]);
      if (q.type==="number") maxima[lang] = Math.max(maxima[lang] || 0,q.answer);
      if (q.type==="multiply" && lang!=="en") assert.ok(q.a<=3 && q.b<=3);
    }
  }
  assert.deepEqual(maxima,{en:80,ko:12,es:10});
});

test("even a stuck random source cannot repeat a recent prompt", () => {
  const prefs = {};
  const r = create("clock","today",prefs,()=>0,()=>0);
  for (let i=0;i<150;i++) {
    const q = r.next([]);
    assert.ok(!prefs.recent.includes(q.id));
    r.begin(q);
    r.answer(q.answer);
  }
});
