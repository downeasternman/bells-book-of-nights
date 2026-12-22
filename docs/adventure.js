// All amounts are exact. Existing purchases continue to use their original IDs.
const Adventure = (() => {
  const million = 1000000n, billion = 1000n * million, trillion = 1000n * billion;
  const q = 1000n*trillion, quint = 1000n*q;
  // IDs are permanent. Display order is derived separately from price.
  const prices = [
    million, 37400n*billion, 3700n*million, 243n*billion, 63n*million,
    2740n*billion, 2090n*trillion, 81400n*trillion, 1610n*q, undefined,
    39600n*trillion, 1650n*billion, 28800n*billion, 11300n*million, million,
    947n*trillion, 487n*million, 634n*billion, 985n*q
  ];
  const stickers = [["🐉",million],["🚀",829n*million],["🏰",1270n*million]];
  const price = id => prices[id-70];
  function sorted(start) {
    return Array.from({length:9},(_,i)=>start+i).sort((a,b)=>price(a)<price(b)?-1:1);
  }
  function label(n) {
    n = BigInt(n);
    for (const [unit,word] of [[quint,"quintillion"],[q,"quadrillion"],[trillion,"trillion"],[billion,"billion"],[million,"million"]]) {
      if (n < unit) continue;
      const digits = String(n%unit*100n/unit).padStart(2,"0").replace(/0+$/,"");
      return (n% (unit/100n) ? "≈" : "") + (n/unit) + (digits ? "."+digits : "") + " " + word;
    }
    return n.toLocaleString("en-US");
  }
  const levels = [[1,5,5400n*billion],[3,15,69n*trillion],[6,30,3100n*trillion],
    [9,50,122n*q],[12,75,2600n*q]];
  function chest(data,stories) {
    const rank = data.builder || 0;
    if (!levels[rank]) return null;
    const [books,wins,prize] = levels[rank];
    return {books,wins,prize,ready:stories >= books && data.wins >= wins};
  }
  function claim(data,stories) {
    const next = chest(data,stories);
    if (!next?.ready) return false;
    data.builder = (data.builder || 0)+1;
    data.coins = String(BigInt(data.coins)+next.prize);
    return true;
  }
  function solve(data) {
    if (data.wins >= levels.at(-1)[1]) return 0n;
    data.wins = (data.wins || 0)+1;
    const coins = data.wins === 1 ? million : 325n*million;
    data.coins = String(BigInt(data.coins)+coins);
    return coins;
  }
  function mark(data, day, event) {
    if (data.adventure?.day !== day) data.adventure = {day, puzzles:0};
    const a = data.adventure;
    if (event === "puzzle") a.puzzles = Math.min(5,a.puzzles + 1);
    else a[event] = true;
  }
  function credit(data, event, image, day, first) {
    if (event === "story") mark(data, day, "story");
    const id = event + "-" + image;
    if (!first || data.bonuses?.includes(id)) return 0n;
    const coins = event === "story" ? 10n*billion : billion;
    (data.bonuses ??= []).push(id);
    data.coins = String(BigInt(data.coins) + coins);
    return coins;
  }
  return { price, stickers, sorted, chest, claim, solve, label, mark, credit };
})();
if (typeof module !== "undefined") module.exports = Adventure;
