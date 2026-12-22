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
    assert.equal(new Set(q.options).size,4);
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
  const deck = Array.from({length:5},()=>r.next(books));
  assert.equal(new Set(deck.map(q=>q.type)).size,5);
  const q = deck.find(q=>q.type==="order");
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
