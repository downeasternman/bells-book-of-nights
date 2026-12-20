const AGES = ["2+", "3+", "4+", "5+", "6+"];
const AGE_RANK = { "2+": 2, "3+": 3, "4+": 4, "5+": 5, "6+": 6 };
const UNLOCK_KEY = "bell-nights-unlock";
const READ_KEY = "bell-nights-read";
const TRASH_KEY = "bell-nights-trash";
const MARCH_OPEN = "2027-03-05";
const MAY_OPEN = "2027-05-14";

const shelfView = document.getElementById("shelf-view");
const storyView = document.getElementById("story-view");
const shelf = document.getElementById("shelf");
const shelfStatus = document.getElementById("shelf-status");
const agesNav = document.getElementById("ages");
const storyEl = document.getElementById("story");
const lock = document.getElementById("lock");
const lockForm = document.getElementById("lock-form");
const lockInput = document.getElementById("lock-input");
const lockMessage = document.getElementById("lock-message");
const lockTitle = document.getElementById("lock-title");
const restoreBtn = document.getElementById("restore");

let catalog = [];
let currentAge = "2+";
let pendingAge = null;
let openImage = null;
let countdownTimer = null;
let countdownKind = null;

function loadSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
  catch { return new Set(); }
}
function saveSet(key, set) {
  localStorage.setItem(key, JSON.stringify([...set]));
}
function unlockedRank() {
  const saved = Number(localStorage.getItem(UNLOCK_KEY) || "2");
  return Number.isFinite(saved) ? saved : 2;
}
function setUnlockedRank(rank) {
  localStorage.setItem(UNLOCK_KEY, String(rank));
}

function remainingMs(isoDate) {
  return new Date(isoDate + "T00:00:00") - new Date();
}

function unit(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

function formatCountdown(label, isoDate) {
  const ms = remainingMs(isoDate);
  if (ms <= 0) return "";
  const tenthsTotal = Math.floor(ms / 100);
  const days = Math.floor(tenthsTotal / 864000);
  const hours = Math.floor((tenthsTotal % 864000) / 36000);
  const minutes = Math.floor((tenthsTotal % 36000) / 600);
  const seconds = Math.floor((tenthsTotal % 600) / 10);
  const tenth = tenthsTotal % 10;
  const secondWord = seconds === 1 && tenth === 0 ? "second" : "seconds";
  return `${label} in ${unit(days, "day", "days")}, ${unit(hours, "hour", "hours")}, ${unit(minutes, "minute", "minutes")} and ${seconds}.${tenth} ${secondWord}.`;
}

function countdownMessage(kind) {
  if (kind === "6+") {
    if (remainingMs(MAY_OPEN) <= 0) return "These 37 stories can open now.";
    return "These 37 stories unlock on his birthday. " + formatCountdown("They open", MAY_OPEN);
  }
  if (remainingMs(MARCH_OPEN) <= 0) return "3+ can open now.";
  return "That password does not open 3+ yet. " + formatCountdown("3+ opens", MARCH_OPEN);
}

function stopCountdown() {
  if (countdownTimer !== null) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
  countdownKind = null;
}

function startCountdown(kind) {
  stopCountdown();
  countdownKind = kind;
  const tick = () => {
    if (!countdownKind) return;
    lockMessage.textContent = countdownMessage(countdownKind);
    const isoDate = countdownKind === "6+" ? MAY_OPEN : MARCH_OPEN;
    if (remainingMs(isoDate) <= 0) stopCountdown();
  };
  tick();
  countdownTimer = setInterval(tick, 100);
}

function closeLock() {
  stopCountdown();
  pendingAge = null;
  lock.hidden = true;
}

function renderAges() {
  const unlocked = unlockedRank();
  agesNav.innerHTML = "";
  for (const age of AGES) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = age;
    const locked = AGE_RANK[age] > unlocked;
    if (locked) button.classList.add("locked");
    if (age === currentAge) button.classList.add("current");
    button.addEventListener("click", () => chooseAge(age));
    agesNav.appendChild(button);
  }
  restoreBtn.hidden = loadSet(TRASH_KEY).size === 0;
}

function chooseAge(age) {
  if (AGE_RANK[age] > unlockedRank()) {
    pendingAge = age;
    lock.hidden = false;
    lockTitle.textContent = `Password for ${age}`;
    lockMessage.textContent = "";
    lockInput.value = "";
    stopCountdown();
    if (age === "6+" && remainingMs(MAY_OPEN) > 0) startCountdown("6+");
    lockInput.focus();
    return;
  }
  currentAge = age;
  showShelf();
}

function sixPlusOpen() {
  return unlockedRank() >= 6 && new Date() >= new Date(MAY_OPEN + "T00:00:00");
}

function youngerShelf(age) {
  return age === "2+" || age === "3+" || age === "4+" || age === "5+";
}

function addTile(item, greyed) {
  const read = loadSet(READ_KEY);
  const button = document.createElement("button");
  button.type = "button";
  button.className = greyed ? "tile greyed" : "tile";
  button.setAttribute("aria-label", greyed ? `${item.title}, locked until his birthday` : item.title);
  const img = document.createElement("img");
  img.src = item.tile;
  img.alt = item.title;
  const badge = document.createElement("span");
  badge.className = "age-badge";
  badge.textContent = item.age;
  button.append(img, badge);
  if (!greyed && read.has(item.image)) {
    const mark = document.createElement("span");
    mark.className = "read-badge";
    mark.textContent = "Read";
    button.appendChild(mark);
  }
  button.addEventListener("click", () => {
    if (greyed) {
      chooseAge("6+");
      return;
    }
    openStory(item);
  });
  shelf.appendChild(button);
}

