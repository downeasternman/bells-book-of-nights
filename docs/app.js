const AGES = ["2+", "3+", "5+", "6+"];
const PLAYER_KEY = "bell-nights-player";
const entryParams = new URLSearchParams(location.search);
const giftRoute = entryParams.get("gift");
const guestMode = giftRoute === "friend" || entryParams.get("guest") === "1";
let MUSIC_KEY = "bell-nights-music";
let THEME_KEY = "bell-nights-theme";
let friendReaders = [];
let pendingFriendGift = giftRoute === "friend";
const PLAYERS = ["bell", "finn"];
const PLAYER_NAMES = { bell: "Bell", finn: "Finn", guest: "Guest" };
function plazaPlayer() { return kingdomPlayer() || currentPlayer === "finn"; }
function kingdomPlayer() { return currentPlayer === "bell" || GuestReaders.isGuest(currentPlayer); }
function visiblePlayers() { return GuestReaders.isGuest(currentPlayer) ? [currentPlayer] : PLAYERS; }

const picker = document.getElementById("picker");
const shelfView = document.getElementById("shelf-view");
const storyView = document.getElementById("story-view");
const playView = document.getElementById("play-view");
const shelf = document.getElementById("shelf");
const parentToggle = document.getElementById("parent-toggle");
const parentExit = document.getElementById("parent-exit");
const lockFeedback = document.getElementById("lock-feedback");
const featuredBtn = document.getElementById("featured");
const shelfStatus = document.getElementById("shelf-status");
const agesNav = document.getElementById("ages");
const storyEl = document.getElementById("story");
const lock = document.getElementById("lock");
const lockForm = document.getElementById("lock-form");
const lockInput = document.getElementById("lock-input");
const lockMessage = document.getElementById("lock-message");
const lockTitle = document.getElementById("lock-title");
const restoreBtn = document.getElementById("restore");
const celebrate = document.getElementById("celebrate");
const gift = document.getElementById("gift");
const hideConfirm = document.getElementById("hide-confirm");
const musicToggle = document.getElementById("music-toggle");
const themeToggle = document.getElementById("theme-toggle");
const playTheme = document.getElementById("play-theme");
const hudTheme = document.getElementById("hud-theme");
const fx = document.getElementById("fx");

let catalog = [];
let unlockHashes = { age: {}, stories: {} };
let currentAge = "2+";
let profiles;
let parentMode = false;
let viewVersion = 0;
let lockVersion = 0;
let birthdayTimer;
let pendingStory = null;
let pendingHide = null;
let countdownTimer = null;
let lastStoryItem = null;
let lastStoryData = null;
let playItem = null;
const progress = document.getElementById("play-progress");
const captionLine = document.getElementById("caption-line");
const playError = document.getElementById("play-error");
const playToggle = document.getElementById("play-toggle");
let sentences = [];
let sentenceIndex = -1;
let highlightedIndex = -1;
let playbackFailed = false;
let playSlides = [];
let playAudio = null;
let playMusic = null;
let playRaf = null;
let playSlideIndex = -1;
let currentPlayer = "";
let musicOn = true;
let currentTheme = "day";

