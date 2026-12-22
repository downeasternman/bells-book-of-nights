# Slide specs for Groups 6–8 (draft for review)

These are draft slide plans for the last **22 stories** that don't have slides yet. **No images have been generated for them**, and nothing here costs anything until you approve.

## Summary

| Group | Stories | Slides | Wave 1 (slide 1 of each story) | Wave 2 (the rest) |
|---|---|---|---|---|
| 6 | 421, 425, 439, 442, 453, 455, 462, 464 | 64 | 8 | 56 |
| 7 | 466, 486, 491, 492, 506, 563, 611, 613 | 64 | 8 | 56 |
| 8 | 635, 667, 677, 686, 778, 782 | 48 | 6 | 42 |
| **Total** | **22 stories** | **176** | **22** | **154** |

**Estimated image spend** at about $0.0258 per image: Wave 1 ≈ **$0.57**, Wave 2 ≈ **$3.97**, total ≈ **$4.54**. Spend so far is $7.56 of the $18 cap, so this would bring it to about $12.10.

## How to read and edit this

- Each story starts with its title card. The model uses that card as the style and character reference, so the character descriptions below were written to match it.
- **Para** is the paragraph of the story audio where the slide appears. Slide timings are taken from the start of that paragraph.
- **Caption** is the short line shown under the slide in the app.
- **Moment** is the scene the image should show. Each story ends on a calm, settled moment, as in the earlier groups.
- To change something, edit the matching file `batch/slides-v3/specs/NNN.json`, or just tell me what to change. Character names in the Cast column are keys into that story's character list.
- The full text prompts that would be sent to the image model are in `prompts/slides-v3/group-6.md`, `group-7.md` and `group-8.md`.

## Things to check

- **Sindbad looks different on each story's title card** (442, 453, 455), so each spec follows its own card.
- **Janshah** in 425 wears rainbow stripes on his card, while in 421 he wears pink and green. Each spec follows its own card.
- **782** has a stylised title card: Abdullah wears a shiny gold patterned suit and the merman has a rainbow tail. The spec follows that card.
- **635**: Hasan doesn't appear on the title card, which shows only the Persian at the crucible. His description (young, dark hair, leather apron) is a guess.
- Every story is 6+ and gets **8 slides**, the same as the 6+ stories in Groups 4 and 5.

## Group 6 (8 stories, 64 slides)

### 421 · After the Gazelle (6+, 8 slides)

Title card: `docs/tiles/421.jpg` · Spec: `batch/slides-v3/specs/421.json`

**Characters**

- `janshah`: Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots.
- `gazelle`: The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail.
- `men`: The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes.
- `king`: King Teghmus: a grey beard, a white head-cloth, and a long blue robe.

**Places**

- `hills`: Dry golden hills with grass, rocks, and a few low thickets under a bright blue sky.
- `shore`: A sandy beach where the hills meet the blue sea, with a small wooden fishing boat floating in the shallow waves.
- `boat`: Inside the small wooden fishing boat: plank seats, a short mast, and a cream sail.
- `island`: A green island with leafy trees, a clear freshwater spring, and shady grass.
- `open_sea`: The open sea in morning light, blue water on every side and no land in sight.
- `new_coast`: A new coast with pale cliffs, a quiet sandy bay, green land beyond, and a stream among the rocks.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | A gazelle of a rare colour. | On the third afternoon in the hills, Janshah points in wonder at a rare pale-gold gazelle standing at the edge of a thicket. The King and his men rein in their horses. | hills | janshah, gazelle, men, king | Wide shot. |
| 2 | 3 | She seemed to be leading them. | The pale-gold gazelle bounds lightly away over stones and sand as if leading the way. Janshah rides after her, and the King's men follow, while Janshah holds up a hand to ask them not to shout. | hills | janshah, gazelle, men | Wide shot. |
| 3 | 4 | She sprang on board. | The gazelle springs out of the shallow waves onto a little fishing boat near the beach and looks back at the land. Janshah and his companions dismount on the shore. *(The gazelle is wet from swimming.)* | shore | gazelle, janshah, men | Wide shot. |
| 4 | 5 | Janshah spoke softly to her. | Janshah sits in the fishing boat and speaks softly to the calm gazelle by the mast. One of the men offers her a handful of grass, and water drips from her coat. | boat | janshah, gazelle, men | Medium shot. |
| 5 | 8 | The gazelle drank, then rested in the shade. | On the green island the gazelle drinks from a clear spring and rests in the shade. Janshah sits nearby watching the sea, and the men walk among the trees. | island | janshah, gazelle, men | Medium-wide shot. |
| 6 | 10 | Open sea on every side. | In the morning the little fishing boat floats on open sea with no land in sight. The men sit low and tired, Janshah looks around bravely, and the gazelle lies calmly in the bottom of the boat. | open_sea | janshah, gazelle, men | Medium-wide shot. |
| 7 | 15 | The gazelle leapt ashore. | The boat is drawn up on the sand of a quiet bay below pale cliffs. The gazelle leaps ashore and looks back, and Janshah climbs out after her while the others follow, glad of firm ground. | new_coast | janshah, gazelle, men | Wide shot. |
| 8 | 19 | Safe for this one calm morning. | By a stream among the rocks the gazelle drinks in the shade of a low tree. Janshah sits on the sand and watches the water for sails, while his companions gather driftwood nearby. The morning is calm. | new_coast | janshah, gazelle, men | Medium-wide shot. |

<details><summary>Full image prompts</summary>

**421-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "After the Gazelle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots. The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail. The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes. King Teghmus: a grey beard, a white head-cloth, and a long blue robe.
PLACE: Dry golden hills with grass, rocks, and a few low thickets under a bright blue sky.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: On the third afternoon in the hills, Janshah points in wonder at a rare pale-gold gazelle standing at the edge of a thicket. The King and his men rein in their horses.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**421-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "After the Gazelle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots. The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail. The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes.
PLACE: Dry golden hills with grass, rocks, and a few low thickets under a bright blue sky.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The pale-gold gazelle bounds lightly away over stones and sand as if leading the way. Janshah rides after her, and the King's men follow, while Janshah holds up a hand to ask them not to shout.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**421-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "After the Gazelle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail. Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots. The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes. The gazelle is wet from swimming.
PLACE: A sandy beach where the hills meet the blue sea, with a small wooden fishing boat floating in the shallow waves.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The gazelle springs out of the shallow waves onto a little fishing boat near the beach and looks back at the land. Janshah and his companions dismount on the shore.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**421-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "After the Gazelle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots. The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail. The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes.
PLACE: Inside the small wooden fishing boat: plank seats, a short mast, and a cream sail.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Janshah sits in the fishing boat and speaks softly to the calm gazelle by the mast. One of the men offers her a handful of grass, and water drips from her coat.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**421-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "After the Gazelle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots. The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail. The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes.
PLACE: A green island with leafy trees, a clear freshwater spring, and shady grass.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: On the green island the gazelle drinks from a clear spring and rests in the shade. Janshah sits nearby watching the sea, and the men walk among the trees.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**421-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "After the Gazelle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots. The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail. The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes.
PLACE: The open sea in morning light, blue water on every side and no land in sight.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: In the morning the little fishing boat floats on open sea with no land in sight. The men sit low and tired, Janshah looks around bravely, and the gazelle lies calmly in the bottom of the boat.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**421-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "After the Gazelle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots. The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail. The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes.
PLACE: A new coast with pale cliffs, a quiet sandy bay, green land beyond, and a stream among the rocks.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The boat is drawn up on the sand of a quiet bay below pale cliffs. The gazelle leaps ashore and looks back, and Janshah climbs out after her while the others follow, glad of firm ground.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**421-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "After the Gazelle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Prince Janshah: a young man with spiky brown hair and no turban, a magenta-pink tunic under a green vest, green trousers, and brown boots. The gazelle: a slender pale-gold gazelle with a cream belly, dark eyes, long curved dark horns, and a short dark tail. The King's men: bearded riders in white head-cloths and green, blue, red, and tan robes.
PLACE: A new coast with pale cliffs, a quiet sandy bay, green land beyond, and a stream among the rocks.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: By a stream among the rocks the gazelle drinks in the shade of a low tree. Janshah sits on the sand and watches the water for sails, while his companions gather driftwood nearby. The morning is calm.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 425 · Sewn Up for the Great Bird (6+, 8 slides)

Title card: `docs/tiles/425.jpg` · Spec: `batch/slides-v3/specs/425.json`

**Characters**

- `janshah`: Janshah: a young traveller with spiky brown hair and no turban, a tunic with rainbow vertical stripes of red, yellow, green, and blue, a red sash, and brown boots.
- `bird`: The great bird: a huge brown eagle-like bird with a golden head and neck, a grey hooked beak, wide brown wings, and big yellow talons.
- `merchant`: The merchant: a black beard, a cream head-cloth with an orange band, and a long robe with rainbow vertical stripes.
- `bundle`: The bundle: a big round brown leather-and-cloth bundle with visible stitched seams and leather straps.

**Places**

