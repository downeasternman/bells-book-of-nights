// Named readers are browser-local; no account, server or transmitted name.
const GuestReaders = (() => {
  const listKey = "bell-nights-guest-readers-v1";
  const currentKey = "bell-nights-guest-player-v1";
  const isGuest = id => id === "guest" || /^guest-[0-9a-f]{32}$/.test(id);
  const accessKey = id => "bell-nights-access-" + id + "-v1";
  // Keep the picture independent of the reader's access, progress and gifts.
  const avatars = ["bell","finn","ruby","violet"];
  const avatarKey = id => "bell-nights-avatar-" + id;
  function avatar(storage, id) {
    if (!isGuest(id)) return id === "finn" ? "finn" : "bell";
    const saved = storage.getItem(avatarKey(id));
    return avatars.includes(saved) ? saved : "bell";
  }
  function setAvatar(storage, id, choice) {
    if (!isGuest(id) || !avatars.includes(choice)) return false;
    storage.setItem(avatarKey(id), choice);
    return storage.getItem(avatarKey(id)) === choice;
  }
  function load(storage) {
    const list = JSON.parse(storage.getItem(listKey) || "[]");
    if (!Array.isArray(list) || list.some(row => !row || row.id === "guest" || !isGuest(row.id) || typeof row.name !== "string" || !row.name.trim() || row.name.length > 24) || new Set(list.map(row => row.id)).size !== list.length) throw Error("Invalid saved readers");
    return list;
  }
  function add(storage, rawName, newId, choice = "bell") {
    const name = String(rawName).replace(/\s+/g, " ").trim();
    if (!name || name.length > 24 || /[\u0000-\u001f\u007f]/.test(name)) return {status:"invalid"};
    const list = load(storage);
    if (name.toLocaleLowerCase() === "guest" || list.some(row => row.name.toLocaleLowerCase() === name.toLocaleLowerCase())) return {status:"duplicate"};
    const id = newId || "guest-" + [...crypto.getRandomValues(new Uint8Array(16))].map(n => n.toString(16).padStart(2,"0")).join("");
    if (id === "guest" || !isGuest(id) || list.some(row => row.id === id)) throw Error("Invalid reader ID");
    const reader = {id, name};
    const saved = JSON.stringify([...list, reader]);
    if (choice !== "bell" && !setAvatar(storage,id,choice)) throw Error("Could not save avatar");
    storage.setItem(listKey, saved);
    if (storage.getItem(listKey) !== saved) throw Error("Could not save reader");
    return {status:"success", reader};
  }
  function usedGiftCodes(storage) {
    const ids = ["guest", ...load(storage).map(row => row.id)];
    return ids.flatMap(id => {
      const wallet = JSON.parse(storage.getItem("bell-nights-rush-v1-" + id) || "{}");
      return wallet.christmasGift2026 && typeof wallet.christmasGiftCode2026 === "string" ? [wallet.christmasGiftCode2026] : [];
    });
  }
  return {load,add,isGuest,accessKey,currentKey,usedGiftCodes,avatars,avatar,setAvatar};
})();
if (typeof module !== "undefined") module.exports = GuestReaders;
