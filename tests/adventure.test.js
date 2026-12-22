const test = require("node:test");
const assert = require("node:assert/strict");
const Adventure = require("../docs/adventure");
const {credit,mark,label,price,migrate,shopTotal,maxEarnable,storyPay,quizPay,rushPay} = Adventure;

test("One story payment across both reading paths, one quiz and no backpay", () => {
  const data = {coins:"100",owned:["🐉"],christmasGift2026:true};
  assert.equal(credit(data,"story",5,"day1",true,1,"bell"),18470n);
  assert.equal(credit(data,"story",5,"day1",true,1,"bell"),0n);
  assert.equal(credit(data,"story",6,"day1",false,2,"bell"),0n);
  assert.equal(credit(data,"quiz",5,"day1",true,1,"bell"),6156n);
  assert.equal(credit(data,"quiz",5,"day2",true,1,"bell"),0n);
  assert.equal(data.coins,"24726");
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
test("Starter items cost irregular integers and labels stay consistent",()=>{
  assert.equal(price(70),1250n);
  assert.equal(price(84),6240n);
  assert.equal(price(70,"finn"),12n);
  assert.equal(label(price(78)),"50 quintillion, 107 quadrillion, 751 trillion");
  assert.equal(label(price(88)),"1 quintillion, 247 quadrillion, 600 trillion");
  assert.equal(label(1000000000000000n),"1 quadrillion");
  assert.equal(label(123456n),"123,456");
  assert.equal(price(89),undefined);
  assert.equal(storyPay(1),18470n);
  assert.equal(quizPay(1),6156n);
  assert.equal(rushPay(0,0),125n);
  assert.equal(rushPay(0,40),1n);
});
test("Shop total sits just under a year of conceivable earnings",()=>{
  assert.ok(shopTotal() < maxEarnable());
  assert.ok(shopTotal() * 100n / maxEarnable() >= 90n);
  const gift = 42600n;
  const starters = [70,74,84,75,85].reduce((sum,id)=>sum+price(id),0n) + Adventure.stickerPrice("🐉");
  assert.equal(starters,35280n);
  assert.ok(gift - starters >= 7000n);
  assert.ok(gift - starters < price(72));
});
test("Old wallets keep progress fields and reset the broken coin economy",()=>{
  const migrated = migrate({es:false,ko:true,silver:12,best:{calm:5},coins:"999",owned:["kingdom-73"],places:[73,null,null],christmasGift2026:true});
  assert.equal(migrated.economy,2);
  assert.equal(migrated.coins,"0");
  assert.deepEqual(migrated.owned,[]);
  assert.equal(migrated.silver,12);
  assert.equal(migrated.es,false);
  assert.equal(migrated.places.length,9);
  assert.equal(migrated.christmasGift2026,undefined);
  assert.equal(migrate({day:"2026-12-25",es:false,ko:false,economy:undefined}).day,"2026-12-25");
});
