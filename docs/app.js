const AGES = ["2+", "3+", "5+", "6+"];
const AGE_RANK = { "2+": 2, "3+": 3, "5+": 5, "6+": 6 };
const UNLOCK_KEY = "bell-nights-unlock";
const STORY_UNLOCK_KEY = "bell-nights-unlocked";
const BELL_CODE_AGES = new Set(["3+", "5+", "6+"]);
const PLAYER_KEY = "bell-nights-player";
const TRASH_KEY = "bell-nights-trash";
const MUSIC_KEY = "bell-nights-music";
const THEME_KEY = "bell-nights-theme";
const MARCH_OPEN = "2027-03-05";
const MAY_OPEN = "2027-05-14";
const YOUNG_OPEN = new Set([5, 148, 149, 151, 908, 10, 12, 143, 256, 343, 344, 676, 745, 754, 825, 893, 904]);
const PLAYERS = ["bell", "finn"];
const PLAYER_NAMES = { bell: "Bell", finn: "Finn" };

const picker = document.getElementById("picker");
const shelfView = document.getElementById("shelf-view");
const storyView = document.getElementById("story-view");
const playView = document.getElementById("play-view");
const shelf = document.getElementById("shelf");
const lockedShelf = document.getElementById("locked-shelf");
const lockedToggle = document.getElementById("locked-toggle");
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
const hudTheme = document.getElementById("hud-theme");
const fx = document.getElementById("fx");

let catalog = [];
let unlockHashes = { age: {}, stories: {} };
let currentAge = "2+";
let pendingAge = null;
let pendingStory = null;
let pendingHide = null;
let openImage = null;
let countdownTimer = null;
let countdownKind = null;
let lastStoryItem = null;
let lastStoryData = null;
let playItem = null;
let playTimings = null;
let playSlides = [];
let playAudio = null;
let playMusic = null;
let playRaf = null;
let playWordIndex = -1;
let playSlideIndex = -1;
let currentPlayer = localStorage.getItem(PLAYER_KEY) || "";
let musicOn = localStorage.getItem(MUSIC_KEY) !== "off";
let currentTheme = "day";
let lockedOpen = false;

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
function unlockStorageKey(player) {
  return `${UNLOCK_KEY}-${player || currentPlayer || "bell"}`;
}
function unlockedRank() {
  const saved = Number(localStorage.getItem(unlockStorageKey()) || "2");
  return Number.isFinite(saved) ? saved : 2;
}
function setUnlockedRank(rank, player) {
  localStorage.setItem(unlockStorageKey(player), String(rank));
}
function waitDate(age) {
  if (age === "6+") return MAY_OPEN;
  if (age === "3+" || age === "5+") return MARCH_OPEN;
  return null;
}
function unlockedStories() {
  return loadSet(STORY_UNLOCK_KEY);
}
function ageDate(age) {
  if (age === "3+") return MARCH_OPEN;
  if (age === "6+") return MAY_OPEN;
  return null;
}
function dateReady(age) {
  const iso = ageDate(age);
  return !iso || new Date() >= new Date(iso + "T00:00:00");
}
function ageUnlocked(age) {
  if (age === "2+") return true;
  if (age === "6+") return unlockedRank() >= AGE_RANK["6+"];
  if (AGE_RANK[age] <= unlockedRank()) return true;
  if (age === "3+" && dateReady("3+")) return true;
  return false;
}
function slidesComplete(item) {
  return Boolean(item.slides);
}
function hasVoice(item) {
  return Boolean(item.audio && item.timings);
}
function hasRewardCode(item) {
  return Boolean(unlockHashes.stories[String(item.image)]);
}
function fivePlusOpen() {
  return unlockedRank() >= AGE_RANK["5+"];
}
function ageBrowsable(age) {
  return true;
}
function storyUnlocked(item) {
  if (!ageUnlocked(item.age)) return false;
  if (hasVoice(item) && !hasRewardCode(item)) return true;
  if (slidesComplete(item) && fivePlusOpen()) return true;
  if (YOUNG_OPEN.has(item.image)) return true;
  return unlockedStories().has(item.image);
}
function unlockReadyStories() {
  const unlocked = unlockedStories();
  for (const item of catalog) {
    if (slidesComplete(item) && fivePlusOpen()) unlocked.add(item.image);
    if (hasVoice(item) && !hasRewardCode(item) && ageUnlocked(item.age)) unlocked.add(item.image);
  }
  saveSet(STORY_UNLOCK_KEY, unlocked);
}
async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function playSfx(name) {
  const audio = new Audio(`sfx/${name}.wav`);
  audio.volume = name === "tap" || name === "pop" ? 0.35 : 0.42;
  audio.play().catch(() => {});
}
function burst(kind) {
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
  themeToggle.textContent = label;
  hudTheme.textContent = label;
  if (chime) playSfx(currentTheme === "day" ? "day" : "night");
  if (playAudio && !playAudio.paused && musicOn) {
    stopMusic();
    startMusic();
  }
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
  if (kind === "6+") return "<b>Wait</b> until <u>14 May</u>!";
  return "<b>Wait</b> until <u>5 March</u>!";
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
  const isoDate = waitDate(kind);
  if (!isoDate || remainingMs(isoDate) <= 0) {
    setLockPlain("<b>Enter code</b>, preview, or go back.");
    return;
  }
  lockMessage.innerHTML =
    `<p class="lock-lead">${countdownLead(kind)}</p>${renderCountdownTiles(isoDate)}<p class="lock-plain">Enter code, preview, or go back.</p>`;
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
    const isoDate = waitDate(countdownKind);
    if (!isoDate || remainingMs(isoDate) <= 0) stopCountdown();
  };
  tick();
  countdownTimer = setInterval(tick, 100);
}
function closeLock() {
  stopCountdown();
  pendingAge = null;
  pendingStory = null;
  lock.hidden = true;
  lockMessage.innerHTML = "";
}
function openLock(title) {
  lock.hidden = false;
  lockTitle.textContent = title;
  lockInput.value = "";
  const previewBtn = document.getElementById("lock-preview");
  previewBtn.hidden = !pendingStory;
  lockInput.focus();
}
function openLockedStory(item) {
  pendingStory = item;
  pendingAge = ageUnlocked(item.age) ? null : item.age;
  openLock(item.title);
  const waitAge = pendingAge || item.age;
  if (waitDate(waitAge) && remainingMs(waitDate(waitAge)) > 0 && !ageUnlocked(item.age)) {
    startCountdown(waitAge);
  } else {
    stopCountdown();
    setLockPlain("Enter code, preview, or go back.");
  }
}

