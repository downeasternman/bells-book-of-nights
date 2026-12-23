(() => {
  // The manifest's start URL doubles as its app ID. Invitations get a
  // separate shortcut that opens the friends picker, never an old gift.
  const params = new URLSearchParams(location.search);
  const friends = params.get("gift") === "friend" || params.get("guest") === "1";
  const manifest = document.createElement("link");
  manifest.rel = "manifest";
  manifest.href = friends ? "friends.webmanifest" : "app.webmanifest";
  document.head.append(manifest);

  const note = document.getElementById("connection-note");
  const updateNote = () => { note.hidden = navigator.onLine; };
  window.addEventListener("online", updateNote);
  window.addEventListener("offline", updateNote);
  updateNote();

  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js", { scope: "./", updateViaCache: "none" })
        .catch(() => console.warn("Offline launch unavailable. You can still play online."));
    });
  }
})();