function playerKey(kind) {
  return `bell-nights-${kind}-${currentPlayer || "bell"}`;
}
function loadSet(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
  catch { return new Set(); }
}
function saveSet(key, set) {
  localStorage.setItem(key, JSON.stringify([...set]));
}
function loadNum(key) {
  const value = Number(localStorage.getItem(key) || "0");
  return Number.isFinite(value) ? value : 0;
}
function profile() {
  return profiles[currentPlayer];
}
function saveProfile(change) {
  if (GuestReaders.isGuest(currentPlayer)) {
    change(profiles[currentPlayer]);
    localStorage.setItem(GuestReaders.accessKey(currentPlayer), JSON.stringify(profiles[currentPlayer]));
  } else profiles = BookAccess.update(localStorage, currentPlayer, change);
}
function ageUnlocked(age) {
  return parentMode || BookAccess.shelf(currentPlayer, profile().rank, age) === "open";
}
function hasVoice(item) {
  return Boolean(item.audio && item.timings);
}
function storyUnlocked(item) {
  return parentMode || BookAccess.status(currentPlayer, profile(), item) === "open";
}
function setParentMode(active) {
  parentMode = active;
  document.getElementById("refill-open").hidden = !active || !PLAYERS.includes(currentPlayer);
  if (!active) document.getElementById("refill").close();
  document.getElementById("rush-help").hidden = !active;
  parentToggle.textContent = active ? "Exit parent mode" : "Parent mode";
  parentToggle.setAttribute("aria-pressed", String(active));
  parentExit.hidden = !active;
}
function exitParentMode() {
  if (!parentMode) return;
  setParentMode(false);
  closeLock();
  document.getElementById("story-prizes")?.remove();
  celebrate.hidden = true;
  showShelf();
}
async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function playSfx(name) {
  if (currentTheme === "night") return;
  const audio = new Audio(`sfx/${name}.wav`);
  audio.volume = name === "tap" || name === "pop" ? 0.35 : 0.42;
  audio.play().catch(() => {});
}
function burst(kind) {
  if (currentTheme === "night" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const count = kind === "star" ? 10 : 14;
  for (let i = 0; i < count; i += 1) {
    const spark = document.createElement("span");
    spark.className = kind === "star" ? "star-fly" : "spark";
    if (kind === "star") spark.textContent = "★";
    spark.style.left = `${40 + Math.random() * 20}%`;
    spark.style.top = `${40 + Math.random() * 20}%`;
    spark.style.setProperty("--dx", `${(Math.random() - 0.5) * 240}px`);
    spark.style.setProperty("--dy", `${-80 - Math.random() * 160}px`);
    fx.appendChild(spark);
    window.setTimeout(() => spark.remove(), 850);
  }
}

function clockTheme() {
  const hour = new Date().getHours();
  return hour >= 7 && hour < 18 ? "day" : "night";
}
function applyTheme(theme, chime) {
  currentTheme = theme === "night" ? "night" : "day";
  document.body.classList.toggle("theme-day", currentTheme === "day");
  document.body.classList.toggle("theme-night", currentTheme === "night");
  const label = currentTheme === "day" ? "Day" : "Night";
  // At bedtime the first large target should open a book, even on phones.
  const rush = document.getElementById("rush-open");
  rush.firstChild.textContent = currentTheme === "night" ? "☾ Cozy Five " : "⚡ Puzzle Rush ";
  updateDayLinks();
  if (currentTheme === "night") shelfView.prepend(featuredBtn);
  else rush.after(featuredBtn);
  themeToggle.textContent = label;
  hudTheme.textContent = label;
  playTheme.textContent = currentTheme === "day" ? "Night" : "Day";
  playTheme.setAttribute("aria-label", "Switch to " + playTheme.textContent + " mode");
  if (chime) playSfx(currentTheme === "day" ? "day" : "night");
  if (playMusic && !playMusic.src.endsWith(musicSrc())) stopMusic();
  if (playAudio && !playAudio.paused && musicOn) startMusic();
}
function toggleTheme() {
  const next = currentTheme === "day" ? "night" : "day";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next, true);
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function streakCount() {
  return loadNum(playerKey("streak"));
}
function maybeDailyGift() {
  if (!currentPlayer) return;
  const last = localStorage.getItem(playerKey("gift-day"));
  const today = todayKey();
  if (last === today) return;
  let streak = streakCount();
  if (!last) streak = 1;
  else if (last === yesterdayKey()) streak += 1;
  else streak = Math.max(1, streak);
  localStorage.setItem(playerKey("streak"), String(streak));
  localStorage.setItem(playerKey("gift-day"), today);
  addStars(1);
  // The star still counts. Skip an extra tap (and an extra chime) at bedtime.
  if (currentTheme === "night") return;
  playSfx("gift");
  burst("sparkle");
  document.getElementById("gift-text").textContent = `Daily star! Streak ${streak}`;
  gift.hidden = false;
}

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
function countdownLead(date) {
  return date === BookAccess.BELL_BIRTHDAY
    ? "<b>Bell’s 6+ shelf</b> opens on <u>14 May</u>!"
    : "<b>Finn’s 3+ shelf</b> opens on <u>5 March</u>!";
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
function gateMessage(item) {
  if (!item) return "Enter the parent code for this visit.";
  const gate = BookAccess.status(currentPlayer, profile(), item);
  if (gate === "shelf") return "Use Bell’s code to open the <b>" + item.age + " shelf</b>.";
  if (gate === "reward") return "Got a <b>good-deed code</b> for this story?";
  if (gate === "older") return "This one is for later. Try a <b>preview</b>!";
  if (gate === "open") return "Ready to read!";
  return '<p class="lock-lead">' + countdownLead(gate) + "</p>" + renderCountdownTiles(gate);
}
function stopCountdown() {
  clearInterval(countdownTimer);
  countdownTimer = null;
}
function refreshLock() {
  stopCountdown();
  if (lock.hidden) return;
  if (pendingStory && storyUnlocked(pendingStory)) {
    const story = pendingStory;
    closeLock();
    openStory(story);
    return;
  }
  lockMessage.innerHTML = gateMessage(pendingStory);
  if (lockMessage.querySelector(".countdown-tiles")) {
    countdownTimer = setInterval(() => {
      lockMessage.innerHTML = gateMessage(pendingStory);
      if (!lockMessage.querySelector(".countdown-tiles")) {
        lockFeedback.textContent = "";
        refreshBirthday();
      }
    }, 100);
  }
}
function closeLock() {
  if (lock.hidden) return;
  stopCountdown();
  lockVersion++;
  pendingStory = null;
  lock.hidden = true;
  delete lock.dataset.returnTo;
  lockInput.value = "";
  lockMessage.innerHTML = "";
  document.getElementById("app").inert = false;
}
function openLockedStory(item) {
  if (GuestReaders.isGuest(currentPlayer)) return;
  lockVersion++;
  pendingStory = item;
  lock.hidden = false;
  lockTitle.textContent = item ? storyTitle(item) : "Parent mode";
  lockInput.value = "";
  lockFeedback.textContent = "";
  lockForm.querySelector("button[type=submit]").disabled = false;
  document.getElementById("lock-preview").hidden = !item;
  document.getElementById("app").inert = true;
  refreshLock();
  if (!lock.hidden) lockInput.focus();
}

// Timers can be suspended while an iPad is asleep. Recheck on resume too.
function scheduleBirthday() {
  clearTimeout(birthdayTimer);
  if (GuestReaders.isGuest(currentPlayer)) return;
  const date = currentPlayer === "bell" ? BookAccess.BELL_BIRTHDAY : BookAccess.FINN_BIRTHDAY;
  const ms = remainingMs(date);
  if (ms > 0) birthdayTimer = setTimeout(ms > 86400000 ? scheduleBirthday : refreshBirthday, Math.min(ms, 86400000));
}
function refreshBirthday() {
  if (!currentPlayer || !profiles || !catalog.length || !picker.hidden) return;
  scheduleBirthday();
  if (!shelfView.hidden && !document.getElementById("game").open) showShelf();
  else {
    renderAges();
    const panel = storyEl.querySelector(".paywall");
    if (!storyView.hidden && panel && lastStoryItem) {
      if (storyUnlocked(lastStoryItem)) openStory(lastStoryItem);
      else panel.querySelector(".paywall-lead").innerHTML = gateMessage(lastStoryItem);
    }
  }
  refreshLock();
}
function renderAges() {
  agesNav.innerHTML = "";
  for (const age of (GuestReaders.isGuest(currentPlayer) ? ["2+", "3+"] : AGES)) {
    const button = document.createElement("button");
    button.type = "button";
    const locked = !ageUnlocked(age);
    button.innerHTML = locked ? `${age}<span class="lock-mark" aria-hidden="true"> 🔒</span>` : age;
    if (locked) button.classList.add("locked");
    if (age === currentAge) button.classList.add("current");
    button.addEventListener("click", () => chooseAge(age));
    agesNav.appendChild(button);
  }
  restoreBtn.hidden = parentMode || !profile().hidden.length;
}
function chooseAge(age) {
  playSfx("tap");
  currentAge = age;
  showShelf();
}

function starsFor(player) {
  return loadNum(`bell-nights-stars-${player}`);
}
function addStars(amount) {
  const key = playerKey("stars");
  localStorage.setItem(key, String(loadNum(key) + amount));
  renderLeaderboard();
  renderHud();
}
function finishedSet() {
  return loadSet(playerKey("played"));
}
function storyCount(player = currentPlayer) {
  return new Set([...loadSet(`bell-nights-played-${player}`), ...loadSet(`bell-nights-read-${player}`)]).size;
}
function readSet() {
  return loadSet(playerKey("read"));
}
const BADGE_PICS = {
  "First story": "⭐",
  "5 stories": "🌟",
  "10 stories": "🏆",
  "First unlock": "🔓",
  "Night owl": "🌙",
  "Day reader": "☀️",
};
function badgeState() {
  const finished = storyCount();
  const badges = [];
  if (finished >= 1) badges.push("First story");
  if (finished >= 5) badges.push("5 stories");
  if (finished >= 10) badges.push("10 stories");
  if (profile().firstUnlock || profile().earned.length) badges.push("First unlock");
  if (localStorage.getItem(playerKey("night-owl")) === "1") badges.push("Night owl");
  if (localStorage.getItem(playerKey("day-reader")) === "1") badges.push("Day reader");
  return badges;
}
function avatarImage(choice, alt = "") {
  const image = new Image();
  image.src = "kingdom/" + (choice === "bell" ? "2" : choice) + ".webp";
  image.alt = alt;
  return image;
}
function readerImage(player, alt = "") {
  return avatarImage(GuestReaders.avatar(localStorage,player), alt);
}
function avatarChoices(selected, onPick) {
  const group = document.createElement("fieldset");
  group.className = "avatar-choices";
  const legend = document.createElement("legend");
  legend.textContent = "Choose your avatar";
  group.append(legend);
  const names = {bell:"Red adventurer", finn:"Teal prince", ruby:"Ruby princess", violet:"Violet princess"};
  for (const choice of GuestReaders.avatars) {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "avatar";
    radio.value = choice;
    radio.checked = choice === selected;
    radio.setAttribute("aria-label", names[choice]);
    if (onPick) radio.onchange = () => onPick(choice);
    const tile = document.createElement("span");
    tile.append(avatarImage(choice));
    label.append(radio,tile);
    group.append(label);
  }
  return group;
}
function renderHud() {
  const name = PLAYER_NAMES[currentPlayer] || "Bell";
  const stars = starsFor(currentPlayer || "bell");
  document.getElementById("hud-name").textContent = name;
  document.getElementById("hud-stars").textContent = `${stars} ${stars === 1 ? "star" : "stars"}`;
  const count = storyCount();
  document.getElementById("hud-collected").textContent = count + (count === 1 ? " story" : " stories");
  document.getElementById("hud-streak").textContent = `Streak ${streakCount()}`;
  document.getElementById("hud-face").replaceChildren(readerImage(currentPlayer));
  document.getElementById("hud-face").classList.toggle("finn-face", currentPlayer === "finn");
  const fill = Math.min(100, Math.max(stars > 0 ? 12 : 0, (stars / 10) * 100));
  document.getElementById("hud-star-fill").style.width = `${fill}%`;
}
function renderLeaderboard() {
  Games.renderScores();
  const list = document.getElementById("leaderboard-list");
  const badgesEl = document.getElementById("badge-list");
  const rows = visiblePlayers().map((player) => ({
    player,
    stars: starsFor(player),
    finished: storyCount(player),
  })).sort((a, b) => b.stars - a.stars || b.finished - a.finished);
  list.innerHTML = "";
  for (const row of rows) {
    const li = document.createElement("li");
    li.textContent = `${PLAYER_NAMES[row.player]}: ${row.stars} ${row.stars === 1 ? "star" : "stars"}, ${row.finished} ${row.finished === 1 ? "story" : "stories"}`;
    if (row.player === currentPlayer) li.classList.add("current-player");
    list.appendChild(li);
  }
  badgesEl.innerHTML = "";
  for (const badge of badgeState()) {
    const span = document.createElement("span");
    span.className = "mini-badge";
    const pic = document.createElement("span");
    pic.className = "badge-pic";
    pic.setAttribute("aria-hidden", "true");
    pic.textContent = BADGE_PICS[badge] || "★";
    const label = document.createElement("span");
    label.textContent = badge;
    span.append(pic, label);
    badgesEl.appendChild(span);
  }
  renderHud();
}

function continueId() {
  return Number(localStorage.getItem(playerKey("continue")) || "0");
}
// Format only at display time. Catalog titles and narration stay unchanged.
function storyTitle(item, title = item.title) {
  const prefix = String(item.image).padStart(3, "0") + " ";
  return title.startsWith(prefix) ? title : prefix + title;
}
function addTile(item, greyed, target) {
  const label = storyTitle(item);
  const read = readSet();
  const played = finishedSet();
  const button = document.createElement("button");
  button.type = "button";
  button.className = greyed ? "tile greyed" : "tile";
  if (!greyed && item.image === continueId()) button.classList.add("glow");
  button.setAttribute("aria-label", greyed ? `${label}, locked` : label);
  const img = document.createElement("img");
  img.src = item.tile;
  img.alt = label;
  const badge = document.createElement("span");
  badge.className = "age-badge";
  badge.textContent = item.age;
  const title = document.createElement("span");
  title.className = "tile-title";
  title.textContent = label;
  button.append(img, badge, title);
  if (greyed) {
    const mark = document.createElement("span");
    mark.className = "sticker-badge lock-badge";
    mark.textContent = "Locked!";
    button.appendChild(mark);
  } else {
    if (item.image === continueId()) {
      const mark = document.createElement("span");
      mark.className = "continue-badge";
      mark.textContent = "Continue!";
      button.appendChild(mark);
    } else if (!read.has(item.image) && !played.has(item.image)) {
      const mark = document.createElement("span");
      mark.className = "new-badge";
      mark.textContent = "New!";
      button.appendChild(mark);
    } else if (read.has(item.image) || played.has(item.image)) {
      const mark = document.createElement("span");
      mark.className = "sticker-badge read-badge";
      mark.textContent = "Read!";
      button.appendChild(mark);
    }
    if (hasVoice(item)) {
      const play = document.createElement("span");
      play.className = "play-badge";
      play.textContent = "Play!";
      button.appendChild(play);
    }
  }
  button.addEventListener("click", () => {
    playSfx("pop");
    if (greyed) openLockedStory(item);
    else openStory(item);
  });
  target.appendChild(button);
}

function stopMusic() {
  if (playMusic) {
    playMusic.pause();
    playMusic = null;
  }
}
function stopPlay() {
  Games.reset();
  document.getElementById("picture-hunt").hidden = true;
  document.getElementById("side-game").close();
  viewVersion++;
  slideVersion++;
  sentences = [];
  sentenceIndex = -1;
  highlightedIndex = -1;
  playbackFailed = false;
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
  stopMusic();
  playSlideIndex = -1;
  document.body.classList.remove("play-open");
}

function goReaderArea(add = false) {
  const url = new URL(location.href);
  url.search = "?guest=1&" + (add ? "add=1" : "choose=1");
  location.assign(url);
}
function openReaderForm() {
  if (!guestMode) return goReaderArea(true);
  document.getElementById("friend-reader-list").hidden = true;
  document.getElementById("add-reader").hidden = true;
  const form = document.getElementById("reader-form");
  form.querySelector(".avatar-choices")?.remove();
  document.getElementById("reader-name").after(avatarChoices("bell"));
  form.hidden = false;
  document.getElementById("reader-form-status").textContent = "";
  document.getElementById("reader-name").value = "";
  document.getElementById("reader-name").focus();
}
function knownFriend(player) {
  return player === "guest" || friendReaders.some(row => row.id === player);
}
function showPicker(add = false) {
  document.getElementById("app").inert = true;
  document.getElementById("family-readers").hidden = guestMode;
  document.getElementById("friend-reader-list").hidden = false;
  document.getElementById("add-reader").hidden = false;
  document.getElementById("friend-readers").hidden = !guestMode;
  document.getElementById("friend-reader-link").hidden = guestMode;
  document.getElementById("back-family").hidden = !guestMode;
  document.getElementById("reader-local-note").hidden = !guestMode;
  document.getElementById("reader-form").hidden = true;
  document.getElementById("reader-intro").textContent = guestMode ? "Choose your reader or add your name!" : "Pick Bell or Finn, or add a friend.";
  if (guestMode) {
    const list = document.getElementById("friend-reader-list");
    list.replaceChildren();
    for (const {id,name} of [{id:"guest",name:"Guest"}, ...friendReaders]) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "player-card";
      b.dataset.player = id;
      const face = document.createElement("span");
      face.className = "player-face";
      face.setAttribute("aria-hidden","true");
      face.append(readerImage(id));
      const label = document.createElement("span");
      label.textContent = id === "guest" ? "Play as Guest" : name;
      b.append(face,label);
      b.onclick = () => choosePlayer(id);
      list.append(b);
    }
  }
  picker.hidden = false;
  if (add) openReaderForm();
}
function choosePlayer(player, claim = false) {
  if (guestMode ? !knownFriend(player) : !PLAYERS.includes(player)) return;
  if (guestMode) {
    try {
      const saved = JSON.parse(localStorage.getItem(GuestReaders.accessKey(player)) || "null");
      profiles = {[player]: saved || {rank: 3, earned: [], hidden: [], firstUnlock: false}};
      localStorage.setItem(GuestReaders.currentKey, player);
      localStorage.setItem(GuestReaders.accessKey(player), JSON.stringify(profiles[player]));
      MUSIC_KEY = "bell-nights-music-" + player;
      THEME_KEY = "bell-nights-theme-" + player;
      musicOn = localStorage.getItem(MUSIC_KEY) !== "off";
      applyTheme(localStorage.getItem(THEME_KEY) || clockTheme(), false);
      claim = pendingFriendGift || claim;
      pendingFriendGift = false;
      const url = new URL(location.href);
      url.search = "?guest=1";
      history.replaceState(null, "", url);
    } catch {
      document.getElementById("reader-form-status").textContent = "Couldn’t save your reader. Check browser storage.";
      return;
    }
  } else localStorage.setItem(PLAYER_KEY, player);
  currentPlayer = player;
  parentToggle.hidden = GuestReaders.isGuest(player);
  document.getElementById("switch-player").hidden = false;
  picker.hidden = true;
  document.getElementById("app").inert = false;
  scheduleBirthday();
  currentAge = "2+";
  document.getElementById("welcome").textContent = `${PLAYER_NAMES[player]}, pick a story!`;
  playSfx("tap");
  showShelf();
  maybeDailyGift();
  // A QR scan should open the Christmas claim directly, not behind the
  // usual daily star popup. The daily star is still saved normally.
  if (claim) {
    gift.hidden = true;
    Kingdom.home();
    Kingdom.openGift();
  } else if (gift.hidden && currentTheme === "day") Kingdom.home();
}

function shelfStories() {
  const trash = new Set(parentMode ? [] : profile().hidden);
  return catalog.filter((item) => {
    if (trash.has(item.image)) return false;
    if (currentAge === "5+" && ageUnlocked("5+")) return item.age !== "6+";
    return item.age === currentAge;
  });
}
function featuredChoice(open) {
  const cont = open.find((item) => item.image === continueId());
  if (cont) return { item: cont, label: "Continue!" };
  const done = new Set([...finishedSet(), ...readSet()]);
  const nextPlay = open.find((item) => hasVoice(item) && !done.has(item.image));
  if (nextPlay) return { item: nextPlay, label: "Play next!" };
  if (open[0]) return { item: open[0], label: "Start here!" };
  return null;
}
function renderFeatured(open) {
  const choice = featuredChoice(open);
  featuredBtn.hidden = !choice;
  featuredBtn.innerHTML = "";
  if (!choice) return;
  const img = document.createElement("img");
  img.src = choice.item.tile;
  img.alt = "";
  const text = document.createElement("span");
  text.textContent = `${choice.label} ${storyTitle(choice.item)}`;
  featuredBtn.append(img, text);
  featuredBtn.onclick = () => {
    playSfx("whoosh");
    openStory(choice.item);
  };
}

function updateDayLinks() {
  const quiet = currentTheme === "night" || parentMode;
  document.getElementById("little-count").hidden = currentPlayer !== "finn" || quiet;
  document.getElementById("little-pals").hidden = currentPlayer !== "finn" || quiet;
  document.getElementById("plaza-home").hidden = !plazaPlayer() || quiet;
}
function showShelf() {
  stopPlay();
  playView.hidden = true;
  storyView.hidden = true;
  shelfView.hidden = false;
  updateDayLinks();
  lastStoryItem = null;
  lastStoryData = null;
  storyEl.replaceChildren();
  renderAges();
  renderLeaderboard();
  shelf.innerHTML = "";
  const stories = shelfStories();
  const open = stories.filter((item) => storyUnlocked(item));
  const locked = stories.filter((item) => !storyUnlocked(item));
  setShelfStatus([
    parentMode ? "Parent mode • Progress paused" : "Tap a picture!",
    `${open.length} stories are open.`,
  ]);
  renderFeatured(open);
  for (const item of open) addTile(item, false, shelf);
  for (const item of locked) addTile(item, true, shelf);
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
  picture.addEventListener("error", () => {
    frame.hidden = true;
    cap.hidden = true;
  });
  picture.src = src;
  picture.alt = alt;
  frame.appendChild(picture);
  storyEl.appendChild(frame);
}

function roleClass(role) {
  return "karaoke-word--role-" + String(role || "narrator").replace(/[^a-z0-9]+/gi, "");
}
function updateCaption(now) {
  const index = ReadAlong.indexAt(sentences, now);
  const { words } = sentences[index];
  if (index !== sentenceIndex) {
    const sentence = document.createElement("span");
    sentence.className = "karaoke-sentence";
    for (const word of words) {
      const span = document.createElement("span");
      span.className = "karaoke-word " + roleClass(word.role);
      span.textContent = word.display;
      sentence.append(span, " ");
    }
    captionLine.replaceChildren(sentence);
    captionLine.scrollTop = 0;
    sentenceIndex = index;
    highlightedIndex = -1;
  }
  const pos = ReadAlong.indexAt(words, now);
  const active = now >= words[pos].startMs && now < words[pos].endMs;
  const past = now >= words[pos].endMs ? pos + 1 : pos;
  // Avoid layout work between word boundaries.
  const key = pos * 3 + (active ? 1 : past > pos ? 2 : 0);
  if (key === highlightedIndex) return;
  highlightedIndex = key;
  const sentence = captionLine.firstElementChild;
  sentence.classList.toggle("karaoke-sentence--active", active);
  for (let i = 0; i < words.length; i++) {
    const classes = sentence.children[i].classList;
    classes.toggle("karaoke-word--past", i < past);
    classes.toggle("karaoke-word--active", active && i === pos);
  }
  const word = sentence.children[pos];
  const top = word.offsetTop;
  if (top < captionLine.scrollTop || top + word.offsetHeight > captionLine.scrollTop + captionLine.clientHeight) {
    captionLine.scrollTop = Math.max(0, top - word.offsetHeight);
  }
}
function setPlayButton(label) {
  playToggle.textContent = label;
}
function renderPips() {
  const pips = document.getElementById("slide-pips");
  pips.innerHTML = "";
  playSlides.forEach((_, index) => {
    const pip = document.createElement("span");
    pip.className = "slide-pip" + (index === Math.max(0, playSlideIndex) ? " on" : "");
    pips.appendChild(pip);
  });
}
function setSlideCaption(slide) {
  const caption = document.getElementById("slide-caption");
  const text = slide?.caption;
  caption.textContent = playItem && (!text || slide.src === playItem.tile || text === playItem.title) ? storyTitle(playItem) : text || "";
}
let slideVersion = 0;
function showSlide(index) {
  if (!playSlides.length || playSlideIndex === index) return;
  const current = document.getElementById("play-scene-img");
  const next = document.getElementById("play-scene-next");
  const slide = playSlides[index];
  const first = playSlideIndex < 0;
  playSlideIndex = index;
  renderPips();
  setSlideCaption(slide);
  const version = ++slideVersion;
  next.hidden = true;
  next.classList.remove("fade-in");
  if (first) {
    current.src = slide.src;
    return;
  }
  // Keep the last illustration visible until the incoming one actually loads.
  // A late response or animation must never overwrite a newer seek.
  next.onerror = () => {
    if (version !== slideVersion || playbackFailed) return;
    current.src = playItem.tile;
    showPlayError("This picture didn’t load. You can still listen.");
  };
  next.onload = () => {
    if (version !== slideVersion) return;
    const swap = () => {
      if (version !== slideVersion) return;
      current.src = slide.src;
      next.hidden = true;
      next.classList.remove("fade-in");
    };
    if (!playAudio || playAudio.paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      swap();
      return;
    }
    next.hidden = false;
    next.classList.add("fade-in");
    setTimeout(swap, 700);
  };
  next.src = slide.src;
}
function clockLabel(seconds) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}
function updateKaraoke() {
  if (!playAudio || !sentences.length) return;
  const now = playAudio.currentTime * 1000;
  updateCaption(now);
  showSlide(ReadAlong.indexAt(playSlides, now));
  const seconds = playAudio.ended ? Number(progress.max) : Math.floor(now / 1000);
  if (progress.dataset.seconds !== String(seconds)) {
    progress.dataset.seconds = seconds;
    progress.value = seconds;
    document.getElementById("elapsed").textContent = clockLabel(seconds);
    progress.setAttribute("aria-valuetext", clockLabel(seconds) + " of " + clockLabel(progress.max));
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
function musicSrc() {
  return currentTheme === "day" ? "music/quiet/daytime-play.mp3" : "music/quiet/bedtime-oud.mp3";
}
function startMusic() {
  if (!musicOn) return;
  if (!playMusic) {
    playMusic = new Audio(musicSrc());
    playMusic.loop = true;
  }
  const music = playMusic;
  music.play().catch(error => {
    if (music !== playMusic || error.name === "AbortError") return;
    stopMusic();
    musicToggle.textContent = "Retry music";
  });
}
function markModeBadge() {
  if (currentTheme === "night") localStorage.setItem(playerKey("night-owl"), "1");
  else localStorage.setItem(playerKey("day-reader"), "1");
}
function finishStory(item, listened, quiz) {
  if (parentMode || !storyUnlocked(item)) return;
  const read = readSet(), played = finishedSet();
  const first = !read.has(item.image) && !played.has(item.image);
  const completed = listened ? played : read;
  // Reading and listening each earn stars once. Both share the same jewel
  // and coin award. A replay can still finish today's reading task.
  const coins = Games.storyBonus(item, "story", first);
  const stars = completed.has(item.image) ? 0 : listened ? 3 : 1;
  markModeBadge();
  if (stars) {
    completed.add(item.image);
    saveSet(playerKey(listened ? "played" : "read"), completed);
    addStars(stars);
    playSfx("star");
    burst("star");
  } else renderLeaderboard();
  Games.offerQuiz(item, quiz);

  const night = currentTheme === "night";
  const text = document.getElementById("celebrate-text");
  const done = document.getElementById("celebrate-ok");
  const name = currentPlayer === "guest" ? "" : ", " + PLAYER_NAMES[currentPlayer];
  text.textContent = night ? "☾ Good night" + name + "!" : first ? "Story complete!" : "The end!";
  const extras = document.createElement("div");
  extras.id = "story-prizes";
  const cover = new Image();
  cover.src = item.tile;
  cover.alt = storyTitle(item);
  extras.append(cover);
  if (kingdomPlayer() && first) {
    const jewel = document.createElement("p");
    jewel.textContent = "💎 Story jewel saved!";
    extras.append(jewel);
  }
  if (!night && (stars || coins)) {
    const reward = document.createElement("p");
    reward.textContent = ["★".repeat(stars), coins ? "+" + Adventure.label(coins) + " Moon Coins" : ""].filter(Boolean).join(" · ");
    extras.append(reward);
  }
  const action = (label, run) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.onclick = () => {
      done.click();
      run();
    };
    extras.append(button);
    return button;
  };
  // Trigger the existing audio control on the tap. Reusing the prepared
  // audio/timeline keeps the user gesture intact on iOS.
  if (hasVoice(item)) action("Play again", () => {
    if (listened) playToggle.click();
    else document.getElementById("play-story").click();
  }).className = "replay";
  const open = shelfStories().filter(storyUnlocked);
  const next = open[(open.indexOf(item) + 1) % open.length];
  if (next && next !== item) action("Next story", () => openStory(next));
  if (!night && plazaPlayer()) {
    if (kingdomPlayer()) action("Play quiz", () => quiz.click());
    action("My plaza", () => { showShelf(); Kingdom.home(); });
  }
  document.getElementById("story-prizes")?.remove();
  text.after(extras);
  done.textContent = "Done";
  celebrate.setAttribute("role", "dialog");
  celebrate.setAttribute("aria-modal", "true");
  celebrate.setAttribute("aria-labelledby", "celebrate-text");
  document.getElementById("app").inert = true;
  celebrate.hidden = false;
  done.focus({preventScroll: true});
}

function showPlayError(message) {
  playError.hidden = false;
  playError.textContent = message;
}
function failPlayback() {
  playbackFailed = true;
  playAudio?.pause();
  stopMusic();
  progress.disabled = true;
  playToggle.disabled = false;
  setPlayButton("Try again");
  showPlayError("We couldn’t load this story. Check your connection and try again.");
}
async function startPlayAudio() {
  const audio = playAudio;
  if (audio.ended) audio.currentTime = 0;
  try {
    await audio.play();
  } catch (error) {
    if (audio !== playAudio || error.name === "AbortError") return;
    if (error.name !== "NotAllowedError") return failPlayback();
    setPlayButton("Play!");
    showPlayError("Tap Play! to hear the story.");
  }
}

async function loadJson(path) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(path, { signal: controller.signal });
    if (!response.ok) throw new Error("Could not load " + path);
    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}
