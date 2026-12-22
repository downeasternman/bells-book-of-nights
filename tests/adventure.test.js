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
  assert.equal(label(price(78)),"1.61 quintillion");
  assert.equal(label(price(88)),"985 quadrillion");
  assert.equal(label(1000000000000000n),"1 quadrillion");
  assert.equal(label(123456n),"123,456");
  assert.equal(price(89),undefined);
});

test("Five finite builder chests cover all purchases without gifts, 5+ books or timed play",()=>{
  const A = require("../docs/adventure");
  const items = [70,80].flatMap(start=>{
    const prices = A.sorted(start).map(price);
    assert.ok(prices.every((n,i)=>!i || n>prices[i-1]));
    return prices;
  });
  const cost = items.concat(A.stickers.map(([,n])=>n)).reduce((a,b)=>a+b,0n);
  assert.ok(items.every(n=>!label(n).startsWith("≈")));
  assert.equal(items.filter(n=>n<=1000000000000n).length,8);
  const data = {coins:"0"};
  assert.equal(A.solve(data),price(70));
  for (let i=1;i<75;i++) {
    assert.ok(A.solve(data)<1000000000000n);
    if (i===4) assert.equal(data.coins,"1301000000");
  }
  assert.equal(A.solve(data),0n);
  for(const books of [1,3,6,9,12]){
    assert.equal(A.claim(data,books-1),false);
    assert.equal(A.claim(data,books),true);
    assert.equal(A.claim(data,books),false);
  }
  assert.ok(BigInt(data.coins)>=cost && BigInt(data.coins)<cost*101n/100n);
  assert.equal(A.chest(data,91),null);
});

test("Bell can reach each tier after the 3+ shelf opens, with no individual codes",()=>{
  const A = require("../docs/adventure");
  const access = require("../docs/access");
  const catalog = require("../docs/catalog.json");
  const books = rank=>catalog.filter(item=>access.status("bell",{rank,earned:[]},item,new Date(2026,11,25))==="open");
  assert.equal(books(2).length,5);
  assert.equal(books(3).length,17);
  const data = {coins:"0"};
  const available = books(3);
  const prices = [70,80].flatMap(start=>A.sorted(start).map(price)).concat(A.stickers.map(([,n])=>n));
  prices.sort((a,b)=>a<b?-1:a>b?1:0);
  let count = 0;
  for (const [needed,puzzles,affordable] of [[1,5,13],[3,15,15],[6,30,17],[9,50,19],[12,75,21]]) {
    while(count<needed) credit(data,"story",available[count++].image,"day",true);
    while((data.wins||0)<puzzles-1) A.solve(data);
    assert.equal(A.claim(data,count),false);
    A.solve(data);
    assert.ok(A.claim(data,count));
    const spent = prices.slice(0,affordable).reduce((sum,n)=>sum+n,0n);
    assert.ok(spent<=BigInt(data.coins));
    if (affordable<prices.length) assert.ok(spent+prices[affordable]>BigInt(data.coins));
  }
  assert.equal(data.coins,"2725174544051000000");
});