- `city`: A busy old city street in the morning, with stone houses, market stalls, and townspeople.
- `mountain_foot`: The foot of a tall mountain with cliffs rising straight up, a bright empty meadow, and scattered rocks.
- `meadow`: The bright meadow at the foot of the steep mountain cliffs, with the bundle lying in the grass.
- `sky`: High in the air beside the steep mountain cliffs, with clouds and the meadow tiny far below.
- `ledge`: A high rocky ledge near the mountain top, with thin bright air and peaks all around.
- `ridge`: The mountain ridge at evening, with a sheltered hollow, clouds passing below the peaks, and the first stars.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | Who will do half a day's work? | In the busy morning street a crier calls for workers, and Janshah steps forward with a hopeful smile, needing food for the next part of his journey. | city | janshah | Medium-wide shot. |
| 2 | 5 | On the top of this mountain there are bright stones. | At the foot of the tall mountain the merchant opens a bundle of thick cloth, leather straps, and strong thread, and explains his strange plan. Janshah looks up at the steep cliffs where birds circle. | mountain_foot | merchant, janshah, bundle | Medium shot. |
| 3 | 9 | Sew it loosely enough for air. | Janshah sits curled inside the big brown bundle while the merchant sews it shut with long, careful stitches, leaving a few gaps for air. *(Janshah is curled up inside the bundle, peeking out.)* | meadow | janshah, bundle, merchant | Medium shot. |
| 4 | 11 | The great bird rose, carrying the sewn bundle. | The great bird rises higher and higher towards the mountain top, carrying the sewn brown bundle in its big yellow talons. Wings beat slow and heavy. | sky | bird, bundle | Wide shot. |
| 5 | 14 | Only then did Janshah open the seam. | Janshah has cut the stitches and pushed the cloth aside. He sits up on the high ledge, breathing the thin bright air, with the meadow a small green patch far below. *(The bundle is open and Janshah sits beside it.)* | ledge | janshah, bundle | Medium shot. |
| 6 | 16 | Janshah waved back. | Janshah waves down from the high ledge, and far below, tiny at the foot of the mountain, the merchant waves back. | ledge | janshah, merchant | Wide shot. |
| 7 | 17 | He ate a crust he had kept in his pocket. | In a sheltered hollow on the ridge, Janshah sits eating a crust from his pocket and watching clouds pass below the peaks. The folded cloth and straps lie beside him. | ridge | janshah, bundle | Medium shot. |
| 8 | 19 | The stars came out, one by one. | Evening on the mountain: Janshah sleeps safely in the hollow with the sewn bundle beside him, the cloth around his shoulders, and stars coming out one by one. *(The cloth is wrapped around Janshah's shoulders.)* | ridge | janshah, bundle | Medium-wide shot. |

<details><summary>Full image prompts</summary>

**425-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Sewn Up for the Great Bird." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Janshah: a young traveller with spiky brown hair and no turban, a tunic with rainbow vertical stripes of red, yellow, green, and blue, a red sash, and brown boots.
PLACE: A busy old city street in the morning, with stone houses, market stalls, and townspeople.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: In the busy morning street a crier calls for workers, and Janshah steps forward with a hopeful smile, needing food for the next part of his journey.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**425-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Sewn Up for the Great Bird." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The merchant: a black beard, a cream head-cloth with an orange band, and a long robe with rainbow vertical stripes. Janshah: a young traveller with spiky brown hair and no turban, a tunic with rainbow vertical stripes of red, yellow, green, and blue, a red sash, and brown boots. The bundle: a big round brown leather-and-cloth bundle with visible stitched seams and leather straps.
PLACE: The foot of a tall mountain with cliffs rising straight up, a bright empty meadow, and scattered rocks.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: At the foot of the tall mountain the merchant opens a bundle of thick cloth, leather straps, and strong thread, and explains his strange plan. Janshah looks up at the steep cliffs where birds circle.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**425-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Sewn Up for the Great Bird." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Janshah: a young traveller with spiky brown hair and no turban, a tunic with rainbow vertical stripes of red, yellow, green, and blue, a red sash, and brown boots. The bundle: a big round brown leather-and-cloth bundle with visible stitched seams and leather straps. The merchant: a black beard, a cream head-cloth with an orange band, and a long robe with rainbow vertical stripes. Janshah is curled up inside the bundle, peeking out.
PLACE: The bright meadow at the foot of the steep mountain cliffs, with the bundle lying in the grass.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Janshah sits curled inside the big brown bundle while the merchant sews it shut with long, careful stitches, leaving a few gaps for air.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**425-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Sewn Up for the Great Bird." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The great bird: a huge brown eagle-like bird with a golden head and neck, a grey hooked beak, wide brown wings, and big yellow talons. The bundle: a big round brown leather-and-cloth bundle with visible stitched seams and leather straps.
PLACE: High in the air beside the steep mountain cliffs, with clouds and the meadow tiny far below.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The great bird rises higher and higher towards the mountain top, carrying the sewn brown bundle in its big yellow talons. Wings beat slow and heavy.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**425-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Sewn Up for the Great Bird." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Janshah: a young traveller with spiky brown hair and no turban, a tunic with rainbow vertical stripes of red, yellow, green, and blue, a red sash, and brown boots. The bundle: a big round brown leather-and-cloth bundle with visible stitched seams and leather straps. The bundle is open and Janshah sits beside it.
PLACE: A high rocky ledge near the mountain top, with thin bright air and peaks all around.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Janshah has cut the stitches and pushed the cloth aside. He sits up on the high ledge, breathing the thin bright air, with the meadow a small green patch far below.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**425-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Sewn Up for the Great Bird." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Janshah: a young traveller with spiky brown hair and no turban, a tunic with rainbow vertical stripes of red, yellow, green, and blue, a red sash, and brown boots. The merchant: a black beard, a cream head-cloth with an orange band, and a long robe with rainbow vertical stripes.
PLACE: A high rocky ledge near the mountain top, with thin bright air and peaks all around.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Janshah waves down from the high ledge, and far below, tiny at the foot of the mountain, the merchant waves back.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**425-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Sewn Up for the Great Bird." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Janshah: a young traveller with spiky brown hair and no turban, a tunic with rainbow vertical stripes of red, yellow, green, and blue, a red sash, and brown boots. The bundle: a big round brown leather-and-cloth bundle with visible stitched seams and leather straps.
PLACE: The mountain ridge at evening, with a sheltered hollow, clouds passing below the peaks, and the first stars.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: In a sheltered hollow on the ridge, Janshah sits eating a crust from his pocket and watching clouds pass below the peaks. The folded cloth and straps lie beside him.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**425-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Sewn Up for the Great Bird." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Janshah: a young traveller with spiky brown hair and no turban, a tunic with rainbow vertical stripes of red, yellow, green, and blue, a red sash, and brown boots. The bundle: a big round brown leather-and-cloth bundle with visible stitched seams and leather straps. The cloth is wrapped around Janshah's shoulders.
PLACE: The mountain ridge at evening, with a sheltered hollow, clouds passing below the peaks, and the first stars.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Evening on the mountain: Janshah sleeps safely in the hollow with the sewn bundle beside him, the cloth around his shoulders, and stars coming out one by one.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 439 · Sindbad the Porter (6+, 8 slides)

Title card: `docs/tiles/439.jpg` · Spec: `batch/slides-v3/specs/439.json`

**Characters**

- `porter`: Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together.
- `seaman`: Sindbad the Seaman: a cheerful man with brown hair and a neat beard, a blue robe with gold trim and a yellow sash, cream trousers, and yellow shoes.
- `page`: The little foot-page: a small boy, neatly dressed in a green tunic and a little cap.
- `guests`: Nobles and great lords in fine bright robes and turbans, sitting in order of rank.
- `musicians`: Musicians playing lutes and stringed instruments.

**Places**

- `market`: The hot, sunny market street of Baghdad in the morning, with stalls, awnings, and shoppers.
- `gate`: The wide carved wooden gate of a merchant's house on a quiet street, with swept watered ground and a broad bench beside the door.
- `garden`: The merchant's great flower-garden: trees, flowers, a little water channel, and birds on the branches.
- `hall`: A grand sitting-room with tables dressed with flowers, fruit, and dishes, and cushions on the floor.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 1 | A porter named Sindbad. | Sindbad the Hammal stands in the hot market with a pad on his head, waiting to be hired, while shoppers pass by. | market | porter | Medium shot. |
| 2 | 3 | A little shade, a little rest. | Sindbad sets his heavy load on the broad bench beside the merchant's gate, sits on the edge, and wipes his face with his sleeve, glad of the cool air. *(The load sits on the bench beside him.)* | gate | porter | Medium shot. |
| 3 | 5 | Inside was a great flower-garden. | Sindbad stands and looks through the open gate at the great flower-garden inside, where pages and servants walk among the trees. He lifts his eyes in wonder. | gate | porter | Medium shot. |
| 4 | 8 | Come in and speak with my lord. | A little foot-page comes out of the gate, smiling, and catches Sindbad by the hand just as he is about to take up his burden again. | gate | porter, page | Medium shot. |
| 5 | 12 | The path was cool under his feet. | The page leads Sindbad along the cool garden path beside a little water channel. Birds hop on the branches, and the bright house waits beyond the garden. | garden | porter, page | Medium-wide shot. |
| 6 | 14 | This must be a king's palace. | Sindbad stops in the doorway of the grand sitting-room, head bowed, while nobles sit at flower-dressed tables and musicians play. Sindbad the Seaman sits in the highest place, looking at him kindly. | hall | porter, seaman, guests, musicians | Wide shot. |
| 7 | 19 | Your name is the same as mine. | Sindbad the Seaman smiles warmly at the shy porter and tells him that they share the same name. The guests lean in to listen. | hall | seaman, porter, guests | Medium shot. |
| 8 | 24 | Two men named Sindbad sat together. | The two men named Sindbad sit together among the flowers. Sindbad the Seaman pours the porter a cup of cool water, and the porter smiles, at ease at last. | hall | seaman, porter | Medium shot. |

<details><summary>Full image prompts</summary>

**439-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Sindbad the Porter." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together.
PLACE: The hot, sunny market street of Baghdad in the morning, with stalls, awnings, and shoppers.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad the Hammal stands in the hot market with a pad on his head, waiting to be hired, while shoppers pass by.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**439-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Sindbad the Porter." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together. The load sits on the bench beside him.
PLACE: The wide carved wooden gate of a merchant's house on a quiet street, with swept watered ground and a broad bench beside the door.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad sets his heavy load on the broad bench beside the merchant's gate, sits on the edge, and wipes his face with his sleeve, glad of the cool air.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**439-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Sindbad the Porter." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together.
PLACE: The wide carved wooden gate of a merchant's house on a quiet street, with swept watered ground and a broad bench beside the door.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad stands and looks through the open gate at the great flower-garden inside, where pages and servants walk among the trees. He lifts his eyes in wonder.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**439-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Sindbad the Porter." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together. The little foot-page: a small boy, neatly dressed in a green tunic and a little cap.
PLACE: The wide carved wooden gate of a merchant's house on a quiet street, with swept watered ground and a broad bench beside the door.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: A little foot-page comes out of the gate, smiling, and catches Sindbad by the hand just as he is about to take up his burden again.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**439-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Sindbad the Porter." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together. The little foot-page: a small boy, neatly dressed in a green tunic and a little cap.
PLACE: The merchant's great flower-garden: trees, flowers, a little water channel, and birds on the branches.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The page leads Sindbad along the cool garden path beside a little water channel. Birds hop on the branches, and the bright house waits beyond the garden.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**439-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Sindbad the Porter." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together. Sindbad the Seaman: a cheerful man with brown hair and a neat beard, a blue robe with gold trim and a yellow sash, cream trousers, and yellow shoes. Nobles and great lords in fine bright robes and turbans, sitting in order of rank. Musicians playing lutes and stringed instruments.
PLACE: A grand sitting-room with tables dressed with flowers, fruit, and dishes, and cushions on the floor.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Sindbad stops in the doorway of the grand sitting-room, head bowed, while nobles sit at flower-dressed tables and musicians play. Sindbad the Seaman sits in the highest place, looking at him kindly.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**439-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Sindbad the Porter." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a cheerful man with brown hair and a neat beard, a blue robe with gold trim and a yellow sash, cream trousers, and yellow shoes. Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together. Nobles and great lords in fine bright robes and turbans, sitting in order of rank.
PLACE: A grand sitting-room with tables dressed with flowers, fruit, and dishes, and cushions on the floor.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad the Seaman smiles warmly at the shy porter and tells him that they share the same name. The guests lean in to listen.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**439-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Sindbad the Porter." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a cheerful man with brown hair and a neat beard, a blue robe with gold trim and a yellow sash, cream trousers, and yellow shoes. Sindbad the Hammal, the porter: a tired middle-aged man with a short dark beard, a grey wrapped turban, a patched brown tunic with a rope belt, brown patched trousers, and sandals. He carries a huge bundle of sacks and boxes roped together.
PLACE: A grand sitting-room with tables dressed with flowers, fruit, and dishes, and cushions on the floor.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The two men named Sindbad sit together among the flowers. Sindbad the Seaman pours the porter a cup of cool water, and the porter smiles, at ease at last.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 442 · The Giant Egg (6+, 8 slides)

Title card: `docs/tiles/442.jpg` · Spec: `batch/slides-v3/specs/442.json`

**Characters**

- `sindbad`: Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots.
- `merchants`: Merchants and sailors in bright robes and turbans.
- `egg`: The Rukh's egg: a huge smooth white dome, fifty paces around, with no door and no window.
- `rukh`: The Rukh: an enormous bird, so wide of wing that it hides the sun, with brown and cream feathers.

**Places**

- `island`: A green island with fruit trees, flowers, a clear spring, and a sandy shore by the blue sea.
- `clearing`: A clear ring of ground in the middle of the island, with the huge white egg-dome standing in the centre.
- `sunset`: The island clearing at sunset, with an orange sky over the sea.
- `night`: The island clearing at night under the stars, with fireflies and the pale curve of the egg.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | A green island, empty of people. | The ship is made fast at the green, empty island. Sindbad and the other merchants go ashore to enjoy the shade, the fruit trees, and the streams. | island | sindbad, merchants | Wide shot. |
| 2 | 4 | The ship had sailed. | Sindbad runs to the empty shore and sees only water. The ship has sailed away without him, and he stares after it in dismay. | island | sindbad | Medium-wide shot. |
| 3 | 6 | A great white thing, far off. | From the top of a tall tree Sindbad looks in every direction and spots a great white thing far off, shining like a pale hill. *(Sindbad stands high in the branches of a tall tree.)* | island | sindbad | Wide shot. |
| 4 | 7 | A huge white dome, smooth and high. | Sindbad stands tiny beside the huge white dome and knocks gently on it with his knuckles, wondering who could have built it. A lizard runs across the warm ground. | clearing | sindbad, egg | Medium-wide shot. |
| 5 | 10 | The cloud was not a cloud. | The light suddenly goes dim as an enormous bird crosses the sky, hiding the sun. Sindbad steps back into the shade of a tree and watches, amazed. | clearing | sindbad, egg, rukh | Wide shot. |
| 6 | 13 | This is a Rukh's egg. | The great Rukh settles gently over the egg and covers it with its wings, then grows still and sleeps. Sindbad watches quietly from the shade. | sunset | rukh, egg, sindbad | Wide shot. |
| 7 | 14 | One feather, longer than a man. | Sindbad picks up one enormous feather, longer than a man, marvels at its weight, and sets it down again on the grass. The sleeping Rukh rests behind him. | sunset | sindbad, rukh | Medium shot. |
| 8 | 17 | Good night, great egg. | At night Sindbad rests in the grass, looking at the pale curve of the egg glowing like a moon, while the great bird sleeps beside it under the stars. | night | sindbad, egg, rukh | Wide shot. |

<details><summary>Full image prompts</summary>

**442-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "The Giant Egg." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots. Merchants and sailors in bright robes and turbans.
PLACE: A green island with fruit trees, flowers, a clear spring, and a sandy shore by the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The ship is made fast at the green, empty island. Sindbad and the other merchants go ashore to enjoy the shade, the fruit trees, and the streams.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**442-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "The Giant Egg." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots.
PLACE: A green island with fruit trees, flowers, a clear spring, and a sandy shore by the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Sindbad runs to the empty shore and sees only water. The ship has sailed away without him, and he stares after it in dismay.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**442-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "The Giant Egg." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots. Sindbad stands high in the branches of a tall tree.
PLACE: A green island with fruit trees, flowers, a clear spring, and a sandy shore by the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: From the top of a tall tree Sindbad looks in every direction and spots a great white thing far off, shining like a pale hill.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**442-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "The Giant Egg." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots. The Rukh's egg: a huge smooth white dome, fifty paces around, with no door and no window.
PLACE: A clear ring of ground in the middle of the island, with the huge white egg-dome standing in the centre.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Sindbad stands tiny beside the huge white dome and knocks gently on it with his knuckles, wondering who could have built it. A lizard runs across the warm ground.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**442-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "The Giant Egg." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots. The Rukh's egg: a huge smooth white dome, fifty paces around, with no door and no window. The Rukh: an enormous bird, so wide of wing that it hides the sun, with brown and cream feathers.
PLACE: A clear ring of ground in the middle of the island, with the huge white egg-dome standing in the centre.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The light suddenly goes dim as an enormous bird crosses the sky, hiding the sun. Sindbad steps back into the shade of a tree and watches, amazed.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**442-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "The Giant Egg." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Rukh: an enormous bird, so wide of wing that it hides the sun, with brown and cream feathers. The Rukh's egg: a huge smooth white dome, fifty paces around, with no door and no window. Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots.
PLACE: The island clearing at sunset, with an orange sky over the sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The great Rukh settles gently over the egg and covers it with its wings, then grows still and sleeps. Sindbad watches quietly from the shade.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**442-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "The Giant Egg." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots. The Rukh: an enormous bird, so wide of wing that it hides the sun, with brown and cream feathers.
PLACE: The island clearing at sunset, with an orange sky over the sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad picks up one enormous feather, longer than a man, marvels at its weight, and sets it down again on the grass. The sleeping Rukh rests behind him.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**442-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "The Giant Egg." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a clean-shaven young man with short brown hair under a grey wrapped turban, a navy-blue tunic with a grey sash, navy trousers, and brown boots. The Rukh's egg: a huge smooth white dome, fifty paces around, with no door and no window. The Rukh: an enormous bird, so wide of wing that it hides the sun, with brown and cream feathers.
PLACE: The island clearing at night under the stars, with fireflies and the pale curve of the egg.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: At night Sindbad rests in the grass, looking at the pale curve of the egg glowing like a moon, while the great bird sleeps beside it under the stars.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 453 · The Old Man of the Sea (6+, 8 slides)

Title card: `docs/tiles/453.jpg` · Spec: `batch/slides-v3/specs/453.json`

**Characters**

- `sindbad`: Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots.
- `oldman`: The Old Man of the Sea: a small grumpy old man with a long white beard and white hair, dressed in a tan outfit of palm fibre.
- `sailors`: Friendly sailors in bright tunics and headscarves.

**Places**

- `well`: A green tropical island grove beside a well fed by running water, with palm trees, mango and banana trees, and the sea beyond.
- `grove`: The tropical grove of fruit trees hung with mangoes, bananas, and pears.
- `ship`: The deck of a wooden sailing ship at sea in the evening, with the island visible behind.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 1 | An old man of mild face. | Beside the well sits an old man of mild face dressed in palm fibre. Sindbad greets him kindly, thinking he may be a wrecked sailor. | well | oldman, sindbad | Medium shot. |
| 2 | 4 | I will help him. It is a small kindness. | Sindbad lifts the old man onto his shoulders and carries him across the little channel of the well. *(The old man sits on Sindbad's shoulders.)* | well | sindbad, oldman | Medium shot. |
| 3 | 9 | One more ride. | The old man rides on Sindbad's shoulders, picking fruit and pointing from tree to tree, while tired Sindbad carries him through the grove. *(The old man sits on Sindbad's shoulders and points.)* | grove | sindbad, oldman | Medium-wide shot. |
| 4 | 15 | The old man simply leaned flat. | Sindbad tries to walk under a low branch, but the old man leans flat like a clever cat, and the branch brushes Sindbad's own hair instead. Birds watch and seem to laugh. *(The old man lies flat on Sindbad's shoulders.)* | grove | sindbad, oldman | Medium shot. |
| 5 | 17 | Would you like some? | Sindbad dances a little under the trees after sipping from a dry gourd, and the curious old man on his shoulders points at the gourd. *(The old man sits on Sindbad's shoulders.)* | well | sindbad, oldman | Medium shot. |
| 6 | 20 | He curled up, smiled in his sleep. | The old man snores, fast asleep on a soft bed of leaves beside the well. Sindbad gently slides him off his shoulders and bends down, hardly daring to hope. | well | sindbad, oldman | Medium shot. |
| 7 | 21 | He hopped once, then twice. | Sindbad stands straight for the first time in many days, stretches his arms to the sky, and hops with joy. A bird on the well-rim tilts its head. | well | sindbad | Medium shot. |
| 8 | 25 | The Old Man of the Sea waved too. | From the sailing ship, Sindbad and the laughing sailors look back at the island, where the small old man sits by the well, sipping from the gourd and waving, quite unhurt. | ship | sindbad, sailors, oldman | Wide shot. |

<details><summary>Full image prompts</summary>

**453-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "The Old Man of the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Old Man of the Sea: a small grumpy old man with a long white beard and white hair, dressed in a tan outfit of palm fibre. Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots.
PLACE: A green tropical island grove beside a well fed by running water, with palm trees, mango and banana trees, and the sea beyond.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Beside the well sits an old man of mild face dressed in palm fibre. Sindbad greets him kindly, thinking he may be a wrecked sailor.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**453-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "The Old Man of the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots. The Old Man of the Sea: a small grumpy old man with a long white beard and white hair, dressed in a tan outfit of palm fibre. The old man sits on Sindbad's shoulders.
PLACE: A green tropical island grove beside a well fed by running water, with palm trees, mango and banana trees, and the sea beyond.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad lifts the old man onto his shoulders and carries him across the little channel of the well.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**453-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "The Old Man of the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots. The Old Man of the Sea: a small grumpy old man with a long white beard and white hair, dressed in a tan outfit of palm fibre. The old man sits on Sindbad's shoulders and points.
PLACE: The tropical grove of fruit trees hung with mangoes, bananas, and pears.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The old man rides on Sindbad's shoulders, picking fruit and pointing from tree to tree, while tired Sindbad carries him through the grove.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**453-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "The Old Man of the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots. The Old Man of the Sea: a small grumpy old man with a long white beard and white hair, dressed in a tan outfit of palm fibre. The old man lies flat on Sindbad's shoulders.
PLACE: The tropical grove of fruit trees hung with mangoes, bananas, and pears.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad tries to walk under a low branch, but the old man leans flat like a clever cat, and the branch brushes Sindbad's own hair instead. Birds watch and seem to laugh.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**453-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "The Old Man of the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots. The Old Man of the Sea: a small grumpy old man with a long white beard and white hair, dressed in a tan outfit of palm fibre. The old man sits on Sindbad's shoulders.
PLACE: A green tropical island grove beside a well fed by running water, with palm trees, mango and banana trees, and the sea beyond.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad dances a little under the trees after sipping from a dry gourd, and the curious old man on his shoulders points at the gourd.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**453-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "The Old Man of the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots. The Old Man of the Sea: a small grumpy old man with a long white beard and white hair, dressed in a tan outfit of palm fibre.
PLACE: A green tropical island grove beside a well fed by running water, with palm trees, mango and banana trees, and the sea beyond.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The old man snores, fast asleep on a soft bed of leaves beside the well. Sindbad gently slides him off his shoulders and bends down, hardly daring to hope.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**453-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "The Old Man of the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots.
PLACE: A green tropical island grove beside a well fed by running water, with palm trees, mango and banana trees, and the sea beyond.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad stands straight for the first time in many days, stretches his arms to the sky, and hops with joy. A bird on the well-rim tilts its head.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**453-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "The Old Man of the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a young man with spiky brown hair and no turban, a blue-and-white striped shirt, brown trousers, and brown boots. Friendly sailors in bright tunics and headscarves. The Old Man of the Sea: a small grumpy old man with a long white beard and white hair, dressed in a tan outfit of palm fibre.
PLACE: The deck of a wooden sailing ship at sea in the evening, with the island visible behind.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: From the sailing ship, Sindbad and the laughing sailors look back at the island, where the small old man sits by the well, sipping from the gourd and waving, quite unhurt.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 455 · Coconuts from the Apes (6+, 8 slides)

Title card: `docs/tiles/455.jpg` · Spec: `batch/slides-v3/specs/455.json`

**Characters**

- `sindbad`: Sindbad the Seaman: a man with a black beard, a blue turban, a tan vest over a green shirt, blue trousers, and a red sash.
- `kindman`: The kindly man of the city: an old man with a white beard, a white cap, a brown tunic, and a red sash.
- `townsfolk`: Townsfolk nut-gatherers in rainbow-striped robes, a pink headscarf and yellow dress, and a red turban with a cream vest.
- `apes`: Friendly brown monkeys with tan faces and long curly tails, sitting in the trees.

**Places**

- `quay`: The quay of the City of Apes: tall houses facing the blue sea, with boats tied up.
- `boat`: A small boat anchored a little way off the shore at night, with the city roofs behind.
- `valley`: A wide green valley full of tall trees with smooth trunks and brown coconuts high in the branches.
- `market`: The market of the City of Apes, with stalls of fruit and nuts.
- `ship`: The deck of a sailing ship leaving the City of Apes, with stacked coconuts.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | His ship sailed without him. | Sindbad stands on the quay, sorry and surprised, watching his ship sail away without him. | quay | sindbad | Medium-wide shot. |
| 2 | 4 | The apes came down after dark. | At night Sindbad sits in a boat anchored off the shore with the kindly man and the townsfolk, while far off apes chatter on the roofs of the city. | boat | sindbad, kindman, townsfolk | Medium-wide shot. |
| 3 | 6 | A wide valley full of tall trees. | Sindbad and the townsfolk walk into the valley with bags of pebbles. High in the smooth trees hang brown coconuts, and apes rest below. | valley | sindbad, townsfolk, apes | Wide shot. |
| 4 | 8 | If you throw things at us, we will throw things at you. | The townsfolk lightly toss pebbles up into the branches, and the excited apes pluck coconuts and throw them down, as if playing a game. | valley | townsfolk, apes | Medium-wide shot. |
| 5 | 10 | The apes rained coconuts around him. | Sindbad tosses pebbles up at a great tree full of apes, and coconuts rain down around him so that he hops aside, laughing. One ape hangs by one arm and throws with the other. | valley | sindbad, apes | Medium shot. |
| 6 | 12 | The ape bowed back. | An old ape leans over a branch and drops a coconut neatly into Sindbad's arms. Sindbad bows, the ape bows back, and the townsfolk laugh so hard they sit down. | valley | sindbad, apes, townsfolk | Medium shot. |
| 7 | 17 | He sold some nuts in the market. | Sindbad sells coconuts at his market stall, and children cheer beside his pile of nuts. | market | sindbad, townsfolk | Medium-wide shot. |
| 8 | 18 | Toss a pebble, catch a coconut. | As the ship leaves the City of Apes, Sindbad looks back at the green valley, with his coconuts stacked on the deck and one keepsake coconut beside him. | ship | sindbad | Wide shot. |

<details><summary>Full image prompts</summary>

**455-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Coconuts from the Apes." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a man with a black beard, a blue turban, a tan vest over a green shirt, blue trousers, and a red sash.
PLACE: The quay of the City of Apes: tall houses facing the blue sea, with boats tied up.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Sindbad stands on the quay, sorry and surprised, watching his ship sail away without him.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**455-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Coconuts from the Apes." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a man with a black beard, a blue turban, a tan vest over a green shirt, blue trousers, and a red sash. The kindly man of the city: an old man with a white beard, a white cap, a brown tunic, and a red sash. Townsfolk nut-gatherers in rainbow-striped robes, a pink headscarf and yellow dress, and a red turban with a cream vest.
PLACE: A small boat anchored a little way off the shore at night, with the city roofs behind.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: At night Sindbad sits in a boat anchored off the shore with the kindly man and the townsfolk, while far off apes chatter on the roofs of the city.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**455-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Coconuts from the Apes." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a man with a black beard, a blue turban, a tan vest over a green shirt, blue trousers, and a red sash. Townsfolk nut-gatherers in rainbow-striped robes, a pink headscarf and yellow dress, and a red turban with a cream vest. Friendly brown monkeys with tan faces and long curly tails, sitting in the trees.
PLACE: A wide green valley full of tall trees with smooth trunks and brown coconuts high in the branches.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Sindbad and the townsfolk walk into the valley with bags of pebbles. High in the smooth trees hang brown coconuts, and apes rest below.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**455-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Coconuts from the Apes." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Townsfolk nut-gatherers in rainbow-striped robes, a pink headscarf and yellow dress, and a red turban with a cream vest. Friendly brown monkeys with tan faces and long curly tails, sitting in the trees.
PLACE: A wide green valley full of tall trees with smooth trunks and brown coconuts high in the branches.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The townsfolk lightly toss pebbles up into the branches, and the excited apes pluck coconuts and throw them down, as if playing a game.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**455-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Coconuts from the Apes." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a man with a black beard, a blue turban, a tan vest over a green shirt, blue trousers, and a red sash. Friendly brown monkeys with tan faces and long curly tails, sitting in the trees.
PLACE: A wide green valley full of tall trees with smooth trunks and brown coconuts high in the branches.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sindbad tosses pebbles up at a great tree full of apes, and coconuts rain down around him so that he hops aside, laughing. One ape hangs by one arm and throws with the other.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**455-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Coconuts from the Apes." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a man with a black beard, a blue turban, a tan vest over a green shirt, blue trousers, and a red sash. Friendly brown monkeys with tan faces and long curly tails, sitting in the trees. Townsfolk nut-gatherers in rainbow-striped robes, a pink headscarf and yellow dress, and a red turban with a cream vest.
PLACE: A wide green valley full of tall trees with smooth trunks and brown coconuts high in the branches.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: An old ape leans over a branch and drops a coconut neatly into Sindbad's arms. Sindbad bows, the ape bows back, and the townsfolk laugh so hard they sit down.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**455-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Coconuts from the Apes." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a man with a black beard, a blue turban, a tan vest over a green shirt, blue trousers, and a red sash. Townsfolk nut-gatherers in rainbow-striped robes, a pink headscarf and yellow dress, and a red turban with a cream vest.
PLACE: The market of the City of Apes, with stalls of fruit and nuts.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Sindbad sells coconuts at his market stall, and children cheer beside his pile of nuts.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**455-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Coconuts from the Apes." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Sindbad the Seaman: a man with a black beard, a blue turban, a tan vest over a green shirt, blue trousers, and a red sash.
PLACE: The deck of a sailing ship leaving the City of Apes, with stacked coconuts.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: As the ship leaves the City of Apes, Sindbad looks back at the green valley, with his coconuts stacked on the deck and one keepsake coconut beside him.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 462 · The Bottle by the City of Brass (6+, 8 slides)

Title card: `docs/tiles/462.jpg` · Spec: `batch/slides-v3/specs/462.json`

**Characters**

- `caliph`: The Caliph Abd al-Malik: a neat dark beard, a white turban with a jewel, and a purple robe with gold trim.
- `talib`: Talib bin Sahl: a young seeker of tales with a short beard, a blue turban, and a blue robe.
- `fisherman`: The fisherman: an old man with grey hair and a grey beard, a brown coat over a cream robe, and sandals.
- `king`: The king of the mountain shore: a dark beard, a purple turban, a green robe over blue, and a purple sash.
- `jinni`: The jinni: a friendly, gentle blue smoke jinni with big round eyes, a kind smile, open hands, and a curling smoky tail. Not scary.
- `sailors`: Sailors in bright robes and turbans.
- `children`: Children of the shore in simple tunics, carrying baskets.
- `grandfather`: Talib's grandfather: a grey beard, a tan turban, and a tan robe.

**Places**

- `court`: The Caliph's court in Damascus at evening: arches, lamps, carpets, and cushions.
- `beach`: A sunny fishing beach below a great mountain, with rocks, nets, boats, and the blue sea.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 1 | Old wonders and copper bottles. | In the Caliph's court at evening, Talib bows and asks to tell a story from his grandfather, while the Caliph listens with interest. | court | caliph, talib | Medium-wide shot. |
| 2 | 7 | A bottle of copper came up in the net. | The fisherman draws in his net and holds up a copper bottle, stopped with lead and sealed with a ring, surprised at how heavy it is. | beach | fisherman | Medium shot. |
| 3 | 11 | A smoke came out, blue and twisting. | Blue smoke twists up out of the opened copper bottle on the flat rock. The sailors step back and the children hide behind their baskets. | beach | fisherman, king, grandfather, sailors, children | Medium-wide shot. |
| 4 | 13 | I repent! Pardon, O Prophet of God! | The smoke gathers into a tall, gentle blue jinni with open hands and a bowed head, looking around at the staring fisherman, king, and sailors. | beach | jinni, fisherman, king, sailors | Medium-wide shot. |
| 5 | 15 | You came out of my net. | The practical fisherman holds up the empty copper bottle and tells the jinni, I only wanted fish. The jinni smiles kindly. | beach | fisherman, jinni | Medium shot. |
| 6 | 20 | Mend my net. | The jinni touches the torn fishing net, and the cords draw together and mend. The children come out from behind their baskets to watch. | beach | jinni, fisherman, children | Medium shot. |
| 7 | 21 | Ordinary copper again. | Talib's grandfather picks up the empty copper bottle, light in the hand now, with its broken seal, while the sailors talk all at once. | beach | grandfather, sailors | Medium shot. |
| 8 | 26 | The evening came down kindly on the shore. | Evening on the shore: the fisherman coils his rope beside the mended nets, and the children go back to their play as the sun goes down. | beach | fisherman, children | Wide shot. |

<details><summary>Full image prompts</summary>

**462-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "The Bottle by the City of Brass." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Caliph Abd al-Malik: a neat dark beard, a white turban with a jewel, and a purple robe with gold trim. Talib bin Sahl: a young seeker of tales with a short beard, a blue turban, and a blue robe.
PLACE: The Caliph's court in Damascus at evening: arches, lamps, carpets, and cushions.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: In the Caliph's court at evening, Talib bows and asks to tell a story from his grandfather, while the Caliph listens with interest.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**462-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "The Bottle by the City of Brass." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The fisherman: an old man with grey hair and a grey beard, a brown coat over a cream robe, and sandals.
PLACE: A sunny fishing beach below a great mountain, with rocks, nets, boats, and the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The fisherman draws in his net and holds up a copper bottle, stopped with lead and sealed with a ring, surprised at how heavy it is.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**462-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "The Bottle by the City of Brass." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The fisherman: an old man with grey hair and a grey beard, a brown coat over a cream robe, and sandals. The king of the mountain shore: a dark beard, a purple turban, a green robe over blue, and a purple sash. Talib's grandfather: a grey beard, a tan turban, and a tan robe. Sailors in bright robes and turbans. Children of the shore in simple tunics, carrying baskets.
PLACE: A sunny fishing beach below a great mountain, with rocks, nets, boats, and the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Blue smoke twists up out of the opened copper bottle on the flat rock. The sailors step back and the children hide behind their baskets.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**462-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "The Bottle by the City of Brass." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The jinni: a friendly, gentle blue smoke jinni with big round eyes, a kind smile, open hands, and a curling smoky tail. Not scary. The fisherman: an old man with grey hair and a grey beard, a brown coat over a cream robe, and sandals. The king of the mountain shore: a dark beard, a purple turban, a green robe over blue, and a purple sash. Sailors in bright robes and turbans.
PLACE: A sunny fishing beach below a great mountain, with rocks, nets, boats, and the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The smoke gathers into a tall, gentle blue jinni with open hands and a bowed head, looking around at the staring fisherman, king, and sailors.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**462-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "The Bottle by the City of Brass." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The fisherman: an old man with grey hair and a grey beard, a brown coat over a cream robe, and sandals. The jinni: a friendly, gentle blue smoke jinni with big round eyes, a kind smile, open hands, and a curling smoky tail. Not scary.
PLACE: A sunny fishing beach below a great mountain, with rocks, nets, boats, and the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The practical fisherman holds up the empty copper bottle and tells the jinni, I only wanted fish. The jinni smiles kindly.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**462-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "The Bottle by the City of Brass." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The jinni: a friendly, gentle blue smoke jinni with big round eyes, a kind smile, open hands, and a curling smoky tail. Not scary. The fisherman: an old man with grey hair and a grey beard, a brown coat over a cream robe, and sandals. Children of the shore in simple tunics, carrying baskets.
PLACE: A sunny fishing beach below a great mountain, with rocks, nets, boats, and the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The jinni touches the torn fishing net, and the cords draw together and mend. The children come out from behind their baskets to watch.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**462-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "The Bottle by the City of Brass." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Talib's grandfather: a grey beard, a tan turban, and a tan robe. Sailors in bright robes and turbans.
PLACE: A sunny fishing beach below a great mountain, with rocks, nets, boats, and the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Talib's grandfather picks up the empty copper bottle, light in the hand now, with its broken seal, while the sailors talk all at once.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**462-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "The Bottle by the City of Brass." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The fisherman: an old man with grey hair and a grey beard, a brown coat over a cream robe, and sandals. Children of the shore in simple tunics, carrying baskets.
PLACE: A sunny fishing beach below a great mountain, with rocks, nets, boats, and the blue sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Evening on the shore: the fisherman coils his rope beside the mended nets, and the children go back to their play as the sun goes down.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 464 · The Brass Horseman Points the Way (6+, 8 slides)

Title card: `docs/tiles/464.jpg` · Spec: `batch/slides-v3/specs/464.json`

**Characters**

- `musa`: The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves.
- `talib`: Talib bin Sahl: a yellow face, a small cream turban, a grey tunic, and brown boots.
- `abd`: The Shaykh Abd al-Samad: an old guide with a white beard, a cream turban, and a brown robe, carrying a staff.
- `horseman`: The brass horseman: a life-sized shining brass statue of a rider in a brass helmet and armour on a brass horse, holding a lance with a broad bright head, standing on a stone pedestal.
- `soldiers`: Travellers and soldiers in silver helmets and chain mail, riding brown horses.
- `boy`: A boy of the company in a grey tunic and a small turban.

**Places**

- `desert`: Dry desert country with pale sand, low hills, and camels.
- `castle`: A high castle of black stone, empty and silent, with a shining door, on the desert plain.
- `hill`: A high hill in green and sandy country, with a stone pedestal on top.
- `track`: A beaten track running between the hills, with old marker stones and a dry well.
- `camp`: The company's camp at night under clear stars, with tents, camels, and a small fire.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 1 | Seeking the wonders of old roads. | The company sets out across the dry country with camels and horses: Musa in front, Talib carrying letters, and old Abd al-Samad with his staff. | desert | musa, talib, abd, soldiers | Wide shot. |
| 2 | 4 | A high castle of black stone. | The travellers see a high castle of black stone with a shining door, empty and silent. Abd al-Samad points to it with his staff. | castle | musa, abd, talib | Wide shot. |
| 3 | 6 | On the hill stood a horseman of brass. | On the high hill stands the shining brass horseman, lance in hand, while the company looks up from below, shading their eyes. | hill | horseman, musa, talib, abd, soldiers | Wide shot. |
| 4 | 10 | Rub the hand of this rider. | Abd al-Samad reads aloud the letters cut on the lance, while Musa and Talib look at the brass rider's open hand. | hill | abd, musa, talib, horseman | Medium shot. |
| 5 | 15 | At once the horseman turned. | Musa rubs the rider's brass hand, and the horseman begins to turn smoothly on his pedestal, with a swirl of dust around the horse's feet. | hill | musa, horseman | Medium-wide shot. |
| 6 | 16 | The lance pointed down a long slope. | The brass horseman has stopped, facing a new direction, his lance pointing down a long slope towards a track none of them had noticed. The company below cries out in surprise. | hill | horseman, soldiers, musa | Wide shot. |
| 7 | 20 | We are on a made road. | The company follows the beaten track between the hills. A boy runs ahead and calls back, and the men rest at the first well while the brass still shines on the hill behind. | track | musa, abd, boy, soldiers | Wide shot. |
| 8 | 26 | Pointing the way, even in the dark. | Night camp under clear stars: Abd al-Samad names the stars for the younger men, and Musa looks back towards the far hill where the brass horseman keeps pointing the way. | camp | musa, abd | Wide shot. |

<details><summary>Full image prompts</summary>

**464-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "The Brass Horseman Points the Way." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves. Talib bin Sahl: a yellow face, a small cream turban, a grey tunic, and brown boots. The Shaykh Abd al-Samad: an old guide with a white beard, a cream turban, and a brown robe, carrying a staff. Travellers and soldiers in silver helmets and chain mail, riding brown horses.
PLACE: Dry desert country with pale sand, low hills, and camels.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The company sets out across the dry country with camels and horses: Musa in front, Talib carrying letters, and old Abd al-Samad with his staff.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**464-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "The Brass Horseman Points the Way." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves. The Shaykh Abd al-Samad: an old guide with a white beard, a cream turban, and a brown robe, carrying a staff. Talib bin Sahl: a yellow face, a small cream turban, a grey tunic, and brown boots.
PLACE: A high castle of black stone, empty and silent, with a shining door, on the desert plain.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The travellers see a high castle of black stone with a shining door, empty and silent. Abd al-Samad points to it with his staff.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**464-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "The Brass Horseman Points the Way." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The brass horseman: a life-sized shining brass statue of a rider in a brass helmet and armour on a brass horse, holding a lance with a broad bright head, standing on a stone pedestal. The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves. Talib bin Sahl: a yellow face, a small cream turban, a grey tunic, and brown boots. The Shaykh Abd al-Samad: an old guide with a white beard, a cream turban, and a brown robe, carrying a staff. Travellers and soldiers in silver helmets and chain mail, riding brown horses.
PLACE: A high hill in green and sandy country, with a stone pedestal on top.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: On the high hill stands the shining brass horseman, lance in hand, while the company looks up from below, shading their eyes.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**464-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "The Brass Horseman Points the Way." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Shaykh Abd al-Samad: an old guide with a white beard, a cream turban, and a brown robe, carrying a staff. The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves. Talib bin Sahl: a yellow face, a small cream turban, a grey tunic, and brown boots. The brass horseman: a life-sized shining brass statue of a rider in a brass helmet and armour on a brass horse, holding a lance with a broad bright head, standing on a stone pedestal.
PLACE: A high hill in green and sandy country, with a stone pedestal on top.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abd al-Samad reads aloud the letters cut on the lance, while Musa and Talib look at the brass rider's open hand.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**464-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "The Brass Horseman Points the Way." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves. The brass horseman: a life-sized shining brass statue of a rider in a brass helmet and armour on a brass horse, holding a lance with a broad bright head, standing on a stone pedestal.
PLACE: A high hill in green and sandy country, with a stone pedestal on top.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Musa rubs the rider's brass hand, and the horseman begins to turn smoothly on his pedestal, with a swirl of dust around the horse's feet.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**464-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "The Brass Horseman Points the Way." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The brass horseman: a life-sized shining brass statue of a rider in a brass helmet and armour on a brass horse, holding a lance with a broad bright head, standing on a stone pedestal. Travellers and soldiers in silver helmets and chain mail, riding brown horses. The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves.
PLACE: A high hill in green and sandy country, with a stone pedestal on top.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The brass horseman has stopped, facing a new direction, his lance pointing down a long slope towards a track none of them had noticed. The company below cries out in surprise.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**464-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "The Brass Horseman Points the Way." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves. The Shaykh Abd al-Samad: an old guide with a white beard, a cream turban, and a brown robe, carrying a staff. A boy of the company in a grey tunic and a small turban. Travellers and soldiers in silver helmets and chain mail, riding brown horses.
PLACE: A beaten track running between the hills, with old marker stones and a dry well.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The company follows the beaten track between the hills. A boy runs ahead and calls back, and the men rest at the first well while the brass still shines on the hill behind.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**464-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "The Brass Horseman Points the Way." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa bin Nusayr: a yellow face, a cream turban with a red top, a long red robe with gold trim, and yellow gloves. The Shaykh Abd al-Samad: an old guide with a white beard, a cream turban, and a brown robe, carrying a staff.
PLACE: The company's camp at night under clear stars, with tents, camels, and a small fire.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Night camp under clear stars: Abd al-Samad names the stars for the younger men, and Musa looks back towards the far hill where the brass horseman keeps pointing the way.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

## Group 7 (8 stories, 64 slides)

### 466 · The City with No Gate (6+, 8 slides)

Title card: `docs/tiles/466.jpg` · Spec: `batch/slides-v3/specs/466.json`

**Characters**

- `musa`: The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim.
- `abd`: The Shaykh Abd al-Samad: an old guide with a white beard, a white turban, and an orange-brown robe, carrying a staff and a book.
- `talib`: Talib bin Sahl: a yellow face, a blue turban, a red robe, and a blue sash.
- `rider`: The rider sent to circle the city: a blue turban, a blue robe, and a brown horse.
- `soldiers`: Soldiers in silver helmets and chain mail, riding brown and black horses.

**Places**

- `desert`: Dry desert country with pale sand and low hills under a wide sky.
- `horizon`: The desert plain with a great darkness on the horizon and two bright points of light shining in it.
- `walls`: The foot of the City of Brass: high, smooth, dark stone walls with no gate, and two tall shining brass towers rising above them, with golden domes behind.
- `hill`: A high hill overlooking the City of Brass.
- `camp`: The travellers' camp a little way from the dark wall at night, with a small cooking fire, kneeling camels, and tents.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 1 | A long road through dry country. | The travelling company crosses the quiet desert: Abd al-Samad walks ahead with his staff, Musa and Talib ride beside him, and the camels follow in a patient line. | desert | musa, abd, talib, soldiers | Wide shot. |
| 2 | 2 | What is that blackness, and what are those two lights? | One afternoon the travellers see a great darkness on the horizon with two bright points like twin fires. Musa points and asks what it is. | horizon | musa, abd, talib | Wide shot. |
| 3 | 5 | They found none of those things. | The company walks along the high, smooth dark wall, looking for a gate. A young soldier runs his hand along the stone, and an older man taps it with his staff. The brass towers shine above. | walls | musa, soldiers, talib | Wide shot. |
| 4 | 7 | I see no gate. | Musa turns a corner of the seamless wall and spreads his hands: I see no gate. Abd al-Samad opens his book beside him. | walls | musa, abd | Medium shot. |
| 5 | 12 | The wall is one piece all the way round. | At evening the dusty rider returns and reports that the wall is one piece all the way round, with no gate, no gap, and no stair. The company listens in the shade of the wall. | walls | rider, musa, abd, talib | Medium-wide shot. |
| 6 | 14 | The City of Brass lay below them like a map made of light. | From the top of the high hill, Musa, Talib, and Abd al-Samad look down into the City of Brass, laid out like a map of light: streets, gardens, streams, and domes, all beautiful and empty. | hill | musa, talib, abd | High angle looking down. |
| 7 | 18 | Ordinary talk made the wonder easier to hold. | At dusk the company makes camp a little way from the wall and eats slowly by a small cooking fire, speaking softly, while the sky turns violet. | camp | musa, abd, talib, soldiers | Wide shot. |
| 8 | 22 | The twin towers kept their faint shine. | Night: Musa looks once more along the seamless dark wall, where the twin brass towers keep a faint shine under the first stars. | camp | musa | Wide shot. |

<details><summary>Full image prompts</summary>

**466-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "The City with No Gate." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim. The Shaykh Abd al-Samad: an old guide with a white beard, a white turban, and an orange-brown robe, carrying a staff and a book. Talib bin Sahl: a yellow face, a blue turban, a red robe, and a blue sash. Soldiers in silver helmets and chain mail, riding brown and black horses.
PLACE: Dry desert country with pale sand and low hills under a wide sky.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The travelling company crosses the quiet desert: Abd al-Samad walks ahead with his staff, Musa and Talib ride beside him, and the camels follow in a patient line.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**466-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "The City with No Gate." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim. The Shaykh Abd al-Samad: an old guide with a white beard, a white turban, and an orange-brown robe, carrying a staff and a book. Talib bin Sahl: a yellow face, a blue turban, a red robe, and a blue sash.
PLACE: The desert plain with a great darkness on the horizon and two bright points of light shining in it.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: One afternoon the travellers see a great darkness on the horizon with two bright points like twin fires. Musa points and asks what it is.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**466-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "The City with No Gate." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim. Soldiers in silver helmets and chain mail, riding brown and black horses. Talib bin Sahl: a yellow face, a blue turban, a red robe, and a blue sash.
PLACE: The foot of the City of Brass: high, smooth, dark stone walls with no gate, and two tall shining brass towers rising above them, with golden domes behind.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The company walks along the high, smooth dark wall, looking for a gate. A young soldier runs his hand along the stone, and an older man taps it with his staff. The brass towers shine above.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**466-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "The City with No Gate." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim. The Shaykh Abd al-Samad: an old guide with a white beard, a white turban, and an orange-brown robe, carrying a staff and a book.
PLACE: The foot of the City of Brass: high, smooth, dark stone walls with no gate, and two tall shining brass towers rising above them, with golden domes behind.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Musa turns a corner of the seamless wall and spreads his hands: I see no gate. Abd al-Samad opens his book beside him.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**466-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "The City with No Gate." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The rider sent to circle the city: a blue turban, a blue robe, and a brown horse. The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim. The Shaykh Abd al-Samad: an old guide with a white beard, a white turban, and an orange-brown robe, carrying a staff and a book. Talib bin Sahl: a yellow face, a blue turban, a red robe, and a blue sash.
PLACE: The foot of the City of Brass: high, smooth, dark stone walls with no gate, and two tall shining brass towers rising above them, with golden domes behind.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: At evening the dusty rider returns and reports that the wall is one piece all the way round, with no gate, no gap, and no stair. The company listens in the shade of the wall.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**466-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "The City with No Gate." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim. Talib bin Sahl: a yellow face, a blue turban, a red robe, and a blue sash. The Shaykh Abd al-Samad: an old guide with a white beard, a white turban, and an orange-brown robe, carrying a staff and a book.
PLACE: A high hill overlooking the City of Brass.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: High angle looking down.
MOMENT: From the top of the high hill, Musa, Talib, and Abd al-Samad look down into the City of Brass, laid out like a map of light: streets, gardens, streams, and domes, all beautiful and empty.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**466-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "The City with No Gate." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim. The Shaykh Abd al-Samad: an old guide with a white beard, a white turban, and an orange-brown robe, carrying a staff and a book. Talib bin Sahl: a yellow face, a blue turban, a red robe, and a blue sash. Soldiers in silver helmets and chain mail, riding brown and black horses.
PLACE: The travellers' camp a little way from the dark wall at night, with a small cooking fire, kneeling camels, and tents.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: At dusk the company makes camp a little way from the wall and eats slowly by a small cooking fire, speaking softly, while the sky turns violet.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**466-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "The City with No Gate." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Emir Musa: a yellow face, an orange turban, and a blue robe with gold trim.
PLACE: The travellers' camp a little way from the dark wall at night, with a small cooking fire, kneeling camels, and tents.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Night: Musa looks once more along the seamless dark wall, where the twin brass towers keep a faint shine under the first stars.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 486 · Carried Off by an Eagle (6+, 8 slides)

Title card: `docs/tiles/486.jpg` · Spec: `batch/slides-v3/specs/486.json`

**Characters**

- `youth`: The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread.
- `oldman`: The kind old man: a white beard, a neat white turban, and a dark robe.
- `oldmen`: Old men in dark robes, gentle and sad.
- `eagle`: The great eagle: a huge golden-brown eagle with wide spread wings, a yellow beak, and big yellow talons.

**Places**

- `wall`: A street beside a city wall, with a shady spot where workers wait to be hired.
- `house`: The tall, quiet house of the old men: fountains, gardens, and rooms of coloured marble.
- `door`: A far corner of the house with a small locked door covered in quiet dust.
- `shore`: The shore of a wide, shining sea with clean sand and rocks.
- `sky`: High in the sky over the blue sea, with islands like green plates and clouds close enough to touch.
- `island`: A quiet island in the middle of the sea, with trees, shade, a spring, and a sandy beach.
- `hill`: A low hill on the island, looking out over the sea in every direction.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | I see good breeding in you. | The kind old man stops and greets the young man sitting under the wall, offering him work serving eleven old men. | wall | youth, oldman | Medium shot. |
| 2 | 3 | He served them faithfully. | The young man serves the gentle old men in their quiet house, bringing water and setting out meals among the fountains and coloured marble. | house | youth, oldmen | Medium-wide shot. |
| 3 | 8 | A wide sea he had never seen. | The young man steps out of a narrow passage onto the shore of a wide sea he has never seen, looking around in amazement. | shore | youth | Medium-wide shot. |
| 4 | 10 | It caught him up carefully. | The great eagle comes down and lifts the young man carefully in its talons, rising between heaven and earth as the shore falls away. *(The eagle carries the young man carefully in its talons.)* | shore | eagle, youth | Wide shot. |
| 5 | 12 | The sea for a floor and the sky for a roof. | The eagle flies steady and sure over the blue water, with islands below like green plates, while the young man keeps his arms close and his cloak flaps in the wind. *(The eagle carries the young man carefully in its talons.)* | sky | eagle, youth | Wide shot. |
| 6 | 13 | It set him down gently on the sand. | The eagle sets the young man down gently on the island sand and folds its great wings for a moment, as if to make sure he is steady. | island | eagle, youth | Medium-wide shot. |
| 7 | 15 | The sky turned gold, then rose. | Evening on the island: the young man sits by his simple shelter of branches and watches the sun go down into the sea, the sky turning gold, then rose. | island | youth | Medium-wide shot. |
| 8 | 18 | A speck that might be a ship. | In the morning the young man stands on the low hill and sees, far off, a speck that might be a ship. His heart lifts. | hill | youth | Wide shot. |

<details><summary>Full image prompts</summary>

**486-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Carried Off by an Eagle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread. The kind old man: a white beard, a neat white turban, and a dark robe.
PLACE: A street beside a city wall, with a shady spot where workers wait to be hired.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The kind old man stops and greets the young man sitting under the wall, offering him work serving eleven old men.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**486-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Carried Off by an Eagle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread. Old men in dark robes, gentle and sad.
PLACE: The tall, quiet house of the old men: fountains, gardens, and rooms of coloured marble.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The young man serves the gentle old men in their quiet house, bringing water and setting out meals among the fountains and coloured marble.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**486-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Carried Off by an Eagle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread.
PLACE: The shore of a wide, shining sea with clean sand and rocks.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The young man steps out of a narrow passage onto the shore of a wide sea he has never seen, looking around in amazement.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**486-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Carried Off by an Eagle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The great eagle: a huge golden-brown eagle with wide spread wings, a yellow beak, and big yellow talons. The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread. The eagle carries the young man carefully in its talons.
PLACE: The shore of a wide, shining sea with clean sand and rocks.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The great eagle comes down and lifts the young man carefully in its talons, rising between heaven and earth as the shore falls away.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**486-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Carried Off by an Eagle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The great eagle: a huge golden-brown eagle with wide spread wings, a yellow beak, and big yellow talons. The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread. The eagle carries the young man carefully in its talons.
PLACE: High in the sky over the blue sea, with islands like green plates and clouds close enough to touch.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The eagle flies steady and sure over the blue water, with islands below like green plates, while the young man keeps his arms close and his cloak flaps in the wind.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**486-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Carried Off by an Eagle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The great eagle: a huge golden-brown eagle with wide spread wings, a yellow beak, and big yellow talons. The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread.
PLACE: A quiet island in the middle of the sea, with trees, shade, a spring, and a sandy beach.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The eagle sets the young man down gently on the island sand and folds its great wings for a moment, as if to make sure he is steady.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**486-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Carried Off by an Eagle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread.
PLACE: A quiet island in the middle of the sea, with trees, shade, a spring, and a sandy beach.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Evening on the island: the young man sits by his simple shelter of branches and watches the sun go down into the sea, the sky turning gold, then rose.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**486-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Carried Off by an Eagle." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The young man: a young man with brown hair and a small moustache, a bright blue robe with gold trim over a yellow tunic, a brown belt, and brown boots. He carries a small loaf of bread.
PLACE: A low hill on the island, looking out over the sea in every direction.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: In the morning the young man stands on the low hill and sees, far off, a speck that might be a ship. His heart lifts.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 491 · Five Suitors in a Cupboard (6+, 8 slides)

Title card: `docs/tiles/491.jpg` · Spec: `batch/slides-v3/specs/491.json`

**Characters**

- `lady`: The clever lady: long brown hair with no headscarf, a long blue dress, and a calm, clever smile.
- `kazi`: The Kazi, the judge: a short beard and a tall judge's hat. In the borrowed gown: a plain yellow gown and a kerchief.
- `police`: The Chief of Police: a black beard and a dark uniform. In the borrowed gown: a plain red gown and a patched cap.
- `wazir`: The Wazir: a grey beard and fine robes. In the borrowed gown: a plain blue gown and a tall red bonnet.
- `king`: The King: a gold crown and royal robes. In the borrowed gown: a patched brown gown.
- `carpenter`: The carpenter: a brown beard, a work apron, and a dusty cap, carrying tools.
- `friend`: The young merchant friend: a young man in a simple tunic.
- `cupboard`: The cupboard: a tall toy-block cupboard of red, blue, and yellow blocks, with five compartments one above the other, each with its own door and lock.

**Places**

- `office`: The office of the Chief of Police, with a desk, cushions, and guards.
- `carpenter_shop`: A carpenter's workshop with wood shavings, planks, and tools.
- `sitting`: The lady's sitting-room: cushions, a low table set with tea, fruit, and cakes, and the tall cupboard against the wall.
- `street`: A quiet city street at evening, with a doorstep.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 3 | Come to my house later. | The lady asks the Chief of Police to look into her friend's case. He smiles in a way she does not like, and she shakes her head politely. | office | lady, police | Medium shot. |
| 2 | 8 | Five compartments, one above the other. | The lady asks the carpenter to make her a tall cupboard with five compartments, one above the other, each with its own door and lock. | carpenter_shop | lady, carpenter | Medium shot. |
| 3 | 13 | A man dressed for a picnic. | The Kazi, wishing to seem agreeable, has put on the yellow gown and looks more like a man dressed for a picnic. The lady smiles and offers tea, and someone knocks at the door. *(The Kazi wears a plain yellow gown and a kerchief.)* | sitting | kazi, lady, cupboard | Medium shot. |
| 4 | 16 | Into the lowest compartment. | The embarrassed Kazi in the yellow gown steps into the lowest compartment of the tall cupboard, and the lady reaches for the lock. *(The Kazi wears a plain yellow gown.)* | sitting | kazi, lady, cupboard | Medium shot. |
| 5 | 21 | Like a gardener at a palace picnic. | The King, amused and curious, has put on the patched gown and looks like a gardener at a palace picnic. The lady bows politely. *(The King wears a patched brown gown.)* | sitting | king, lady, cupboard | Medium shot. |
| 6 | 28 | Please step in and see. | The carpenter climbs into the top compartment to prove it is wide enough, while the lady holds the door, ready to lock it. | sitting | carpenter, lady, cupboard | Medium shot. |
| 7 | 29 | Five visitors were waiting in a cupboard. | The lady brings the young merchant home and tells him the comic truth, pointing at the tall closed cupboard where five visitors are waiting. | sitting | lady, friend, cupboard | Medium-wide shot. |
| 8 | 33 | A cat from next door sat on the step. | Evening: the tall cupboard stands closed in the quiet sitting-room, the afternoon tea untouched on the table, and a cat from next door sits on the step washing its face. | street | cupboard | Medium-wide shot. |

<details><summary>Full image prompts</summary>

**491-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Five Suitors in a Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The clever lady: long brown hair with no headscarf, a long blue dress, and a calm, clever smile. The Chief of Police: a black beard and a dark uniform. In the borrowed gown: a plain red gown and a patched cap.
PLACE: The office of the Chief of Police, with a desk, cushions, and guards.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The lady asks the Chief of Police to look into her friend's case. He smiles in a way she does not like, and she shakes her head politely.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**491-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Five Suitors in a Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The clever lady: long brown hair with no headscarf, a long blue dress, and a calm, clever smile. The carpenter: a brown beard, a work apron, and a dusty cap, carrying tools.
PLACE: A carpenter's workshop with wood shavings, planks, and tools.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The lady asks the carpenter to make her a tall cupboard with five compartments, one above the other, each with its own door and lock.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**491-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Five Suitors in a Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Kazi, the judge: a short beard and a tall judge's hat. In the borrowed gown: a plain yellow gown and a kerchief. The clever lady: long brown hair with no headscarf, a long blue dress, and a calm, clever smile. The cupboard: a tall toy-block cupboard of red, blue, and yellow blocks, with five compartments one above the other, each with its own door and lock. The Kazi wears a plain yellow gown and a kerchief.
PLACE: The lady's sitting-room: cushions, a low table set with tea, fruit, and cakes, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The Kazi, wishing to seem agreeable, has put on the yellow gown and looks more like a man dressed for a picnic. The lady smiles and offers tea, and someone knocks at the door.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**491-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Five Suitors in a Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Kazi, the judge: a short beard and a tall judge's hat. In the borrowed gown: a plain yellow gown and a kerchief. The clever lady: long brown hair with no headscarf, a long blue dress, and a calm, clever smile. The cupboard: a tall toy-block cupboard of red, blue, and yellow blocks, with five compartments one above the other, each with its own door and lock. The Kazi wears a plain yellow gown.
PLACE: The lady's sitting-room: cushions, a low table set with tea, fruit, and cakes, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The embarrassed Kazi in the yellow gown steps into the lowest compartment of the tall cupboard, and the lady reaches for the lock.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**491-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Five Suitors in a Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The King: a gold crown and royal robes. In the borrowed gown: a patched brown gown. The clever lady: long brown hair with no headscarf, a long blue dress, and a calm, clever smile. The cupboard: a tall toy-block cupboard of red, blue, and yellow blocks, with five compartments one above the other, each with its own door and lock. The King wears a patched brown gown.
PLACE: The lady's sitting-room: cushions, a low table set with tea, fruit, and cakes, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The King, amused and curious, has put on the patched gown and looks like a gardener at a palace picnic. The lady bows politely.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**491-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Five Suitors in a Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The carpenter: a brown beard, a work apron, and a dusty cap, carrying tools. The clever lady: long brown hair with no headscarf, a long blue dress, and a calm, clever smile. The cupboard: a tall toy-block cupboard of red, blue, and yellow blocks, with five compartments one above the other, each with its own door and lock.
PLACE: The lady's sitting-room: cushions, a low table set with tea, fruit, and cakes, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The carpenter climbs into the top compartment to prove it is wide enough, while the lady holds the door, ready to lock it.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**491-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Five Suitors in a Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The clever lady: long brown hair with no headscarf, a long blue dress, and a calm, clever smile. The young merchant friend: a young man in a simple tunic. The cupboard: a tall toy-block cupboard of red, blue, and yellow blocks, with five compartments one above the other, each with its own door and lock.
PLACE: The lady's sitting-room: cushions, a low table set with tea, fruit, and cakes, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The lady brings the young merchant home and tells him the comic truth, pointing at the tall closed cupboard where five visitors are waiting.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**491-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Five Suitors in a Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The cupboard: a tall toy-block cupboard of red, blue, and yellow blocks, with five compartments one above the other, each with its own door and lock.
PLACE: A quiet city street at evening, with a doorstep.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Evening: the tall cupboard stands closed in the quiet sitting-room, the afternoon tea untouched on the table, and a cat from next door sits on the step washing its face.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 492 · Out of the Cupboard (6+, 8 slides)

Title card: `docs/tiles/492.jpg` · Spec: `batch/slides-v3/specs/492.json`

**Characters**

- `kazi`: The Kazi: a black beard, a yellow gown with green and orange stripes, and a kerchief.
- `police`: The Chief of Police: a brown beard and a blue gown with yellow dots.
- `wazir`: The Wazir: a black beard and a red-and-yellow checkered gown.
- `king`: The King: brown hair, a moustache, and a patched gown of blue, pink, and yellow squares.
- `carpenter`: The carpenter who built the cupboard: a brown beard and dusty work clothes.
- `locksmith`: The spare carpenter from the next street: a grey beard and a work apron, carrying tools.
- `neighbours`: Neighbours: women in purple, yellow, and blue headscarves and red, blue, and orange robes, and men in brown and orange robes.
- `children`: Children peeping from the doorway.
- `cupboard`: The cupboard: a tall wooden cupboard with five compartments one above the other, each with its own door.

**Places**

- `sitting`: The lady's sitting-room in a stone house: an open doorway with morning light, rugs on the floor, cushions, and the tall cupboard against the wall.
- `street`: The city street outside the house in the morning.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 5 | A fine cupboard of fish. | The tall cupboard stands shut in the silent sitting-room, and from inside come muffled voices as the five men discover the company they keep. | sitting | cupboard | Medium shot. |
| 2 | 10 | Today the house is quiet. | In the morning the neighbours gather outside the quiet house, noticing that no one comes to the door and no smoke rises from the kitchen. | street | neighbours | Medium-wide shot. |
| 3 | 13 | We are people, not jinn. | The neighbours stand in the sitting-room beside the tall cupboard and jump in surprise as a muffled voice calls from inside: We are people, not jinn! | sitting | neighbours, cupboard | Medium shot. |
| 4 | 16 | Out stepped the Kazi in a yellow gown. | The spare carpenter opens the doors one by one, and out step the Kazi, the Chief of Police, the Wazir, the King, and the dusty carpenter, blinking at the light. | sitting | locksmith, kazi, police, wazir, king, carpenter, neighbours, cupboard | Medium-wide shot. |
| 5 | 17 | The borrowed clothes told the whole comic story. | The five men in their borrowed clothes look at one another and begin to laugh, and the neighbours laugh too, trying to be polite. | sitting | kazi, police, wazir, king, carpenter, neighbours | Medium-wide shot. |
| 6 | 24 | The King broke a cake in half. | Sitting on the lady's cushions, the five men share the cold tea and cakes. The King breaks a cake in half and gives a piece to the carpenter, who bows so low his dusty cap falls off. | sitting | king, carpenter, kazi, police, wazir | Medium shot. |
| 7 | 25 | Like a rainbow that had given up. | Back in their proper clothes, the men leave the borrowed gowns folded neatly in a pile on a chair: yellow, red, blue, patched, and grey. *(The men now wear their own proper clothes.)* | sitting | kazi, police, wazir, king, cupboard | Medium shot. |
| 8 | 28 | Five doors like five surprised mouths. | The tall cupboard stands open, its five doors like five surprised mouths. The neighbours close them gently, and the house is quiet again. | sitting | neighbours, cupboard | Medium-wide shot. |

<details><summary>Full image prompts</summary>

**492-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Out of the Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The cupboard: a tall wooden cupboard with five compartments one above the other, each with its own door.
PLACE: The lady's sitting-room in a stone house: an open doorway with morning light, rugs on the floor, cushions, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The tall cupboard stands shut in the silent sitting-room, and from inside come muffled voices as the five men discover the company they keep.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**492-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Out of the Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Neighbours: women in purple, yellow, and blue headscarves and red, blue, and orange robes, and men in brown and orange robes.
PLACE: The city street outside the house in the morning.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: In the morning the neighbours gather outside the quiet house, noticing that no one comes to the door and no smoke rises from the kitchen.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**492-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Out of the Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Neighbours: women in purple, yellow, and blue headscarves and red, blue, and orange robes, and men in brown and orange robes. The cupboard: a tall wooden cupboard with five compartments one above the other, each with its own door.
PLACE: The lady's sitting-room in a stone house: an open doorway with morning light, rugs on the floor, cushions, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The neighbours stand in the sitting-room beside the tall cupboard and jump in surprise as a muffled voice calls from inside: We are people, not jinn!
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**492-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Out of the Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The spare carpenter from the next street: a grey beard and a work apron, carrying tools. The Kazi: a black beard, a yellow gown with green and orange stripes, and a kerchief. The Chief of Police: a brown beard and a blue gown with yellow dots. The Wazir: a black beard and a red-and-yellow checkered gown. The King: brown hair, a moustache, and a patched gown of blue, pink, and yellow squares. The carpenter who built the cupboard: a brown beard and dusty work clothes. Neighbours: women in purple, yellow, and blue headscarves and red, blue, and orange robes, and men in brown and orange robes. The cupboard: a tall wooden cupboard with five compartments one above the other, each with its own door.
PLACE: The lady's sitting-room in a stone house: an open doorway with morning light, rugs on the floor, cushions, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The spare carpenter opens the doors one by one, and out step the Kazi, the Chief of Police, the Wazir, the King, and the dusty carpenter, blinking at the light.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**492-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Out of the Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Kazi: a black beard, a yellow gown with green and orange stripes, and a kerchief. The Chief of Police: a brown beard and a blue gown with yellow dots. The Wazir: a black beard and a red-and-yellow checkered gown. The King: brown hair, a moustache, and a patched gown of blue, pink, and yellow squares. The carpenter who built the cupboard: a brown beard and dusty work clothes. Neighbours: women in purple, yellow, and blue headscarves and red, blue, and orange robes, and men in brown and orange robes.
PLACE: The lady's sitting-room in a stone house: an open doorway with morning light, rugs on the floor, cushions, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The five men in their borrowed clothes look at one another and begin to laugh, and the neighbours laugh too, trying to be polite.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**492-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Out of the Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The King: brown hair, a moustache, and a patched gown of blue, pink, and yellow squares. The carpenter who built the cupboard: a brown beard and dusty work clothes. The Kazi: a black beard, a yellow gown with green and orange stripes, and a kerchief. The Chief of Police: a brown beard and a blue gown with yellow dots. The Wazir: a black beard and a red-and-yellow checkered gown.
PLACE: The lady's sitting-room in a stone house: an open doorway with morning light, rugs on the floor, cushions, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Sitting on the lady's cushions, the five men share the cold tea and cakes. The King breaks a cake in half and gives a piece to the carpenter, who bows so low his dusty cap falls off.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**492-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Out of the Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Kazi: a black beard, a yellow gown with green and orange stripes, and a kerchief. The Chief of Police: a brown beard and a blue gown with yellow dots. The Wazir: a black beard and a red-and-yellow checkered gown. The King: brown hair, a moustache, and a patched gown of blue, pink, and yellow squares. The cupboard: a tall wooden cupboard with five compartments one above the other, each with its own door. The men now wear their own proper clothes.
PLACE: The lady's sitting-room in a stone house: an open doorway with morning light, rugs on the floor, cushions, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Back in their proper clothes, the men leave the borrowed gowns folded neatly in a pile on a chair: yellow, red, blue, patched, and grey.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**492-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Out of the Cupboard." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Neighbours: women in purple, yellow, and blue headscarves and red, blue, and orange robes, and men in brown and orange robes. The cupboard: a tall wooden cupboard with five compartments one above the other, each with its own door.
PLACE: The lady's sitting-room in a stone house: an open doorway with morning light, rugs on the floor, cushions, and the tall cupboard against the wall.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The tall cupboard stands open, its five doors like five surprised mouths. The neighbours close them gently, and the house is quiet again.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 506 · Dinner from the Saddle-Bags (6+, 8 slides)

Title card: `docs/tiles/506.jpg` · Spec: `batch/slides-v3/specs/506.json`

**Characters**

- `judar`: Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile.
- `abd`: Abd al-Samad the magician: a purple turban with a pink jewel, a dark blue robe with gold and rainbow trim, and a grey scarf.
- `mule`: The mule: a brown mule with a dark mane, a bridle, and two saddle-bags embroidered with gold thread.
- `mother`: Judar's mother: a grey headscarf and a long dark dress.

**Places**

- `lake`: The bank of Lake Karun in the morning, with shining water and reeds.
- `home`: Judar's quiet little house in Cairo.
- `road`: A dry desert road with red rocks, cacti, and distant hills under a warm sky.
- `shade`: The shade of a thorn tree beside the desert road, with a colourful rug spread on the ground.
- `city`: A city of the west with busy streets and friendly people.
- `room`: A simple guest room at night with a clean mat and a lamp.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | Peace be upon you, O Judar. | Judar stands on the bank with his net over his shoulder as a stranger on a handsome mule rides up and greets him by name. | lake | judar, abd, mule | Medium-wide shot. |
| 2 | 6 | She blessed him. | Judar gives his mother the gold and kisses her hands. She blesses him, sorry to see him leave. | home | judar, mother | Medium shot. |
| 3 | 11 | What would you like to eat? | Abd al-Samad tells hungry Judar to lift the gold-embroidered saddle-bags from the mule and set them on the ground. There is no kitchen and no fire nearby. | road | abd, judar, mule | Medium shot. |
| 4 | 18 | A golden dish, and on the dish two hot browned chickens. | Abd al-Samad draws a golden dish of hot browned chickens out of a saddle-bag, with sparkles in the air, while Judar stares in amazement. | road | abd, judar, mule | Medium shot. |
| 5 | 19 | Like a royal table. | The cloth on the ground is covered with golden dishes of chicken, rice, kabobs, soup, fruit, and cakes, like a royal table. Judar looks from the food to the saddle-bags and back again. | shade | judar, abd, mule | Medium-wide shot. |
| 6 | 24 | They drank, washed, and rested. | After the meal, Abd al-Samad draws a ewer of cool water from the bags. They drink and rest in the shade while the mule crops a little dry grass. | shade | judar, abd, mule | Medium shot. |
| 7 | 27 | This mule is no ordinary mule. | Riding on, Abd al-Samad tells Judar that the mule has carried them a whole month's journey, and Judar looks at the mule with new respect. | road | abd, judar, mule | Medium-wide shot. |
| 8 | 31 | His stomach was full. His heart was quiet. | At night Judar lies on a clean mat, remembering the first meal on the road, his stomach full and his heart quiet. | room | judar | Medium shot. |

<details><summary>Full image prompts</summary>

**506-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Dinner from the Saddle-Bags." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile. Abd al-Samad the magician: a purple turban with a pink jewel, a dark blue robe with gold and rainbow trim, and a grey scarf. The mule: a brown mule with a dark mane, a bridle, and two saddle-bags embroidered with gold thread.
PLACE: The bank of Lake Karun in the morning, with shining water and reeds.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Judar stands on the bank with his net over his shoulder as a stranger on a handsome mule rides up and greets him by name.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**506-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Dinner from the Saddle-Bags." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile. Judar's mother: a grey headscarf and a long dark dress.
PLACE: Judar's quiet little house in Cairo.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Judar gives his mother the gold and kisses her hands. She blesses him, sorry to see him leave.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**506-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Dinner from the Saddle-Bags." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abd al-Samad the magician: a purple turban with a pink jewel, a dark blue robe with gold and rainbow trim, and a grey scarf. Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile. The mule: a brown mule with a dark mane, a bridle, and two saddle-bags embroidered with gold thread.
PLACE: A dry desert road with red rocks, cacti, and distant hills under a warm sky.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abd al-Samad tells hungry Judar to lift the gold-embroidered saddle-bags from the mule and set them on the ground. There is no kitchen and no fire nearby.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**506-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Dinner from the Saddle-Bags." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abd al-Samad the magician: a purple turban with a pink jewel, a dark blue robe with gold and rainbow trim, and a grey scarf. Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile. The mule: a brown mule with a dark mane, a bridle, and two saddle-bags embroidered with gold thread.
PLACE: A dry desert road with red rocks, cacti, and distant hills under a warm sky.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abd al-Samad draws a golden dish of hot browned chickens out of a saddle-bag, with sparkles in the air, while Judar stares in amazement.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**506-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Dinner from the Saddle-Bags." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile. Abd al-Samad the magician: a purple turban with a pink jewel, a dark blue robe with gold and rainbow trim, and a grey scarf. The mule: a brown mule with a dark mane, a bridle, and two saddle-bags embroidered with gold thread.
PLACE: The shade of a thorn tree beside the desert road, with a colourful rug spread on the ground.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The cloth on the ground is covered with golden dishes of chicken, rice, kabobs, soup, fruit, and cakes, like a royal table. Judar looks from the food to the saddle-bags and back again.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**506-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Dinner from the Saddle-Bags." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile. Abd al-Samad the magician: a purple turban with a pink jewel, a dark blue robe with gold and rainbow trim, and a grey scarf. The mule: a brown mule with a dark mane, a bridle, and two saddle-bags embroidered with gold thread.
PLACE: The shade of a thorn tree beside the desert road, with a colourful rug spread on the ground.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: After the meal, Abd al-Samad draws a ewer of cool water from the bags. They drink and rest in the shade while the mule crops a little dry grass.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**506-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Dinner from the Saddle-Bags." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abd al-Samad the magician: a purple turban with a pink jewel, a dark blue robe with gold and rainbow trim, and a grey scarf. Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile. The mule: a brown mule with a dark mane, a bridle, and two saddle-bags embroidered with gold thread.
PLACE: A dry desert road with red rocks, cacti, and distant hills under a warm sky.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Riding on, Abd al-Samad tells Judar that the mule has carried them a whole month's journey, and Judar looks at the mule with new respect.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**506-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Dinner from the Saddle-Bags." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Judar the fisherman: a young man with a brown head-cloth, a long brown robe, and a friendly smile.
PLACE: A simple guest room at night with a clean mat and a lamp.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: At night Judar lies on a clean mat, remembering the first meal on the road, his stomach full and his heart quiet.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 563 · The Queen Who Made an Ape (6+, 8 slides)

Title card: `docs/tiles/563.jpg` · Spec: `batch/slides-v3/specs/563.json`

**Characters**

- `gharib`: King Gharib: a brave young king with spiky brown hair, a small gold crown, and a red-and-gold robe.
- `ape`: Gharib as an ape: a brown monkey with a tan face and belly, big round eyes, big ears, and a long curly tail, still wearing a tiny gold crown.
- `queen`: Queen Jan Shah: long brown hair, a gold crown with a pink jewel, a blue robe with gold trim over a gold dress, holding a golden pitcher.
- `guards`: Warders in silver helmets and armour with blue tunics and red scarves.
- `servant`: A palace servant in a plain robe.

**Places**

- `gate`: The gate of a walled city full of trees and little streams.
- `hall`: The palace hall of Queen Jan Shah: peach arches, patterned rugs, and the queen's high seat.
- `shrine`: A domed shrine beside the palace, with a red carnelian idol wearing pearl collars on a stand, lit by lamps.
- `closet`: A quiet closet with a mat, a bowl of water, and a window with bars of carved wood.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | What is your name? | The warders lead Gharib before Queen Jan Shah on her high seat. She looks at him as if he were a puzzle she meant to solve before supper. | hall | gharib, queen, guards | Medium-wide shot. |
| 2 | 6 | I will not honour a stone. | Gharib shakes his head politely and refuses to honour the stone idol, while the queen frowns. | hall | gharib, queen | Medium shot. |
| 3 | 8 | The shrine was very still. | Shut in the domed shrine at night, Gharib sits on the floor far from the shiny red idol with its pearl collars and says his prayers by lamplight. | shrine | gharib | Medium shot. |
| 4 | 9 | The idol slid, bumped the floor, and cracked. | The old stand has tipped, and the idol lies cracked into several pieces on the floor, with pearls rolled into the corners. Gharib wakes at the noise and sits very still. | shrine | gharib | Medium shot. |
| 5 | 14 | If it was a god, it should have kept its balance. | Queen Jan Shah looks at the cracked carnelian and at Gharib, who stands with empty hands and explains that the stand was weak. | shrine | queen, gharib, guards | Medium shot. |
| 6 | 17 | Tiny lights ran across it, like sparks. | Alone in the palace hall, Queen Jan Shah sprinkles enchanted water from her golden pitcher over Gharib's head and shoulders. Tiny lights sparkle in the drops. | hall | queen, gharib | Medium shot. |
| 7 | 19 | His hands had become the hands of an ape. | Gharib has become a brown ape with a tiny gold crown. He hops once in surprise and nearly sits on his own tail, while the queen folds her arms. | hall | ape, queen, guards | Medium shot. |
| 8 | 28 | The ape slept, dreaming of roads and rivers. | In the quiet closet the ape finishes the last date, drinks from the bowl, and curls up on the mat by the carved window, his tail wrapped around his feet. | closet | ape | Medium shot. |

<details><summary>Full image prompts</summary>

**563-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "The Queen Who Made an Ape." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): King Gharib: a brave young king with spiky brown hair, a small gold crown, and a red-and-gold robe. Queen Jan Shah: long brown hair, a gold crown with a pink jewel, a blue robe with gold trim over a gold dress, holding a golden pitcher. Warders in silver helmets and armour with blue tunics and red scarves.
PLACE: The palace hall of Queen Jan Shah: peach arches, patterned rugs, and the queen's high seat.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The warders lead Gharib before Queen Jan Shah on her high seat. She looks at him as if he were a puzzle she meant to solve before supper.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**563-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "The Queen Who Made an Ape." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): King Gharib: a brave young king with spiky brown hair, a small gold crown, and a red-and-gold robe. Queen Jan Shah: long brown hair, a gold crown with a pink jewel, a blue robe with gold trim over a gold dress, holding a golden pitcher.
PLACE: The palace hall of Queen Jan Shah: peach arches, patterned rugs, and the queen's high seat.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Gharib shakes his head politely and refuses to honour the stone idol, while the queen frowns.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**563-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "The Queen Who Made an Ape." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): King Gharib: a brave young king with spiky brown hair, a small gold crown, and a red-and-gold robe.
PLACE: A domed shrine beside the palace, with a red carnelian idol wearing pearl collars on a stand, lit by lamps.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Shut in the domed shrine at night, Gharib sits on the floor far from the shiny red idol with its pearl collars and says his prayers by lamplight.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**563-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "The Queen Who Made an Ape." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): King Gharib: a brave young king with spiky brown hair, a small gold crown, and a red-and-gold robe.
PLACE: A domed shrine beside the palace, with a red carnelian idol wearing pearl collars on a stand, lit by lamps.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The old stand has tipped, and the idol lies cracked into several pieces on the floor, with pearls rolled into the corners. Gharib wakes at the noise and sits very still.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**563-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "The Queen Who Made an Ape." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Queen Jan Shah: long brown hair, a gold crown with a pink jewel, a blue robe with gold trim over a gold dress, holding a golden pitcher. King Gharib: a brave young king with spiky brown hair, a small gold crown, and a red-and-gold robe. Warders in silver helmets and armour with blue tunics and red scarves.
PLACE: A domed shrine beside the palace, with a red carnelian idol wearing pearl collars on a stand, lit by lamps.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Queen Jan Shah looks at the cracked carnelian and at Gharib, who stands with empty hands and explains that the stand was weak.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**563-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "The Queen Who Made an Ape." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Queen Jan Shah: long brown hair, a gold crown with a pink jewel, a blue robe with gold trim over a gold dress, holding a golden pitcher. King Gharib: a brave young king with spiky brown hair, a small gold crown, and a red-and-gold robe.
PLACE: The palace hall of Queen Jan Shah: peach arches, patterned rugs, and the queen's high seat.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Alone in the palace hall, Queen Jan Shah sprinkles enchanted water from her golden pitcher over Gharib's head and shoulders. Tiny lights sparkle in the drops.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**563-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "The Queen Who Made an Ape." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Gharib as an ape: a brown monkey with a tan face and belly, big round eyes, big ears, and a long curly tail, still wearing a tiny gold crown. Queen Jan Shah: long brown hair, a gold crown with a pink jewel, a blue robe with gold trim over a gold dress, holding a golden pitcher. Warders in silver helmets and armour with blue tunics and red scarves.
PLACE: The palace hall of Queen Jan Shah: peach arches, patterned rugs, and the queen's high seat.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Gharib has become a brown ape with a tiny gold crown. He hops once in surprise and nearly sits on his own tail, while the queen folds her arms.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**563-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "The Queen Who Made an Ape." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Gharib as an ape: a brown monkey with a tan face and belly, big round eyes, big ears, and a long curly tail, still wearing a tiny gold crown.
PLACE: A quiet closet with a mat, a bowl of water, and a window with bars of carved wood.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: In the quiet closet the ape finishes the last date, drinks from the bowl, and curls up on the mat by the carved window, his tail wrapped around his feet.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 611 · Visitors Who Walk on the Sea (6+, 8 slides)

