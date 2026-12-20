const AGES = ["2+", "3+", "4+", "5+", "6+"];
const AGE_RANK = { "2+": 2, "3+": 3, "4+": 4, "5+": 5, "6+": 6 };
const UNLOCK_KEY = "bell-nights-unlock";
const READ_KEY = "bell-nights-read";
const TRASH_KEY = "bell-nights-trash";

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

function daysUntil(isoDate) {
  const end = new Date(isoDate + "T00:00:00");
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.ceil((end - start) / 86400000);
}

function countdownText(label, isoDate) {
  const days = daysUntil(isoDate);
  if (days <= 0) return "";
  const unit = days === 1 ? "day" : "days";
  return `${label} in ${days} ${unit}, on ${isoDate}.`;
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
    lockInput.focus();
    return;
  }
  currentAge = age;
  showShelf();
}

function sixPlusOpen() {
  return unlockedRank() >= 6 && new Date() >= new Date("2027-05-14T00:00:00");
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
  if (currentAge === "4+") {
    shelfStatus.textContent = "No 4+ stories yet.";
    return;
  }

  const stories = catalog.filter((item) => item.age === currentAge && !trash.has(item.image));
  const greyedSix = currentAge === "2+" && !sixPlusOpen()
    ? catalog.filter((item) => item.age === "6+" && !trash.has(item.image))
    : [];

  if (currentAge === "6+" && !sixPlusOpen()) {
    shelfStatus.textContent = "37 stories, locked until his birthday.";
    for (const item of stories) addTile(item, true);
    return;
  }

  if (!stories.length && !greyedSix.length) {
    shelfStatus.textContent = "No stories on this shelf.";
    return;
  }

  if (currentAge === "2+") {
    shelfStatus.textContent = `${stories.length} stories to read. 37 more unlock on his birthday.`;
  } else {
    shelfStatus.textContent = `${stories.length} ${currentAge} ${stories.length === 1 ? "story" : "stories"}`;
  }
  for (const item of stories) addTile(item, false);
  for (const item of greyedSix) addTile(item, true);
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

  const picture = document.createElement("img");
  picture.className = "original";
  picture.src = item.original;
  picture.alt = item.title;
  storyEl.appendChild(picture);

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
  const today = new Date();
  const march = new Date("2027-03-05T00:00:00");
  const may = new Date("2027-05-14T00:00:00");

  if (age === "6+") {
    if (today < may) {
      return { ok: false, message: "These 37 stories unlock on his birthday. " + countdownText("They open", "2027-05-14") };
    }
    if (password === "1234") return { ok: true, rank: 6 };
    return { ok: false, message: "That password does not open 6+." };
  }

  if (age === "3+") {
    if (password === "1234") return { ok: true, rank: Math.max(unlockedRank(), 3) };
    if (password === "12") {
      if (today < march) {
        return { ok: false, message: "That password does not open 3+ yet. " + countdownText("3+ opens", "2027-03-05") };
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
  pendingAge = null;
  lock.hidden = true;
  showShelf();
});

document.getElementById("lock-cancel").addEventListener("click", () => {
  pendingAge = null;
  lock.hidden = true;
});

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
