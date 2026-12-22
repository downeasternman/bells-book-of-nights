const test = require("node:test");
const assert = require("node:assert/strict");
const access = require("../docs/access.js");
const catalog = require("../docs/catalog.json");
const key = "bell-nights-access-v2";
const backup = "bell-nights-before-access-v2";
const before = new Date(2026, 11, 25);
const codes = { age: { "3+": "bell", "5+": "bell", "6+": "bell", parent: "adult" }, stories: { 4: "gift", 11: "other" } };

function memory(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    get length() { return map.size; },
    key: i => [...map.keys()][i],
    getItem: k => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
  };
}
function count(player, profile, now = before) {
  return catalog.filter(item => access.status(player, profile, item, now) === "open").length;
}

test("every older story needs a reward regardless of media availability", () => {
  const { bell, finn } = access.migrate(memory());
  assert.equal(count("bell", bell), 5);
  assert.equal(count("finn", finn), 5);
  assert.equal(bell.firstUnlock, false);
  bell.rank = 5;
  assert.equal(count("bell", bell), 17);
  const rewards = require("../docs/unlocks.json").stories;
  for (const item of catalog) {
    const older = ["5+", "6+"].includes(item.age);
    assert.equal(Boolean(rewards[item.image]), older);
    const bare = { age: item.age, image: item.image };
    assert.equal(access.status("bell", bell, bare, new Date(2028, 0)), older ? "reward" : "open");
  }
  bell.earned.push(4);
  assert.equal(count("bell", bell), 18);
  assert.equal(count("finn", finn), 5);
});

test("midnight is local time and only changes the intended shelf", () => {
  const { bell, finn } = access.migrate(memory());
  const march = new Date(2027, 2, 5);
  const may = new Date(2027, 4, 14);
  assert.equal(count("finn", finn, new Date(+march - 1)), 5);
  assert.equal(count("finn", finn, march), 17);
  assert.equal(count("bell", bell, march), 5);
  assert.equal(count("finn", finn, may), 17);
  const older = catalog.find(item => item.age === "6+");
  assert.equal(access.status("bell", bell, older, new Date(+may - 1)), "2027-05-14");
  assert.equal(access.status("bell", bell, older, may), "reward");
  assert.equal(access.status("finn", finn, older, may), "older");
  bell.earned.push(older.image);
  assert.equal(access.status("bell", bell, older, may), "open");
  assert.equal(access.status("bell", bell, older, before), "2027-05-14");
});

test("shelf and story codes are independent and cannot cross profiles or dates", () => {
  const { bell, finn } = access.migrate(memory());
  const story = { age: "5+", image: 4 };
  const result = (hash, item = story) => access.redeem("bell", bell, item, hash, codes, before);
  assert.equal(result("adult", null), "parent");
  assert.equal(result("adult", { age: "6+" }), "parent");
  assert.equal(result("bell", { age: "6+" }), "wrong");
  assert.equal(result("gift", { age: "6+", image: 4 }), "wrong");
  assert.equal(result("gift"), "wrong");
  assert.equal(result("bell"), "shelf");
  assert.equal(access.redeem("finn", finn, story, "bell", codes, before), "wrong");
  bell.rank = 5;
  assert.equal(result("bell"), "shelf-open");
  assert.equal(result("other"), "wrong");
  assert.equal(result("gift"), "reward");
  bell.earned.push(4);
  assert.equal(result("gift"), "already");
  assert.equal(result("gift", { age: "5+", image: 11 }), "used");
  assert.equal(access.redeem("finn", finn, story, "gift", codes, before), "wrong");
});

test("back up only the app, preserve progress, discard shared grants and permanent overrides", () => {
  const old = {
    "bell-nights-stars-finn": "30", "bell-nights-played-bell": "[4]",
    "bell-nights-streak-bell": "9", "bell-nights-read-finn": "[5]",
    "bell-nights-continue-bell": "4", "bell-nights-night-owl-bell": "1",
    "bell-nights-unlock-bell": "6", "bell-nights-unlock-finn": "6",
    "bell-nights-unlocked": JSON.stringify(catalog.map(i => i.image)), "bell-nights-trash": "[5]",
  };
  const storage = memory({ ...old, unrelated: "skip" });
  const data = access.migrate(storage);
  assert.deepEqual(JSON.parse(storage.getItem(backup)), old);
  for (const [k, v] of Object.entries(old)) assert.equal(storage.getItem(k), v);
  for (const child of [data.bell, data.finn]) {
    assert.deepEqual(child, { rank: 2, earned: [], hidden: [5], firstUnlock: true });
  }
  access.update(storage, "bell", child => {
    child.rank = 5;
    child.earned.push(4);
    child.hidden = [];
  });
  const reloaded = access.migrate(storage);
  assert.deepEqual(reloaded.bell.earned, [4]);
  assert.deepEqual(reloaded.finn, data.finn);
  assert.deepEqual(JSON.parse(storage.getItem(backup)), old);
});

test("legacy Bell shelf access survives for ranks 3 and 5 only", () => {
  for (const rank of ["3", "5", "7", "NaN"]) {
    const { bell } = access.migrate(memory({ "bell-nights-unlock-bell": rank }));
    assert.equal(bell.rank, ["3", "5"].includes(rank) ? Number(rank) : 2);
  }
});

test("blocked and silently failed writes stop migration before touching legacy data", () => {
  for (const silent of [true, false]) {
    const storage = memory({ "bell-nights-stars-bell": "8" });
    storage.setItem = () => { if (!silent) throw new Error("blocked"); };
    assert.throws(() => access.migrate(storage));
    assert.equal(storage.getItem(key), null);
    assert.equal(storage.getItem("bell-nights-stars-bell"), "8");
  }
});

test("a retry after interruption reuses the original backup, malformed data never resets profiles", () => {
  const storage = memory({ "bell-nights-unlock-bell": "3" });
  const write = storage.setItem;
  storage.setItem = (k, v) => {
    if (k === key) throw new Error("interrupted");
    write(k, v);
  };
  assert.throws(() => access.migrate(storage));
  const saved = storage.getItem(backup);
  storage.setItem = write;
  assert.equal(access.migrate(storage).bell.rank, 3);
  assert.equal(storage.getItem(backup), saved);
  write(key, "{");
  assert.throws(() => access.migrate(storage));
  assert.equal(storage.getItem(key), "{");
});

test("rolling back reads the original access keys and returning preserves new rewards", () => {
  const legacy = {
    "bell-nights-unlock-bell": "3", "bell-nights-unlock-finn": "2",
    "bell-nights-trash": "[5]", "bell-nights-unlocked": "[5,10]",
  };
  const storage = memory(legacy);
  access.migrate(storage);
  access.update(storage, "bell", child => {
    child.rank = 5;
    child.earned.push(4);
    child.hidden = [];
  });
  for (const [k, v] of Object.entries(legacy)) assert.equal(storage.getItem(k), v);
  storage.setItem("bell-nights-unlocked", "[5,10,11]");
  storage.setItem("bell-nights-stars-bell", "13");
  assert.deepEqual(access.migrate(storage).bell.earned, [4]);
  assert.equal(storage.getItem("bell-nights-stars-bell"), "13");
  assert.deepEqual(JSON.parse(storage.getItem(backup)), legacy);
});
