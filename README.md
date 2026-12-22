# Bell's Book of Nights

This folder holds the Roblox-style title cards and scene pictures for Bell’s bedtime set: 91 stories at ages 6+ and younger.

Each story has one title card in `title-cards/` and one scene picture in `scenes/`. Title cards are landscape. Scene pictures keep the original portrait or landscape shape.

The 91 original pictures were copied into `source/originals/`. The Burton Editions folders were left unchanged. A later click in the app still uses the original picture.

## Pictures

The pictures were made with Nano Banana 2.1 at 1K. The batch job finished with 178 pictures and no failures. The four Nano Banana 2.1 pilot pictures were added to the 91 title cards and 91 scenes.

- `title-cards/` — 91 marketplace-style title cards
- `scenes/` — 91 scene pictures of the same story beats
- `batch/pilot/` — the four Nano Banana 2.1 pilot pictures
- `batch/pilot-lite/` — the same four pictures from the lite model, kept for comparison
- `prompts/cards-and-scenes.md` — the prompt list

## Picture notes

Two pictures differ from the plan. The Checkmate title card prints `CHECKMATE` in capitals. The scene for image 425 shows the great bird carrying a donkey while the boy watches from the rocks.

## Local batch file

`batch/results.jsonl` is the raw batch download. It stays on this Mac and is not in the GitHub repository.

## Story texts

The 91 bedtime stories are in `stories/`. Each file matches one picture. `stories/index.md` lists the age, title, and word count. `stories/sources.md` names the Burton tale behind each story.

## Bedtime page

The 91 stories are on GitHub Pages at https://downeasternman.github.io/bells-book-of-nights/

The page files are in `docs/`. The shelf shows picture tiles with full titles, Play stickers, and a featured Continue or Play next card. Day mode is the bright sky shelf. Night mode is a navy bedtime shelf. The Day / Night button follows the clock until someone taps it.

A tap on an open title opens the story. Slide stories show the title card, then Play story, then the paragraphs with the matching pictures and captions. Stories without slides keep the title card, scene card, and the original picture. Every story then shows its moral below the old picture. Greyed locked stories stay on the shelf. A tap on a greyed story opens a popup with the wait countdown, Enter code, Preview, or Go back. Finn starts with 2+ stories. Bell’s 6+ stories wait until 14 May 2027. A story with a voice opens when its age opens, unless it has a good-deed reward code.

All 91 stories have **Play story!** read-along, and 37 of them also have Play slides. Play reads the full story, speaks the moral at the end, highlights one sentence at a time, and shows the slide caption under the picture. Day mode uses a bright music bed. Night mode uses the bedtime oud. The narrator and the characters use different voices or pitches, and a deep male voice reads each moral. The audio was built on this Mac with edge-tts. The stories and the spoken text use God. To rebuild a story voice, check `batch/tts/segments/NNN.json`, then run `batch/tts/.venv/bin/python batch/tts/build_pilot.py --id NNN`. Speaker fixes for each story are kept in `batch/tts/speaker_fixes.json` and applied with `batch/tts/apply_speaker_fixes.py --ids NNN`.

Stars, a daily gift, a friendly streak, and picture badges sit on the HUD. Bell and Finn keep separate scores on the same device.