Title card: `docs/tiles/611.jpg` · Spec: `batch/slides-v3/specs/611.json`

**Characters**

- `julnar`: Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress.
- `king`: King Shahriman: a black beard, a gold crown, a blue robe with gold trim, and yellow sleeves.
- `salih`: Salih, Julnar's brother: a young man with a black beard, a white robe with a blue sash.
- `mother`: Julnar's mother: grey hair and a grey robe.
- `cousins`: Julnar's cousins: young women in pink, green, and purple robes.

**Places**

- `room`: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
- `side_room`: A small side room with a door left open a crack, looking into Julnar's room.
- `shore`: The shore below the palace walls in the evening, with the calm sea.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | She watched the sea. | Julnar sits quietly by the window looking out at the sea, saying nothing, while food waits beside her. | room | julnar | Medium shot. |
| 2 | 4 | Her voice was clear, like water over stones. | One morning Julnar smiles and speaks at last, telling the amazed king that she comes from the sea and that a child is coming. | room | julnar, king | Medium shot. |
| 3 | 9 | Smoke rose, thin and fragrant. | Julnar lays two pieces of sweet wood on a dish of fire, and fragrant smoke rises as she whistles. The king watches through the crack of the side-room door. | room | julnar, king | Medium shot. |
| 4 | 10 | He walked on the sea. | A young man rises from the waves and walks on the sea towards the palace window as if it were a road. Julnar waits at the window, smiling. | room | salih, julnar | Medium-wide shot. |
| 5 | 11 | They walked on the sea towards the palace window. | Julnar's mother and five cousins walk together on the sea towards the window, their dresses dry and their steps light, waving when they see Julnar. | room | salih, mother, cousins, julnar | Wide shot. |
| 6 | 13 | They held her and wept a little. | The visitors step in through the window, and Julnar meets them with hugs. They weep a little, then laugh, because finding someone is better than missing them. | room | julnar, mother, salih, cousins | Medium shot. |
| 7 | 20 | They ate together like people who mean to be friends. | Julnar brings King Shahriman out of the side room. He greets the visitors, Salih bows, and food is brought so they can eat together like friends. | room | king, julnar, salih, mother, cousins | Medium-wide shot. |
| 8 | 22 | They walked back across the sea, waving. | At the end of the visit the sea family walks back across the sea, waving, while Julnar and the king watch from the window. | room | julnar, king, salih, mother, cousins | Wide shot. |