function loadSlides(item) {
  if (!item.slides) return Promise.resolve([]);
  return loadJson(item.slides).then(slides => {
    if (!Array.isArray(slides) || !slides.every(s => s.src && Number.isFinite(s.startMs))) return [];
    return slides;
  }).catch(() => []);
}
async function openPlay(item, prepared) {
  if (!storyUnlocked(item)) return openLockedStory(item);
  stopPlay();
  const version = viewVersion;
  playItem = item;
  playError.hidden = true;
  document.body.classList.add("play-open");
  shelfView.hidden = true;
  storyView.hidden = true;
  playView.hidden = false;
  document.getElementById("play-title").textContent = storyTitle(item);
  document.getElementById("play-age").textContent = item.age;
  musicToggle.textContent = musicOn ? "Music on!" : "Music off!";
  progress.disabled = true;
  progress.value = 0;
  delete progress.dataset.seconds;
  progress.removeAttribute("aria-valuetext");
  document.getElementById("elapsed").textContent = "0:00";
  document.getElementById("duration").textContent = "0:00";
  playToggle.disabled = true;
  setPlayButton("Loading…");
  captionLine.replaceChildren();
  playSlides = [{ src: item.tile, startMs: 0, caption: item.title }];
  showSlide(0);
  window.scrollTo(0, 0);

  // A prepared timeline lets Safari start audio directly on the child's tap.
  // On a slow connection keep the cover visible until the words are ready.
  try {
    const data = prepared?.ready || await (prepared?.pending || preparePlay(item, loadSlides(item)));
    if (version !== viewVersion) return;
    if (!data) return failPlayback();
    sentences = data.sentences;
    if (data.slides.length) playSlides = data.slides;
    else playSlides.push({ src: item.fallbackScene || item.scene, startMs: 8000, caption: item.title });
    if (item.slides && !data.slides.length) showPlayError("Some pictures didn’t load. You can still listen.");
    progress.max = Math.ceil(data.durationMs / 1000);
    document.getElementById("duration").textContent = clockLabel(progress.max);
    playSlideIndex = -1;
    const audio = new Audio(item.audio);
    playAudio = audio;
    audio.addEventListener("error", () => {
      if (audio === playAudio) failPlayback();
    });
    audio.addEventListener("playing", () => {
      if (audio !== playAudio || audio.paused) return;
      if (data.slides.length) playError.hidden = true;
      setPlayButton("Pause!");
      startMusic();
      if (playRaf === null) playRaf = requestAnimationFrame(playLoop);
    });
    audio.addEventListener("waiting", () => {
      if (audio === playAudio) playMusic?.pause();
    });
    audio.addEventListener("pause", () => {
      if (audio !== playAudio || !audio.paused) return;
      playMusic?.pause();
      if (!audio.ended && !playbackFailed) setPlayButton("Play!");
    });
    audio.addEventListener("ended", () => {
      if (audio !== playAudio) return;
      updateKaraoke();
      setPlayButton("Play again!");
      playMusic?.pause();
      finishStory(item, true, document.getElementById("play-quiz"));
    });
    audio.addEventListener("timeupdate", updateKaraoke);
    audio.addEventListener("loadedmetadata", () => {
      if (audio === playAudio && !playbackFailed) progress.disabled = false;
    });
    playToggle.disabled = false;
    updateKaraoke();
    startPlayAudio();
  } catch {
    if (version === viewVersion) failPlayback();
  }
}
async function preparePlay(item, slides) {
  const timings = await loadJson(item.timings);
  if (timings.image !== item.image || !(timings.durationMs > 0)) throw new Error("Invalid timings");
  return { sentences: ReadAlong.captions(timings), durationMs: timings.durationMs, slides: await slides };
}
function showStoryFromPlay() {
  playSfx("page");
  stopPlay();
  playView.hidden = true;
  if (lastStoryItem) openStory(lastStoryItem);
  else showShelf();
}
function seekPlay() {
  if (!playAudio || !playAudio.duration) return;
  playAudio.currentTime = Math.min(progress.valueAsNumber, playAudio.duration);
  updateKaraoke();
}

