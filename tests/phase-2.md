# Phase 2 playback review

Run `node --test tests/*.test.js` with Playwright and Chrome available as
described in [Phase 1](phase-1.md). Set `BOOK_SCREENSHOTS` to an existing
directory to save portrait and landscape checks at 768 × 1024 and 1024 × 768.
The tests use local files, simulated dates and disposable profiles.

## Coverage

- Check all 91 stories against the individual timed words, including punctuation,
  quoted speech and the final moral. Compare each slide cue with its paragraph.
- Exercise pause, replay, keyboard seeking, a delayed response after switching
  stories, failed story and audio requests, missing artwork, failed music,
  changing themes and reduced motion.
- Run The Ivory Tube without seeking at 12× speed. Check that playback visits
  the cover, each of the five slides and the moral, stops the music and awards
  the completion stars and Night owl badge. The speed-up is only in the test.
- Check that a second finish awards no additional stars and that leaving a
  parent session stops restricted audio.

## Review notes

All 633 illustrated slides were reviewed in sequence at thumbnail size. The
active slideshow for 425 shows the great bird carrying the stitched bundle.
The old scene file depicting a donkey is separate. The fallback when the cue
list is unavailable now uses the fourth illustration of the bundle.

Dialogue and moral samples were heard from 005, 010, 045, 387, 425 and 908.
In Checkmate (387), the cached recordings for segments 37 and 38 used a
longer draft than the printed story. The corrected track uses the existing
local narration with those passages edited to match the current text. Earlier
paragraph timings are unchanged. The garden picture now starts at paragraph
24, around 7m09s. The original voice segments are backed up in the local
ignored cache under `batch/tts/out/387/before-phase-2/`.

The quiet playback tracks measure about −40 dBFS for Day and −42 dBFS for
Night using FFmpeg volumedetect. Sample narration measured about −20 dBFS.
Keep the source tracks in `docs/music/` if making another mix.

## Physical iPad check before publishing

Use Safari on the target device, at the family's normal bedtime volume.
Start 005, turn the iPad, increase text size and drag through a long sentence.
Confirm the highlighted word stays visible and music stays behind the voices.
Try pausing, changing themes and leaving Safari. Listen to Checkmate from
6m36s through the moral, especially the edit at “the hat be returned”.
Finish a story in each profile and check independent stars on the shelf.