<details><summary>Full image prompts</summary>

**611-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Visitors Who Walk on the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress.
PLACE: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Julnar sits quietly by the window looking out at the sea, saying nothing, while food waits beside her.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**611-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Visitors Who Walk on the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress. King Shahriman: a black beard, a gold crown, a blue robe with gold trim, and yellow sleeves.
PLACE: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: One morning Julnar smiles and speaks at last, telling the amazed king that she comes from the sea and that a child is coming.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**611-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Visitors Who Walk on the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress. King Shahriman: a black beard, a gold crown, a blue robe with gold trim, and yellow sleeves.
PLACE: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Julnar lays two pieces of sweet wood on a dish of fire, and fragrant smoke rises as she whistles. The king watches through the crack of the side-room door.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**611-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Visitors Who Walk on the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Salih, Julnar's brother: a young man with a black beard, a white robe with a blue sash. Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress.
PLACE: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: A young man rises from the waves and walks on the sea towards the palace window as if it were a road. Julnar waits at the window, smiling.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**611-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Visitors Who Walk on the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Salih, Julnar's brother: a young man with a black beard, a white robe with a blue sash. Julnar's mother: grey hair and a grey robe. Julnar's cousins: young women in pink, green, and purple robes. Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress.
PLACE: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Julnar's mother and five cousins walk together on the sea towards the window, their dresses dry and their steps light, waving when they see Julnar.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**611-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Visitors Who Walk on the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress. Julnar's mother: grey hair and a grey robe. Salih, Julnar's brother: a young man with a black beard, a white robe with a blue sash. Julnar's cousins: young women in pink, green, and purple robes.
PLACE: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The visitors step in through the window, and Julnar meets them with hugs. They weep a little, then laugh, because finding someone is better than missing them.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**611-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Visitors Who Walk on the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): King Shahriman: a black beard, a gold crown, a blue robe with gold trim, and yellow sleeves. Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress. Salih, Julnar's brother: a young man with a black beard, a white robe with a blue sash. Julnar's mother: grey hair and a grey robe. Julnar's cousins: young women in pink, green, and purple robes.
PLACE: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Julnar brings King Shahriman out of the side room. He greets the visitors, Salih bows, and food is brought so they can eat together like friends.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**611-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Visitors Who Walk on the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Julnar the Sea-Born: long black hair, a gold necklace with a blue jewel, and a long blue robe with gold trim over a gold dress. King Shahriman: a black beard, a gold crown, a blue robe with gold trim, and yellow sleeves. Salih, Julnar's brother: a young man with a black beard, a white robe with a blue sash. Julnar's mother: grey hair and a grey robe. Julnar's cousins: young women in pink, green, and purple robes.
PLACE: Julnar's palace room with tall arched windows looking over the blue sea, red curtains, cushions, and a brass dish of fire on a stand.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: At the end of the visit the sea family walks back across the sea, waving, while Julnar and the king watch from the window.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 613 · Down into the Sea (6+, 8 slides)

