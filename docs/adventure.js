// Integer Moon Coin economy for the grok-build Christmas game.
const Adventure = (() => {
  const units = [
    [10n ** 18n, "quintillion"],
    [10n ** 15n, "quadrillion"],
    [10n ** 12n, "trillion"],
    [10n ** 9n, "billion"],
    [10n ** 6n, "million"],
  ];
  const prices = {
    70: 1250n, 74: 3870n, 75: 8460n, 72: 19350n, 73: 48720n, 76: 186400n,
    71: 186350000n, 77: 48406250000000n, 78: 50107751282241497992n,
    84: 6240n, 85: 12980n, 87: 97150n, 86: 412880n, 82: 1247600n,
    83: 8406250n, 81: 42918700n, 80: 2481600000n, 88: 1247600000000000000n,
  };
  const finnPrices = { 70: 12n, 74: 48n, 75: 125n };
  const stickers = { "🐉": 2480n, "🚀": 3806250n, "🏰": 18406250000n };
  const storyBands = [
    [5, 18470n], [15, 86400n], [30, 1247600n], [45, 18406250n],
    [55, 412880000n], [70, 8406250000000n], [91, 96250000000000000n],
  ];
  const rushBands = [
    [10, 125n], [50, 1860n], [200, 48720n], [500, 1247600n],
    [1000, 42918700n], [2500, 2481600000n], [5000, 18406250000000n],
    [Infinity, 4812500000000000n],
  ];
  const shopOrder = [70, 74, 84, 75, 85, 72, 73, 87, 76, 86, 82, 83, 81, 71, 80, 77, 88, 78];

  function band(table, count) {
    for (const [cap, pay] of table) if (count <= cap) return pay;
    return table[table.length - 1][1];
  }
  function label(n) {
    n = BigInt(n);
    if (n < 0n) n = 0n;
    if (n < 1000000n) return n.toLocaleString("en-US");
    const parts = [];
    for (const [unit, word] of units) {
      if (n >= unit) {
        parts.push((n / unit).toLocaleString("en-US") + " " + word);
        n %= unit;
        if (parts.length === 3) break;
      }
    }
    if (n && parts.length < 3) parts.push(n.toLocaleString("en-US"));
    return parts.join(", ");
  }
  function price(id, player) {
    if (player === "finn") return finnPrices[id];
    return prices[id];
  }
  function stickerPrice(icon) {
    return stickers[icon];
  }
  function storyPay(finishedCount, player) {
    if (player === "finn") return 8n;
    return band(storyBands, Math.max(1, finishedCount));
  }
  function quizPay(finishedCount, player) {
    if (player === "finn") return 0n;
    return storyPay(finishedCount, player) / 3n;
  }
  function rushPay(silver, paidToday, player) {
    if (player === "finn") return 0n;
    if (paidToday >= 40) return 1n;
    for (const [cap, pay] of rushBands) if (silver < cap) return pay;
    return rushBands[rushBands.length - 1][1];
  }
  function adventurePay(finishedCount) {
    if (finishedCount < 15) return 9840n;
    if (finishedCount < 30) return 186400n;
    if (finishedCount < 45) return 8406250n;
    if (finishedCount < 60) return 412880000n;
    return 8406250000000n;
  }
  function mark(data, day, event) {
    if (data.adventure?.day !== day) data.adventure = { day, puzzles: 0 };
    const a = data.adventure;
    if (event === "puzzle") a.puzzles = Math.min(5, a.puzzles + 1);
    else a[event] = true;
  }
  function credit(data, event, image, day, first, finishedCount, player) {
    if (event === "story") mark(data, day, "story");
    const id = event + "-" + image;
    if (!first || data.bonuses?.includes(id)) return 0n;
    const coins = event === "story" ? storyPay(finishedCount || 1, player) : quizPay(finishedCount || 1, player);
    (data.bonuses ??= []).push(id);
    data.coins = String(BigInt(data.coins) + coins);
    return coins;
  }
  function claimAdventure(data, day, finishedCount) {
    const a = data.adventure;
    if (!a || a.day !== day || !a.story || a.puzzles !== 5 || !a.placed || a.paid) return 0n;
    a.paid = true;
    const coins = adventurePay(finishedCount);
    data.coins = String(BigInt(data.coins) + coins);
    return coins;
  }
  function migrate(data) {
    if (data.economy === 2) {
      if (!Array.isArray(data.places) || data.places.length < 9) {
        data.places = Array.from({ length: 9 }, (_, i) => data.places?.[i] ?? null);
      }
      return data;
    }
    return {
      es: data.es !== false,
      ko: data.ko !== false,
      silver: data.silver || 0,
      best: data.best || {},
      comboBadge: !!data.comboBadge,
      comboWins: data.comboWins || 0,
      day: data.day,
      rushDay: data.rushDay,
      rushPaid: data.rushPaid || 0,
      bonuses: data.bonuses || [],
      adventure: data.adventure,
      coins: "0",
      owned: [],
      sticker: "",
      places: [null, null, null, null, null, null, null, null, null],
      treasure: null,
      economy: 2,
    };
  }
  function shopTotal() {
    return shopOrder.reduce((sum, id) => sum + prices[id], 0n) +
      Object.values(stickers).reduce((sum, n) => sum + n, 0n);
  }
  function maxEarnable() {
    let total = 42600n;
    for (let n = 1; n <= 91; n++) total += storyPay(n) + quizPay(n);
    let silver = 0, combo = 0;
    for (let day = 0; day < 365; day++) {
      for (let i = 0; i < 40; i++) {
        total += rushPay(silver, i);
        combo++;
        silver += combo % 5 === 0 ? 2 : 1;
      }
      const finished = Math.min(91, Math.floor(((day + 1) * 91) / 365) || 1);
      total += adventurePay(finished);
    }
    return total;
  }
  return {
    price, stickerPrice, label, mark, credit, claimAdventure, migrate,
    storyPay, quizPay, rushPay, adventurePay, shopOrder, shopTotal, maxEarnable,
    finnPrices, stickers,
  };
})();
if (typeof module !== "undefined") module.exports = Adventure;
