/*
const AGES = ["2+", "3+", "4+", "5+", "6+"];
const AGE_RANK = { "2+": 2, "3+": 3, "4+": 4, "5+": 5, "6+": 6 };
const UNLOCK_KEY = "bell-nights-unlock";
*/
const READ_KEY = "bell-nights-read";
const TRASH_KEY = "bell-nights-trash";
const PILOT_OPEN = new Set([4, 5, 10, 387, 825]);
/*
const MARCH_OPEN = "2027-03-05";
const MAY_OPEN = "2027-05-14";
*/

const shelfView = document.getElementById("shelf-view");
const storyView = document.getElementById("story-view");
const playView = document.getElementById("play-view");
const shelf = document.getElementById("shelf");
const shelfStatus = document.getElementById("shelf-status");
/*
const agesNav = document.getElementById("ages");
*/
const storyEl = document.getElementById("story");
/*
const lock = document.getElementById("lock");
const lockForm = document.getElementById("lock-form");
const lockInput = document.getElementById("lock-input");
const lockMessage = document.getElementById("lock-message");
const lockTitle = document.getElementById("lock-title");
*/
const restoreBtn = document.getElementById("restore");

let catalog = [];
/*
let currentAge = "2+";
let pendingAge = null;
*/
let openImage = null;
/*
let countdownTimer = null;
let countdownKind = null;
*/
let lastStoryItem = null;
let lastStoryData = null;
let playItem = null;
let playTimings = null;
let playAudio = null;
let playRaf = null;
let playWordIndex = -1;
let playScrollAt = 0;

function loadSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
  catch { return new Set(); }
}
function saveSet(key, set) {
  localStorage.setItem(key, JSON.stringify([...set]));
}
/*
function unlockedRank() {
  const saved = Number(localStorage.getItem(UNLOCK_KEY) || "2");
  return Number.isFinite(saved) ? saved : 2;
}
function setUnlockedRank(rank) {
  localStorage.setItem(UNLOCK_KEY, String(rank));
}
*/

function setShelfStatus(lines) {
  const arr = Array.isArray(lines) ? lines : [lines];
  shelfStatus.innerHTML = "";
  for (const line of arr) {
    const p = document.createElement("p");
    p.className = "status-line";
    p.innerHTML = line;
    shelfStatus.appendChild(p);
  }
}

/*
function setLockPlain(html) {
  lockMessage.innerHTML = `<p class="lock-plain">${html}</p>`;
}

function remainingMs(isoDate) {
  return new Date(isoDate + "T00:00:00") - new Date();
}

function countdownParts(isoDate) {
  const ms = remainingMs(isoDate);
  if (ms <= 0) return null;
  const tenthsTotal = Math.floor(ms / 100);
  return {
    days: Math.floor(tenthsTotal / 864000),
    hours: Math.floor((tenthsTotal % 864000) / 36000),
    minutes: Math.floor((tenthsTotal % 36000) / 600),
    seconds: Math.floor((tenthsTotal % 600) / 10),
    tenth: tenthsTotal % 10,
  };
}

function countdownLead(kind) {
  if (kind === "6+") {
    return "<b>Wait</b> for <i>your</i> <u>birthday</u>!";
  }
  return "<b>Not</b> <i>yet</i>!";
}

function renderCountdownTiles(isoDate) {
  const parts = countdownParts(isoDate);
  if (!parts) return "";
  const sec = `${parts.seconds}.${parts.tenth}`;
  return `
    <div class="countdown-tiles">
      <div class="countdown-tile"><span class="count">${parts.days}</span><span class="label">days</span></div>
      <div class="countdown-tile"><span class="count">${parts.hours}</span><span class="label">hours</span></div>
      <div class="countdown-tile"><span class="count">${parts.minutes}</span><span class="label">mins</span></div>
      <div class="countdown-tile seconds"><span class="count">${sec}</span><span class="label">seconds</span></div>
    </div>`;
}

function renderLockMessage(kind) {
  const isoDate = kind === "6+" ? MAY_OPEN : MARCH_OPEN;
  if (remainingMs(isoDate) <= 0) {
    setLockPlain("<b>It's time!</b> Type the code.");
    return;
  }
  lockMessage.innerHTML =
    `<p class="lock-lead">${countdownLead(kind)}</p>${renderCountdownTiles(isoDate)}`;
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
    renderLockMessage(countdownKind);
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
  lockMessage.innerHTML = "";
}

function renderAges() {
  const unlocked = unlockedRank();
  agesNav.innerHTML = "";
  for (const age of AGES) {
    const button = document.createElement("button");
    button.type = "button";
    const locked = AGE_RANK[age] > unlocked;
    button.innerHTML = locked
      ? `${age}<span class="lock-mark" aria-hidden="true"> 🔒</span>`
      : age;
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
    lockTitle.textContent = `Secret code for ${age}`;
    lockMessage.innerHTML = "";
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

function birthdayStatusSuffix() {
  return "<u>37 more</u> wake up on <b>your birthday</b>.";
}
*/

