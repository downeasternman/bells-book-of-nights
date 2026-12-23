// Fictional coins only. A browser-local gift, not an account or server voucher.
const ChristmasGift = (() => {
  const guestReaders = typeof module !== "undefined" ? require("./guest-readers") : GuestReaders;
  const friendCodes = new Set([
    "GOLD-TIGER", "MOON-OWL", "RUBY-CROWN",
    "MAGIC-LAMP", "SILK-CARPET", "PALACE-KEY"
  ]);
  function amountFor(player) {
    if (player === "bell") return 1_000_000_000_000n;
    return guestReaders.isGuest(player) ? 400_000_000_000n : 0n;
  }
  function redeem(player, wallet, code, usedCodes = []) {
    const value = String(code).trim().toUpperCase().replace(/\s+/g, "-");
    const credit = amountFor(player);
    if (!credit || (player === "bell" ? value !== "BELL-1001" : !friendCodes.has(value))) {
      return { status: "wrong" };
    }
    if (wallet.christmasGift2026) return { status: "already" };
    if (guestReaders.isGuest(player) && usedCodes.includes(value)) return {status: "used"};
    wallet.coins = String(BigInt(wallet.coins) + credit);
    wallet.christmasGift2026 = true;
    if (guestReaders.isGuest(player)) wallet.christmasGiftCode2026 = value;
    return { status: "success", credit: String(credit) };
  }
  return { redeem, amountFor };
})();
if (typeof module !== "undefined") module.exports = ChristmasGift;