function renderPaywall(item) {
  const panel = document.createElement("div");
  panel.className = "paywall";
  const lead = document.createElement("div");
  lead.className = "paywall-lead";
  lead.innerHTML = gateMessage(item);
  panel.appendChild(lead);
  const button = document.createElement("button");
  button.type = "button";
  button.id = "unlock-story";
  button.textContent = "Enter code";
  button.addEventListener("click", () => {
    openLockedStory(item);
  });
  panel.appendChild(button);
  storyEl.appendChild(panel);
}

function makePlayButton(item, slides) {
  const prepared = {};
  prepared.pending = preparePlay(item, slides).then(data => {
    prepared.ready = data;
    return data;
  }).catch(() => null);
  const playBtn = document.createElement("button");
  playBtn.type = "button";
  playBtn.id = "play-story";
  playBtn.textContent = "Play story!";
  playBtn.addEventListener("click", () => {
    playSfx("whoosh");
    openPlay(item, prepared);
  });
  return playBtn;
}

async function openStory(item) {
  stopPlay();
  playSfx("whoosh");
  playView.hidden = true;
  const version = viewVersion;
  let story;
  try {
    story = lastStoryItem?.image === item.image && lastStoryData
      ? lastStoryData
      : await loadJson(item.story);
  } catch {
    if (version !== viewVersion) return;
    showShelf();
    setShelfStatus("We couldn’t load this story. Tap its cover to try again.");
    return;
  }
  if (version !== viewVersion) return;
  lastStoryItem = item;
  lastStoryData = story;
  if (!parentMode && storyUnlocked(item)) localStorage.setItem(playerKey("continue"), String(item.image));
  shelfView.hidden = true;
  storyView.hidden = false;
  storyEl.innerHTML = "";
  const preview = !storyUnlocked(item);

  const head = document.createElement("div");
  head.className = "story-head";
  const title = document.createElement("h2");
  const displayTitle = storyTitle(item, story.title);
  title.textContent = displayTitle;
  const badge = document.createElement("span");
  badge.className = "age-badge";
  badge.textContent = item.age;
  head.append(title, badge);
  storyEl.appendChild(head);

  addPictureFrame(item.tile, "title-card", displayTitle, item.slides ? displayTitle : "The picture!");
  const slides = loadSlides(item);
  if (!preview && hasVoice(item)) storyEl.appendChild(makePlayButton(item, slides));
  for (const label of story.labels) {
    const p = document.createElement("p");
    p.className = "label";
    p.textContent = label;
    storyEl.appendChild(p);
  }
  const storySlides = await slides;
  if (version !== viewVersion) return;
  const paras = preview ? story.paragraphs.slice(0, 2) : story.paragraphs;
  paras.forEach((para, index) => {
    const p = document.createElement("p");
    p.className = "story-para";
    p.appendChild(firstSentenceBold(para));
    storyEl.appendChild(p);
    const paragraphNumber = index + 1;
    storySlides
      .filter((slide) => slide.paragraph === paragraphNumber)
      .forEach((slide) => {
        addPictureFrame(slide.src, "scene", displayTitle, slide.caption || displayTitle);
      });
  });
  if (!storySlides.length) {
    addPictureFrame(item.fallbackScene || item.scene, "scene", displayTitle, "The scene!");
  }

  if (preview) {
    if (story.paragraphs.length > 2) {
      const fade = document.createElement("div");
      fade.className = "story-fade";
      const hiddenPara = document.createElement("p");
      hiddenPara.className = "story-para";
      hiddenPara.textContent = story.paragraphs[2];
      fade.appendChild(hiddenPara);
      storyEl.appendChild(fade);
    }
    renderPaywall(item);
    window.scrollTo(0, 0);
    return;
  }

  if (story.note) {
    const note = document.createElement("p");
    note.className = "note";
    note.textContent = story.note;
    storyEl.appendChild(note);
  }
  addPictureFrame(item.original, "original", displayTitle, "The old picture!");

  if (story.moral) {
    const moral = document.createElement("div");
    moral.className = "story-moral";
    const label = document.createElement("p");
    label.className = "story-moral-label";
    label.textContent = "The moral";
    const text = document.createElement("p");
    text.className = "story-moral-text";
    text.textContent = story.moral;
    moral.append(label, text);
    storyEl.appendChild(moral);
  }

  if (parentMode) {
    window.scrollTo(0, 0);
    return;
  }
  const actions = document.createElement("div");
  actions.className = "story-actions";
  const readBtn = document.createElement("button");
  readBtn.type = "button";
  const already = readSet().has(item.image);
  readBtn.textContent = already ? "Read!" : "I read it!";
  readBtn.addEventListener("click", () => {
    finishStory(item, false, quizBtn);
    readBtn.textContent = "Read!";
  });
  const trashBtn = document.createElement("button");
  trashBtn.type = "button";
  trashBtn.className = "hide-quiet";
  trashBtn.textContent = "Hide";
  trashBtn.addEventListener("click", () => {
    pendingHide = item;
    hideConfirm.hidden = false;
  });
  const quizBtn = document.createElement("button");
  quizBtn.className = "story-quiz";
  quizBtn.hidden = true;
  if (already || finishedSet().has(item.image)) Games.offerQuiz(item, quizBtn);
  actions.append(readBtn, quizBtn, trashBtn);
  storyEl.appendChild(actions);
  window.scrollTo(0, 0);
}

lockForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submit = lockForm.querySelector("button[type=submit]");
  if (submit.disabled || lock.hidden || GuestReaders.isGuest(currentPlayer)) return;
  submit.disabled = true;
  const version = lockVersion;
  const story = pendingStory;
  try {
    const hash = await sha256(lockInput.value.trim());
    if (version !== lockVersion) return;
    const result = BookAccess.redeem(currentPlayer, profile(), story, hash, unlockHashes);
    lockInput.value = "";
    if (result === "parent") {
      setParentMode(true);
    } else if (result === "shelf") {
      saveProfile(child => { child.rank = parseInt(story.age, 10); });
    } else if (result === "reward") {
      saveProfile(child => {
        if (!child.earned.includes(story.image)) child.earned.push(story.image);
      });
    } else {
      const messages = {
        "shelf-open": "Shelf open! Try this story’s good-deed code.",
        used: "You already used that code for another story.",
        wrong: "Try another code!",
      };
      lockFeedback.textContent = messages[result] || "Already open!";
      playSfx("nope");
      lockInput.focus();
      return;
    }
    closeLock();
    playSfx("unlock");
    burst("sparkle");
    if (story) currentAge = story.age;
    showShelf();
    if (result === "shelf" && !storyUnlocked(story)) {
      openLockedStory(story);
      lockFeedback.textContent = "Your " + story.age + " shelf is open!";
      return;
    }
    if (result !== "parent") {
      document.getElementById("celebrate-text").textContent = result === "shelf" ? "Shelf open!" : "Story unlocked!";
      celebrate.hidden = false;
    }
    if (story) openStory(story);
  } catch {
    if (version === lockVersion) lockFeedback.textContent = "Couldn’t save this code. Try again.";
  } finally {
    if (version === lockVersion) submit.disabled = false;
  }
});
document.getElementById("lock-cancel").addEventListener("click", () => {
  const plaza = lock.dataset.returnTo === "plaza";
  closeLock();
  if (plaza) Kingdom.home();
});
document.getElementById("lock-preview").addEventListener("click", () => {
  const story = pendingStory;
  closeLock();
  if (story) openStory(story);
});
document.getElementById("celebrate-ok").addEventListener("click", () => {
  celebrate.hidden = true;
  const prizes = document.getElementById("story-prizes");
  if (prizes) {
    prizes.remove();
    document.getElementById("app").inert = false;
    document.getElementById("celebrate-ok").textContent = "Yay!";
    (playView.hidden ? storyEl.querySelector(".story-actions button") : playToggle)?.focus({preventScroll: true});
  }
});
document.getElementById("gift-ok").addEventListener("click", () => {
  gift.hidden = true;
  if (currentTheme === "day") Kingdom.home();
  playSfx("sparkle");
});
document.getElementById("hide-keep").addEventListener("click", () => {
  hideConfirm.hidden = true;
  pendingHide = null;
});
document.getElementById("hide-yes").addEventListener("click", () => {
  if (pendingHide) {
    saveProfile(child => {
      if (!child.hidden.includes(pendingHide.image)) child.hidden.push(pendingHide.image);
    });
  }
  pendingHide = null;
  hideConfirm.hidden = true;
  showShelf();
});
document.getElementById("back").addEventListener("click", () => {
  playSfx("page");
  showShelf();
});
document.getElementById("play-back").addEventListener("click", showStoryFromPlay);
document.getElementById("switch-player").addEventListener("click", () => {
  exitParentMode();
  closeLock();
  stopPlay();
  clearTimeout(birthdayTimer);
  showPicker();
});
document.querySelectorAll("#family-readers [data-player]").forEach((button) => {
  button.querySelector(".player-face").append(avatarImage(button.dataset.player));
  button.addEventListener("click", () => choosePlayer(button.dataset.player));
});
document.getElementById("add-reader").onclick = openReaderForm;
document.getElementById("friend-reader-link").onclick = () => goReaderArea(false);
document.getElementById("back-family").onclick = () => {
  const url = new URL(location.href);
  url.search = "";
  location.assign(url);
};
document.getElementById("reader-cancel").onclick = () => showPicker();
document.getElementById("reader-form").onsubmit = event => {
  event.preventDefault();
  if (!guestMode) return;
  const status = document.getElementById("reader-form-status");
  try {
    const choice = event.currentTarget.elements.avatar.value;
    const result = GuestReaders.add(localStorage, document.getElementById("reader-name").value, undefined, choice);
    if (result.status !== "success") {
      status.textContent = result.status === "duplicate" ? "That reader name already exists. Pick the reader or try another name." : "Enter a first name or nickname (up to 24 characters).";
      return;
    }
    friendReaders = GuestReaders.load(localStorage);
    PLAYER_NAMES[result.reader.id] = result.reader.name;
    choosePlayer(result.reader.id);
  } catch { status.textContent = "Couldn’t save your reader. Please try again."; }
};
themeToggle.addEventListener("click", toggleTheme);
hudTheme.addEventListener("click", toggleTheme);
playTheme.addEventListener("click", toggleTheme);
parentToggle.addEventListener("click", () => {
  if (GuestReaders.isGuest(currentPlayer)) return;
  if (parentMode) exitParentMode();
  else {
    if (!playView.hidden) showShelf();
    openLockedStory(null);
  }
});
parentExit.addEventListener("click", exitParentMode);
window.addEventListener("pagehide", () => {
  closeLock();
  exitParentMode();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    closeLock();
    exitParentMode();
  } else refreshBirthday();
});
progress.addEventListener("input", seekPlay);
musicToggle.addEventListener("click", () => {
  if (musicOn && !playMusic && playAudio && !playAudio.paused) {
    musicToggle.textContent = "Music on!";
    startMusic();
    return;
  }
  musicOn = !musicOn;
  localStorage.setItem(MUSIC_KEY, musicOn ? "on" : "off");
  musicToggle.textContent = musicOn ? "Music on!" : "Music off!";
  if (!musicOn) stopMusic();
  else if (playAudio && !playAudio.paused) startMusic();
});
playToggle.addEventListener("click", async () => {
  if (playbackFailed) return openPlay(playItem);
  if (!playAudio) return;
  const hunt = document.getElementById("picture-hunt");
  hunt.hidden = true;
  if (playAudio.paused) await startPlayAudio();
  else {
    playAudio.pause();
    if (playMusic) playMusic.pause();
    setPlayButton("Play!");
    updateKaraoke();
    hunt.hidden = parentMode || playSlideIndex < 2;
  }
});
restoreBtn.addEventListener("click", () => {
  saveProfile(child => { child.hidden = []; });
  showShelf();
});

