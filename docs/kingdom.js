// Bell's hub sits above the shelf. The existing game dialog opens above it.
const Kingdom = (() => {
  const hub = document.getElementById("kingdom");
  const portal = document.getElementById("plaza-home");
  const giftDialog = document.getElementById("christmas-gift");
  const giftForm = giftDialog.querySelector("form");
  const giftInput = document.getElementById("christmas-code");
  const giftStatus = document.getElementById("christmas-status");
  const treasures = ["Crown","Carpet","Chest","Lamp","Tiger","Falcon","Medal","Camel","Shield"];
  const decorations = ["Dome","Tower","Garden","Fountain","Palm","Lantern","Lion","Gate","Pavilion"];
  const little = () => currentPlayer === "finn";
  const priceOf = id => little() ? Adventure.finnPrices[id] : Adventure.price(id);
  function quiet() {
    return currentTheme === "night" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function nudge(node) {
    if (!quiet()) node.animate([{translate:"-4px"},{translate:"4px"},{translate:"0"}],220);
  }
  function cheer(node, sound = "sparkle", target, spending = false) {
    if (currentTheme !== "night" && sound) playSfx(sound);
    if (quiet() || !node) return;
    node.animate([{scale:".87"},{scale:"1.06",translate:"0 -5px"},{scale:"1"}],360);
    if (!target) return;
    const a = (spending ? target : node).getBoundingClientRect();
    const b = (spending ? node : target).getBoundingClientRect();
    const coin = art(86);
    coin.className = "flying-medal";
    coin.style.left = a.left+a.width/2-20+"px";
    coin.style.top = a.top+a.height/2-20+"px";
    target.closest("dialog").append(coin);
    coin.animate([{transform:"scale(.7)"},{transform:"scale(1.35)",offset:.25},
      {transform:"translate("+(b.left+b.width/2-a.left-a.width/2)+"px,"+(b.top+b.height/2-a.top-a.height/2)+"px) scale(.5)",opacity:0}],
      {duration:630,easing:"ease-out"}).onfinish = () => coin.remove();
  }
  // Illustrations already belong to the story. Featured tales also carry
  // a small keepsake, selectable from the album without a purchase.
  const keepsakes = {
    5:["🐂","Merchant’s bull"], 11:["🏺","Copper jar"], 15:["🦅","Faithful falcon"],
    28:["🧲","Mountain magnet"], 71:["🍞","Shared bread"], 177:["💍","Lost jewel"],
    307:["🐎","Flying horse"], 387:["♞","Chess knight"], 440:["🐋","Island fish"],
    442:["🥚","Giant egg"], 444:["💎","Valley diamond"], 908:["🔭","Ivory telescope"]
  };
  function mountJewel(button, item) {
    const cover = new Image();
    cover.src = item.tile;
    cover.alt = storyTitle(item);
    cover.loading = "lazy";
    button.append(cover);
    const token = keepsakes[item.image];
    if (token) {
      const charm = document.createElement("span");
      charm.textContent = token[0];
      charm.setAttribute("aria-label",token[1]);
      button.append(charm);
    }
  }
  function discoveries() {
    const found = new Set([...readSet(),...finishedSet()]);
    return catalog.filter(item => found.has(item.image) && storyUnlocked(item) && !profile().hidden.includes(item.image));
  }
  function playerName() {
    return currentPlayer === "guest" ? "Guest" : PLAYER_NAMES[currentPlayer];
  }
  function named(tag, className, value) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = value;
    return element;
  }
  function walletDialog() {
    if (hub.querySelector("dialog[open]") || giftDialog.open) return;
    const data = Games.wallet();
    const wallet = document.createElement("dialog");
    wallet.id = "moon-wallet";
    wallet.setAttribute("aria-labelledby","wallet-label");
    wallet.innerHTML = '<h2 id="wallet-label">My Moon Coins</h2><strong class="exact-balance"></strong><p class="wallet-reader"></p>';
    wallet.prepend(art(82));
    wallet.querySelector(".exact-balance").textContent = BigInt(data.coins).toLocaleString("en-US");
    wallet.querySelector(".wallet-reader").textContent = playerName() + " · " + Adventure.label(data.coins) + " Moon Coins";
    const close = button("✕ Close", () => wallet.close(), "wallet-close");
    const steps = Adventure.progress(data);
    const chest = named("div","next-chest",Adventure.journeyLabel(data));
    if (little()) {
      chest.textContent = "🐯 Match animals or count to 10 for 3 coins. Four wins buy a dome!";
    } else if (steps < Adventure.limit) {
      chest.append(named("p","", "Five puzzles open a chest. A new story opens three. A new quiz win opens one!"));
    }
    wallet.append(chest, button("🏆 My stats", () => { wallet.close(); album(); }, "view-stats"), close);
    wallet.onclose = () => wallet.remove();
    wallet.onclick = event => {
      if (event.target !== wallet) return;
      const r = wallet.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) wallet.close();
    };
    hub.append(wallet);
    wallet.showModal();
    close.focus({preventScroll:true});
  }
  function album() {
    const data = scene("bazaar");
    const books = discoveries();
    const panel = document.createElement("section");
    if (little()) {
      panel.id = "album";
      panel.append(named("h2","","🐯 Finn’s stats"),readerImage(currentPlayer,"Finn"),
        named("p","",books.length+" stories · "+(data.matches || 0)+" matches · "+(data.counts || 0)+" counts to ten"),
        named("p","",data.owned.length+" decorations · "+data.coins+" coins"),
        button("Animal Friends",pals),button("My Kingdom",()=>palace()));
      hub.append(panel);
      return;
    }
    panel.id = "album";
    panel.setAttribute("aria-labelledby","stats-title");
    panel.innerHTML = '<h2 id="stats-title" tabindex="-1"></h2><div class="stats-totals"></div><p class="star-count"></p><div id="challenge-records"></div><h3>My badges</h3><p class="ribbons"></p><h3>Today’s adventure</h3><p class="daily-progress"></p><h3>My treasures</h3><div class="loot"></div>';
    const title = panel.querySelector("h2");
    title.textContent = "🏆 " + playerName() + "’s stats";
    if (GuestReaders.isGuest(currentPlayer)) {
      const status = named("p","avatar-status","");
      status.setAttribute("role","status");
      let saved = GuestReaders.avatar(localStorage,currentPlayer);
      const choices = avatarChoices(saved, choice => {
        try {
          if (!GuestReaders.setAvatar(localStorage,currentPlayer,choice)) throw Error("Avatar not saved");
          saved = choice;
          renderHud();
          status.textContent = "Saved! See your avatar in the plaza.";
        } catch {
          choices.querySelector('input[value="'+saved+'"]').checked = true;
          status.textContent = "Couldn’t save your avatar. Try again.";
        }
      });
      title.after(choices,status);
    }
    const wins = data.cozyWins || 0;
    const quizzes = loadSet(playerKey("quiz"));
    const passed = books.filter(book => quizzes.has(book.image)).length;
    const solved = data.solved || 0;
    const pictures = data.pictureWins || 0;
    const totals = panel.querySelector(".stats-totals");
    totals.append(
      named("span","book-count","📚 " + books.length + (books.length === 1 ? " story" : " stories")),
      named("span","win-count","🏆 " + wins + (wins === 1 ? " Cozy Five win" : " Cozy Five wins")),
      named("span","item-count","💎 " + data.owned.length + (data.owned.length === 1 ? " item" : " items"))
    );
    panel.querySelector(".star-count").textContent = loadNum(playerKey("stars")) + " gold ★ · " + data.silver + " silver ★";
    const upgrades = data.owned.reduce((sum,item) =>
      sum + Math.max(0,Adventure.level(data, Number(String(item).split("-")[1])) - 1),0);
    panel.querySelector(".star-count").append(" · "+upgrades+(upgrades===1 ? " upgrade" : " upgrades"));
    const records = panel.querySelector("#challenge-records");
    records.append(named("h3","","My challenges"),
      named("p","",solved + (solved === 1 ? " puzzle solved" : " puzzles solved") + " · " + passed +
        (passed === 1 ? " quiz won" : " quizzes won") + " · " + pictures + (pictures === 1 ? " picture found" : " pictures found")));
    const languages = named("div","stats-totals puzzle-languages","");
    languages.setAttribute("role","group");
    languages.setAttribute("aria-label","Puzzles solved by language");
    let earlier = solved;
    for (const [key,label] of [["en","English"],["ko","Korean"],["es","Spanish"]]) {
      const count = data.solvedByLanguage?.[key] || 0;
      languages.append(named("span","",count+" "+label));
      earlier -= count;
    }
    records.append(languages);
    if (earlier > 0) records.append(named("p","earlier-solves","Earlier puzzles · "+earlier+" (language unknown)"));
    const scores = document.createElement("div");
    for (const [mode,label] of Object.entries(Games.modes)) {
      const record = named("span","record",label);
      record.append(named("b","","Best " + (data.best[mode] || 0)));
      scores.append(record);
    }
    records.append(scores);
    const badges = panel.querySelector(".ribbons");
    const tasks = panel.querySelector(".daily-progress");
    const levels = document.createElement("div");
    levels.className = "badge-row";
    for (const {icon,name,level} of Adventure.badges(data)) {
      const token = document.createElement("span");
      token.className = "achievement";
      const symbol = document.createElement("span");
      symbol.textContent = icon;
      const grade = Adventure.grades[level];
      if (level) {
        token.dataset.grade = grade;
        symbol.append(badge(level));
      } else token.classList.add("undiscovered");
      token.append(symbol,name,named("small","",grade || "New"));
      token.setAttribute("aria-label",name + " · " + (grade || "Not yet earned"));
      levels.append(token);
    }
    const journey = document.createElement("p");
    journey.textContent = Adventure.journeyLabel(data);
    badges.before(levels,journey);
    badges.textContent = [...badgeState(),data.comboBadge && "🔥 Five in a row",data.christmasGift2026 && "🎄 North Star"].filter(Boolean).join(" · ");
    const day = data.adventure?.day === todayKey() ? data.adventure : {};
    const done = day.paid;
    tasks.textContent = done ? (day.reward !== "0" ? "✨ Bonus chest! +" + Adventure.label(day.reward || 0) + " Moon Coins" : "✨ You did it!") :
      (day.story ? "✓ " : "")+"Read a story · "+(day.puzzles || 0)+"/5 puzzles · "+(day.placed?"✓ ":"")+"Decorate" +
      (Adventure.progress(data)<Adventure.limit ? " for a bonus chest!" : "");
    const loot = panel.querySelector(".loot");
    if (done) loot.append(art(82,"Today’s chest"));
    if (data.christmasGift2026) loot.append(art(86,"Christmas North Star"));
    if (!data.owned.length) loot.append(named("p","","Build a dome or find a friend in the Bazaar."));
    for (const item of data.owned) {
      const id = Number(String(item).split("-")[1]);
      const name = decorations[id-70] || treasures[id-80];
      if (!name) {
        loot.append(named("span","sticker",item));
        continue;
      }
      const token = button("", () => levelUp(id,name,album), "token");
      const level = Adventure.level(data,id);
      token.dataset.item = id;
      token.setAttribute("aria-label",name + " · Level " + level + (Adventure.price(id,level+1) ? " · Level up" : " · Max"));
      token.append(art(id,name),badge(level),named("span","item-name",name));
      loot.append(token);
    }
    const heading = document.createElement("h3");
    const available = catalog.filter(item => storyUnlocked(item) && !profile().hidden.includes(item.image)).length;
    heading.textContent = "Story jewels · " + books.length + " of " + available + " open stories";
    if (data.christmasGift2026) {
      const star = button(data.northStar ? "Put away North Star" : "Wear North Star",()=>{
        Games.toggleStar();
        home();
        cheer(hub.querySelector(".bell"));
      });
      panel.append(star);
    }
    panel.append(heading);
    const note = document.createElement("p");
    note.textContent = books.length ? "Tap a jewel to display it in your kingdom." : "Finish a story to find your first jewel.";
    panel.append(note);
    const grid = document.createElement("div");
    grid.className = "jewels";
    const read = readSet(), heard = finishedSet();
    for (const item of books) {
      const b = button("", () => {
        localStorage.setItem(playerKey("jewel"),String(item.image));
        spot = 0;
        palace("Your story jewel shines above the palace!");
        cheer(hub.querySelector(".jewel"));
      },"");
      mountJewel(b,item);
      b.append(named("b","book-name",storyTitle(item)),
        named("em","book-actions",[read.has(item.image) && "Read", heard.has(item.image) && "Heard", quizzes.has(item.image) && "Quiz ✓"].filter(Boolean).join(" · ")));
      grid.append(b);
    }
    panel.append(grid,button("Story Portals",shelf),button("My Kingdom",()=>palace()));
    hub.append(panel);
    title.focus({preventScroll:true});
  }
  const side = document.getElementById("side-game");
  function matchPictures(images, title, again) {
    side.replaceChildren();
    const answer = images[Math.floor(Math.random()*images.length)];
    const prompt = document.createElement("h2");
    prompt.textContent = title;
    const status = document.createElement("p");
    status.setAttribute("role","status");
    const row = document.createElement("div");
    const close = button("Back",()=>side.close());
    for (const image of PuzzleRush.shuffle(images)) {
      const b = button("",()=>{
        if (image !== answer) {
          status.textContent = "Look again. You can do it!";
          nudge(b);
          return;
        }
        for (const option of row.children) option.disabled = true;
        status.textContent = "You found it! ★";
        if (again && little() && !parentMode) {
          const prize = Games.finnWin();
          const data = Games.wallet();
          if (prize) status.textContent = "You found it! +3 coins · "+data.coins+" total";
          if (hub.open) {
            const counter = hub.querySelector(".coin");
            coins(counter.querySelector("strong"), data.coins);
            counter.setAttribute("aria-label","Open my Moon Coins · "+data.coins);
          }
          if (BigInt(data.coins) >= priceOf(70) || data.owned.length) {
            side.append(button("🏰 Build!",()=>{side.close();build();}));
          }
        } else if (kingdomPlayer() && !parentMode) Games.recordPicture();
        cheer(b,"star");
        if (again) side.append(button("Again!",again));
      },"");
      b.append(image);
      row.append(b);
    }
    side.append(close,prompt,answer.cloneNode(),row,status);
    if (!side.open) side.showModal();
  }
  function magicTowers() {
    if (!little() || parentMode || currentTheme === "night") return;
    let count = 0;
    const game = named("section","magic-towers","");
    const back = button("‹ Back",()=>side.close());
    const title = named("h2","","Finn’s Magic Towers");
    const sky = button("",addBlock,"tower-sky");
    sky.setAttribute("aria-label","Add one block");
    const towers = [named("span","minaret",""),named("span","minaret","")];
    const total = named("span","tower-total","★");
    total.setAttribute("role","status");
    const center = named("span","tower-center","");
    center.append(total,art(84,""));
    sky.append(towers[0],center,towers[1]);
    const next = button("Tap to build! +1",addBlock,"tower-next");
    const controls = named("div","tower-controls","");
    controls.append(next);
    game.append(back,title,sky,controls);
    side.replaceChildren(game);
    if (!side.open) side.showModal();
    next.focus({preventScroll:true});

    function addBlock() {
      if (count >= 10 || !side.open || !game.isConnected || !little() || parentMode) return;
      const tower = towers[Math.floor(count / 5)];
      const tile = named("span","moon-block","");
      tile.setAttribute("aria-hidden","true");
      tile.style.backgroundColor = ["#ff987e","#ffd360","#74edce","#80cbff","#d5a1ff"][count % 5];
      tower.append(tile);
      total.textContent = String(++count);
      if (count % 5 === 0) tower.classList.add("crowned");
      if (count < 10) {
        next.textContent = "One more! ✦";
        playSfx("tap");
        return;
      }
      sky.disabled = true;
      game.classList.add("complete");
      const prize = Games.finnWin("count");
      const data = Games.wallet();
      const counter = hub.querySelector(".coin");
      if (counter && hub.open) {
        const amount = counter.querySelector("strong");
        coins(amount,data.coins);
        counter.setAttribute("aria-label","Open my Moon Coins · " + amount.title);
      }
      title.textContent = "Ten! Well done, Finn!" + (prize ? " +3 🪙" : "");
      controls.replaceChildren(button("↻ Again!",magicTowers,"tower-next"));
      if (BigInt(data.coins) >= priceOf(70) || data.owned.length) {
        controls.append(button("🏰 Build!",()=>{side.close();build();}));
      }
      cheer(total,"star");
    }
  }
  document.getElementById("little-count").onclick = magicTowers;
  function pals() {
    if (currentPlayer !== "finn" || parentMode) return;
    matchPictures([art(84,"Tiger"),art(85,"Falcon"),art(87,"Camel")],"Find my twin!",pals);
  }
  document.getElementById("little-pals").onclick = pals;
  document.getElementById("picture-hunt").onclick = () => {
    if (!playAudio?.paused || playSlideIndex < 2 || parentMode) return;
    const images = playSlides.slice(1,playSlideIndex+1).slice(-3).map(slide => {
      const image = new Image();
      image.src = slide.src;
      image.alt = slide.caption;
      return image;
    });
    matchPictures(images,"Find this picture");
  };

  let spot = 0;

  function art(id, alt = "") {
    const image = new Image();
    image.src = "kingdom/" + id + ".webp";
    image.alt = alt;
    return image;
  }
  function button(label, action, style = "pill") {
    const b = document.createElement("button");
    b.className = style;
    b.textContent = label;
    b.onclick = action;
    return b;
  }
  function badge(level) {
    const mark = document.createElement("span");
    mark.className = "rank" + (level >= 5 ? " royal" : "");
    mark.textContent = "★ " + level;
    mark.setAttribute("aria-hidden","true");
    return mark;
  }
  function coins(node, value) {
    node.textContent = Adventure.label(value);
    node.title = BigInt(value).toLocaleString("en-US") + " Moon Coins";
  }
  function shelf() {
    hub.close();
    hub.replaceChildren();
    portal.focus();
  }
  function scene(page) {
    const data = Games.wallet();
    hub.className = page;
    hub.classList.toggle("tiger",little());
    hub.innerHTML = '<div class="world"></div><header><button type="button" class="coin" aria-haspopup="dialog"><span><strong></strong><small>Moon coins</small></span></button></header>';
    const header = hub.querySelector("header");
    if (page !== "map") {
      const exit = button("‹ Plaza", home);
      exit.id = "back-plaza";
      exit.setAttribute("aria-label","Back to Plaza");
      header.prepend(exit);
    }
    else {
      const actions = document.createElement("div");
      actions.className = "map-actions";
      actions.append(button("Switch reader", () => {
        shelf();
        document.getElementById("switch-player").click();
      }));
      const claim = button("🎁 Gift", openGift);
      claim.id = "claim-gift";
      claim.setAttribute("aria-label", "Claim Christmas gift");
      if (!little()) actions.append(claim);
      header.prepend(actions);
    }
    header.querySelector(".coin").prepend(art(82));
    const amount = header.querySelector("strong");
    coins(amount, data.coins);
    const counter = header.querySelector(".coin");
    counter.title = "Open my Moon Coins";
    counter.setAttribute("aria-label",counter.title + " · " + amount.title);
    counter.onclick = walletDialog;
    return data;
  }
  function home() {
    if (!plazaPlayer() || parentMode) return;
    const data = scene("map");
    const world = hub.querySelector(".world");
    spot = 0;
    const bell = button("",album,"bell");
    const description = "Open "+playerName()+"’s stats";
    bell.setAttribute("aria-label",description);
    bell.append(readerImage(currentPlayer,playerName()));
    if (!little() && treasures[data.treasure - 80]) {
      const gear = document.createElement("span");
      gear.className = "gear";
      const level = Adventure.level(data,data.treasure);
      gear.append(art(data.treasure,treasures[data.treasure - 80]),badge(level));
      bell.setAttribute("aria-label",description + " · " + treasures[data.treasure - 80] + " · Level " + level);
      bell.append(gear);
      if ([84,85,87].includes(data.treasure)) {
        gear.onclick = event => {
          event.stopPropagation();
          cheer(gear,"pop");
          hub.querySelector("footer span").textContent = ["Purr!","Chirp!","Hello!","Humm!"][data.treasure-84];
        };
      }
    }
    if (data.christmasGift2026 && data.northStar) {
      const star = art(86,"North Star");
      star.className = "north-star";
      bell.append(star);
    }
    world.append(bell);
    const destinations = [
      ["Story Portals",shelf,"#9754f5"],
      little() ? ["Animal Friends",pals,"#ec4746"] : ["Puzzle Arena",() => Games.arena(),"#ec4746"],
      ["Treasure Bazaar",() => shop(),"#dc730c"],
      ["My Kingdom",() => palace(),"#009e9b"]
    ];
    destinations.forEach(([label,action,color],index) => {
      const b = button("",()=>{
        if (world.querySelector(".entering")) return;
        if (quiet()) return action();
        playSfx("tap");
        b.classList.add("entering");
        // Let the island light up before replacing the map. Cancel if the reader left.
        setTimeout(()=>{
          b.classList.remove("entering");
          if (b.isConnected && hub.open && !giftDialog.open && !hub.querySelector("dialog[open]")) action();
        },125);
      },"pin");
      const tag = document.createElement("span");
      tag.dataset.icon = ["📖",little() ? "🐯" : "🧩","💎","🏰"][index];
      tag.textContent = label;
      if (index === 3 && !data.places.some(Boolean) && BigInt(data.coins) >= priceOf(70)) {
        b.classList.add("first-build");
      }
      b.append(tag);
      b.style.setProperty("--tone",color);
      b.style.setProperty("--side",index % 2 ? 1 : -1);
      b.style.top = index < 2 ? "26%" : "72%";
      world.append(b);
    });
    const footer = document.createElement("footer");
    const welcome = document.createElement("span");
    welcome.textContent = (currentTheme === "night" ? "Good night, " : "Welcome, ") +
      (currentPlayer === "guest" ? "adventurer" : PLAYER_NAMES[currentPlayer]) + "!";
    footer.append(little() ? button("🔢 Count to 10",magicTowers,"pill count-launch") : welcome,button(GuestReaders.isGuest(currentPlayer) ? "🏆 My stats & avatar" : "🏆 My stats",album));
    if (!GuestReaders.isGuest(currentPlayer)) {
      const adults = button("🔒 Grown-ups", () => {
        shelf();
        document.getElementById("parent-toggle").click();
        document.getElementById("lock").dataset.returnTo = "plaza";
      });
      adults.id = "grown-ups";
      footer.append(adults);
    }
    hub.append(footer);
    if (!hub.open) hub.showModal();
    world.querySelector(".pin").focus({preventScroll:true});
  }
  // Keep the same card in view on a small screen after a purchase or a free move.
  function reveal(id, render, message) {
    const section = hub.querySelector("section");
    const top = section.scrollTop, left = section.querySelector(".offers")?.scrollLeft;
    render(message);
    const body = hub.querySelector("section");
    body.scrollTop = top;
    if (left) body.querySelector(".offers").scrollLeft = left;
    const chosen = body.querySelector('[data-item="' + id + '"]');
    chosen.focus({preventScroll:true});
    return chosen;
  }
  function levelUp(id,name,render) {
    const data = Games.wallet();
    const level = Adventure.level(data,id);
    const price = Adventure.price(id,level+1);
    const dialog = document.createElement("dialog");
    dialog.className = "level-up";
    dialog.setAttribute("aria-labelledby","level-title");
    dialog.innerHTML = '<h2 id="level-title"></h2><p class="stars"></p><p role="status"></p>';
    dialog.querySelector("h2").textContent = name + " · Level " + level;
    dialog.querySelector("h2").after(art(id,name));
    const stars = dialog.querySelector(".stars");
    stars.setAttribute("aria-hidden","true");
    const filled = Math.min(5,level);
    stars.textContent = "★".repeat(filled) + "☆".repeat(5-filled);
    const status = dialog.querySelector('[role="status"]');
    const close = button("Back",()=>dialog.close(),"");
    dialog.append(close);
    if (price) {
      const balance = BigInt(data.coins);
      status.textContent = balance >= price ? "You have " + Adventure.label(balance) + " Moon Coins." :
        "Find " + Adventure.label(price-balance) + " more Moon Coins!";
      if (id >= 80 && level >= 5) {
        const detail = document.createElement("details");
        detail.append(named("summary","","Exact price"),named("p","",price.toLocaleString("en-US")+" Moon Coins"));
        status.after(detail);
      }
      const buy = button("★ Level " + (level+1) + " · " + Adventure.label(price),()=>{
        // Only charge the level the player actually saw, even across tabs.
        if (Adventure.level(Games.wallet(),id) !== level || !Games.upgrade(id)) {
          status.textContent = "Let’s try again later.";
          buy.disabled = true;
          return;
        }
        dialog.close();
        const chosen = reveal(id,render,name + " is now level " + (level+1) + "!");
        cheer(chosen,"sparkle",hub.querySelector(".coin"),true);
      },"confirm-upgrade");
      buy.title = price.toLocaleString("en-US") + " Moon Coins";
      buy.disabled = balance < price;
      dialog.append(buy);
    } else status.textContent = "All five stars! ✨";
    dialog.onclose = () => dialog.remove();
    hub.append(dialog);
    dialog.showModal();
    close.focus();
  }
  function offers(container,data,building) {
    const render = building ? palace : shop;
    const catalog = building ? decorations : treasures;
    const items = catalog.map((name,i)=>({name,id:(building ? 70 : 80)+i})).filter(item=>priceOf(item.id));
    items.sort((a,b)=>priceOf(a.id) < priceOf(b.id) ? -1 :
      priceOf(a.id) > priceOf(b.id) ? 1 : 0);
    for (const {name,id} of items) {
      const level = Adventure.level(data,id);
      const active = data.treasure === id;
      const card = document.createElement("span");
      card.className = "offer";
      const b = button("",()=>{
        if (!Games.collect(id,building ? spot : null)) {
          const status = hub.querySelector('section [role="status"]');
          const shortfall = priceOf(id) - BigInt(Games.wallet().coins);
          status.textContent = shortfall > 0n ? (little() ? "Match animals or count! " : "Read or play to earn more! ") + Adventure.label(shortfall) + " to go." : "Couldn’t save. Please try again.";
          nudge(b);
          return;
        }
        const placed = spot%3;
        if (building) spot = spot - placed + (placed+1)%3;
        const day = Games.wallet().adventure;
        const won = !little() && day?.paid && day.day === todayKey() && !(data.adventure?.paid && data.adventure.day === day.day);
        const message = building ? (won && day.reward !== "0" ? "🎁 Bonus chest! +" + Adventure.label(day.reward) : undefined) : !level ? "Yours! Tap Equip to take it along." :
          active ? "Saved in your collection." : name + " is with you!";
        const chosen = reveal(id,render,message);
        const target = building ? hub.querySelectorAll(".slot")[placed] : chosen;
        cheer(target,"sparkle",level ? null : hub.querySelector(".coin"),true);
      }, active ? "on" : "");
      b.dataset.item = id;
      const icon = document.createElement("span");
      icon.className = "icon";
      icon.append(art(id));
      b.append(icon);
      if (!building) b.append(name);
      const action = document.createElement("span");
      action.className = "action";
      if (level) {
        icon.append(badge(level));
        action.textContent = building ? "Place" : active ? "Take off" : "Equip";
        b.setAttribute("aria-label",name + " · " + action.textContent + " · Level " + level);
      } else {
        coins(action,priceOf(id));
        b.setAttribute("aria-label",name + (building ? " · Buy and place for " : " · Buy for ") + action.title);
        b.classList.add(BigInt(data.coins) < priceOf(id) ? "saving" : "affordable");
      }
      b.append(action);
      card.append(b);
      const next = !little() && level && Adventure.price(id,level+1);
      if (next) {
        const boost = button("★ Level up",()=>levelUp(id,name,render),"upgrade");
        boost.setAttribute("aria-label","Level up " + name);
        if (!building) {
          const cost = named("small","",Adventure.label(next));
          boost.append(cost);
          boost.setAttribute("aria-description","Level "+(level+1)+" for "+cost.textContent+" Moon Coins");
        }
        card.append(boost);
      }
      container.append(card);
    }
  }
  function shop(message = "Buy a treasure, then equip it in the plaza.") {
    const data = scene("bazaar");
    const panel = document.createElement("section");
    panel.innerHTML = '<h2>Treasure Bazaar</h2><p role="status"></p><div class="cards offers"></div>';
    panel.querySelector("p").textContent = little() ? "Pick a treasure to put in your kingdom." : message;
    offers(panel.querySelector(".cards"),data,little());
    const actions = document.createElement("div");
    actions.className = "shop-doors";
    actions.append(button("🏠 Back to Plaza",home,"pill back-plaza"));
    if (little()) actions.append(button("🐯 Animal Friends",pals));
    else actions.append(button("Sticker shop",() => Games.arena(true)),button("Play & earn",() => Games.arena()));
    panel.append(actions);
    hub.append(panel);
    document.getElementById("back-plaza").focus({preventScroll:true});
  }
  function palace(message) {
    const data = scene("palace");
    const world = hub.querySelector(".world");
    const books = discoveries();
    const featured = books.find(item=>item.image === Number(localStorage.getItem(playerKey("jewel")))) || books.at(-1);
    const island = Math.floor(spot/3);
    const landscapes = [["Palace",73,76],["Oasis",74,72],["Sky",71,77]];
    for (const side of [1,2]) {
      const landmark = art(landscapes[island][side]);
      landmark.className = "landmark bank-" + side;
      world.append(landmark);
    }
    hub.dataset.island = island;
    const nav = document.createElement("nav");
    nav.className = "islands";
    landscapes.forEach(([label],i)=>{
      const b = button(label,()=>{spot=i*3; palace();});
      b.setAttribute("aria-pressed",i===island);
      nav.append(b);
    });
    hub.append(nav);
    if (featured) {
      const jewel = button("",album,"jewel");
      mountJewel(jewel,featured);
      hub.querySelector(".world").append(jewel);
    }
    // Centers of the three gold pads, in the original artwork.
    [[-15,47],[0,52],[14,46]].forEach(([offset,top],position) => {
      const i = island*3+position;
      const b = button("",() => { spot = i; palace(); }, "slot" + (spot === i ? " selected" : ""));
      b.style.setProperty("--offset",offset);
      b.style.top = top + "%";
      const id = data.places[i];
      b.setAttribute("aria-label","Spot " + (i+1) + " " + (decorations[id-70] || "empty"));
      b.setAttribute("aria-pressed",spot === i);
      if (decorations[id-70]) {
        const level = Adventure.level(data,id);
        b.append(art(id),badge(level));
        b.setAttribute("aria-label",b.getAttribute("aria-label")+" · Level "+level);
      }
      else {
        const plus = document.createElement("b");
        plus.textContent = "+";
        b.append(plus);
      }
      world.append(b);
    });
    const tray = document.createElement("section");
    tray.className = "tray";
    tray.innerHTML = '<span role="status"></span><div class="offers"></div>';
    const status = tray.querySelector("span");
    const selected = data.places[spot];
    status.textContent = message || (selected ? decorations[selected-70] + " · Spot " + (spot+1) :
      "Spot " + (spot+1) + " · Pick a decoration");
    offers(tray.querySelector(".offers"),data,true);
    if (selected) {
      const remove = button("↶ Put away",()=>{
        if (!Games.clearSpot(spot)) return nudge(remove);
        palace("Saved! Place it again for free.");
        hub.querySelector(".selected").focus({preventScroll:true});
      },"put-away");
      remove.setAttribute("aria-label","Put away " + decorations[selected-70] + " from spot " + (spot+1));
      tray.append(remove);
    }
    hub.append(tray);
  }
  function openGift() {
    if (!kingdomPlayer() || parentMode || giftDialog.open) return;
    const amount = Adventure.label(ChristmasGift.amountFor(currentPlayer));
    document.getElementById("christmas-promise").textContent = Games.wallet().christmasGift2026 ?
      "Your Christmas gift was already added." : "Your gift is " + amount + " Moon Coins!";
    giftDialog.querySelector(".unwrap")?.remove();
    giftDialog.querySelector(".build-gift")?.remove();
    giftDialog.returnValue = "";
    giftInput.value = "";
    giftStatus.textContent = Games.wallet().christmasGift2026 ? "This gift has already been claimed here." : "";
    giftDialog.showModal();
    // Don't force a phone keyboard to appear over the whole invitation.
    document.getElementById("christmas-play").focus();
  }
  giftForm.onsubmit = event => {
    event.preventDefault();
    const result = Games.claimGift(giftInput.value);
    if (result.status === "success") {
      giftStatus.textContent = "🎉 You got " + Adventure.label(result.credit) + " Moon Coins!";
      const counter = hub.querySelector(".coin");
      if (counter) {
        const amount = counter.querySelector("strong");
        coins(amount,Games.wallet().coins);
        counter.setAttribute("aria-label",counter.title + " · " + amount.title);
      }
      giftInput.value = "";
      const parcel = button("🎁 Unwrap your star", () => {
        if (!Games.wallet().northStar) Games.toggleStar();
        parcel.replaceChildren(art(86,"Christmas North Star")," North Star · yours forever!");
        parcel.disabled = true;
        cheer(parcel,"gift");
        const build = button("🏰 Build my palace",()=>giftDialog.close("build"),"build-gift");
        parcel.after(build);
        build.focus();
      },"unwrap");
      giftForm.after(parcel);
      parcel.focus();
    } else if (result.status === "already") giftStatus.textContent = "This gift has already been claimed here.";
    else if (result.status === "used") giftStatus.textContent = "This card was already claimed by another reader on this browser.";
    else if (result.status === "unavailable") giftStatus.textContent = "Couldn’t save your gift. Please try again.";
    else giftStatus.textContent = "That code doesn’t match this gift. Try again!";
  };
  document.getElementById("christmas-play").onclick = () => giftDialog.close();
  giftDialog.onclose = () => {
    if (!hub.open) return;
    if (giftDialog.returnValue === "build") {
      spot = 0;
      palace("Choose your first treasure!");
    } else home();
  };
  portal.onclick = home;
  hub.oncancel = event => {
    event.preventDefault();
    if (hub.classList.contains("map")) shelf();
    else home();
  };
  function build() {
    if (!plazaPlayer() || parentMode || currentTheme === "night") return;
    spot = 0;
    palace();
    if (!hub.open) hub.showModal();
  }
  return {home, build, openGift, cheer, nudge, refresh() { if (hub.open) home(); }};
})();
