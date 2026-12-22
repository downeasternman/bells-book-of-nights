// The shelf, reader and player all use the same access rules. Media readiness
// determines whether to show Play, never whether a child earned a story.
const BookAccess = (() => {
  const guestReaders = typeof module !== "undefined" ? require("./guest-readers") : GuestReaders;
  const FINN_BIRTHDAY = "2027-03-05";
  const BELL_BIRTHDAY = "2027-05-14";
  const STATE = "bell-nights-access-v2";
  const BACKUP = "bell-nights-before-access-v2";

  function checkedWrite(storage, key, value) {
    storage.setItem(key, value);
    if (storage.getItem(key) !== value) throw new Error("Could not verify saved progress");
  }

  function ids(value) {
    const list = JSON.parse(value ?? "[]");
    if (!Array.isArray(list) || !list.every(Number.isInteger)) throw new Error("Invalid story list");
    return [...new Set(list)];
  }

  function load(storage) {
    const data = JSON.parse(storage.getItem(STATE));
    for (const child of [data.bell, data.finn]) {
      if (![2, 3, 5].includes(child.rank) || !Array.isArray(child.earned) ||
          !Array.isArray(child.hidden) || typeof child.firstUnlock !== "boolean") {
        throw new Error("Invalid saved profile");
      }
    }
    return data;
  }

  function migrate(storage) {
    // One atomic write for both readers doubles as the completion marker.
    if (storage.getItem(STATE) !== null) return load(storage);
    let backup = storage.getItem(BACKUP);
    if (backup === null) {
      const entries = {};
      for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (key.startsWith("bell-nights-")) entries[key] = storage.getItem(key);
      }
      backup = JSON.stringify(entries);
      checkedWrite(storage, BACKUP, backup);
    }
    const old = JSON.parse(backup);
    if (!old || Array.isArray(old) || typeof old !== "object") throw new Error("Invalid backup");
    // Legacy unlocks mixed auto-grants and both readers' redemptions. Preserve
    // the visible badge but never infer individual rewards from that list.
    const firstUnlock = ids(old["bell-nights-unlocked"]).length > 0;
    const hidden = ids(old["bell-nights-trash"]);
    const rank = Number(old["bell-nights-unlock-bell"]);
    const data = {
      bell: { rank: rank === 3 || rank === 5 ? rank : 2, earned: [], hidden, firstUnlock },
      finn: { rank: 2, earned: [], hidden, firstUnlock },
    };
    checkedWrite(storage, STATE, JSON.stringify(data));
    return load(storage);
  }

  function update(storage, player, change) {
    const data = load(storage);
    change(data[player]);
    checkedWrite(storage, STATE, JSON.stringify(data));
    return data;
  }

  function shelf(player, rank, age, now = new Date()) {
    if (age === "2+") return "open";
    if (guestReaders.isGuest(player)) return age === "3+" ? "open" : "older";
    if (player === "finn") {
      if (age !== "3+") return "older";
      return now < new Date(FINN_BIRTHDAY + "T00:00:00") ? FINN_BIRTHDAY : "open";
    }
    if (age === "6+") {
      return now < new Date(BELL_BIRTHDAY + "T00:00:00") ? BELL_BIRTHDAY : "open";
    }
    return rank >= parseInt(age, 10) ? "open" : "shelf";
  }

  function status(player, profile, item, now) {
    const gate = shelf(player, profile.rank, item.age, now);
    if (gate !== "open") return gate;
    if (item.age === "5+" || item.age === "6+") {
      return profile.earned.includes(item.image) ? "open" : "reward";
    }
    return "open";
  }

  function redeem(player, profile, item, hash, codes, now) {
    if (guestReaders.isGuest(player) || !hash) return "wrong";
    if (hash === codes.age.parent) return "parent";
    if (!item) return "wrong";
    const gate = status(player, profile, item, now);
    if (gate === "open") return "already";
    if (gate === "shelf" && hash === codes.age[item.age]) return "shelf";
    if (gate === "reward" && hash === codes.stories[item.image]) return "reward";
    if (gate === "reward" && hash === codes.age[item.age]) return "shelf-open";
    if (profile.earned.some(id => codes.stories[id] === hash)) return "used";
    return "wrong";
  }

  return { migrate, update, shelf, status, redeem, FINN_BIRTHDAY, BELL_BIRTHDAY };
})();

if (typeof module !== "undefined") module.exports = BookAccess;
