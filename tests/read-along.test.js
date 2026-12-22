const test = require("node:test");
const assert = require("node:assert/strict");
const { captions, indexAt } = require("../docs/read-along");
const catalog = require("../docs/catalog.json");

test("all spoken words follow the printed paragraphs, dialogue and moral", () => {
  assert.equal(catalog.length, 91);
  for (const item of catalog) {
    const timings = require("../docs/" + item.timings);
    const story = require("../docs/" + item.story);
    const fullText = [...story.paragraphs, story.moral].join(" ");
    const lines = captions(timings);
    const words = lines.flatMap(s => s.words);
    assert.equal(words.map(w => w.display).join(" "), fullText, item.title);
    const normal = text => text.toLowerCase().replace(/[^a-z0-9]/g, "");
    assert.equal(normal(words.map(w => w.text).join("")), normal(fullText), item.title);
    let previous = -1;
    for (const word of words) {
      assert.ok(previous < word.startMs && word.startMs < word.endMs && word.endMs <= timings.durationMs, item.title);
      previous = word.startMs;
    }
    for (const cue of require("../docs/" + item.slides).slice(1)) {
      assert.equal(cue.startMs, timings.paragraphs[cue.paragraph - 1].startMs, item.title);
    }
  }
});

test("seeking to a gap keeps the last line and seeking backwards selects the earlier one", () => {
  const lines = [{startMs: 90}, {startMs: 2000}, {startMs: 4100}];
  for (const [time, index] of [[0, 0], [90, 0], [1999, 0], [2000, 1], [8888, 2], [4099, 1], [1, 0]]) {
    assert.equal(indexAt(lines, time), index);
  }
});
