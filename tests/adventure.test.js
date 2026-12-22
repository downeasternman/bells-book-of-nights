const test = require("node:test");
const assert = require("node:assert/strict");
const {credit,mark,label,price} = require("../docs/adventure");

test("One story payment across both reading paths, one quiz and no backpay", () => {
  const data = {coins:"99999999999999999999",owned:["🐉"],christmasGift2026:true};
  assert.equal(credit(data,"story",5,"day1",true),10000000000n);
  assert.equal(credit(data,"story",5,"day1",true),0n);
  assert.equal(credit(data,"story",6,"day1",false),0n);
  assert.equal(credit(data,"quiz",5,"day1",true),1000000000n);
  assert.equal(credit(data,"quiz",5,"day2",true),0n);
  assert.equal(data.coins,"100000000010999999999");
  assert.equal(data.christmasGift2026,true);
  assert.deepEqual(data.owned,["🐉"]);
});
test("Optional daily adventure rolls over independently of the wallet",()=>{
  const data={coins:"5000"};
  mark(data,"A","story");
  mark(data,"A","placed");
  for(let i=0;i<10;i++) mark(data,"A","puzzle");
  assert.deepEqual(data.adventure,{day:"A",story:true,placed:true,puzzles:5});
  mark(data,"B","puzzle");
  assert.deepEqual(data.adventure,{day:"B",puzzles:1});
  assert.equal(data.coins,"5000");
});
test("Starter items cost one win, top prizes take more than the gift",()=>{
  assert.equal(price(84),1000000n);
  assert.equal(price(70),price(84));
  assert.equal(label(price(78)),"100 trillion");
  assert.equal(label(price(88)),"10 trillion");
  assert.equal(label(1000000000000000n),"1 quadrillion");
  assert.equal(label(123456n),"123,456");
  assert.equal(price(89),undefined);
});
