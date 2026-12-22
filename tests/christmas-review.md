# Christmas review

## First launch on iPad

After release, open the book's **base address** in Safari on the iPad. Leave off gift or guest query parameters. Use Share → Add to Home Screen. If Safari offers **Open as Web App**, turn it on and tap Add.

**Open the new icon before choosing a reader or redeeming a gift.** Pick Bell, close the daily star if needed and tap Gift in the plaza or on the shelf. Type the printed code inside the installed app. Continue using that same icon. Scanning a QR code may open a separate browser session.

Reader progress, gifts and wallets are local. An installed web app can have separate storage from Safari. If a reader has progress in Safari, keep using that browser to retain it. Installing the app does not migrate a save. Avoid clearing website data or deleting the icon. There is no cloud backup.

The app uses relative paths so a Pages project subdirectory works. It needs a connection for stories, art and audio. Installation does not download the full library.

## Builder progression

The first correct puzzle pays 1 million. Try **Build now** in daytime Cozy Five and tap the dome. This spends the million and puts the dome on the selected spot. Tap another spot and reuse anything you own for free. Tap the balance to see the album and open available chests. The same chests are in My Kingdom.

| Builder level | Different stories | Total puzzles solved | One-time chest | Items affordable together, cheapest first |
| --- | ---: | ---: | ---: | ---: |
| 1 | 1 | 5 | 5.4 trillion | 13 |
| 2 | 3 | 15 | 69 trillion | 15 |
| 3 | 6 | 30 | 3.1 quadrillion | 17 |
| 4 | 9 | 50 | 122 quadrillion | 19 |
| 5 | 12 | 75 | 2.6 quintillion | 21 |

The example starts with an empty wallet, counts first story rewards and includes three stickers. It excludes quizzes, gifts and previous balances. Each chest requires both totals. Puzzles 2 through 75 pay 325 million each. Silver stars and free play continue after that. Existing balances and purchases stay intact. The new puzzle counter starts with the first solve on this version. Previously finished, accessible, visible stories count as jewels without paying a second time.

Bell starts with five 2+ stories on a fresh save. The existing 3+ shelf code opens twelve more. This gives enough choices for the last three tiers without changing 5+ reward codes or the 6+ birthday gate. Hidden titles can be restored. No clock is required.

## Release checks

- Test on a physical iPad in Safari and from a fresh Home Screen icon with a test profile. Check first launch, safe areas, audio playback after tapping Play, repeat play, the end card, pressed states, and persistence after reopening. Avoid using the child's real gift during QA.
- Verify Night goes to the shelf and offers Cozy Five. Switch to Day for the other modes. In timed play tap the clock to pause, then choose Resume or No clock.
- Run `node --test tests/*.test.js` with Playwright and Chrome installed. Set `BOOK_CHROME_PATH` for a different Chromium executable or `BOOK_WEBKIT=1` for Playwright WebKit. The browser suite serves local files and uses synthetic story unlocks.
