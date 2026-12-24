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
  assert.deepEqual(data.adventure,{day:"A",story:true,placed:true,puzzles:5,paid:true,reward:"25085000000"});
  A.mark(data,"B","puzzle");
  assert.deepEqual(data.adventure,{day:"B",puzzles:1});
  assert.equal(data.coins,"25085005000");
  assert.equal(data.steps,18);
});

test("One answer buys a Dome. Cozy Five pays 2.1 billion. Bell can build four different decorations from his gift",()=>{
  const data={coins:"0"};
  assert.equal(A.puzzle(data,"day"),A.price(70));
  for(let i=1;i<5;i++) A.puzzle(data,"day");
  assert.equal(data.coins,"2100000000");
  assert.equal(data.solved,5);
  const decor = ids.filter(id=>id<80).map(id=>A.price(id)).sort((a,b)=>a<b?-1:1);
  const four = decor.slice(0,4).reduce((a,b)=>a+b);
  assert.equal(four,954617000000n);
  assert.ok(four<=gift && four+decor[4]>gift);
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
  assert.equal(total,6260958746706000000n);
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
    if (id >= 80) {
      assert.equal(A.price(id,6),A.price(id,5)*2n);
      assert.equal(A.upgrade(wallet,id),true);
      assert.equal(A.level(wallet,id),6);
    } else {
      const saved=JSON.stringify(wallet);
      assert.equal(A.upgrade(wallet,id),false);
      assert.equal(JSON.stringify(wallet),saved);
    }
  }
});

test("Every Bazaar piece doubles after five and spends exact decimal strings at 100",()=>{
  for (let id=80;id<=88;id++) {
    const cost = A.price(id,5) * 2n**95n;
    assert.equal(A.price(id,100),cost);
    assert.equal(A.price(id,101),cost*2n);
    const data = {coins:String(cost-1n), owned:["kingdom-"+id],levels:{[id]:99}};
    const old = JSON.stringify(data);
    assert.equal(A.upgrade(data,id),false);
    assert.equal(JSON.stringify(data),old);
    data.coins = String(cost);
    assert.ok(A.upgrade(data,id));
    assert.equal(data.coins,"0");
    assert.equal(A.level(JSON.parse(JSON.stringify(data)),id),100);
    assert.ok(A.label(A.price(id,1000)).length<22);
  }
  assert.equal(A.price(80,Infinity),null);
  assert.equal(A.price(80,Number.MAX_SAFE_INTEGER),null);
});

test("Daily progress can finish in any order and cannot mint beyond chest 1,001",()=>{
  for(const last of ["placed","story","puzzle"]) {
    const data = {coins:"0",steps:A.limit-3};
    for(const event of ["placed","story","puzzle"]) {
      for(let i=0;i<(event==="puzzle"?5:1)-(last===event?1:0);i++) A.mark(data,"today",event);
    }
    assert.equal(data.steps,A.limit-3);
    assert.ok(A.mark(data,"today",last)>0n);
    assert.equal(data.steps,A.limit);
    assert.equal(A.mark(data,"today",last),0n);
    assert.equal(data.coins,data.adventure.reward);
  }
});
test("Finn earns 3 per match for ten daily wins and 8 for a first story",()=>{
  const data={coins:"0"};
  for(let i=0;i<10;i++) assert.equal(A.match(data,"a"),3n);
  assert.equal(A.match(data,"a"),0n);
  assert.equal(A.match(data,"b"),3n);
  assert.equal(A.credit(data,"story",5,"b",true,true),8n);
  assert.equal(A.credit(data,"story",5,"b",true,true),0n);
  assert.equal(data.coins,"41");
  assert.equal(data.steps,undefined);
});

test("Finn counts separately from matches and shares the daily coin limit",()=>{
  const data={coins:"0"};
  for(let i=0;i<9;i++) A.match(data,"a");
  assert.equal(A.match(data,"a","count"),3n);
  assert.equal(A.match(data,"a","count"),0n);
  assert.equal(data.matches,9);
  assert.equal(data.counts,2);
  assert.equal(data.coins,"30");
  assert.equal(A.match(data,"b","count"),3n);
});

test("Rush language totals preserve earlier solves and remain reader-specific",()=>{
  const bell = {coins:"0",solved:17};
  const guest = {coins:"0"};
  for (const lang of ["ko","es","en","ko","en"]) A.puzzle(bell,"today",lang);
  A.puzzle(guest,"today","es");
  assert.equal(bell.solved,22);
  assert.deepEqual(bell.solvedByLanguage,{en:2,ko:2,es:1});
  assert.deepEqual(guest.solvedByLanguage,{es:1});
});