async function initialise() {
  document.getElementById("app").inert = true;
  try {
    if (guestMode) {
      // Never migrate, read or change the family's saved access profile on
      // the invitation path. Guests have their own progress and wallet.
      friendReaders = GuestReaders.load(localStorage);
      for (const row of friendReaders) PLAYER_NAMES[row.id] = row.name;
      const saved = localStorage.getItem(GuestReaders.currentKey);
      currentPlayer = pendingFriendGift || entryParams.has("add") || entryParams.has("choose") ? "" : knownFriend(saved) ? saved : "guest";
    } else {
      profiles = BookAccess.migrate(localStorage);
      const savedPlayer = localStorage.getItem(PLAYER_KEY);
      currentPlayer = giftRoute === "bell" ? "bell" : PLAYERS.includes(savedPlayer) ? savedPlayer : "";
    }
    if (!guestMode) {
      musicOn = localStorage.getItem(MUSIC_KEY) !== "off";
      applyTheme(localStorage.getItem(THEME_KEY) || clockTheme(), false);
    } else applyTheme(clockTheme(), false);
  } catch {
    setShelfStatus("Couldn’t save your progress. Check browser storage and reload. Keep your saved data.");
    return;
  }
  try {
    const responses = await Promise.all([fetch("catalog.json"), fetch("unlocks.json")]);
    if (!responses.every(response => response.ok)) throw new Error("Library unavailable");
    [catalog, unlockHashes] = await Promise.all(responses.map(response => response.json()));
  } catch {
    setShelfStatus("The stories need a moment. Reload to try again.");
    return;
  }
  if (!currentPlayer) showPicker(guestMode && entryParams.has("add"));
  else {
    const claim = giftRoute === "bell" && currentPlayer === "bell";
    if (claim) {
      // Reloads resume play rather than reopening the claim dialog. Another
      // scan still opens it, and the Guest URL keeps the session separate.
      const url = new URL(location.href);
      url.searchParams.delete("gift");
      history.replaceState(null, "", url);
    }
    choosePlayer(currentPlayer, claim);
  }
}

initialise();