Title card: `docs/tiles/613.jpg` · Spec: `batch/slides-v3/specs/613.json`

**Characters**

- `badr`: King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring.
- `salih`: Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers.
- `julnar`: Queen Julnar: long black hair, a blue robe with gold trim, and a gold necklace.

**Places**

- `palace`: The palace of the White City by the shore, with a window looking over the sea.
- `garden`: The palace garden: trees, shade, and birds in the leaves.
- `hall`: The cool hall of the palace.
- `shore`: The shore below the palace: calm sea, small waves on the sand, and dry stones.
- `undersea`: Under the clear sea: light coming down in pale ribbons, colourful fish, a sandy bottom, gardens of weed, and the surface shining above like a ceiling of glass.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 3 | Stories of coral halls. | Uncle Salih visits the palace, and Badr Basim and Julnar welcome him. Salih tells stories of coral halls and fish that shone like lamps. | palace | salih, badr, julnar | Medium shot. |
| 2 | 7 | I want to see your country. | In the shade of the garden, Badr Basim tells his uncle that he wants to see the sea country and his grandmother. Salih listens kindly. | garden | badr, salih | Medium shot. |
| 3 | 13 | Promise me you will come back. | Julnar, proud and careful, asks her son to promise to stay beside his uncle and to come back. Badr Basim promises. | hall | julnar, badr, salih | Medium shot. |
| 4 | 17 | Put this on. | Salih draws a seal-ring with old names of protection from his finger and gives it to Badr Basim. | hall | salih, badr | Medium shot. |
| 5 | 21 | The water touched their feet. | Salih and Badr Basim stand at the edge of the water as it touches their feet. Julnar stands on the last dry stones, shading her eyes. *(Both men have taken off their shoes.)* | shore | salih, badr, julnar | Medium-wide shot. |
| 6 | 24 | Uncle and nephew bent together and dived. | Waist-deep in the calm sea, uncle and nephew bend together and dive, while Julnar lifts her hand in farewell from the shore. | shore | salih, badr, julnar | Medium-wide shot. |
| 7 | 27 | He could see. | Under the sea Badr Basim opens his eyes and can see: light comes down in pale ribbons and colourful fish swim past. He laughs, and bubbles rise. | undersea | badr, salih | Medium shot. |
| 8 | 33 | The sea keeps its wonders for people who look. | Badr Basim and Salih swim and walk through the clear deep, watching a ray glide over the sand like a soft kite, towards a distant glow that might be a city. | undersea | badr, salih | Wide shot. |

