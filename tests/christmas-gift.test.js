const { test } = require("node:test");
const assert = require("node:assert/strict");
const { redeem } = require("../docs/christmas-gift");
const access = require("../docs/access");
const codes = ["GOLD-TIGER", "MOON-OWL", "RUBY-CROWN", "MAGIC-LAMP", "SILK-CARPET", "PALACE-KEY"];
test("a Bell gift adds to his actual wallet once, preserving his inventory and progress fields", () => {
  const wallet = { coins: "42", owned: ["kingdom-73"], places: [73,null,null], silver: 17, best: { calm: 5 } };
  const before = structuredClone(wallet);
  for (const code of [...codes, "bad", "", "BELL-1002"]) {
    assert.equal(redeem("bell", wallet, code).status, "wrong");
    assert.deepEqual(wallet, before);
  }
  assert.equal(redeem("bell", wallet, " bell-1001 ").status, "success");
  assert.deepEqual(wallet, {...before, coins:"42642", christmasGift2026:true, economy:2});
  assert.equal(redeem("bell", wallet, "BELL-1001").status, "already");
  assert.equal(wallet.coins, "42642");
});
test("each invitation works in its own guest browser but cannot stack with other cards", () => {
  for (const code of codes) {
    const wallet = {coins:"0"};
    assert.equal(redeem("guest", wallet, "BELL-1001").status, "wrong");
    assert.equal(redeem("guest", wallet, code).status, "success");
    for (const other of codes) assert.equal(redeem("guest", wallet, other).status, "already");
    assert.equal(wallet.coins, "18470");
  }
  const wallet = {coins:"42"};
  assert.equal(redeem("finn", wallet, "BELL-1001").status, "wrong");
  assert.equal(redeem("finn", wallet, codes[0]).status, "wrong");
  assert.equal(redeem("finn", wallet, "FINN-STAR").status, "success");
  assert.equal(wallet.coins, "90");
});
test("guest access is independent of gifts and never accepts parent or story codes", () => {
  const profile = {rank:3,earned:[],hidden:[],firstUnlock:false};
  const old = {age:"6+",image:4};
  assert.equal(access.status("guest", profile, {age:"2+"}), "open");
  assert.equal(access.status("guest", profile, {age:"3+"}), "open");
  assert.equal(access.status("guest", profile, {age:"5+"}), "older");
  assert.equal(access.status("guest", profile, old), "older");
  assert.equal(access.redeem("guest", profile, old, "P", {age:{parent:"P"},stories:{4:"R"}}), "wrong");
});