function showShelf() {
  storyView.hidden = true;
  shelfView.hidden = false;
  openImage = null;
  renderAges();
  const trash = loadSet(TRASH_KEY);
  shelf.innerHTML = "";
  const greyedSix = youngerShelf(currentAge) && !sixPlusOpen()
    ? catalog.filter((item) => item.age === "6+" && !trash.has(item.image))
    : [];

  if (currentAge === "4+") {
    shelfStatus.textContent = greyedSix.length
      ? "No 4+ stories yet. 37 more unlock on his birthday."
      : "No 4+ stories yet.";
    for (const item of greyedSix) addTile(item, true);
    return;
  }

  const stories = catalog.filter((item) => item.age === currentAge && !trash.has(item.image));

  if (currentAge === "6+" && !sixPlusOpen()) {
    shelfStatus.textContent = "37 stories, locked until his birthday.";
    for (const item of stories) addTile(item, true);
    return;
  }

  if (!stories.length && !greyedSix.length) {
    shelfStatus.textContent = "No stories on this shelf.";
    return;
  }

  if (greyedSix.length) {
    if (currentAge === "2+") {
      shelfStatus.textContent = `${stories.length} stories to read. 37 more unlock on his birthday.`;
    } else {
      shelfStatus.textContent = `${stories.length} ${currentAge} ${stories.length === 1 ? "story" : "stories"}. 37 more unlock on his birthday.`;
    }
  } else {
    shelfStatus.textContent = `${stories.length} ${currentAge} ${stories.length === 1 ? "story" : "stories"}`;
  }
  for (const item of stories) addTile(item, false);
  for (const item of greyedSix) addTile(item, true);
}

function addStoryPicture(src, className, alt) {
  const picture = document.createElement("img");
  picture.className = className;
  picture.src = src;
  picture.alt = alt;
  storyEl.appendChild(picture);
}

async function openStory(item) {
  const response = await fetch(item.story);
  const story = await response.json();
  openImage = item.image;
  shelfView.hidden = true;
  storyView.hidden = false;
  storyEl.innerHTML = "";

  const head = document.createElement("div");
  head.className = "story-head";
  const title = document.createElement("h2");
  title.textContent = story.title;
  const badge = document.createElement("span");
  badge.className = "age-badge";
  badge.textContent = item.age;
  head.append(title, badge);
  storyEl.appendChild(head);

  addStoryPicture(item.tile, "title-card", item.title);

  for (const label of story.labels) {
    const p = document.createElement("p");
    p.className = "label";
    p.textContent = label;
    storyEl.appendChild(p);
  }
  for (const para of story.paragraphs) {
    const p = document.createElement("p");
    p.textContent = para;
    storyEl.appendChild(p);
  }
  if (story.note) {
    const note = document.createElement("p");
    note.className = "note";
    note.textContent = story.note;
    storyEl.appendChild(note);
  }

  addStoryPicture(item.scene, "scene", item.title);
  addStoryPicture(item.original, "original", item.title);

  const actions = document.createElement("div");
  actions.className = "story-actions";
  const readBtn = document.createElement("button");
  readBtn.type = "button";
  readBtn.textContent = loadSet(READ_KEY).has(item.image) ? "Read" : "Mark read";
  readBtn.addEventListener("click", () => {
    const read = loadSet(READ_KEY);
    read.add(item.image);
    saveSet(READ_KEY, read);
    readBtn.textContent = "Read";
  });
  const trashBtn = document.createElement("button");
  trashBtn.type = "button";
  trashBtn.textContent = "Trash";
  trashBtn.addEventListener("click", () => {
    const trash = loadSet(TRASH_KEY);
    trash.add(item.image);
    saveSet(TRASH_KEY, trash);
    showShelf();
  });
  actions.append(readBtn, trashBtn);
  storyEl.appendChild(actions);
  window.scrollTo(0, 0);
}

function tryPassword(age, password) {
  stopCountdown();
  const today = new Date();
  const march = new Date(MARCH_OPEN + "T00:00:00");
  const may = new Date(MAY_OPEN + "T00:00:00");

  if (age === "6+") {
    if (today < may) {
      startCountdown("6+");
      return { ok: false, message: countdownMessage("6+") };
    }
    if (password === "1234") return { ok: true, rank: 6 };
    return { ok: false, message: "That password does not open 6+." };
  }

  if (age === "3+") {
    if (password === "1234") return { ok: true, rank: Math.max(unlockedRank(), 3) };
    if (password === "12") {
      if (today < march) {
        startCountdown("3+");
        return { ok: false, message: countdownMessage("3+") };
      }
      return { ok: true, rank: Math.max(unlockedRank(), 3) };
    }
    return { ok: false, message: "That password does not open 3+." };
  }

  if (age === "4+" || age === "5+") {
    if (password === "1234") return { ok: true, rank: Math.max(unlockedRank(), 5) };
    return { ok: false, message: `That password does not open ${age}.` };
  }

  return { ok: false, message: "That password does not open this shelf." };
}

lockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!pendingAge) return;
  const result = tryPassword(pendingAge, lockInput.value.trim());
  if (!result.ok) {
    lockMessage.textContent = result.message;
    return;
  }
  setUnlockedRank(result.rank);
  currentAge = pendingAge;
  closeLock();
  showShelf();
});

document.getElementById("lock-cancel").addEventListener("click", closeLock);

document.getElementById("back").addEventListener("click", showShelf);

restoreBtn.addEventListener("click", () => {
  localStorage.removeItem(TRASH_KEY);
  showShelf();
});

fetch("catalog.json")
  .then((response) => response.json())
  .then((data) => {
    catalog = data;
    currentAge = "2+";
    showShelf();
  })
  .catch(() => {
    shelfStatus.textContent = "The stories could not be loaded.";
  });
