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
  assert.deepEqual(wallet, {...before, coins:"1000000000042", christmasGift2026:true});
  assert.equal(redeem("bell", wallet, "BELL-1001").status, "already");
  assert.equal(wallet.coins, "1000000000042");
});
test("each invitation works in its own guest browser but cannot stack with other cards", () => {
  for (const code of codes) {
    const wallet = {coins:"0"};
    assert.equal(redeem("guest", wallet, "BELL-1001").status, "wrong");
    assert.equal(redeem("guest", wallet, code).status, "success");
    for (const other of codes) assert.equal(redeem("guest", wallet, other).status, "already");
    assert.equal(wallet.coins, "400000000000");
  }
  const wallet = {coins:"42"};
  assert.equal(redeem("finn", wallet, "BELL-1001").status, "wrong");
  assert.equal(redeem("finn", wallet, codes[0]).status, "wrong");
  assert.deepEqual(wallet, {coins:"42"});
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

test("previous friend claims stay spent at their saved balance, with no retroactive grant", () => {
  const named = "guest-" + "1".repeat(32);
  const old = {coins:"1000000000",christmasGift2026:true,christmasGiftCode2026:codes[0],owned:["kingdom-84"]};
  const before = structuredClone(old);
  for (const code of codes) assert.equal(redeem(named,old,code).status,"already");
  assert.deepEqual(old,before);
  const fresh = {coins:"5"};
  assert.equal(redeem(named,fresh,codes[0],[codes[0]]).status,"used");
  assert.equal(redeem(named,fresh,codes[1],[codes[0]]).credit,"400000000000");
  assert.equal(fresh.coins,"400000000005");
});
test("caregiver denominations are never gift codes",()=>{
  for(const reader of ["bell","finn","guest"]) for(const code of ["CARE-1T","CARE-100T","CARE-1Q","CARE-1QT"]) {
    const wallet={coins:"71"};
    assert.equal(redeem(reader,wallet,code).status,"wrong");
    assert.deepEqual(wallet,{coins:"71"});
  }
});
