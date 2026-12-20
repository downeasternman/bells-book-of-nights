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

The page files are in `docs/`. The shelf shows all 91 pictures. Only the five pilot stories open: The Bull Who Wanted a Day Off, The Fisherman’s First Catch, Shahrazad’s Brave Offer, The Honey Cake, and Checkmate. The other pictures stay greyed out for now. A tap on an open title opens the story in cream cards, with the title card, then the story, then the scene card, and the original picture at the end.

Five stories also have **Play story!** read-along: The Bull Who Wanted a Day Off, The Fisherman’s First Catch, Shahrazad’s Brave Offer, The Honey Cake, and Checkmate. Play keeps the scene picture on screen, reads the full story in a British voice, and highlights each word as it is spoken. The narrator and the characters use different voices or pitches. The audio was built on this Mac with edge-tts. The stories and the spoken text use God. To rebuild a pilot story, check `batch/tts/segments/NNN.json`, then run `batch/tts/.venv/bin/python batch/tts/build_pilot.py --id NNN`.

## Still to come

Any Roblox game is not in this folder yet.