function renderAges() {
  agesNav.innerHTML = "";
  for (const age of AGES) {
    const button = document.createElement("button");
    button.type = "button";
    const locked = !ageUnlocked(age);
    button.innerHTML = locked ? `${age}<span class="lock-mark" aria-hidden="true"> 🔒</span>` : age;
    if (locked) button.classList.add("locked");
    if (age === currentAge) button.classList.add("current");
    button.addEventListener("click", () => chooseAge(age));
    agesNav.appendChild(button);
  }
  restoreBtn.hidden = loadSet(TRASH_KEY).size === 0;
}
function chooseAge(age) {
  playSfx("tap");
  currentAge = age;
  lockedOpen = false;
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
  const finished = finishedSet().size;
  const unlocked = unlockedStories().size;
  const badges = [];
  if (finished >= 1) badges.push("First story");
  if (finished >= 5) badges.push("5 stories");
  if (finished >= 10) badges.push("10 stories");
  if (unlocked >= 1) badges.push("First unlock");
  if (localStorage.getItem(playerKey("night-owl")) === "1") badges.push("Night owl");
  if (localStorage.getItem(playerKey("day-reader")) === "1") badges.push("Day reader");
  return badges;
}
function renderHud() {
  const name = PLAYER_NAMES[currentPlayer] || "Bell";
  const stars = starsFor(currentPlayer || "bell");
  const collected = finishedSet().size + readSet().size;
  document.getElementById("hud-name").textContent = name;
  document.getElementById("hud-stars").textContent = `${stars} ${stars === 1 ? "star" : "stars"}`;
  document.getElementById("hud-collected").textContent = `${finishedSet().size} stories`;
  document.getElementById("hud-streak").textContent = `Streak ${streakCount()}`;
  document.getElementById("hud-face").textContent = name.slice(0, 1);
  document.getElementById("hud-face").classList.toggle("finn-face", currentPlayer === "finn");
  const fill = Math.min(100, Math.max(stars > 0 ? 12 : 0, (stars / 10) * 100));
  document.getElementById("hud-star-fill").style.width = `${fill}%`;
  void collected;
}
function renderLeaderboard() {
  const list = document.getElementById("leaderboard-list");
  const badgesEl = document.getElementById("badge-list");
  const rows = PLAYERS.map((player) => ({
    player,
    stars: starsFor(player),
    finished: loadSet(`bell-nights-played-${player}`).size,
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
function addTile(item, greyed, target) {
  const read = readSet();
  const played = finishedSet();
  const button = document.createElement("button");
  button.type = "button";
  button.className = greyed ? "tile greyed" : "tile";
  if (!greyed && item.image === continueId()) button.classList.add("glow");
  button.setAttribute("aria-label", greyed ? `${item.title}, locked` : item.title);
  const img = document.createElement("img");
  img.src = item.tile;
  img.alt = item.title;
  const badge = document.createElement("span");
  badge.className = "age-badge";
  badge.textContent = item.age;
  const title = document.createElement("span");
  title.className = "tile-title";
  title.textContent = item.title;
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
  playWordIndex = -1;
  playSlideIndex = -1;
  document.body.classList.remove("play-open");
}

function showPicker() {
  picker.hidden = false;
}
function choosePlayer(player) {
  currentPlayer = player;
  localStorage.setItem(PLAYER_KEY, player);
  picker.hidden = true;
  currentAge = "2+";
  document.getElementById("welcome").textContent = `${PLAYER_NAMES[player]}, pick a story!`;
  playSfx("tap");
  renderLeaderboard();
  showShelf();
  maybeDailyGift();
}

function shelfStories() {
  const trash = loadSet(TRASH_KEY);
  return catalog.filter((item) => {
    if (trash.has(item.image)) return false;
    if (currentAge === "5+" && fivePlusOpen()) return AGE_RANK[item.age] <= AGE_RANK["5+"];
    return item.age === currentAge;
  });
}
function featuredChoice(open) {
  const cont = open.find((item) => item.image === continueId());
  if (cont) return { item: cont, label: "Continue!" };
  const nextPlay = open.find((item) => hasVoice(item) && !finishedSet().has(item.image));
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
  text.textContent = `${choice.label} ${choice.item.title}`;
  featuredBtn.append(img, text);
  featuredBtn.onclick = () => {
    playSfx("whoosh");
    openStory(choice.item);
  };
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
  renderAges();
  renderLeaderboard();
  shelf.innerHTML = "";
  lockedShelf.innerHTML = "";
  const stories = shelfStories();
  const open = stories.filter((item) => storyUnlocked(item));
  const locked = stories.filter((item) => !storyUnlocked(item));
  setShelfStatus([
    "Tap a picture!",
    `${open.length} stories are open.`,
  ]);
  renderFeatured(open);
  for (const item of open) addTile(item, false, shelf);
  lockedToggle.hidden = true;
  lockedShelf.hidden = true;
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
  picture.src = src;
  picture.alt = alt;
  frame.appendChild(picture);
  storyEl.appendChild(frame);
}

function roleClass(role) {
  return "karaoke-word--role-" + String(role || "narrator").replace(/[^a-z0-9]+/gi, "");
}
function punctuateWords(para) {
  const text = para.text || "";
  let cursor = 0;
  return (para.words || []).map((word) => {
    const needle = word.text || "";
    let idx = text.indexOf(needle, cursor);
    if (idx < 0) idx = text.toLowerCase().indexOf(needle.toLowerCase(), cursor);
    let display = needle;
    if (idx >= 0) {
      cursor = idx + needle.length;
      let extra = "";
      while (cursor < text.length && /[.,!?;:'"”’)\]]/.test(text[cursor])) {
        extra += text[cursor];
        cursor += 1;
      }
      display = needle + extra;
      while (cursor < text.length && /\s/.test(text[cursor])) cursor += 1;
    }
    return { ...word, display };
  });
}
function sentenceGroups(words) {
  const groups = [];
  let current = [];
  for (const word of words) {
    current.push(word);
    if (/[.!?]["”']?$/.test(word.display || word.text)) {
      groups.push(current);
      current = [];
    }
  }
  if (current.length) groups.push(current);
  return groups;
}
function renderCaption(timings) {
  const line = document.getElementById("caption-line");
  line.innerHTML = "";
  timings.paragraphs.forEach((para) => {
    sentenceGroups(punctuateWords(para)).forEach((group) => {
      const sentence = document.createElement("span");
      sentence.className = "karaoke-sentence";
      group.forEach((word) => {
        const span = document.createElement("span");
        span.className = "karaoke-word " + roleClass(word.role);
        span.textContent = word.display || word.text;
        span.dataset.start = String(word.startMs);
        span.dataset.end = String(word.endMs);
        sentence.appendChild(span);
        sentence.appendChild(document.createTextNode(" "));
      });
      line.appendChild(sentence);
    });
  });
  [...line.querySelectorAll(".karaoke-sentence")].forEach((node, index) => {
    node.hidden = index !== 0;
  });
}
function setPlayButton(label) {
  document.getElementById("play-toggle").textContent = label;
}
function currentSlideIndex(now) {
  let index = 0;
  for (let i = 0; i < playSlides.length; i += 1) {
    if (now >= playSlides[i].startMs) index = i;
  }
  return index;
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
  caption.textContent = (slide && slide.caption) || (playItem && playItem.title) || "";
}
function showSlide(index) {
  if (!playSlides.length) return;
  const current = document.getElementById("play-scene-img");
  const next = document.getElementById("play-scene-next");
  const slide = playSlides[index];
  if (playSlideIndex === index) {
    renderPips();
    return;
  }
  setSlideCaption(slide);
  if (playSlideIndex < 0) {
    current.src = slide.src;
    current.hidden = false;
    next.hidden = true;
    playSlideIndex = index;
    renderPips();
    return;
  }
  next.src = slide.src;
  next.hidden = false;
  next.classList.remove("fade-in");
  void next.offsetWidth;
  next.classList.add("fade-in");
  window.setTimeout(() => {
    current.src = slide.src;
    next.hidden = true;
    next.classList.remove("fade-in");
  }, 700);
  playSlideIndex = index;
  renderPips();
}
function updateKaraoke() {
  if (!playAudio || !playTimings) return;
  const now = playAudio.currentTime * 1000;
  const words = [...document.querySelectorAll("#caption-line .karaoke-word")];
  let active = -1;
  for (let i = 0; i < words.length; i += 1) {
    const start = Number(words[i].dataset.start);
    const end = Number(words[i].dataset.end);
    words[i].classList.toggle("karaoke-word--past", now >= end);
    const on = now >= start && now < end;
    words[i].classList.toggle("karaoke-word--active", on);
    if (on) active = i;
  }
  document.querySelectorAll("#caption-line .karaoke-sentence").forEach((sentence) => {
    sentence.classList.toggle(
      "karaoke-sentence--active",
      Boolean(sentence.querySelector(".karaoke-word--active"))
    );
  });
  if (active >= 0) {
    const sentence = words[active].closest(".karaoke-sentence");
    const line = document.getElementById("caption-line");
    [...line.querySelectorAll(".karaoke-sentence")].forEach((node) => {
      node.hidden = node !== sentence;
    });
  }
  showSlide(currentSlideIndex(now));
  const fill = document.getElementById("play-progress-fill");
  if (playAudio.duration) {
    fill.style.width = `${Math.min(100, (playAudio.currentTime / playAudio.duration) * 100)}%`;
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
  return currentTheme === "day" ? "music/daytime-play.mp3" : "music/bedtime-oud.mp3";
}
function startMusic() {
  if (!musicOn) return;
  if (!playMusic) {
    playMusic = new Audio(musicSrc());
    playMusic.loop = true;
    playMusic.volume = currentTheme === "day" ? 0.12 : 0.14;
  }
  playMusic.play().catch(() => {});
}
function markModeBadge() {
  if (currentTheme === "night") localStorage.setItem(playerKey("night-owl"), "1");
  else localStorage.setItem(playerKey("day-reader"), "1");
}
function awardPlayFinish(item) {
  const played = finishedSet();
  markModeBadge();
  if (played.has(item.image)) {
    burst("star");
    return;
  }
  played.add(item.image);
  saveSet(playerKey("played"), played);
  addStars(3);
  playSfx("star");
  burst("star");
  document.getElementById("celebrate-text").textContent = "3 stars!";
  celebrate.hidden = false;
}

async function startPlayAudio() {
  if (!playAudio) return;
  if (playAudio.ended) playAudio.currentTime = 0;
  try {
    await playAudio.play();
    startMusic();
    setPlayButton("Pause!");
    if (playRaf === null) playRaf = requestAnimationFrame(playLoop);
  } catch {
    const errorEl = document.getElementById("play-error");
    errorEl.hidden = false;
    errorEl.textContent = "Tap Play! to hear the story.";
  }
}

async function openPlay(item) {
  const errorEl = document.getElementById("play-error");
  errorEl.hidden = true;
  errorEl.textContent = "";
  stopPlay();
  playItem = item;
  document.body.classList.add("play-open");
  shelfView.hidden = true;
  storyView.hidden = true;
  playView.hidden = false;
  document.getElementById("play-title").textContent = item.title;
  document.getElementById("play-age").textContent = item.age;
  setPlayButton("Play!");
  musicToggle.textContent = musicOn ? "Music on!" : "Music off!";
  document.getElementById("play-progress-fill").style.width = "0";
  playSlides = [
    { src: item.tile, startMs: 0, caption: item.title },
    { src: item.scene, startMs: 8000, caption: item.title },
  ];
  document.getElementById("slide-caption").textContent = item.title;
  playAudio = new Audio(item.audio);
  playAudio.preload = "auto";
  playAudio.addEventListener("ended", () => {
    updateKaraoke();
    setPlayButton("Play again!");
    if (playMusic) playMusic.pause();
    awardPlayFinish(item);
  });
  playAudio.addEventListener("timeupdate", updateKaraoke);
  const playAttempt = startPlayAudio();
  try {
    if (item.slides) {
      const slideRes = await fetch(item.slides);
      if (slideRes.ok) playSlides = await slideRes.json();
    }
    const response = await fetch(item.timings);
    if (!response.ok) throw new Error("timings");
    playTimings = await response.json();
    renderCaption(playTimings);
    showSlide(0);
    await playAttempt;
  } catch {
    playTimings = null;
    document.getElementById("caption-line").innerHTML = "";
    document.getElementById("slide-caption").textContent = item.title;
    errorEl.hidden = false;
    errorEl.textContent = "The story voice needs a moment. Try again.";
  }
  window.scrollTo(0, 0);
}
function showStoryFromPlay() {
  playSfx("page");
  stopPlay();
  playView.hidden = true;
  if (lastStoryItem) openStory(lastStoryItem);
  else showShelf();
}
function seekPlay(event) {
  if (!playAudio || !playAudio.duration) return;
  const bar = document.getElementById("play-progress");
  const rect = bar.getBoundingClientRect();
  const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  playAudio.currentTime = ratio * playAudio.duration;
  updateKaraoke();
}

function renderPaywall(item) {
  const panel = document.createElement("div");
  panel.className = "paywall";
  const lead = document.createElement("p");
  lead.className = "paywall-lead";
  if (!ageUnlocked(item.age) && waitDate(item.age) && remainingMs(waitDate(item.age)) > 0) {
    lead.innerHTML = countdownLead(item.age);
    panel.appendChild(lead);
    panel.insertAdjacentHTML("beforeend", renderCountdownTiles(waitDate(item.age)));
  } else {
    lead.textContent = "Enter code, or go back.";
    panel.appendChild(lead);
  }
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

function makePlayButton(item) {
  const playBtn = document.createElement("button");
  playBtn.type = "button";
  playBtn.id = "play-story";
  playBtn.textContent = "Play story!";
  playBtn.addEventListener("click", () => {
    playSfx("whoosh");
    openPlay(item);
  });
  return playBtn;
}

async function openStory(item) {
  stopPlay();
  playSfx("whoosh");
  playView.hidden = true;
  const story = lastStoryItem && lastStoryItem.image === item.image && lastStoryData
    ? lastStoryData
    : await (await fetch(item.story)).json();
  lastStoryItem = item;
  lastStoryData = story;
  openImage = item.image;
  if (storyUnlocked(item)) localStorage.setItem(playerKey("continue"), String(item.image));
  shelfView.hidden = true;
  storyView.hidden = false;
  storyEl.innerHTML = "";
  const preview = !storyUnlocked(item);

  const head = document.createElement("div");
  head.className = "story-head";
  const title = document.createElement("h2");
  title.textContent = story.title;
  const badge = document.createElement("span");
  badge.className = "age-badge";
  badge.textContent = item.age;
  head.append(title, badge);
  storyEl.appendChild(head);

  addPictureFrame(item.tile, "title-card", item.title, item.slides ? item.title : "The picture!");
  if (!preview && hasVoice(item)) storyEl.appendChild(makePlayButton(item));
  for (const label of story.labels) {
    const p = document.createElement("p");
    p.className = "label";
    p.textContent = label;
    storyEl.appendChild(p);
  }
  let storySlides = [];
  if (item.slides) {
    try {
      const slideRes = await fetch(item.slides);
      if (slideRes.ok) storySlides = await slideRes.json();
    } catch {
      storySlides = [];
    }
  }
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
        addPictureFrame(slide.src, "scene", item.title, slide.caption || item.title);
      });
  });
  if (!item.slides) {
    addPictureFrame(item.scene, "scene", item.title, "The scene!");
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
  addPictureFrame(item.original, "original", item.title, "The old picture!");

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

  const actions = document.createElement("div");
  actions.className = "story-actions";
  const readBtn = document.createElement("button");
  readBtn.type = "button";
  const already = readSet().has(item.image);
  readBtn.textContent = already ? "Read!" : "I read it!";
  readBtn.addEventListener("click", () => {
    const read = readSet();
    if (!read.has(item.image)) {
      read.add(item.image);
      saveSet(playerKey("read"), read);
      addStars(1);
      playSfx("star");
      burst("star");
      markModeBadge();
    }
    readBtn.textContent = "Read!";
    renderLeaderboard();
  });
  const trashBtn = document.createElement("button");
  trashBtn.type = "button";
  trashBtn.className = "hide-quiet";
  trashBtn.textContent = "Hide";
  trashBtn.addEventListener("click", () => {
    pendingHide = item;
    hideConfirm.hidden = false;
  });
  actions.append(readBtn, trashBtn);
  storyEl.appendChild(actions);
  window.scrollTo(0, 0);
}

async function tryUnlock(password) {
  stopCountdown();
  const hash = await sha256(password);
  const parentOk = hash === unlockHashes.age.parent;
  const bellOk = hash === unlockHashes.age["5+"] || hash === unlockHashes.age["3+"] || hash === unlockHashes.age["6+"];
  const targetAge = pendingAge || (pendingStory && pendingStory.age) || null;

  if (parentOk) {
    return { ok: true, rank: 6, allStories: true, bothPlayers: true };
  }

  if (bellOk && targetAge && BELL_CODE_AGES.has(targetAge)) {
    if (targetAge === "6+" && !dateReady("6+")) {
      startCountdown("6+");
      return { ok: false, countdown: true };
    }
    return {
      ok: true,
      rank: Math.max(unlockedRank(), AGE_RANK[targetAge]),
      story: pendingStory ? pendingStory.image : null,
    };
  }

  if (pendingStory) {
    const storyHash = unlockHashes.stories[String(pendingStory.image)];
    if (hash === storyHash && ageUnlocked(pendingStory.age)) {
      return { ok: true, story: pendingStory.image };
    }
  }
  if (targetAge && waitDate(targetAge) && remainingMs(waitDate(targetAge)) > 0 && !ageUnlocked(targetAge)) {
    startCountdown(targetAge);
    return { ok: false, countdown: true };
  }
  return { ok: false, message: "<b>Nope!</b> Try again." };
}

lockForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const result = await tryUnlock(lockInput.value.trim());
  if (!result.ok) {
    if (!result.countdown) {
      playSfx("nope");
      setLockPlain(result.message);
    }
    return;
  }
  if (result.rank) {
    if (result.bothPlayers) {
      for (const player of PLAYERS) setUnlockedRank(result.rank, player);
    } else {
      setUnlockedRank(result.rank);
    }
    if (pendingAge) currentAge = pendingAge;
    else if (pendingStory) currentAge = pendingStory.age;
  }
  if (result.allStories) {
    saveSet(STORY_UNLOCK_KEY, new Set(catalog.map((item) => item.image)));
  } else if (result.story) {
    const unlocked = unlockedStories();
    unlocked.add(result.story);
    saveSet(STORY_UNLOCK_KEY, unlocked);
  }
  unlockReadyStories();
  const story = pendingStory || lastStoryItem;
  closeLock();
  playSfx("unlock");
  burst("sparkle");
  document.getElementById("celebrate-text").textContent = "Unlocked!";
  celebrate.hidden = false;
  renderLeaderboard();
  if (story) openStory(story);
  else showShelf();
});
document.getElementById("lock-cancel").addEventListener("click", closeLock);
document.getElementById("lock-preview").addEventListener("click", () => {
  const story = pendingStory;
  closeLock();
  if (story) openStory(story);
});
document.getElementById("celebrate-ok").addEventListener("click", () => {
  celebrate.hidden = true;
});
document.getElementById("gift-ok").addEventListener("click", () => {
  gift.hidden = true;
  playSfx("sparkle");
});
document.getElementById("hide-keep").addEventListener("click", () => {
  hideConfirm.hidden = true;
  pendingHide = null;
});
document.getElementById("hide-yes").addEventListener("click", () => {
  if (pendingHide) {
    const trash = loadSet(TRASH_KEY);
    trash.add(pendingHide.image);
    saveSet(TRASH_KEY, trash);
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
  stopPlay();
  showPicker();
});
document.querySelectorAll("#picker [data-player]").forEach((button) => {
  button.addEventListener("click", () => choosePlayer(button.dataset.player));
});
themeToggle.addEventListener("click", toggleTheme);
hudTheme.addEventListener("click", toggleTheme);
lockedToggle.addEventListener("click", () => {
  lockedOpen = !lockedOpen;
  playSfx("pop");
  showShelf();
});
document.getElementById("play-progress").addEventListener("click", seekPlay);
musicToggle.addEventListener("click", () => {
  musicOn = !musicOn;
  localStorage.setItem(MUSIC_KEY, musicOn ? "on" : "off");
  musicToggle.textContent = musicOn ? "Music on!" : "Music off!";
  if (!musicOn) stopMusic();
  else if (playAudio && !playAudio.paused) startMusic();
});
document.getElementById("play-toggle").addEventListener("click", async () => {
  if (!playAudio) return;
  if (playAudio.paused) await startPlayAudio();
  else {
    playAudio.pause();
    if (playMusic) playMusic.pause();
    setPlayButton("Play!");
    updateKaraoke();
  }
});
restoreBtn.addEventListener("click", () => {
  localStorage.removeItem(TRASH_KEY);
  showShelf();
});

const savedTheme = localStorage.getItem(THEME_KEY);
applyTheme(savedTheme || clockTheme(), false);

Promise.all([
  fetch("catalog.json").then((response) => response.json()),
  fetch("unlocks.json").then((response) => response.json()),
])
  .then(([data, unlocks]) => {
    catalog = data;
    unlockHashes = unlocks;
    unlockReadyStories();
    currentAge = "2+";
    renderLeaderboard();
    if (!currentPlayer) showPicker();
    else {
      document.getElementById("welcome").textContent = `${PLAYER_NAMES[currentPlayer]}, pick a story!`;
      showShelf();
      maybeDailyGift();
    }
  })
  .catch(() => {
    setShelfStatus("The stories need a moment. <b>Try again.</b>");
  });