<details><summary>Full image prompts</summary>

**613-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Down into the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers. King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring. Queen Julnar: long black hair, a blue robe with gold trim, and a gold necklace.
PLACE: The palace of the White City by the shore, with a window looking over the sea.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Uncle Salih visits the palace, and Badr Basim and Julnar welcome him. Salih tells stories of coral halls and fish that shone like lamps.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**613-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Down into the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring. Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers.
PLACE: The palace garden: trees, shade, and birds in the leaves.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: In the shade of the garden, Badr Basim tells his uncle that he wants to see the sea country and his grandmother. Salih listens kindly.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**613-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Down into the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Queen Julnar: long black hair, a blue robe with gold trim, and a gold necklace. King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring. Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers.
PLACE: The cool hall of the palace.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Julnar, proud and careful, asks her son to promise to stay beside his uncle and to come back. Badr Basim promises.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**613-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Down into the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers. King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring.
PLACE: The cool hall of the palace.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Salih draws a seal-ring with old names of protection from his finger and gives it to Badr Basim.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**613-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Down into the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers. King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring. Queen Julnar: long black hair, a blue robe with gold trim, and a gold necklace. Both men have taken off their shoes.
PLACE: The shore below the palace: calm sea, small waves on the sand, and dry stones.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Salih and Badr Basim stand at the edge of the water as it touches their feet. Julnar stands on the last dry stones, shading her eyes.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**613-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Down into the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers. King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring. Queen Julnar: long black hair, a blue robe with gold trim, and a gold necklace.
PLACE: The shore below the palace: calm sea, small waves on the sand, and dry stones.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Waist-deep in the calm sea, uncle and nephew bend together and dive, while Julnar lifts her hand in farewell from the shore.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**613-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Down into the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring. Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers.
PLACE: Under the clear sea: light coming down in pale ribbons, colourful fish, a sandy bottom, gardens of weed, and the surface shining above like a ceiling of glass.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Under the sea Badr Basim opens his eyes and can see: light comes down in pale ribbons and colourful fish swim past. He laughs, and bubbles rise.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**613-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Down into the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): King Badr Basim: a young man with black hair, a bright blue tunic with yellow trim and yellow cuffs, blue trousers, and brown boots. He wears a gold seal-ring. Uncle Salih: a black beard with grey at the sides, a brown-and-grey patterned tunic with a red sash, and brown trousers.
PLACE: Under the clear sea: light coming down in pale ribbons, colourful fish, a sandy bottom, gardens of weed, and the surface shining above like a ceiling of glass.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Badr Basim and Salih swim and walk through the clear deep, watching a ray glide over the sand like a soft kite, towards a distant glow that might be a city.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

## Group 8 (6 stories, 48 slides)

### 635 · Copper into Gold (6+, 8 slides)

Title card: `docs/tiles/635.jpg` · Spec: `batch/slides-v3/specs/635.json`

**Characters**

- `persian`: The Persian: an old man with a long white beard, a brown turban, and a long robe of yellow, green, and grey with a brown sash.
- `hasan`: Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves.
- `mother`: Hasan's mother: a grey headscarf and a long dark dress.
- `broker`: A market broker with a touchstone, in a bright robe and turban.

**Places**

