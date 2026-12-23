const {test}=require("node:test");
const assert=require("node:assert/strict");
const readers=require("../docs/guest-readers");
const {redeem}=require("../docs/christmas-gift");
const access=require("../docs/access");
function memory(initial={}){const data=new Map(Object.entries(initial));return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};}
const a="guest-"+"a".repeat(32),b="guest-"+"b".repeat(32);
test("named readers retain trimmed labels and stable distinct local storage ids",()=>{
 const storage=memory();
 assert.deepEqual(readers.load(storage),[]);
 assert.equal(readers.add(storage," ",a).status,"invalid");
 assert.equal(readers.add(storage,"x".repeat(25),a).status,"invalid");
 assert.equal(readers.add(storage," Guest ",a).status,"duplicate");
 assert.deepEqual(readers.add(storage," Ava ",a),{status:"success",reader:{id:a,name:"Ava"}});
 assert.equal(readers.add(storage,"ava",b).status,"duplicate");
 assert.deepEqual(readers.add(storage,"Kai <3",b),{status:"success",reader:{id:b,name:"Kai <3"}});
 assert.deepEqual(readers.load(storage),[{id:a,name:"Ava"},{id:b,name:"Kai <3"}]);
 assert.equal(readers.accessKey("guest"),"bell-nights-access-guest-v1");
 assert.notEqual(readers.accessKey(a),readers.accessKey(b));
 assert.equal(readers.isGuest("bell"),false);
 const profile={rank:3,earned:[],hidden:[]};
 assert.equal(access.status(a,profile,{age:"3+"}),"open");
 assert.equal(access.status(a,profile,{age:"5+"}),"older");
 assert.equal(access.redeem(a,profile,{age:"5+",image:4},"P",{age:{parent:"P"},stories:{4:"R"}}),"wrong");
});
test("one card per local reader and one use of recorded card code across readers; legacy Guest not reset",()=>{
 const storage=memory({"bell-nights-rush-v1-guest":JSON.stringify({coins:"13",christmasGift2026:true})});
 readers.add(storage,"Ava",a);readers.add(storage,"Kai",b);
 assert.deepEqual(readers.usedGiftCodes(storage),[]);
 const one={coins:"0"},two={coins:"0"};
 assert.equal(redeem(a,one,"BELL-1001").status,"wrong");
 assert.equal(redeem(a,one,"gold-tiger",readers.usedGiftCodes(storage)).status,"success");
 storage.setItem("bell-nights-rush-v1-"+a,JSON.stringify(one));
 assert.deepEqual(readers.usedGiftCodes(storage),["GOLD-TIGER"]);
 assert.equal(redeem(b,two,"GOLD-TIGER",readers.usedGiftCodes(storage)).status,"used");
 assert.equal(two.coins,"0");
 assert.equal(redeem(b,two,"MOON-OWL",readers.usedGiftCodes(storage)).status,"success");
 assert.equal(redeem(b,two,"RUBY-CROWN").status,"already");
 assert.equal(two.coins,"400000000000");
 assert.equal(redeem("guest",JSON.parse(storage.getItem("bell-nights-rush-v1-guest")),"PALACE-KEY").status,"already");
});

test("avatars are local to each guest, and never change the family readers",()=>{
 const storage=memory({"bell-nights-avatar-guest":"../../bad","bell-nights-avatar-finn":"ruby"});
 readers.add(storage,"Ava",a,"violet");
 readers.add(storage,"Kai",b);
 assert.equal(readers.avatar(storage,"guest"),"bell");
 assert.equal(readers.avatar(storage,a),"violet");
 assert.equal(readers.avatar(storage,b),"bell");
 for(const choice of ["bell","finn","ruby","violet"]) {
   assert.ok(readers.setAvatar(storage,"guest",choice));
   assert.equal(readers.avatar(storage,"guest"),choice);
 }
 assert.ok(readers.setAvatar(storage,b,"ruby"));
 assert.equal(readers.setAvatar(storage,a,"unknown"),false);
 assert.equal(readers.avatar(storage,a),"violet");
 assert.equal(readers.avatar(storage,b),"ruby");
 for(const id of ["bell","finn"]) {
   assert.equal(readers.setAvatar(storage,id,"ruby"),false);
   assert.equal(readers.avatar(storage,id),id);
 }
});