function addTile(item, greyed) {
  const read = loadSet(READ_KEY);
  const button = document.createElement("button");
  button.type = "button";
  button.className = greyed ? "tile greyed" : "tile";
  button.setAttribute("aria-label", greyed ? `${item.title}, not ready yet` : item.title);
  const img = document.createElement("img");
  img.src = item.tile;
  img.alt = item.title;
  /*
  const badge = document.createElement("span");
  badge.className = "age-badge";
  badge.textContent = item.age;
  button.append(img, badge);
  */
  button.append(img);
  if (greyed) {
    const mark = document.createElement("span");
    mark.className = "sticker-badge soon-badge";
    mark.textContent = "Soon!";
    button.appendChild(mark);
  } else if (read.has(item.image)) {
    const mark = document.createElement("span");
    mark.className = "sticker-badge read-badge";
    mark.textContent = "Read!";
    button.appendChild(mark);
  }
  button.addEventListener("click", () => {
    if (greyed) {
      return;
    }
    openStory(item);
  });
  shelf.appendChild(button);
}

function stopPlay() {
  if (playRaf !== null) {
    cancelAnimationFrame(playRaf);
    playRaf = null;
  }
  if (playAudio) {
    playAudio.pause();
    playAudio.removeAttribute("src");
    playAudio.load();
    playAudio = null;
  }
  playWordIndex = -1;
}

function showShelf() {
  stopPlay();
  playView.hidden = true;
  storyView.hidden = true;
  shelfView.hidden = false;
  openImage = null;
  lastStoryItem = null;
  lastStoryData = null;
  const trash = loadSet(TRASH_KEY);
  restoreBtn.hidden = trash.size === 0;
  shelf.innerHTML = "";
  const stories = catalog.filter((item) => !trash.has(item.image));
  const pilots = stories.filter((item) => PILOT_OPEN.has(item.image));
  const rest = stories.filter((item) => !PILOT_OPEN.has(item.image));
  setShelfStatus([
    "Tap a picture!",
    "5 stories are ready.",
  ]);
  for (const item of pilots) addTile(item, false);
  for (const item of rest) addTile(item, true);
}

function firstSentenceBold(text) {
  const match = text.match(/^(.+?[.!?])(\s|$)/);
  if (!match) return document.createTextNode(text);
  const strong = document.createElement("strong");
  strong.textContent = match[1];
  const frag = document.createDocumentFragment();
  frag.append(strong);
  const rest = text.slice(match[1].length);
  if (rest) frag.append(document.createTextNode(rest));
  return frag;
}

function addPictureFrame(src, className, alt, caption) {
  const cap = document.createElement("p");
  cap.className = "pic-caption";
  cap.textContent = caption;
  storyEl.appendChild(cap);
  const frame = document.createElement("div");
  frame.className = "picture-frame";
  const picture = document.createElement("img");
  picture.className = className;
  picture.src = src;
  picture.alt = alt;
  frame.appendChild(picture);
  storyEl.appendChild(frame);
}

function roleClass(role) {
  return "karaoke-word--role-" + String(role || "narrator").replace(/[^a-z0-9]+/gi, "");
}

