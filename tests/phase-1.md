# Phase 1 verification and recovery

Run `node --test tests/access.test.js` with Node 20 or newer. Run
`node --test tests/browser.test.js` with Playwright available to Node and
Google Chrome installed. The browser suite routes a test origin to local files
under `docs/`, supplies synthetic codes and uses disposable browser contexts.

## Before publication

On the target iPad, use a private test session on an HTTPS preview. Check both
orientations, large text and the on-screen keyboard. Try a code with the
keyboard open and confirm all actions can be reached by scrolling.

1. Choose Bell. Tap a locked 5+ story and open the shelf with his code.
   There should be 17 available stories on the combined shelf. Redeem one
   good-deed code and check for 18. Play the new story, then reload.
2. Switch to Finn. Check that Bell's story and hidden choices stayed with Bell.
   Finn gets 3+ on 5 March 2027. Bell gets access to the 6+ shelf on 14 May
   2027. Dates follow device time. Each 6+ title still requires its own code.
3. In parent mode, play a restricted story in Night mode. Exit during playback.
   Repeat by leaving Safari and returning. Check that audio stops, the story
   locks again and the child's stars and Continue choice stay the same.

## Recovery

A pre-migration copy of this app's local storage is kept on each browser origin
under `bell-nights-before-access-v2`. The single `bell-nights-access-v2`
record holds the new access and hiding choices for both readers. Its presence
prevents a second reset. A failed migration can be retried by fixing storage
availability and reloading. Leave browser data intact.

To roll back the application, serve the previous site revision on the same
origin. The local pre-change reference is `codex/phase-1-baseline` at
`7d1afa1`. For a published site use the actual last working deployment.
The old app reads the original rank, shared unlock and hidden keys. These are
left untouched. Scores and reading history use their existing keys in both
versions. Old code can restore the previous broad access, including a permanent
override, so check both profiles before returning the device to a child.

Returning to Phase 1 reuses the separate profiles. Old-version changes to
shared unlocks or hidden stories made during a rollback do not transfer.
The backup is local to this browser and can be lost if site data is cleared.
