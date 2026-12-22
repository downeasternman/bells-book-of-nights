// Fictional coins only. A browser-local gift, not an account or server voucher.
const ChristmasGift = (() => {
  const guestReaders = typeof module !== "undefined" ? require("./guest-readers") : GuestReaders;
  const friendCodes = new Set([
    "GOLD-TIGER", "MOON-OWL", "RUBY-CROWN",
    "MAGIC-LAMP", "SILK-CARPET", "PALACE-KEY"
  ]);
  function redeem(player, wallet, code, usedCodes = []) {
    const value = String(code).trim().toUpperCase().replace(/\s+/g, "-");
    const credit = player === "bell" && value === "BELL-1001" ? 1000000000000n :
      guestReaders.isGuest(player) && friendCodes.has(value) ? 1000000000n : 0n;
    if (!credit) return { status: "wrong" };
    if (wallet.christmasGift2026) return { status: "already" };
    if (guestReaders.isGuest(player) && usedCodes.includes(value)) return {status: "used"};
    wallet.coins = String(BigInt(wallet.coins) + credit);
    wallet.christmasGift2026 = true;
    if (guestReaders.isGuest(player)) wallet.christmasGiftCode2026 = value;
    return { status: "success", credit: String(credit) };
  }
  return { redeem };
})();
if (typeof module !== "undefined") module.exports = ChristmasGift;