function sentenceGroups(words) {
  const groups = [];
  let current = [];
  for (const word of words) {
    current.push(word);
    if (/[.!?]["”']?$/.test(word.text)) {
      groups.push(current);
      current = [];
    }
  }
  if (current.length) groups.push(current);
  return groups;
}

function renderKaraoke(timings) {
  const stage = document.getElementById("karaoke-stage");
  stage.innerHTML = "";
  timings.paragraphs.forEach((para) => {
    const p = document.createElement("p");
    p.className = "karaoke-para";
    sentenceGroups(para.words).forEach((group) => {
      const sentence = document.createElement("span");
      sentence.className = "karaoke-sentence";
      group.forEach((word) => {
        const span = document.createElement("span");
        span.className = "karaoke-word " + roleClass(word.role);
        span.textContent = word.text;
        span.dataset.start = String(word.startMs);
        span.dataset.end = String(word.endMs);
        sentence.appendChild(span);
        sentence.appendChild(document.createTextNode(" "));
      });
      p.appendChild(sentence);
    });
    stage.appendChild(p);
  });
}

function setPlayButton(label) {
  document.getElementById("play-toggle").textContent = label;
}

function updateKaraoke() {
  if (!playAudio || !playTimings) return;
  const now = playAudio.currentTime * 1000;
  const words = [...document.querySelectorAll("#karaoke-stage .karaoke-word")];
  let active = -1;
  for (let i = 0; i < words.length; i += 1) {
    const start = Number(words[i].dataset.start);
    const end = Number(words[i].dataset.end);
    words[i].classList.toggle("karaoke-word--past", now >= end);
    const on = now >= start && now < end;
    words[i].classList.toggle("karaoke-word--active", on);
    if (on) active = i;
  }
  document.querySelectorAll("#karaoke-stage .karaoke-sentence").forEach((sentence) => {
    sentence.classList.toggle(
      "karaoke-sentence--active",
      Boolean(sentence.querySelector(".karaoke-word--active"))
    );
  });
  const fill = document.getElementById("play-progress-fill");
  if (playAudio.duration) {
    fill.style.width = `${Math.min(100, (playAudio.currentTime / playAudio.duration) * 100)}%`;
  }
  if (active >= 0 && active !== playWordIndex) {
    playWordIndex = active;
    const stamp = Date.now();
    if (stamp - playScrollAt > 250) {
      playScrollAt = stamp;
      words[active].scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }
}

function playLoop() {
  updateKaraoke();
  if (playAudio && !playAudio.paused && !playAudio.ended) {
    playRaf = requestAnimationFrame(playLoop);
  } else {
    playRaf = null;
  }
}

async function openPlay(item) {
  const errorEl = document.getElementById("play-error");
  errorEl.hidden = true;
  errorEl.textContent = "";
  stopPlay();
  playItem = item;
  shelfView.hidden = true;
  storyView.hidden = true;
  playView.hidden = false;
  document.getElementById("play-title").textContent = item.title;
  /*
  document.getElementById("play-age").textContent = item.age;
  */
  const scene = document.getElementById("play-scene-img");
  scene.src = item.scene;
  scene.alt = item.title;
  setPlayButton("Play!");
  document.getElementById("play-progress-fill").style.width = "0";
  try {
    const response = await fetch(item.timings);
    if (!response.ok) throw new Error("timings");
    playTimings = await response.json();
    renderKaraoke(playTimings);
    playAudio = new Audio(item.audio);
    playAudio.preload = "auto";
    playAudio.addEventListener("ended", () => {
      updateKaraoke();
      setPlayButton("Play again!");
    });
    playAudio.addEventListener("timeupdate", updateKaraoke);
  } catch {
    playTimings = null;
    document.getElementById("karaoke-stage").innerHTML = "";
    errorEl.hidden = false;
    errorEl.textContent = "The story voice needs a moment. Try again.";
  }
  window.scrollTo(0, 0);
}

function showStoryFromPlay() {
  stopPlay();
  playView.hidden = true;
  if (lastStoryItem) openStory(lastStoryItem);
  else showShelf();
}

async function openStory(item) {
  stopPlay();
  playView.hidden = true;
  const story = lastStoryItem && lastStoryItem.image === item.image && lastStoryData
    ? lastStoryData
    : await (await fetch(item.story)).json();
  lastStoryItem = item;
  lastStoryData = story;
  openImage = item.image;
  shelfView.hidden = true;
  storyView.hidden = false;
  storyEl.innerHTML = "";

  const head = document.createElement("div");
  head.className = "story-head";
  const title = document.createElement("h2");
  title.textContent = story.title;
  /*
  const badge = document.createElement("span");
  badge.className = "age-badge";
  badge.textContent = item.age;
  head.append(title, badge);
  */
  head.append(title);
  storyEl.appendChild(head);

  addPictureFrame(item.tile, "title-card", item.title, "The picture!");

  for (const label of story.labels) {
    const p = document.createElement("p");
    p.className = "label";
    p.textContent = label;
    storyEl.appendChild(p);
  }
  for (const para of story.paragraphs) {
    const p = document.createElement("p");
    p.className = "story-para";
    p.appendChild(firstSentenceBold(para));
    storyEl.appendChild(p);
  }
  if (story.note) {
    const note = document.createElement("p");
    note.className = "note";
    note.textContent = story.note;
    storyEl.appendChild(note);
  }

  addPictureFrame(item.scene, "scene", item.title, "The scene!");
  addPictureFrame(item.original, "original", item.title, "The old picture!");

  if (item.audio && item.timings) {
    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.id = "play-story";
    playBtn.textContent = "Play story!";
    playBtn.addEventListener("click", () => openPlay(item));
    storyEl.appendChild(playBtn);
  }

  const actions = document.createElement("div");
  actions.className = "story-actions";
  const readBtn = document.createElement("button");
  readBtn.type = "button";
  readBtn.textContent = loadSet(READ_KEY).has(item.image) ? "Read!" : "I read it!";
  readBtn.addEventListener("click", () => {
    const read = loadSet(READ_KEY);
    read.add(item.image);
    saveSet(READ_KEY, read);
    readBtn.textContent = "Read!";
  });
  const trashBtn = document.createElement("button");
  trashBtn.type = "button";
  trashBtn.textContent = "Hide";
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

/*
function tryPassword(age, password) {
  stopCountdown();
  const today = new Date();
  const march = new Date(MARCH_OPEN + "T00:00:00");
  const may = new Date(MAY_OPEN + "T00:00:00");

  if (age === "6+") {
    if (today < may) {
      startCountdown("6+");
      return { ok: false, countdown: true };
    }
    if (password === "1234") return { ok: true, rank: 6 };
    return { ok: false, message: "<b>Nope!</b> Try again." };
  }

  if (age === "3+") {
    if (password === "1234") return { ok: true, rank: Math.max(unlockedRank(), 3) };
    if (password === "12") {
      if (today < march) {
        startCountdown("3+");
        return { ok: false, countdown: true };
      }
      return { ok: true, rank: Math.max(unlockedRank(), 3) };
    }
    return { ok: false, message: "<b>Nope!</b> Try again." };
  }

  if (age === "4+" || age === "5+") {
    if (password === "1234") return { ok: true, rank: Math.max(unlockedRank(), 5) };
    return { ok: false, message: "<b>Nope!</b> Try again." };
  }

  return { ok: false, message: "<b>Nope!</b> Try again." };
}

lockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!pendingAge) return;
  const result = tryPassword(pendingAge, lockInput.value.trim());
  if (!result.ok) {
    if (!result.countdown) setLockPlain(result.message);
    return;
  }
  setUnlockedRank(result.rank);
  currentAge = pendingAge;
  closeLock();
  showShelf();
});

document.getElementById("lock-cancel").addEventListener("click", closeLock);
*/

document.getElementById("back").addEventListener("click", showShelf);

document.getElementById("play-back").addEventListener("click", showStoryFromPlay);

document.getElementById("play-toggle").addEventListener("click", async () => {
  if (!playAudio) return;
  if (playAudio.ended) {
    playAudio.currentTime = 0;
  }
  if (playAudio.paused) {
    try {
      await playAudio.play();
      setPlayButton("Pause!");
      if (playRaf === null) playRaf = requestAnimationFrame(playLoop);
    } catch {
      const errorEl = document.getElementById("play-error");
      errorEl.hidden = false;
      errorEl.textContent = "Tap Play! to hear the story.";
    }
  } else {
    playAudio.pause();
    setPlayButton("Play!");
    updateKaraoke();
  }
});

restoreBtn.addEventListener("click", () => {
  localStorage.removeItem(TRASH_KEY);
  showShelf();
});

fetch("catalog.json")
  .then((response) => response.json())
  .then((data) => {
    catalog = data;
    /*
    currentAge = "2+";
    */
    showShelf();
  })
  .catch(() => {
    setShelfStatus("The stories need a moment. <b>Try again.</b>");
  });
