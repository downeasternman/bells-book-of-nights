// One shared purse per reader. Only decimal strings go into localStorage.
// Each row is a permanent item ID. Prices are fixed, in millions of Moon Coins.
// Five standard levels fit the finite chest track. Bazaar prestige is optional.
const Adventure = (() => {
  const M = 1_000_000n, B = 1000n*M, T = 1000n*B, Q = 1000n*T;
  const costs = {
    // Palace                  II            III              IV                  V
    70: [      317,      73_300,     4_290_000,     68_500_000,      2_730_000_000], // Dome
    71: [4_780_000,  52_600_000,   317_000_000,  9_450_000_000,    108_000_000_000], // Tower
    72: [  216_000,   6_880_000,    77_400_000,  1_170_000_000,     42_900_000_000], // Garden
    73: [  693_000,  19_400_000,   129_000_000,  4_730_000_000,     63_200_000_000], // Fountain
    74: [   45_300,   2_710_000,    33_700_000,    585_000_000,     14_300_000_000], // Palm
    75: [9_460_000,  87_200_000,   973_000_000, 16_900_000_000,    237_000_000_000], // Lantern
    76:[38_700_000, 226_000_000, 3_650_000_000, 53_100_000_000,    493_000_000_000], // Lion
    77:[124_000_000,864_000_000,12_700_000_000,138_000_000_000,    746_000_000_000], // Gate
    78:[836_000_000,5_040_000_000,79_800_000_000,476_000_000_000,1_230_000_000_000], // Pavilion
    // Bazaar
    80:[18_400_000, 132_000_000, 1_930_000_000, 31_500_000_000,    384_000_000_000], // Crown
    81:[ 1_390_000,  15_100_000,    98_700_000,  3_290_000_000,     47_300_000_000], // Carpet
    82:[ 6_340_000,  46_700_000,   752_000_000, 13_600_000_000,    167_000_000_000], // Chest
    83:[   747_000,  11_300_000,    93_700_000,  2_570_000_000,     37_900_000_000], // Lamp
    84:[       439,      28_700,     1_580_000,     56_900_000,      1_430_000_000], // Tiger
    85:[ 2_780_000,  18_400_000,   179_000_000,  6_510_000_000,     94_200_000_000], // Falcon
    86:[ 1_830_000,  23_600_000,   163_000_000,  5_190_000_000,     79_600_000_000], // Medal
    87:[31_600_000, 216_000_000, 2_360_000_000, 43_100_000_000,    351_000_000_000], // Camel
    88:[257_000_000,1_520_000_000,31_700_000_000,274_000_000_000,   937_000_000_000], // Shield
  };
  const stickers = [["🐉", 173n*M], ["🚀", 687n*M], ["🏰", 1790n*M]];
  const finnPrices = {70:12n, 74:48n, 75:125n};
  const grades = ["","Bronze","Silver","Gold","Diamond","Royal"];
  // Keep malformed saves from allocating an enormous bigint.
  const validTier = (id,n) => Number.isSafeInteger(n) && n > 0 && n <= (id >= 80 ? 1_000_000 : 5);
  function price(id, target = 1) {
    const row = Number.isInteger(id) && costs[id];
    if (!row || !validTier(id,target)) return null;
    if (target <= row.length) return BigInt(row[target - 1]) * M;
    return BigInt(row.at(-1)) * M * 2n ** BigInt(target - row.length);
  }
  function level(data, id) {
    if (!price(id) || !data.owned?.includes("kingdom-" + id)) return 0;
    const rank = data.levels?.[id];
    return validTier(id,rank) ? rank : 1;
  }
  function upgrade(data, id) {
    const rank = level(data, id);
    const charge = rank && price(id, rank + 1);
    if (!charge || BigInt(data.coins) < charge) return false;
    data.coins = String(BigInt(data.coins) - charge);
    (data.levels ??= {})[id] = rank + 1;
    return true;
  }
  // Short balances round down. Upgrade dialogs include the full price.
  function label(n) {
    n = BigInt(n);
    if (n >= 10n ** 21n) {
      const digits = String(n);
      return digits[0] + "." + digits.slice(1,3) + " × 10^" + (digits.length - 1);
    }
    const units = [[1000n*Q,"quintillion"],[Q,"quadrillion"],[T,"trillion"],[B,"billion"],[M,"million"]];
    for (const [unit, word] of units) {
      if (n < unit) continue;
      const whole = n / unit;
      const digits = Math.max(0, 3 - String(whole).length);
      const fraction = String(n % unit).padStart(String(unit).length - 1, "0").slice(0,digits).replace(/0+$/, "");
      return whole + (fraction ? "." + fraction : "") + " " + word;
    }
    return n.toLocaleString("en-US");
  }

  // One kingdom, 1,001 chests. Each five steps opens a chest. Story and
  // quiz firsts are shortcuts on the same path, never gated prerequisites.
  const chests = 1001;
  const limit = chests * 5;
  const stepPay = 317n*M;
  // Last chest in each band, extra award for completing each chest in it.
  const bands = [
    [2,515n*M], [10,23500n*M], [30,187n*B], [65,1140n*B], [105,7950n*B],
    [175,37800n*B], [255,136n*T], [380,797n*T], [550,3640n*T],
    [740,8160n*T], [900,13400n*T], [1001,18200n*T]
  ];
  function progress(data) {
    return Number.isInteger(data.steps) && data.steps >= 0 ? Math.min(limit,data.steps) : 0;
  }
  function advance(data, count) {
    const before = progress(data);
    const after = Math.min(limit, before + count);
    let coins = BigInt(after - before) * stepPay;
    for (let chest = Math.floor(before/5)+1; chest <= Math.floor(after/5); chest++) {
      coins += bands.find(([last]) => chest <= last)[1];
    }
    data.steps = after;
    data.coins = String(BigInt(data.coins) + coins);
    return coins;
  }
  function journeyLabel(data) {
    const units = progress(data), dots = units % 5;
    if (units === limit) return "👑 All 1,001 chests found!";
    return "🗝 Chest " + (Math.floor(units / 5) + 1).toLocaleString("en-US") + " of 1,001 · " +
      "●".repeat(dots) + "○".repeat(5 - dots);
  }
  function badges(data) {
    const pieces = Object.keys(costs).map(id => level(data,Number(id)));
    const badge = (icon,name,value,goals) => ({icon,name,level:goals.filter(goal => value >= goal).length});
    return [
      badge("🏰","Builder", pieces.slice(0,9).filter(Boolean).length, [1,2,3,5,9]),
      badge("💎","Collector", pieces.filter(Boolean).length, [1,3,6,12,18]),
      badge("🧩","Puzzle star", data.silver || 0, [1,10,50,250,1000]),
      badge("🗝","Explorer", Math.floor(progress(data)/5), [1,10,100,500,1001])
    ];
  }
  function mark(data, day, event) {
    if (data.adventure?.day !== day) data.adventure = {day, puzzles:0};
    const a = data.adventure;
    if (event === "puzzle") a.puzzles = Math.min(5,a.puzzles + 1);
    else a[event] = true;
    // Whichever task came last earns one extra chest on the same finite path.
    if (!a.story || a.puzzles !== 5 || !a.placed || a.paid) return 0n;
    a.paid = true;
    const bonus = advance(data,5);
    a.reward = String(bonus);
    return bonus;
  }
  function match(data,day,game = "animals") {
    if (data.palsDay !== day) { data.palsDay = day; data.palsPaid = 0; }
    const stat = game === "count" ? "counts" : "matches";
    data[stat] = (data[stat] || 0) + 1;
    if (data.palsPaid >= 10) return 0n;
    data.palsPaid++;
    data.coins = String(BigInt(data.coins) + 3n);
    return 3n;
  }
  function puzzle(data, day, language) {
    if (["en","ko","es"].includes(language)) {
      const counts = data.solvedByLanguage ??= {};
      counts[language] = (counts[language] || 0) + 1;
    }
    data.solved = (data.solved || 0) + 1;
    return advance(data,1) + mark(data,day,"puzzle");
  }
  function credit(data, event, image, day, first, finn = false) {
    if (event !== "story" && event !== "quiz") return 0n;
    const daily = event === "story" && !finn ? mark(data,day,"story") : 0n;
    const id = event + "-" + image;
    if (!first || data.bonuses?.includes(id) || (finn && event !== "story")) return daily;
    (data.bonuses ??= []).push(id);
    if (finn) {
      data.coins = String(BigInt(data.coins) + 8n);
      return 8n;
    }
    return daily + advance(data,event === "story" ? 15 : 5);
  }
  return { price, finnPrices, match, grades, label, mark, credit, level, upgrade, stickers, badges, journeyLabel, puzzle, limit, progress, stepPay };
})();
if (typeof module !== "undefined") module.exports = Adventure;
