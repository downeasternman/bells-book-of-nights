const test = require("node:test");
const assert = require("node:assert/strict");
const A = require("../docs/adventure");
const ids = Array.from({length:19}, (_,i) => 70 + i).filter(id => id !== 79);
const gift = 1_000_000_000_000n;
const all = () => ids.flatMap(id => [1,2,3,4,5].map(tier => A.price(id,tier))).concat(A.stickers.map(([,price])=>price));

test("Firsts advance three chests for a story and one for a quiz, once per story ID", () => {
  const data = {coins:"99999999999999999999",owned:["🐉"],christmasGift2026:true};
  const start = BigInt(data.coins);
  assert.equal(A.credit(data,"story",5,"day1",true),29285000000n);
  assert.equal(A.credit(data,"story",5,"day1",true),0n);
  assert.equal(A.credit(data,"story",6,"day1",false),0n);
  assert.equal(A.credit(data,"quiz",5,"day1",true),25085000000n);
  assert.equal(A.credit(data,"quiz",5,"day2",true),0n);
  assert.equal(BigInt(data.coins)-start,54370000000n);
  assert.equal(data.steps,20);
  assert.equal(data.christmasGift2026,true);
  assert.deepEqual(data.owned,["🐉"]);
});

test("The daily adventure resets without wiping progress or paying twice",()=>{
  const data={coins:"5000",steps:13};
  A.mark(data,"A","story");
  A.mark(data,"A","placed");
  for(let i=0;i<10;i++) A.mark(data,"A","puzzle");
  assert.deepEqual(data.adventure,{day:"A",story:true,placed:true,puzzles:5});
  A.mark(data,"B","puzzle");
  assert.deepEqual(data.adventure,{day:"B",puzzles:1});
  assert.equal(data.coins,"5000");
  assert.equal(data.steps,13);
});

test("One answer buys a Dome. Cozy Five pays 2.1 billion. Bell has five starter choices",()=>{
  const data={coins:"0"};
  assert.equal(A.puzzle(data,"day"),A.price(70));
  for(let i=1;i<5;i++) A.puzzle(data,"day");
  assert.equal(data.coins,"2100000000");
  assert.equal(data.solved,5);
  assert.equal(ids.filter(id => A.price(id) <= gift).length,5);
  assert.ok(A.price(70) + A.price(84) <= 1_000_000_000n);
  assert.equal(A.price(79),null);
  assert.equal(A.price(78,6),null);
  assert.equal(A.label(A.price(78,5)),"1.23 quintillion");
  assert.equal(A.label(A.price(70)),"317 million");
  assert.equal(A.label(1000000000000000n),"1 quadrillion");
  assert.equal(A.label(123456n),"123,456");
  assert.equal(A.label(999999999999999999n),"999 quadrillion");
  const units = ["million","billion","trillion","quadrillion","quintillion"];
  for(const price of all()) {
    const [digits,unit] = A.label(price).split(" ");
    const [whole,part=""] = digits.split(".");
    assert.equal(BigInt(whole + part)*10n**BigInt(6+3*units.indexOf(unit)-part.length),price);
  }
});

test("All 93 charges fit only at the final chest, with under 0.1 percent left",()=>{
  const data = {coins:"0"}, total = all().reduce((sum,value)=>sum+value,0n);
  assert.equal(all().length,93);
  for (let n=1;n<A.limit;n++) A.puzzle(data,"today");
  assert.ok(BigInt(data.coins)+gift < total);
  A.puzzle(data,"today");
  const maximum = BigInt(data.coins);
  assert.equal(maximum,6264914415615000000n);
  assert.equal(total,6260959573706000000n);
  assert.ok(maximum > total && 1000n*(maximum+gift-total) < maximum);
  assert.equal(A.puzzle(data,"tomorrow"),0n);
  assert.equal(A.credit(data,"story",4,"tomorrow",true),0n);
  assert.equal(data.solved,A.limit+1);
  assert.match(A.journeyLabel(data), /All 1,001/);
  assert.equal(BigInt(data.coins),maximum);
  const mixed = {coins:"0"};
  for (const {image} of require("../docs/catalog.json")) {
    for (const event of ["story","quiz"]) A.credit(mixed,event,image,"today",true);
  }
  assert.equal(mixed.steps,91*20);
  for(let i=mixed.steps;i<A.limit;i++) A.puzzle(mixed,"tomorrow");
  assert.equal(BigInt(mixed.coins),maximum);
  const near = {coins:"0"};
  for (let i=0;i<A.limit-2;i++) A.puzzle(near,"today");
  A.credit(near,"story",5,"today",true);
  assert.equal(BigInt(near.coins),maximum);
});

test("Old saves start at level one. Only affordable, owned upgrades change the wallet",()=>{
  const data={coins:"0",owned:["kingdom-70"],places:[70],silver:42};
  assert.equal(A.level(data,70),1);
  assert.equal(A.upgrade(data,70),false);
  assert.equal(A.upgrade(data,84),false);
  assert.equal(data.coins,"0");
  assert.equal(A.badges(data)[0].level,1);
  data.places[0]=null;
  assert.equal(A.badges(data)[0].level,1);
  for (const id of ids) {
    const wallet = {coins:"10000000000000000000",owned:["kingdom-"+id]};
    for (let n=2;n<=5;n++) {
      const previous=BigInt(wallet.coins);
      assert.ok(A.price(id,n)>A.price(id,n-1));
      assert.equal(A.upgrade(wallet,id),true);
      assert.equal(A.level(wallet,id),n);
      assert.equal(previous-BigInt(wallet.coins),A.price(id,n));
    }
    const saved=JSON.stringify(wallet);
    assert.equal(A.upgrade(wallet,id),false);
    assert.equal(JSON.stringify(wallet),saved);
  }
});