- `street`: A street in Bassorah with shops and passers-by.
- `shop`: Hasan's small goldsmith shop in the bazar: shelves of colourful plates, a workbench with a balance and tools, a brick furnace with a crucible, and bellows.
- `home`: Hasan's small home at evening, lit by a lamp.
- `market`: The market of Bassorah, with merchants and stalls.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | The friend took him to a goldsmith. | A friend of Hasan's father meets the worried young man in the street and offers to find him a trade. | street | hasan | Medium shot. |
| 2 | 3 | You are a clever goldsmith. | The white-bearded Persian stranger greets Hasan in his shop, examines the work on the bench, and nods with approval. | shop | persian, hasan | Medium shot. |
| 3 | 11 | Be careful of smooth talk. | At home Hasan tells his mother about the stranger's promise, and her face grows worried. Be careful of smooth talk, she says. | home | mother, hasan | Medium shot. |
| 4 | 19 | A powder the colour of yellow eye-paint. | Hasan works the bellows as the broken platter melts into a little red pool in the crucible. The Persian opens a folded paper of fine yellow powder. | shop | persian, hasan | Medium shot. |
| 5 | 23 | The contents of the crucible became a lump of gold. | The Persian sprinkles the yellow powder, and little by little the metal in the crucible turns to gold, with golden sparkles rising. Hasan leans closer, hardly breathing. | shop | persian, hasan | Medium shot. |
| 6 | 27 | The broker found it pure. | At the market the broker rubs the lump on a touchstone and finds it pure, while merchants bid for it. | market | hasan, broker | Medium-wide shot. |
| 7 | 32 | Learn patience with the art. | Hasan wants to melt more metal at once, but the Persian shakes his head kindly: one piece of gold in a morning is enough. | shop | persian, hasan | Medium shot. |
| 8 | 37 | A better supper than they had eaten in many months. | In the evening Hasan and his mother eat a better supper by the lamp, and Hasan tells the story once more: the crucible, the yellow powder, and the gold. | home | hasan, mother | Medium shot. |

<details><summary>Full image prompts</summary>

**635-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Copper into Gold." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves.
PLACE: A street in Bassorah with shops and passers-by.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: A friend of Hasan's father meets the worried young man in the street and offers to find him a trade.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**635-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Copper into Gold." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Persian: an old man with a long white beard, a brown turban, and a long robe of yellow, green, and grey with a brown sash. Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves.
PLACE: Hasan's small goldsmith shop in the bazar: shelves of colourful plates, a workbench with a balance and tools, a brick furnace with a crucible, and bellows.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The white-bearded Persian stranger greets Hasan in his shop, examines the work on the bench, and nods with approval.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**635-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Copper into Gold." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan's mother: a grey headscarf and a long dark dress. Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves.
PLACE: Hasan's small home at evening, lit by a lamp.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: At home Hasan tells his mother about the stranger's promise, and her face grows worried. Be careful of smooth talk, she says.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**635-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Copper into Gold." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Persian: an old man with a long white beard, a brown turban, and a long robe of yellow, green, and grey with a brown sash. Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves.
PLACE: Hasan's small goldsmith shop in the bazar: shelves of colourful plates, a workbench with a balance and tools, a brick furnace with a crucible, and bellows.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Hasan works the bellows as the broken platter melts into a little red pool in the crucible. The Persian opens a folded paper of fine yellow powder.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**635-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Copper into Gold." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Persian: an old man with a long white beard, a brown turban, and a long robe of yellow, green, and grey with a brown sash. Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves.
PLACE: Hasan's small goldsmith shop in the bazar: shelves of colourful plates, a workbench with a balance and tools, a brick furnace with a crucible, and bellows.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The Persian sprinkles the yellow powder, and little by little the metal in the crucible turns to gold, with golden sparkles rising. Hasan leans closer, hardly breathing.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**635-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Copper into Gold." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves. A market broker with a touchstone, in a bright robe and turban.
PLACE: The market of Bassorah, with merchants and stalls.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: At the market the broker rubs the lump on a touchstone and finds it pure, while merchants bid for it.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**635-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Copper into Gold." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The Persian: an old man with a long white beard, a brown turban, and a long robe of yellow, green, and grey with a brown sash. Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves.
PLACE: Hasan's small goldsmith shop in the bazar: shelves of colourful plates, a workbench with a balance and tools, a brick furnace with a crucible, and bellows.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Hasan wants to melt more metal at once, but the Persian shakes his head kindly: one piece of gold in a morning is enough.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**635-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Copper into Gold." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan the goldsmith: a young man with short dark hair, a leather apron over a brown tunic, and rolled-up sleeves. Hasan's mother: a grey headscarf and a long dark dress.
PLACE: Hasan's small home at evening, lit by a lamp.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: In the evening Hasan and his mother eat a better supper by the lamp, and Hasan tells the story once more: the crucible, the yellow powder, and the gold.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 667 · Two Boys, a Rod, and a Cap (6+, 8 slides)

Title card: `docs/tiles/667.jpg` · Spec: `batch/slides-v3/specs/667.json`

**Characters**

- `hasan`: Hasan of Bassorah: a traveller with a black beard, a black turban, a long dark blue robe with gold trim, and a dark scarf. He carries a shoulder bag.
- `elder`: The elder brother: a boy with messy brown hair, a tan tunic with a brown belt, dark trousers, and sandals.
- `younger`: The younger brother: a boy with brown hair, a grey tunic under a brown vest, grey trousers, and sandals.
- `rod`: The copper rod: a plain copper-coloured rod with small signs cut along its length.
- `cap`: The leather cap: a plain brown leather cap made of three pieces, with faint marks worked into it.

**Places**

- `river`: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
- `camp`: A sheltered resting place in the wild country at evening.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 1 | A river often leads towards people. | Hasan walks alone beside the river in the quiet wild country, following the water. | river | hasan | Wide shot. |
| 2 | 3 | Two boys were fighting. | On a flat place beside the river, the two boys tug and push, red in the face, while the copper rod and the leather cap lie on the ground between them. | river | elder, younger, rod, cap | Medium-wide shot. |
| 3 | 7 | Hasan stepped in and parted them. | Hasan steps in and parts the boys, holding one gently by each shoulder until they stop pulling. | river | hasan, elder, younger | Medium shot. |
| 4 | 17 | You do not know their properties. | The boys and Hasan sit down on the stones, and the boys tell him about their father and the secrets of the rod and the cap. | river | hasan, elder, younger, rod, cap | Medium shot. |
| 5 | 24 | I will not snatch your father's gifts. | Hasan holds up the rod and the cap where both boys can see them, keeping the treasures still so the fight cannot start again. | river | hasan, elder, younger, rod, cap | Medium shot. |
| 6 | 26 | He made them promise not to grab. | Hasan hands the rod to one brother and the cap to the other, and makes them promise not to grab. | river | hasan, elder, younger, rod, cap | Medium shot. |
| 7 | 27 | They sat by the river and ate the bread. | The three sit by the river and share the bread from Hasan's bag. A bird drinks at the edge of the water. | river | hasan, elder, younger | Medium shot. |
| 8 | 30 | A small salute. | The brothers walk towards the mountain path side by side. The younger boy looks back and lifts the leather cap in a small salute, and Hasan lifts a hand in answer. | river | elder, younger, hasan, rod, cap | Wide shot. |

<details><summary>Full image prompts</summary>

**667-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Two Boys, a Rod, and a Cap." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan of Bassorah: a traveller with a black beard, a black turban, a long dark blue robe with gold trim, and a dark scarf. He carries a shoulder bag.
PLACE: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Hasan walks alone beside the river in the quiet wild country, following the water.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**667-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Two Boys, a Rod, and a Cap." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The elder brother: a boy with messy brown hair, a tan tunic with a brown belt, dark trousers, and sandals. The younger brother: a boy with brown hair, a grey tunic under a brown vest, grey trousers, and sandals. The copper rod: a plain copper-coloured rod with small signs cut along its length. The leather cap: a plain brown leather cap made of three pieces, with faint marks worked into it.
PLACE: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: On a flat place beside the river, the two boys tug and push, red in the face, while the copper rod and the leather cap lie on the ground between them.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**667-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Two Boys, a Rod, and a Cap." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan of Bassorah: a traveller with a black beard, a black turban, a long dark blue robe with gold trim, and a dark scarf. He carries a shoulder bag. The elder brother: a boy with messy brown hair, a tan tunic with a brown belt, dark trousers, and sandals. The younger brother: a boy with brown hair, a grey tunic under a brown vest, grey trousers, and sandals.
PLACE: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Hasan steps in and parts the boys, holding one gently by each shoulder until they stop pulling.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**667-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Two Boys, a Rod, and a Cap." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan of Bassorah: a traveller with a black beard, a black turban, a long dark blue robe with gold trim, and a dark scarf. He carries a shoulder bag. The elder brother: a boy with messy brown hair, a tan tunic with a brown belt, dark trousers, and sandals. The younger brother: a boy with brown hair, a grey tunic under a brown vest, grey trousers, and sandals. The copper rod: a plain copper-coloured rod with small signs cut along its length. The leather cap: a plain brown leather cap made of three pieces, with faint marks worked into it.
PLACE: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The boys and Hasan sit down on the stones, and the boys tell him about their father and the secrets of the rod and the cap.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**667-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Two Boys, a Rod, and a Cap." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan of Bassorah: a traveller with a black beard, a black turban, a long dark blue robe with gold trim, and a dark scarf. He carries a shoulder bag. The elder brother: a boy with messy brown hair, a tan tunic with a brown belt, dark trousers, and sandals. The younger brother: a boy with brown hair, a grey tunic under a brown vest, grey trousers, and sandals. The copper rod: a plain copper-coloured rod with small signs cut along its length. The leather cap: a plain brown leather cap made of three pieces, with faint marks worked into it.
PLACE: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Hasan holds up the rod and the cap where both boys can see them, keeping the treasures still so the fight cannot start again.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**667-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Two Boys, a Rod, and a Cap." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan of Bassorah: a traveller with a black beard, a black turban, a long dark blue robe with gold trim, and a dark scarf. He carries a shoulder bag. The elder brother: a boy with messy brown hair, a tan tunic with a brown belt, dark trousers, and sandals. The younger brother: a boy with brown hair, a grey tunic under a brown vest, grey trousers, and sandals. The copper rod: a plain copper-coloured rod with small signs cut along its length. The leather cap: a plain brown leather cap made of three pieces, with faint marks worked into it.
PLACE: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Hasan hands the rod to one brother and the cap to the other, and makes them promise not to grab.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**667-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Two Boys, a Rod, and a Cap." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Hasan of Bassorah: a traveller with a black beard, a black turban, a long dark blue robe with gold trim, and a dark scarf. He carries a shoulder bag. The elder brother: a boy with messy brown hair, a tan tunic with a brown belt, dark trousers, and sandals. The younger brother: a boy with brown hair, a grey tunic under a brown vest, grey trousers, and sandals.
PLACE: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The three sit by the river and share the bread from Hasan's bag. A bird drinks at the edge of the water.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**667-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Two Boys, a Rod, and a Cap." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The elder brother: a boy with messy brown hair, a tan tunic with a brown belt, dark trousers, and sandals. The younger brother: a boy with brown hair, a grey tunic under a brown vest, grey trousers, and sandals. Hasan of Bassorah: a traveller with a black beard, a black turban, a long dark blue robe with gold trim, and a dark scarf. He carries a shoulder bag. The copper rod: a plain copper-coloured rod with small signs cut along its length. The leather cap: a plain brown leather cap made of three pieces, with faint marks worked into it.
PLACE: A wild riverbank with flat stones, blocky green trees, and a river, with a distant castle on a hill.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The brothers walk towards the mountain path side by side. The younger boy looks back and lifts the leather cap in a small salute, and Hasan lifts a hand in answer.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 677 · The Great Cat-Fish (6+, 8 slides)

Title card: `docs/tiles/677.jpg` · Spec: `batch/slides-v3/specs/677.json`

**Characters**

- `khalifah`: Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket.
- `ape1`: The first ape: a brown monkey with one eye closed and one leg lame.
- `ape2`: The second ape: a grey-brown monkey with dark eyes and a torn cloth around his middle.
- `ape3`: The third ape: a reddish-brown monkey with a blue cloth at his waist.
- `catfish`: The great cat-fish: an enormous grey-green catfish with long whiskers, big round eyes, and dark spots.

**Places**

- `river`: The bank of the Tigris at Baghdad: green grass, trees, the brown river, and the city with golden domes and minarets across the water.
- `dyke`: The middle of the dyke on the Tigris, where the river moves brown and strong.
- `road`: The quiet road from the river into Baghdad in the morning.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 2 | The net came up empty. | Khalifah stands in the river with wet sleeves and pulls up his empty net for the tenth time, looking sad. | river | khalifah | Medium shot. |
| 2 | 5 | What luck is this? | Khalifah draws in his heavy net and finds an ape inside instead of a fish. He stares: the river has sent me a monkey! | river | khalifah, ape1 | Medium shot. |
| 3 | 11 | This is a day of apes. | Khalifah throws up his hands as the third ape sits on the bank beside the other two. This is a day of apes! | river | khalifah, ape1, ape2, ape3 | Medium-wide shot. |
| 4 | 18 | Not the fish of your fortune. | Khalifah proudly carries a fine young fish to the third ape, who shakes his head: this is not the fish of your fortune. | river | khalifah, ape3 | Medium shot. |
| 5 | 21 | A great cat-fish, as big as a lamb. | Khalifah pulls his net onto the bank and finds a great cat-fish as big as a lamb, with long whiskers, lying still in the meshes. | dyke | khalifah, catfish | Medium-wide shot. |
| 6 | 23 | Now listen carefully. | The third ape explains carefully, pointing, while Khalifah listens with both ears beside the great cat-fish. | river | ape3, khalifah, catfish | Medium shot. |
| 7 | 28 | A basket of grass, and a cat-fish as big as a lamb. | Khalifah lays the great cat-fish in his basket on green grass and covers it with more grass, while the apes slip back into the river. | river | khalifah, catfish | Medium shot. |
| 8 | 30 | Walk the quiet road. | Khalifah sets off towards Baghdad with the heavy basket on his shoulder, the grass smelling fresh and the city waiting ahead. | road | khalifah | Wide shot. |

<details><summary>Full image prompts</summary>

**677-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "The Great Cat-Fish." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket.
PLACE: The bank of the Tigris at Baghdad: green grass, trees, the brown river, and the city with golden domes and minarets across the water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Khalifah stands in the river with wet sleeves and pulls up his empty net for the tenth time, looking sad.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**677-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "The Great Cat-Fish." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket. The first ape: a brown monkey with one eye closed and one leg lame.
PLACE: The bank of the Tigris at Baghdad: green grass, trees, the brown river, and the city with golden domes and minarets across the water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Khalifah draws in his heavy net and finds an ape inside instead of a fish. He stares: the river has sent me a monkey!
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**677-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "The Great Cat-Fish." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket. The first ape: a brown monkey with one eye closed and one leg lame. The second ape: a grey-brown monkey with dark eyes and a torn cloth around his middle. The third ape: a reddish-brown monkey with a blue cloth at his waist.
PLACE: The bank of the Tigris at Baghdad: green grass, trees, the brown river, and the city with golden domes and minarets across the water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Khalifah throws up his hands as the third ape sits on the bank beside the other two. This is a day of apes!
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**677-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "The Great Cat-Fish." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket. The third ape: a reddish-brown monkey with a blue cloth at his waist.
PLACE: The bank of the Tigris at Baghdad: green grass, trees, the brown river, and the city with golden domes and minarets across the water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Khalifah proudly carries a fine young fish to the third ape, who shakes his head: this is not the fish of your fortune.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**677-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "The Great Cat-Fish." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket. The great cat-fish: an enormous grey-green catfish with long whiskers, big round eyes, and dark spots.
PLACE: The middle of the dyke on the Tigris, where the river moves brown and strong.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Khalifah pulls his net onto the bank and finds a great cat-fish as big as a lamb, with long whiskers, lying still in the meshes.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**677-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "The Great Cat-Fish." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The third ape: a reddish-brown monkey with a blue cloth at his waist. Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket. The great cat-fish: an enormous grey-green catfish with long whiskers, big round eyes, and dark spots.
PLACE: The bank of the Tigris at Baghdad: green grass, trees, the brown river, and the city with golden domes and minarets across the water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The third ape explains carefully, pointing, while Khalifah listens with both ears beside the great cat-fish.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**677-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "The Great Cat-Fish." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket. The great cat-fish: an enormous grey-green catfish with long whiskers, big round eyes, and dark spots.
PLACE: The bank of the Tigris at Baghdad: green grass, trees, the brown river, and the city with golden domes and minarets across the water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Khalifah lays the great cat-fish in his basket on green grass and covers it with more grass, while the apes slip back into the river.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**677-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "The Great Cat-Fish." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a cheerful man with a cream turban, a patched green robe over a tan shirt, patched brown trousers, and sandals. He carries a fishing net and a woven basket.
PLACE: The quiet road from the river into Baghdad in the morning.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: Khalifah sets off towards Baghdad with the heavy basket on his shoulder, the grass smelling fresh and the city waiting ahead.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 686 · What Was in the Chest (6+, 8 slides)

Title card: `docs/tiles/686.jpg` · Spec: `batch/slides-v3/specs/686.json`

**Characters**

- `khalifah`: Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers.
- `girl`: The girl: long dark hair, a colourful dress with pink, turquoise, and yellow patterns, and pink sleeves.
- `seller`: The old seller: a grey beard and a plain robe, standing by the chest.
- `merchants`: Merchants in bright robes and turbans.
- `neighbours`: Sleepy neighbours in nightcaps and simple robes, carrying lamps and food.
- `cat`: A small grey-and-white kitten.
- `chest`: The chest: a large wooden chest with gold bands and a big lock.

**Places**

