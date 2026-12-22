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
  const price = 1000000n;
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
    header.querySelector("strong").textContent = BigInt(data.coins).toLocaleString("en-US");
    return data;
  }
  function home() {
    if (!kingdomPlayer() || parentMode) return;
    const data = scene("map");
    const world = hub.querySelector(".world");
    const bell = document.createElement("div");
    bell.className = "bell";
    bell.append(art(2,"Bell"));
    if (treasures[data.treasure - 80]) {
      const gear = art(data.treasure,treasures[data.treasure - 80]);
      gear.className = "gear";
      bell.append(gear);
    }
    world.append(bell);
    const destinations = [
      ["Story Portals",shelf,"#9754f5"],
      ["Puzzle Arena",() => Games.arena(),"#ec4746"],
      ["Treasure Bazaar",() => shop(),"#dc730c"],
      ["My Kingdom",() => palace(),"#009e9b"]
    ];
    destinations.forEach(([label,action,color],index) => {
      const b = button("",action,"pin");
      const tag = document.createElement("span");
      tag.textContent = label;
      b.append(tag);
      b.style.setProperty("--tone",color);
      b.style.setProperty("--side",index % 2 ? 1 : -1);
      b.style.top = index < 2 ? "26%" : "72%";
      world.append(b);
    });
    const footer = document.createElement("footer");
    footer.textContent = "Welcome, " + (currentPlayer === "guest" ? "adventurer" : PLAYER_NAMES[currentPlayer]) + "!";
    footer.append(button(GuestReaders.isGuest(currentPlayer) ? "Read stories" : "Books & grown-ups",shelf));
    hub.append(footer);
    if (!hub.open) hub.showModal();
    world.querySelector("button").focus({preventScroll:true});
  }
  function shop(message = "Buy a treasure, then equip it in the plaza.") {
    const data = scene("bazaar");
    const panel = document.createElement("section");
    panel.innerHTML = '<h2>Treasure Bazaar</h2><p role="status"></p><div class="cards"></div>';
    panel.querySelector("p").textContent = message;
    treasures.forEach((name,i) => {
      const id = 80 + i;
      const owned = data.owned.includes("kingdom-" + id);
      const active = data.treasure === id;
      const b = button(name, () => {
        if (!Games.collect(id,price,null)) return shop("Play Puzzle Arena to earn a million!");
        shop(!owned ? "Yours! Tap Equip to take it along." :
          active ? "Saved in your collection." : name + " is with you!");
        hub.querySelectorAll(".cards button")[i].focus();
      }, active ? "on" : "");
      b.prepend(art(id));
      b.append(document.createElement("br"),active ? "Take off" : owned ? "Equip" : "Buy · 1 million");
      panel.querySelector(".cards").append(b);
    });
    panel.append(button("Sticker shop",() => Games.arena(true)),button("Play & earn",() => Games.arena()));
    hub.append(panel);
  }
  function palace(message) {
    const data = scene("palace");
    const world = hub.querySelector(".world");
    // Centers of the three gold pads, in the original artwork.
    [[-15,47],[0,52],[14,46]].forEach(([offset,top],i) => {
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
    tray.querySelector("span").textContent = message || "Spot " + (spot+1) + " · Buy & place for 1 million each";
    decorations.forEach((name,i) => {
      const id = 70+i;
      const owned = data.owned.includes("kingdom-" + id);
      const b = button("",() => {
        if (!Games.collect(id,price,spot)) return palace("Earn a million in Puzzle Arena first!");
        spot = (spot+1)%3;
        palace();
        hub.querySelectorAll(".tray button")[i].focus({preventScroll:true});
      },"");
      b.append(art(id,name));
      b.setAttribute("aria-label",name + (owned ? " · Place" : " · Buy and place for one million"));
      b.append(owned ? "Place" : "Buy");
      tray.querySelector("div").append(b);
    });
    hub.append(tray);
  }
  function openGift() {
    if (!kingdomPlayer() || parentMode || giftDialog.open) return;
    const amount = currentPlayer === "bell" ? "1 trillion" : "1 billion";
    document.getElementById("christmas-promise").textContent = "Your gift is " + amount + " Moon Coins!";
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
      giftStatus.textContent = "🎉 You got " + BigInt(result.credit).toLocaleString("en-US") + " Moon Coins!";
      giftInput.value = "";
    } else if (result.status === "already") giftStatus.textContent = "This gift has already been claimed here.";
    else if (result.status === "used") giftStatus.textContent = "This card was already claimed by another reader on this browser.";
    else if (result.status === "unavailable") giftStatus.textContent = "Couldn’t save your gift. Please try again.";
    else giftStatus.textContent = "That code doesn’t match this gift. Try again!";
  };
  document.getElementById("christmas-play").onclick = () => giftDialog.close();
  giftDialog.onclose = () => { if (hub.open) home(); };
  portal.onclick = home;
  hub.oncancel = event => {
    event.preventDefault();
    if (hub.className === "map") shelf();
    else home();
  };
  return {home, openGift, refresh() { if (hub.open) home(); }};
})();
