// All amounts are exact. Existing purchases continue to use their original IDs.
const Adventure = (() => {
  const million = 1000000n, billion = 1000n * million, trillion = 1000n * billion;
  const prices = [
    million, 10n*billion, 100n*million, billion, 5n*million, 100n*billion, trillion, 10n*trillion, 100n*trillion, undefined, // 79 is unused
    trillion, 5n*billion, 100n*billion, 100n*million, million, 10n*billion, 10n*million, billion, 10n*trillion
  ];
  function label(n) {
    n = BigInt(n);
    for (const [unit,word] of [[1000n*trillion,"quadrillion"],[trillion,"trillion"],[billion,"billion"],[million,"million"]]) {
      if (n >= unit && n % unit === 0n) return (n/unit) + " " + word;
    }
    return n.toLocaleString("en-US");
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
  return { price:id=>prices[id-70], label, mark, credit };
})();
if (typeof module !== "undefined") module.exports = Adventure;
