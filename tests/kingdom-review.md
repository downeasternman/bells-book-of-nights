# Treasure Kingdom | Christmas review

**Hold the live site for an iPad playtest.** This candidate starts from gameplay-feel at 7ff13d4. Keep each comparison build on its own origin and use a fresh test profile. A shared browser origin shares wallets across paths. No changes to age thresholds, shelf codes, individual story codes, gift values or reader IDs are required.

## Let Bell be the builder

For a fresh holiday save, choose Bell, unwrap the North Star and tap **Build my palace**. Let him decide which piece belongs on the gold spot. The colored check shows what he can afford. Move to another spot or island to use an owned piece again for free. To clear a spot, tap the placed piece and choose **Put away**. Only the separate gold **Level up** action charges for a higher rank, after a confirmation showing the price. Every copy of that piece wears the same rank.

For an ordinary new save with no gift, try the first Cozy Five round. One correct answer pays for a dome. Completing five earns 2.1 billion altogether and offers a direct build button. A friend can buy both a dome and tiger with the 1 billion gift. Bell can choose from five of the 18 base items with his 1 trillion gift. He cannot buy all five at once.

## Where each tap goes

- **Moon Coins** opens a wallet with the complete balance and chest progress. Close it to resume the same screen. My stats is also available from the wallet.
- **My stats** belongs to the selected reader. It includes purchased gear, decorations, stickers, ranks, quiz wins, pictures found, Cozy Five completions, personal bests and available story covers. Each story counts once even when both read and heard. A jewel can be displayed in the palace. Unavailable or hidden titles are excluded. Old best scores remain. Exact solve, picture and Cozy completion counts start with this version because earlier saves only recorded stars and best scores.
- **Story Portals** opens the shelf. **Grown-ups** opens the parent code prompt directly. Cancel returns to the plaza. The prompt is absent from guest maps.
- **Treasure Bazaar** has an upper Plaza exit and a second Back to Plaza beside Sticker shop and Play & earn. Try both without buying.
- **Night** starts at the shelf. A replay offers the same ending controls but no duplicate coins or jewel. No quiz or plaza prompt on the Night ending. A direct gift link still works.

## Economy and the next land

Every five steps opens one of 1,001 chests. Puzzle answers advance one step, each first story advances 15 and each first quiz win advances five. Chest bonuses rise in bands. Firsts speed up progress without requiring a future birthday, a daily streak or a timed game. Stars, best scores, story jewels and free building continue after the final chest.

| Fresh reader calculation | Moon Coins |
| --- | ---: |
| Maximum earned through play | 6,264,914,415,615,000,000 |
| All 18 pieces at five levels plus all three stickers | 6,260,959,573,706,000,000 |
| Remainder before gifts | 3,954,841,909,000,000 |

The last chest is necessary for the full collection even with Bell’s gift. This calculation assumes no old purchases or balance. Old wallets carry forward unchanged. Prices are fixed for every reader. Short balance labels round down, and the wallet shows every digit.

The curve is a tuning proposal. All 91 first stories and quizzes plus 3,185 puzzle solves reach the limit. With 17 available stories and quizzes it takes 4,665 solves. At 15 solves a day those examples take about 213 and 311 play days. Watch whether he returns to redecorate and whether he can name his next goal. If buying stalls, change the middle chest awards and rerun the total-cost test. Never take away an owned item.

Scope future additions to a new land with its own reward schedule. Keep the finished kingdom accessible. Decide how new age bands unlock before introducing them. Retain separate adapted and original story records. If later stories need publication controls, keep unreleased text, illustrations and narration outside the public site until their release.

## Test assignments before any merge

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

In Safari, open [the family game](https://androidscan.dev/bells-book-of-nights/) without any gift parameters. Choose Share, View More if needed, Add to Home Screen, Open as Web App, then Add. Open the new icon **before** starting a save or claiming a code. Choose Bell, then Gift in the plaza. If Night opens first, use Treasure Kingdom to get to the plaza. Keep using that icon. If an existing Safari save matters, keep it there. Adding an icon will not migrate that progress. A friend should start at the friend invitation URL and use the friends icon.

## Hosting and updates

Stay on the current GitHub Pages address for this release. The published folder is about 469 MB and the largest single file is 3.11 MB. The first successful service worker install caches under 4 MiB for a lightweight launch. Story audio, timings and the slide library stay on demand. Keep the Pages subpath and original origin stable for gifts and progress. Reassess media hosting before the published folder reaches 750 MB or when measured transfer approaches the Pages soft limit. Cloudflare Pages is a candidate for a parallel static test if growth warrants it. Test seeking and gift links before any switch.

For every new deployment change the release marker in both docs/index.html and docs/sw.js. Close all old tabs and reopen the installed app to pick up a waiting update. When reverting to an earlier worker build, give it a fresh marker too. A complete pre-worker rollback page retires this worker.

[Apple iPad guide](https://support.apple.com/guide/ipad/open-as-web-app-ipad8f1f7a29/ipados) · [WebKit storage behavior](https://webkit.org/blog/14787/webkit-features-in-safari-17-2/) · [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
