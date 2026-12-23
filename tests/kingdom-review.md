# Bell’s 1001 Worlds · Treasure Kingdom | Christmas review

Test with disposable data on a separate browser profile. Wallets are shared across paths on the same origin. Check that age thresholds, shelf codes, individual story codes and reader IDs are unchanged.

## Let Bell be the builder

For a fresh holiday save, choose Bell, unwrap the North Star and tap **Build my palace**. Let him decide which piece belongs on the gold spot. The colored check shows what he can afford. Move to another spot or island to use an owned piece again for free. To clear a spot, tap the placed piece and choose **Put away**. Only the separate gold **Level up** action charges for a higher rank, after a confirmation showing the price. Every copy of that piece wears the same rank.

Without a gift, one correct puzzle answer pays for a Dome. Finishing the first Cozy Five earns 2.1 billion altogether and offers a direct build button. Each new friend claim earns 400 billion. A saved 1 billion claim remains spent at its current balance. Bell’s 1 trillion buys a Dome, Palm, Garden and Fountain together with 45,383,000,000 left.

Tap Bell to open **My stats**. Tap the equipped pet separately to play with it. All nine Bazaar items can go past level 5. Each further level doubles the previous price. Open **Exact price** for every digit. Palace decorations still have five levels. Extra Bazaar levels are optional and can use up money for the standard collection. A level 100 Crown is far beyond this year’s chests. Test it with a synthetic balance in a disposable profile. Christmas gifts are one-time claims.

Finn has his own tiger plaza. Four matching wins buy the 12-coin Dome. The first ten wins per day pay three coins each. Each new story pays eight once. Check that his pieces stay put across a reader switch.

## Caregiver refills

Choose Bell or Finn, tap **Grown-ups** on the plaza or **Parent mode** on the shelf, then enter the private parent code. On the shelf choose **Refill coins**. Type CARE-1T (1 trillion), CARE-100T (100 trillion), CARE-1Q (1 quadrillion) or CARE-1QT (1 quintillion). Tap **Review**, check the child and amount, then **Add coins**. Each confirmed refill counts, even when repeating a denomination. Close the panel and exit Parent mode. Test that leaving the app cancels a pending refill. Friends have no access to family controls. These refills do not affect the one-time Christmas claim or the chest budget.

## Where each tap goes

- **Moon Coins** opens a wallet with the complete balance and chest progress. Close it to resume the same screen. My stats is also available from the wallet.
- **My stats** belongs to the selected reader. It includes purchased gear, decorations, stickers, ranks, quiz wins, pictures found, Cozy Five completions, personal bests and available story covers. Each story counts once even when both read and heard. A jewel can be displayed in the palace. Unavailable or hidden titles are excluded. Old best scores remain. Exact solve, picture and Cozy completion counts start with this version because earlier saves only recorded stars and best scores.
- **Story Portals** opens the shelf. **Grown-ups** opens the parent code prompt directly. Cancel returns to the plaza. The prompt is absent from guest maps.
- **Treasure Bazaar** has an upper Plaza exit and a second Back to Plaza beside Sticker shop and Play & earn. Try both without buying.
- **Night** starts at the shelf. A replay offers the same ending controls without duplicating first-time rewards. A replay can count toward today’s adventure. There is no quiz or plaza prompt on the Night ending. A direct gift link still works.

## Economy and the next land

Every five steps opens one of 1,001 chests. A correct puzzle advances one step, a new story advances 15 and a first quiz win advances five. Once a day, finish a story, solve five puzzles and place a decoration in any order for five extra steps on the same track. Chest bonuses rise in bands. Stars, best scores, story jewels and free building continue after the final chest.

| Fresh reader calculation | Moon Coins |
| --- | ---: |
| Maximum earned through play | 6,264,914,415,615,000,000 |
| All 18 pieces at five levels plus all three stickers | 6,260,958,746,706,000,000 |
| Remainder before gifts | 3,955,668,909,000,000 |

The last chest is necessary for the full collection even with Bell’s gift. This calculation assumes no old purchases or balance. Old wallets carry forward unchanged. Prices are fixed for every reader. Short balance labels round down, and the wallet shows every digit.

With 17 available first stories and quizzes, the remaining 4,665 steps take 311 days at 15 correct answers a day, or 234 days if each day also includes a story and a placement. Extra unlocked stories shorten the path. No timed play, streak, specific story or future birthday is necessary.

Scope future additions to a new land with its own reward schedule. Keep the finished kingdom accessible. Decide how new age bands unlock before introducing them. Retain separate adapted and original story records. If later stories need publication controls, keep unreleased text, illustrations and narration outside the public site until their release.

## Release checks

1. **Integration lead** checks all logic and access tests, verifies the cost ceiling, and compares the exact review commit against the live branch. Freeze additional features during device checks.
2. **Independent browser reviewer** runs the suite below in Chrome and WebKit. Test the gift to build path at 390 × 844, 768 × 1024 and 1024 × 768. Confirm a failed purchase leaves the balance unchanged and makes no success sound. Test both exits, wallet and stats from an existing save. Send a screenshot and exact steps for each failure.
3. **Device reviewer** uses an iPad with disposable test data. Rotate during narration and on the shop screen. Verify audio starts from a tap, controls clear the safe area, background and reopen, play again, and check that two named readers cannot see one another’s inventory. Check offline reopening after a complete online launch. Stories and narration still require a connection.
4. **Release lead** merges only the chosen branch after the checks pass. Verify the deployed URL, both gift routes without redeeming a live gift, and one seekable MP3. Keep the last successful deployment available for rollback.

Run from the repository root with Node, Playwright, Chrome and Playwright WebKit available.

```sh
node --test tests/*.test.js
BOOK_WEBKIT=1 node --test tests/browser.test.js
```

## Install on the iPad after release

In Safari, open [the family game](https://androidscan.dev/bells-book-of-nights/) without any gift parameters. Choose Share, View More if needed, Add to Home Screen, Open as Web App, then Add. Open the new icon **before** starting a save or claiming a code. Choose Bell, then Gift in the plaza. If Night opens first, switch to Day on the shelf, then use Treasure Kingdom to get to the plaza. Keep using that icon. If an existing Safari save matters, keep it there. Adding an icon will not migrate that progress. A friend should start at the friend invitation URL and use the friends icon.

## Hosting and updates

Stay on the current GitHub Pages address for this release. The published folder is about 469 MB and the largest single file is 3.11 MB. The first successful service worker install caches under 4 MiB for a lightweight launch. Story audio, timings and the slide library stay on demand. Keep the Pages subpath and original origin stable for gifts and progress. Reassess media hosting before the published folder reaches 750 MB or when measured transfer approaches the Pages soft limit. Cloudflare Pages is a candidate for a parallel static test if growth warrants it. Test seeking and gift links before any switch.

For every new deployment change the release marker in both docs/index.html and docs/sw.js. Close all old tabs and reopen the installed app to pick up a waiting update. When reverting to an earlier worker build, give it a fresh marker too. A complete pre-worker rollback page retires this worker.

[Apple iPad guide](https://support.apple.com/guide/ipad/open-as-web-app-ipad8f1f7a29/ipados) · [WebKit storage behavior](https://webkit.org/blog/14787/webkit-features-in-safari-17-2/) · [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
