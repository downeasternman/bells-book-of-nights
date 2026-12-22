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
  function quiet() {
    return currentTheme === "night" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function nudge(node) {
    if (!quiet()) node.animate([{translate:"-4px"},{translate:"4px"},{translate:"0"}],220);
  }
  function cheer(node, sound = "sparkle", target) {
    if (currentTheme !== "night" && sound) playSfx(sound);
    if (quiet() || !node) return;
    node.animate([{scale:".87"},{scale:"1.06",translate:"0 -5px"},{scale:"1"}],360);
    if (!target) return;
    const a = node.getBoundingClientRect(), b = target.getBoundingClientRect();
    const coin = art(86);
    coin.className = "flying-medal";
    coin.style.left = a.left+a.width/2-20+"px";
    coin.style.top = a.top+a.height/2-20+"px";
    target.closest("dialog").append(coin);
    coin.animate([{transform:"scale(.7)"},{transform:"scale(1.35)",offset:.25},
      {transform:"translate("+(b.left+b.width/2-a.left-a.width/2)+"px,"+(b.top-a.top-a.height/2)+"px) scale(.5)",opacity:0}],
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
    cover.alt = item.title;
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
  function builder(data,books,refresh) {
    const next = Adventure.chest(data,books);
    const rank = data.builder || 0;
    const label = next ? (next.ready ? "🎁 Open chest · +" + Adventure.label(next.prize) :
      "📚 " + Math.min(books,next.books)+"/"+next.books+" stories · 🧩 "+Math.min(data.wins||0,next.wins)+"/"+next.wins+" puzzles") : "Master builder!";
    const badge = button("",()=>{
      if (next?.ready && Games.claimBuilder(discoveries().length)) {
        refresh("✨ Builder "+(rank+1)+" · +"+Adventure.label(next.prize)+" Moon Coins!");
        cheer(hub.querySelector(".builder"),"gift",hub.querySelector(".coin"));
      } else if (next) {
        const prompt = hub.querySelector(".tray span");
        if (prompt) prompt.textContent = "Finish different stories and solve puzzles for "+Adventure.label(next.prize)+"!";
      }
    },"builder");
    const medallion = document.createElement("b");
    medallion.textContent = ["🔨","🥉","🥈","🥇","💎","👑"][rank]+" "+rank+"/5";
    medallion.setAttribute("aria-label","Builder level "+rank+" of 5");
    badge.append(medallion,label);
    badge.classList.toggle("ready",!!next?.ready);
    badge.disabled = !next || (!next.ready && hub.className !== "palace");
    return badge;
  }
  function album(message) {
    const data = scene("bazaar");
    const books = discoveries();
    const panel = document.createElement("section");
    panel.id = "album";
    panel.innerHTML = '<h2>My collection</h2><p></p><p></p><h3>Today’s adventure</h3><p></p><div class="loot"></div>';
    const [stats,badges,tasks] = panel.querySelectorAll("p");
    stats.textContent = loadNum(playerKey("stars")) + " gold ★ · " + data.silver + " silver ★ · " +
      Adventure.label(data.coins) + " Moon Coins";
    if (Adventure.label(data.coins).startsWith("≈")) {
      const exact = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "Count my coins";
      exact.append(summary,BigInt(data.coins).toLocaleString("en-US"));
      stats.after(exact);
    }
    badges.textContent = [...badgeState(),data.silver && "Starter",data.comboBadge && "Five in a row",
      data.christmasGift2026 && "🎄 North Star"].filter(Boolean).join(" · ");
    const medals = document.createElement("div");
    medals.className = "medals";
    for (const [icon,name,count,steps] of [
      ["📚","Reader",books.length,[1,3,6,9,12]],
      ["🧩","Solver",data.wins || 0,[5,15,30,50,75]],
      ["💎","Collector",data.owned.length,[1,4,8,13,21]]
    ]) {
      const level = steps.filter(n=>count>=n).length;
      const medal = document.createElement("span");
      const tier = document.createElement("b");
      tier.textContent = level || "–";
      medal.append(icon,tier,name);
      medal.setAttribute("aria-label",name+" level "+level+" of 5");
      medals.append(medal);
    }
    badges.after(medals,builder(data,books.length,album));
    if (typeof message === "string") {
      const feedback = document.createElement("p");
      feedback.setAttribute("role","status");
      feedback.textContent = message;
      badges.after(feedback);
    }
    const day = data.adventure?.day === todayKey() ? data.adventure : {};
    const done = day.story && day.placed && day.puzzles === 5;
    tasks.textContent = done ? "✨ You found today’s treasure!" :
      (day.story ? "✓ " : "")+"Read a story · "+(day.puzzles || 0)+"/5 puzzles · "+(day.placed?"✓ ":"")+"Decorate";
    const loot = panel.querySelector(".loot");
    if (done) loot.append(art(82,"Today’s chest"));
    if (data.christmasGift2026) loot.append(art(86,"Christmas North Star"));
    for (const item of data.owned) {
      const id = Number(String(item).split("-")[1]);
      if (Adventure.price(id)) loot.append(art(id,decorations[id-70] || treasures[id-80]));
      else loot.append(document.createTextNode(item+" "));
    }
    const heading = document.createElement("h3");
    heading.textContent = "Story jewels · "+books.length+" of "+catalog.length;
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
    for (const item of books) {
      const b = button("", () => {
        localStorage.setItem(playerKey("jewel"),String(item.image));
        spot = 0;
        palace("Your story jewel shines above the palace!");
        cheer(hub.querySelector(".jewel"));
      },"");
      mountJewel(b,item);
      grid.append(b);
    }
    panel.append(grid,button("Story Portals",shelf),button("My Kingdom",()=>palace()));
    hub.append(panel);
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
        cheer(b,"star");
        if (again) side.append(button("Again!",again));
      },"");
      b.append(image);
      row.append(b);
    }
    side.append(close,prompt,answer.cloneNode(),row,status);
    if (!side.open) side.showModal();
  }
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
  function shelf() {
    hub.close();
    hub.replaceChildren();
    portal.focus();
  }
  function scene(page) {
    const data = Games.wallet();
    hub.className = page;
    hub.innerHTML = '<div class="world"></div><header><div class="coin"><div><strong></strong><small>Moon coins</small></div></div></header>';
    const header = hub.querySelector("header");
    if (page !== "map") header.prepend(button("‹ Plaza", home));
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
      actions.append(claim);
      header.prepend(actions);
    }
    header.querySelector(".coin").prepend(art(82));
    const amount = header.querySelector("strong");
    amount.textContent = Adventure.label(data.coins);
    const counter = header.querySelector(".coin");
    counter.title = BigInt(data.coins).toLocaleString("en-US")+" Moon Coins · View collection";
    counter.tabIndex = 0;
    counter.setAttribute("role","button");
    counter.onclick = album;
    counter.onkeydown = event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        album();
      }
    };
    return data;
  }
  function home() {
    if (!kingdomPlayer() || parentMode) return;
    const data = scene("map");
    const world = hub.querySelector(".world");
    spot = 0;
    const bell = button("", () => {
      cheer(bell,"pop");
      const welcome = hub.querySelector("footer span");
      const night = currentTheme === "night";
      const name = PLAYER_NAMES[currentPlayer];
      const phrase = (night ? "Sweet dreams, " : "Hello, ") + name + "!";
      welcome.textContent = phrase;
      // Speak only a fixed greeting. Never send a guest’s name to a voice service.
      const voice = !night && window.speechSynthesis?.getVoices().find(v=>v.localService && v.lang.startsWith("en"));
      if (voice && currentPlayer === "bell" && !speechSynthesis.speaking) {
        const speech = new SpeechSynthesisUtterance("Hello, Bell!");
        speech.voice = voice;
        speechSynthesis.speak(speech);
      }
    },"bell");
    bell.setAttribute("aria-label","Say hello");

    bell.append(art(2,"Bell"));
    if (treasures[data.treasure - 80]) {
      const gear = art(data.treasure,treasures[data.treasure - 80]);
      gear.className = "gear";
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
      ["Puzzle Arena",() => Games.arena(),"#ec4746"],
      ["Treasure Bazaar",() => shop(),"#dc730c"],
      ["My Kingdom",() => palace(),"#009e9b"]
    ];
    destinations.forEach(([label,action,color],index) => {
      const b = button("",()=>{ if (!quiet()) playSfx("tap"); action(); },"pin");
      const tag = document.createElement("span");
      b.onpointerdown = () => b.classList.add("pressed");
      b.onpointercancel = b.onpointerup = b.onpointerleave = () => b.classList.remove("pressed");
      tag.dataset.icon = ["📖","🧩","💎","🏰"][index];
      tag.textContent = label;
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
    const ready = Adventure.chest(data,discoveries().length)?.ready;
    footer.append(welcome,button(ready ? "🎁 Album · Open chest!" : "★ Album",album));
    footer.append(button(GuestReaders.isGuest(currentPlayer) ? "Read stories" : "Books & grown-ups",shelf));
    hub.append(footer);
    if (!hub.open) hub.showModal();
    world.querySelector(".pin").focus({preventScroll:true});
  }
  function shop(message = "Buy a treasure, then equip it in the plaza.") {
    const data = scene("bazaar");
    const panel = document.createElement("section");
    panel.innerHTML = '<h2>Treasure Bazaar</h2><p role="status"></p><div class="cards"></div>';
    panel.querySelector("p").textContent = message;
    Adventure.sorted(80).forEach((id,i) => {
      const name = treasures[id-80];
      const owned = data.owned.includes("kingdom-" + id);
      const active = data.treasure === id;
      const b = button(name, () => {
        if (!Games.collect(id,null)) return shop("Open builder chests in My Kingdom for more coins!");
        shop(!owned ? "Yours! Tap Equip to take it along." :
          active ? "Saved in your collection." : name + " is with you!");
        const chosen = hub.querySelectorAll(".cards button")[i];
        chosen.focus();
        if (owned) cheer(chosen);
        else cheer(hub.querySelector(".coin"),"sparkle",chosen);
      }, active ? "on" : "");
      b.prepend(art(id));
      b.append(document.createElement("br"),active ? "Take off" : owned ? "Equip" : "Buy · " + Adventure.label(Adventure.price(id)));
      panel.querySelector(".cards").append(b);
    });
    panel.append(button("Sticker shop",() => Games.arena(true)),button("Play & earn",() => Games.arena()));
    hub.append(panel);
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
      if (decorations[id-70]) b.append(art(id));
      else {
        const plus = document.createElement("b");
        plus.textContent = "+";
        b.append(plus);
      }
      world.append(b);
    });
    const tray = document.createElement("section");
    tray.className = "tray";
    tray.innerHTML = '<span role="status"></span><div></div>';
    tray.prepend(builder(data,books.length,palace));
    const hint = BigInt(data.coins) < Adventure.price(70) ? "Solve one puzzle to build your first dome!" :
      "Tap the dome below to build it here!";
    tray.querySelector("span").textContent = message || (data.owned.some(id=>id.startsWith("kingdom-7")) ?
      "Spot " + (spot+1) + " · Choose a spot, then a decoration" : hint);
    Adventure.sorted(70).forEach((id,i) => {
      const name = decorations[id-70];
      const owned = data.owned.includes("kingdom-" + id);
      const b = button("",() => {
        if (!Games.collect(id,spot)) return palace("Earn a chest with stories and puzzles!");
        const placed = spot%3;
        spot = island*3 + (spot+1)%3;
        palace(name + " placed! Tap another gold spot to build.");
        const built = hub.querySelectorAll(".slot")[placed];
        cheer(built);
        if (!owned) cheer(hub.querySelector(".coin"),null,built);
        hub.querySelectorAll(".tray div button")[i].focus({preventScroll:true});
      },"");
      b.classList.toggle("affordable",!owned && BigInt(data.coins)>=Adventure.price(id));
      b.append(art(id,name));
      b.setAttribute("aria-label",name + (owned ? " · Place" : " · Buy and place for " + Adventure.label(Adventure.price(id))));
      b.append(owned ? "Place" : Adventure.label(Adventure.price(id)));
      tray.querySelector("div").append(b);
    });
    hub.append(tray);
  }
  function openGift() {
    if (!kingdomPlayer() || parentMode || giftDialog.open) return;
    const amount = currentPlayer === "bell" ? "1 trillion" : "1 billion";
    document.getElementById("christmas-promise").textContent = "Your gift is " + amount + " Moon Coins!";
    giftDialog.querySelector(".unwrap")?.remove();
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
      document.getElementById("shelf-gift").hidden = true;
      if (hub.open) {
        const balance = Games.wallet().coins;
        hub.querySelector(".coin strong").textContent = Adventure.label(balance);
        hub.querySelector(".coin").title = BigInt(balance).toLocaleString("en-US")+" Moon Coins · View collection";
      }
      giftStatus.textContent = "🌟 Your North Star is here! +" + Adventure.label(result.credit) + " Moon Coins!";
      giftInput.value = "";
      const parcel = button("🎁 Unwrap your star", () => {
        parcel.replaceChildren(art(86,"Christmas North Star")," North Star · saved in your album");
        parcel.disabled = true;
        cheer(parcel,"gift");
      },"unwrap");
      giftForm.after(parcel);
      parcel.focus();
    } else if (result.status === "already") giftStatus.textContent = "This gift has already been claimed here.";
    else if (result.status === "used") giftStatus.textContent = "This card was already claimed by another reader on this browser.";
    else if (result.status === "unavailable") giftStatus.textContent = "Couldn’t save your gift. Please try again.";
    else giftStatus.textContent = "That code doesn’t match this gift. Try again!";
  };
  document.getElementById("christmas-play").onclick = () => giftDialog.close();
  giftDialog.onclose = () => { if (hub.open) home(); };
  portal.onclick = home;
  document.getElementById("shelf-gift").onclick = openGift;
  hub.oncancel = event => {
    event.preventDefault();
    if (hub.className === "map") shelf();
    else home();
  };
  return {home, build() { home(); palace(); }, openGift, cheer, nudge, refresh() { if (hub.open) home(); }};
})();