- `market`: A busy market street in Baghdad with stalls and a crowd.
- `room`: Khalifah's small, poor lodging room at night: a mat, a water jar, bare walls, and a glowing lantern.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 3 | Who will buy this chest of unknown contents? | An old seller shouts beside a large wooden chest, and merchants crowd around to bid. Curious Khalifah pushes through the crowd. | market | seller, merchants, chest, khalifah | Medium-wide shot. |
| 2 | 4 | Mine for a hundred dinars and one dinar. | Khalifah hears himself bid a hundred dinars and one, and the merchants laugh, thinking he is joking. The seller does not laugh. | market | khalifah, seller, merchants, chest | Medium shot. |
| 3 | 6 | The chest was heavy. | Khalifah drags the heavy chest into his small room, his neck aching. The chest fills almost the whole room. | room | khalifah, chest | Medium shot. |
| 4 | 10 | Something stirred under him. | Khalifah sits up on top of the chest in alarm as something stirs under him, his eyes wide. *(Khalifah sits on top of the chest.)* | room | khalifah, chest | Medium shot. |
| 5 | 13 | He struck the lock until it broke. | By lantern light Khalifah lifts a heavy rock and strikes the lock until it breaks, ready to lift the lid. | room | khalifah, chest | Medium shot. |
| 6 | 15 | Inside lay a girl. | The lid is open, and inside lies a girl in fine clothes, fast asleep. Khalifah holds the lantern higher, amazed. | room | khalifah, girl, chest, cat | Medium shot. |
| 7 | 17 | Where am I? | The girl sits up slowly in the chest, blinking at the lamplight, and asks, Where am I? Khalifah explains kindly. | room | girl, khalifah, chest | Medium shot. |
| 8 | 30 | Then we must ask the neighbours. | The neighbours bring bread, cheese, and bits of supper, and Khalifah sets the food before the girl by the steady lantern. | room | khalifah, girl, neighbours, chest | Medium shot. |

<details><summary>Full image prompts</summary>

**686-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "What Was in the Chest." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The old seller: a grey beard and a plain robe, standing by the chest. Merchants in bright robes and turbans. The chest: a large wooden chest with gold bands and a big lock. Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers.
PLACE: A busy market street in Baghdad with stalls and a crowd.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: An old seller shouts beside a large wooden chest, and merchants crowd around to bid. Curious Khalifah pushes through the crowd.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**686-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "What Was in the Chest." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers. The old seller: a grey beard and a plain robe, standing by the chest. Merchants in bright robes and turbans. The chest: a large wooden chest with gold bands and a big lock.
PLACE: A busy market street in Baghdad with stalls and a crowd.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Khalifah hears himself bid a hundred dinars and one, and the merchants laugh, thinking he is joking. The seller does not laugh.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**686-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "What Was in the Chest." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers. The chest: a large wooden chest with gold bands and a big lock.
PLACE: Khalifah's small, poor lodging room at night: a mat, a water jar, bare walls, and a glowing lantern.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Khalifah drags the heavy chest into his small room, his neck aching. The chest fills almost the whole room.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**686-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "What Was in the Chest." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers. The chest: a large wooden chest with gold bands and a big lock. Khalifah sits on top of the chest.
PLACE: Khalifah's small, poor lodging room at night: a mat, a water jar, bare walls, and a glowing lantern.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Khalifah sits up on top of the chest in alarm as something stirs under him, his eyes wide.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**686-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "What Was in the Chest." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers. The chest: a large wooden chest with gold bands and a big lock.
PLACE: Khalifah's small, poor lodging room at night: a mat, a water jar, bare walls, and a glowing lantern.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: By lantern light Khalifah lifts a heavy rock and strikes the lock until it breaks, ready to lift the lid.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**686-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "What Was in the Chest." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers. The girl: long dark hair, a colourful dress with pink, turquoise, and yellow patterns, and pink sleeves. The chest: a large wooden chest with gold bands and a big lock. A small grey-and-white kitten.
PLACE: Khalifah's small, poor lodging room at night: a mat, a water jar, bare walls, and a glowing lantern.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The lid is open, and inside lies a girl in fine clothes, fast asleep. Khalifah holds the lantern higher, amazed.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**686-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "What Was in the Chest." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The girl: long dark hair, a colourful dress with pink, turquoise, and yellow patterns, and pink sleeves. Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers. The chest: a large wooden chest with gold bands and a big lock.
PLACE: Khalifah's small, poor lodging room at night: a mat, a water jar, bare walls, and a glowing lantern.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The girl sits up slowly in the chest, blinking at the lamplight, and asks, Where am I? Khalifah explains kindly.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**686-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "What Was in the Chest." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Khalifah the fisherman: a wide-eyed man with a black beard, a cream turban, a dark brown robe with a brown belt, and brown trousers. The girl: long dark hair, a colourful dress with pink, turquoise, and yellow patterns, and pink sleeves. Sleepy neighbours in nightcaps and simple robes, carrying lamps and food. The chest: a large wooden chest with gold bands and a big lock.
PLACE: Khalifah's small, poor lodging room at night: a mat, a water jar, bare walls, and a glowing lantern.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The neighbours bring bread, cheese, and bits of supper, and Khalifah sets the food before the girl by the steady lantern.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 778 · The Man from the Sea (6+, 8 slides)

Title card: `docs/tiles/778.jpg` · Spec: `batch/slides-v3/specs/778.json`

**Characters**

- `abdullah`: Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net.
- `merman`: Abdullah of the sea: a smiling merman with long wavy grey-green hair, a kind face, a suit of green-and-blue scales, and a blue-green fish tail with yellow and pink fins.
- `baker`: The kind baker: a floury apron and a white cap, standing by his oven.
- `wife`: Abdullah's wife: a headscarf and a long dress.
- `children`: Abdullah's many children in simple colourful tunics.

**Places**

- `shore`: A sandy seashore with rocks, seaweed, blue waves, and a stone city on the coast.
- `bakery`: A baker's oven in the town, with people crowding for bread.
- `home`: Abdullah's small, poor home with his family.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 4 | The sea gave him nothing. | Abdullah pulls in his net full of weed and pebbles, with no fish, and sighs. The day is nearly gone. | shore | abdullah | Medium shot. |
| 2 | 6 | Come here, fisherman. Do you want bread? | The kind baker calls shy Abdullah over and gives him bread and a few coins, telling him to bring fish when he can. | bakery | baker, abdullah | Medium shot. |
| 3 | 12 | In the net lay a man. | Abdullah drags his heavy net ashore and jumps back: in the net lies a man with a fish tail, tangled but unhurt. *(The merman is tangled in the net.)* | shore | abdullah, merman | Medium shot. |
| 4 | 14 | Mercy, O spirit of the sea! | Abdullah turns to run, crying Mercy, O spirit of the sea! while the man in the net calls after him in a human voice. *(The merman is tangled in the net.)* | shore | abdullah, merman | Medium shot. |
| 5 | 22 | Let us make a promise of friendship. | The merman smiles kindly from the net and offers friendship: fruit from the land in exchange for jewels from the sea. *(The merman sits in the net.)* | shore | merman, abdullah | Medium shot. |
| 6 | 25 | Abdullah opened the net and set the man free. | Abdullah opens the net and sets the merman free. The merman stands steady on his tail on the sand, smiling. | shore | abdullah, merman | Medium shot. |
| 7 | 30 | Both hands full of pearls and coral. | The merman comes back from the water with both hands full of pearls, coral, and bright stones, and offers them to amazed Abdullah. | shore | merman, abdullah | Medium shot. |
| 8 | 33 | Good luck has come. | Abdullah stops at the baker's oven and gives him a handful of pearls so the old debt can be paid. The baker smiles in surprise. | bakery | abdullah, baker | Medium shot. |

<details><summary>Full image prompts</summary>

**778-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "The Man from the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net.
PLACE: A sandy seashore with rocks, seaweed, blue waves, and a stone city on the coast.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abdullah pulls in his net full of weed and pebbles, with no fish, and sighs. The day is nearly gone.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**778-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "The Man from the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): The kind baker: a floury apron and a white cap, standing by his oven. Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net.
PLACE: A baker's oven in the town, with people crowding for bread.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The kind baker calls shy Abdullah over and gives him bread and a few coins, telling him to bring fish when he can.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**778-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "The Man from the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net. Abdullah of the sea: a smiling merman with long wavy grey-green hair, a kind face, a suit of green-and-blue scales, and a blue-green fish tail with yellow and pink fins. The merman is tangled in the net.
PLACE: A sandy seashore with rocks, seaweed, blue waves, and a stone city on the coast.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abdullah drags his heavy net ashore and jumps back: in the net lies a man with a fish tail, tangled but unhurt.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**778-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "The Man from the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net. Abdullah of the sea: a smiling merman with long wavy grey-green hair, a kind face, a suit of green-and-blue scales, and a blue-green fish tail with yellow and pink fins. The merman is tangled in the net.
PLACE: A sandy seashore with rocks, seaweed, blue waves, and a stone city on the coast.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abdullah turns to run, crying Mercy, O spirit of the sea! while the man in the net calls after him in a human voice.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**778-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "The Man from the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the sea: a smiling merman with long wavy grey-green hair, a kind face, a suit of green-and-blue scales, and a blue-green fish tail with yellow and pink fins. Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net. The merman sits in the net.
PLACE: A sandy seashore with rocks, seaweed, blue waves, and a stone city on the coast.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The merman smiles kindly from the net and offers friendship: fruit from the land in exchange for jewels from the sea.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**778-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "The Man from the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net. Abdullah of the sea: a smiling merman with long wavy grey-green hair, a kind face, a suit of green-and-blue scales, and a blue-green fish tail with yellow and pink fins.
PLACE: A sandy seashore with rocks, seaweed, blue waves, and a stone city on the coast.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abdullah opens the net and sets the merman free. The merman stands steady on his tail on the sand, smiling.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**778-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "The Man from the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the sea: a smiling merman with long wavy grey-green hair, a kind face, a suit of green-and-blue scales, and a blue-green fish tail with yellow and pink fins. Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net.
PLACE: A sandy seashore with rocks, seaweed, blue waves, and a stone city on the coast.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The merman comes back from the water with both hands full of pearls, coral, and bright stones, and offers them to amazed Abdullah.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**778-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "The Man from the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah the fisherman: a grey beard, a brown-and-tan checkered turban, a brown tunic with short sleeves, and brown trousers. He carries a fishing net. The kind baker: a floury apron and a white cap, standing by his oven.
PLACE: A baker's oven in the town, with people crowding for bread.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abdullah stops at the baker's oven and gives him a handful of pearls so the old debt can be paid. The baker smiles in surprise.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

### 782 · Walking Under the Sea (6+, 8 slides)

Title card: `docs/tiles/782.jpg` · Spec: `batch/slides-v3/specs/782.json`

**Characters**

- `abdullah`: Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots.
- `merman`: Abdullah of the sea: a merman with a plain peach head and a simple smile, a bare chest with a turquoise-and-gold necklace and armbands, and a rainbow-scaled tail with yellow and orange fins.
- `fish`: Colourful fish: orange, pink, blue, and purple, with jellyfish and sea turtles.

**Places**

- `shore`: The seashore where the two friends meet, with rocks and bright blue water.
- `undersea`: Under the sea: a sandy path, teal stone arches and ruins, waving seaweed, colourful coral, bubbles, jellyfish, and light moving in pale ribbons.
- `home`: Abdullah's home at night, with his wife and children.

| # | Para | Caption | Moment | Place | Cast | Camera |
|---|---|---|---|---|---|---|
| 1 | 1 | Fruit for jewels. | The two friends sit and talk by the water: Abdullah on the sand with a basket of fruit, and the merman in the shallows with a basket of jewels. | shore | abdullah, merman | Medium-wide shot. |
| 2 | 7 | The merman returned, carrying a small jar. | The merman returns from under the waves carrying a small jar of magic ointment, while Abdullah waits on the shore. | shore | merman, abdullah | Medium shot. |
| 3 | 12 | You rub it on, and then you may enter the water. | Abdullah rubs a little of the golden ointment on his hands, face, feet, and arms, as the merman shows him. His cloak lies on a rock. | shore | abdullah, merman | Medium shot. |
| 4 | 16 | I see nothing but good. | Under the water Abdullah opens his eyes and can see clearly. He stands on the sandy bottom and laughs, and his laugh makes a small stream of bubbles. | undersea | abdullah | Medium shot. |
| 5 | 20 | Like a wide street. | The two friends walk along the sandy path under the sea, past stone arches, while colourful fish turn aside, shy of the land man. | undersea | abdullah, merman, fish | Wide shot. |
| 6 | 23 | A turtle that paddled past with slow dignity. | Abdullah sees shells like little cups, crabs stepping sideways, and a turtle paddling past with slow dignity, while light moves in pale ribbons. | undersea | abdullah, merman, fish | Medium-wide shot. |
| 7 | 26 | Wet and smiling. | Abdullah rises through the water and stands in the shallows, wet and smiling, holding a small shell for his children. The merman rests his arms on a rock. | shore | abdullah, merman | Medium-wide shot. |
| 8 | 31 | The children asked him to tell it twice. | At home Abdullah tells his wife and children about walking under the sea, and the children ask him to tell it twice. | home | abdullah | Medium-wide shot. |

<details><summary>Full image prompts</summary>

**782-slide-1**

~~~
STORY SERIES: Picture 1 of 8 for one children's picture book, "Walking Under the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots. Abdullah of the sea: a merman with a plain peach head and a simple smile, a bare chest with a turquoise-and-gold necklace and armbands, and a rainbow-scaled tail with yellow and orange fins.
PLACE: The seashore where the two friends meet, with rocks and bright blue water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: The two friends sit and talk by the water: Abdullah on the sand with a basket of fruit, and the merman in the shallows with a basket of jewels.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**782-slide-2**

~~~
STORY SERIES: Picture 2 of 8 for one children's picture book, "Walking Under the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the sea: a merman with a plain peach head and a simple smile, a bare chest with a turquoise-and-gold necklace and armbands, and a rainbow-scaled tail with yellow and orange fins. Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots.
PLACE: The seashore where the two friends meet, with rocks and bright blue water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: The merman returns from under the waves carrying a small jar of magic ointment, while Abdullah waits on the shore.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**782-slide-3**

~~~
STORY SERIES: Picture 3 of 8 for one children's picture book, "Walking Under the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots. Abdullah of the sea: a merman with a plain peach head and a simple smile, a bare chest with a turquoise-and-gold necklace and armbands, and a rainbow-scaled tail with yellow and orange fins.
PLACE: The seashore where the two friends meet, with rocks and bright blue water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Abdullah rubs a little of the golden ointment on his hands, face, feet, and arms, as the merman shows him. His cloak lies on a rock.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**782-slide-4**

~~~
STORY SERIES: Picture 4 of 8 for one children's picture book, "Walking Under the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots.
PLACE: Under the sea: a sandy path, teal stone arches and ruins, waving seaweed, colourful coral, bubbles, jellyfish, and light moving in pale ribbons.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium shot.
MOMENT: Under the water Abdullah opens his eyes and can see clearly. He stands on the sandy bottom and laughs, and his laugh makes a small stream of bubbles.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**782-slide-5**

~~~
STORY SERIES: Picture 5 of 8 for one children's picture book, "Walking Under the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots. Abdullah of the sea: a merman with a plain peach head and a simple smile, a bare chest with a turquoise-and-gold necklace and armbands, and a rainbow-scaled tail with yellow and orange fins. Colourful fish: orange, pink, blue, and purple, with jellyfish and sea turtles.
PLACE: Under the sea: a sandy path, teal stone arches and ruins, waving seaweed, colourful coral, bubbles, jellyfish, and light moving in pale ribbons.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Wide shot.
MOMENT: The two friends walk along the sandy path under the sea, past stone arches, while colourful fish turn aside, shy of the land man.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**782-slide-6**

~~~
STORY SERIES: Picture 6 of 8 for one children's picture book, "Walking Under the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots. Abdullah of the sea: a merman with a plain peach head and a simple smile, a bare chest with a turquoise-and-gold necklace and armbands, and a rainbow-scaled tail with yellow and orange fins. Colourful fish: orange, pink, blue, and purple, with jellyfish and sea turtles.
PLACE: Under the sea: a sandy path, teal stone arches and ruins, waving seaweed, colourful coral, bubbles, jellyfish, and light moving in pale ribbons.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Abdullah sees shells like little cups, crabs stepping sideways, and a turtle paddling past with slow dignity, while light moves in pale ribbons.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**782-slide-7**

~~~
STORY SERIES: Picture 7 of 8 for one children's picture book, "Walking Under the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots. Abdullah of the sea: a merman with a plain peach head and a simple smile, a bare chest with a turquoise-and-gold necklace and armbands, and a rainbow-scaled tail with yellow and orange fins.
PLACE: The seashore where the two friends meet, with rocks and bright blue water.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: Abdullah rises through the water and stands in the shallows, wet and smiling, holding a small shell for his children. The merman rests his arms on a rock.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

**782-slide-8**

~~~
STORY SERIES: Picture 8 of 8 for one children's picture book, "Walking Under the Sea." One artist draws every picture in the set.
REFERENCES: The first attached picture is the title card. It sets the style and the characters. The second attached picture is slide 1 of this series. Match it as closely as the title card. The last attached picture is an old painting. Use it only for the story, never for its painting style.
STYLE: Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in every picture.
CHARACTERS (look exactly the same in every picture they appear in): Abdullah of the land: a blocky figure with a plain yellow head and a simple smile, wearing a shiny golden suit with turquoise, purple, and gold patterns, a gold belt, and gold boots.
PLACE: Abdullah's home at night, with his wife and children.
STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera.
CAMERA: Medium-wide shot.
MOMENT: At home Abdullah tells his wife and children about walking under the sea, and the children ask him to tell it twice.
RULES: Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. No caption, no title, no border, and no watermark. Landscape 3:2.
~~~

</details>

