#!/usr/bin/env python3
"""Append v2 Play-slide prompts for the 18 remaining voiced stories."""

from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "prompts" / "play-slides.md"

LOCK = (
    "Blocky Roblox avatars, cylinder limbs, block heads, simple smiles, bright plastic materials, "
    "saturated colour. Cover every body from neck to ankle. Make the moment funny and safe for bedtime: "
    "no blood, no wounds, no weapons aimed at anyone. No lettering, no signs, no Zzz, no caption, no title, "
    "no border, and no watermark."
)


def prompt(beat: str, keep: str, first: bool, orientation: str, extra: str = "") -> str:
    parts = [
        "The first attached picture is the Roblox title card for this story. Match its faces, clothes, colours, and toy-block look.",
        keep,
    ]
    if not first:
        parts.append(
            "If a second picture is attached, it is the previous approved slide from this same story. "
            "Keep the same characters and places. Do not copy the previous slide's composition."
        )
    parts.append(
        "If a Burton picture is attached, use it only as a story reference. Do not copy its painting style. "
        f"Draw a brand-new wordless scene. Use {orientation}. {LOCK}"
    )
    if extra:
        parts.append(extra)
    parts.append(f"Scene beat: {beat}")
    return " ".join(parts)


STORIES = [
    {
        "image": 4,
        "age": "5+",
        "title": "Shahrazad’s Brave Offer",
        "source": "004-v01-shahrazad-tells-father-will-marry.png",
        "keep": "Keep Shahrazad in the blue-and-gold dress with gold stars in her dark hair, and the grey-bearded wazir in the beige turban and brown patterned robe, exactly as on the title card. Do not add a king unless the beat names the palace from outside.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 3, "A pale palace by the sea at dawn. A bride walks home with a basket of dates. The streets are quiet, with no wedding music. Shahrazad and the wazir are not in this wide palace view.", "The city grows quiet under the king’s strange rule."),
            (4, 6, "Night courtyard. The grey-bearded wazir sits alone, too heavy-hearted to eat, lamps glowing, an untouched supper beside him.", "The wazir sits at night and will not eat."),
            (7, 12, "Shahrazad stands calm, chin up, and tells her father she will marry the king and keep a story going until dawn. Books and lanterns match the title card.", "Shahrazad tells her father she will go to the palace."),
            (13, 16, "The wazir paces the courtyard and refuses. Shahrazad stays still and sure. Do not repeat the pointing pose from the previous slide.", "The wazir fears the dawn, and Shahrazad stays sure."),
            (17, 19, "Dunyazad, a younger girl in a simpler dress, comes in with a lamp and offers to go with her sister. Shahrazad and the wazir turn toward her.", "Dunyazad offers to ask for the next part of every tale."),
            (20, 22, "The wazir kisses Shahrazad’s forehead and agrees to take her to the palace. The fountain ticks in the courtyard.", "The wazir agrees to take Shahrazad to the palace."),
            (23, 25, "Shahrazad stays by the fountain and looks toward distant palace roofs under the night sky, ready for the first long night of stories.", "Shahrazad looks toward the palace, ready to try."),
        ],
    },
    {
        "image": 5,
        "age": "2+",
        "title": "The Bull Who Wanted a Day Off",
        "source": "005-v01-merchant-overhears-bull-ass-talking.png",
        "keep": "Keep the merchant in the orange robe and tan turban, the brown bull with horns, and the grey donkey, exactly as on the title card. Do not fill the stalls with Easter eggs.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 2, "A wooden cow-house. The tired brown bull stands in a rough stall. The grey donkey rests in a clean stall with sweet hay.", "The bull works hard, and the donkey rests."),
            (3, 7, "The merchant peeks from the cow-house door, startled and amused, while the bull complains to the donkey. Match the title-card doorway.", "The merchant overhears the bull and the donkey."),
            (8, 9, "The bull lies down in a dusty field and will not pull the plough. Farm hands tug the wooden yoke. The donkey is not in the field.", "The bull lies down and will not plough."),
            (10, 12, "The grey donkey pulls the plough in the hot sun, tired and cross. Far back, the bull rests in the stall.", "The donkey has to pull the plough all day."),
            (13, 18, "Night cow-house under a bright moon. The donkey warns the bull. In the same wide view, morning light shows the bull walking gladly toward the field.", "The donkey changes his advice, and the bull goes back to work."),
        ],
    },
    {
        "image": 10,
        "age": "3+",
        "title": "The Fisherman’s First Catch",
        "source": "010-v01-poor-fisherman-hauls-up-net.png",
        "keep": "Keep the bald fisherman in patched grey clothes and the grey donkey, exactly as on the title card. Keep the wicker basket.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 3, "The old fisherman walks to a bright noon shore with his empty basket. Gulls stand on the wet sand. The donkey is not yet in the net.", "The fisherman walks to the noon shore."),
            (4, 8, "The fisherman casts his net. It opens like a flower over the bright water, then the lines go tight.", "The fisherman casts his net into the sea."),
            (9, 12, "He hauls the heavy net onto the sand. A surprised grey donkey is tangled in the meshes, comic and unhurt.", "The net comes up with a donkey inside."),
            (13, 17, "The wet donkey shakes spray in a circle, seaweed on one ear, and steps onto the sand. The fisherman holds the empty net.", "The wet donkey shakes off the sea."),
            (18, 23, "The fisherman laughs as the donkey nudges the empty basket, then trots up the shore path toward the town.", "The donkey trots home, and the basket stays empty."),
            (24, 28, "The fisherman sits mending his torn net and smiles at the bright water. The donkey is gone.", "The fisherman mends his net and smiles."),
        ],
    },
    {
        "image": 11,
        "age": "5+",
        "title": "Smoke from the Copper Jar",
        "source": "011-v01-smoke-rises-copper-jar.png",
        "keep": "Keep the bald fisherman in the beige robe and the huge comic grey-blue smoke-giant with lamp eyes, exactly as on the title card. Keep the copper jar.",
        "orientation": "landscape 3:2, except the rising smoke-giant, which is portrait 2:3 so the smoke can climb.",
        "slides": [
            (1, 4, "The fisherman’s first casts lie on the shore: a wet donkey walking away and a muddy jar. Still no fish in the basket.", "The first casts bring a donkey and a muddy jar."),
            (5, 8, "On the fourth cast the fisherman hauls up a sealed copper jar with a lead cap. He kneels to work the cap.", "The fourth cast brings a sealed copper jar."),
            (9, 11, "The jar is open. A thin thread of smoke rises from the mouth. The fisherman leans back, surprised.", "A thread of smoke rises from the jar."),
            (12, 14, "The smoke climbs higher than the palms and gathers into a huge comic smoke-giant. The kneeling fisherman looks tiny below.", "The smoke becomes a huge comic giant.", "portrait 2:3"),
            (15, 18, "The giant bends down, lamp-eyes blinking, and speaks to the startled fisherman on the sand.", "The giant bends down and speaks."),
            (19, 21, "Fisherman and giant stand silent on the shore while waves come in and go out. The empty jar sits between them.", "They stand silent while the waves come in."),
            (22, 23, "The last smoke joins the giant. The empty copper jar lies quiet on the sand, lid beside it.", "The empty jar lies quiet on the sand."),
        ],
    },
    {
        "image": 12,
        "age": "3+",
        "title": "Back in the Jar",
        "source": "012-v01-fisherman-claps-lead-seal-back.png",
        "keep": "Keep the bald smiling fisherman in the brown robe and the copper jar, exactly as on the title card. The jinni is comic rainbow-tinted smoke, more loud than cruel.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 4, "The shore is cluttered with a donkey, a muddy jar, and broken pots from the first casts. The fisherman’s basket is still empty.", "The first casts bring no fish."),
            (5, 8, "The fisherman hauls up a sealed copper jar and works the lead cap loose on the rocks.", "He hauls up a sealed copper jar."),
            (9, 13, "Smoke pours from the jar and becomes a huge comic jinni. The fisherman looks up, small and brave.", "Smoke becomes a huge comic jinni."),
            (14, 19, "The fisherman asks how such a giant fitted in the little jar. The jinni boasts, puffing taller.", "The fisherman asks how the giant fitted in the jar."),
            (20, 22, "The jinni turns back into smoke and pours into the jar. The fisherman claps the lid on, grinning, as on the title card.", "The fisherman seals the jinni back in the jar."),
            (23, 27, "The fisherman sits calm beside the sealed jar, then lifts it into his basket to carry home.", "He carries the sealed jar home."),
        ],
    },
    {
        "image": 28,
        "age": "5+",
        "title": "The Magnet Mountain",
        "source": "028-v01-ajib-climbs-black-magnet-mountain.png",
        "keep": "Keep the crowned boy king in the blue robe with gold trim, the black magnet mountain, and flying iron nails, exactly as on the title card.",
        "orientation": "landscape 3:2, except the climb, which is portrait 2:3 so the black steps can rise.",
        "slides": [
            (1, 3, "King Ajib sails with wooden ships toward green islands on a fair sea. No magnet mountain yet.", "King Ajib sails toward the green islands."),
            (4, 7, "A look-out points at a dark mountain. The captain warns the crew. Iron nails begin to twitch toward the rock.", "A dark mountain waits ahead."),
            (8, 10, "The ships come under the Magnet Mountain. Nails fly out and planks open on the rough sea. No blood.", "Nails fly to the Magnet Mountain."),
            (11, 12, "Ajib clings to a floating plank and crawls onto the black stone shore. Broken toy-like ships sit in the waves.", "Ajib crawls onto the black shore."),
            (13, 14, "Ajib stands at the foot of the Magnet Mountain and begins to climb the black steps, crown still on.", "Ajib begins to climb the Magnet Mountain.", "portrait 2:3"),
            (15, 15, "At the summit a yellow dome and a brass horseman wait, quiet against the sky. Ajib looks up at them.", "A yellow dome waits at the top."),
            (16, 16, "Ajib looks out from the top. The ships are gone. The humming black mountain sits behind him.", "Ajib looks out from the mountain top."),
        ],
    },
    {
        "image": 151,
        "age": "2+",
        "title": "The Hedgehog and the Dates",
        "source": "151-v03-pigeons-shake-down-dates-hedgehog.png",
        "keep": "Keep the brown hedgehog, the two grey-and-purple pigeons, and the date palm, exactly as on the title card. Do not add the egg-shaped people from the title card.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 2, "A hedgehog looks up at a tall date-palm where two pigeons sit in a nest. Dates hang out of his reach.", "The hedgehog looks up at the date-palm."),
            (3, 7, "A wood-pigeon flies down to a lower branch and talks kindly with the hedgehog at the foot of the palm.", "The pigeon comes down to talk."),
            (8, 10, "Two pigeons shake the palm branches. Dates rain down onto the ground around the hedgehog.", "The pigeons shake dates from the palm."),
            (11, 12, "The hedgehog gathers fallen dates into his den while the pigeons flap above, pleased.", "The hedgehog gathers the fallen dates."),
            (13, 14, "Evening. The hedgehog sits round and satisfied at his den with a store of dates. The pigeons rest in the nest.", "The hedgehog rests beside his store of dates."),
        ],
    },
    {
        "image": 236,
        "age": "5+",
        "title": "The Flying Couch",
        "source": "236-v04-church-husn-maryam-rubs-jewels.png",
        "keep": "Keep Husn Maryam in the blue-and-gold dress with the gold headband, Zubaydah in cream, Ala al-Din in maroon, and the red flying couch, exactly as on the title card.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 4, "Princess Husn Maryam meets Ala al-Din and Zubaydah in a quiet courtyard by the sea. The couch is not flying yet.", "Husn Maryam meets the two travellers."),
            (5, 9, "She holds up a shining blue jewel. A cushioned red couch appears on the courtyard stones.", "A red couch appears on the stones."),
            (10, 13, "The three sit on the couch as it lifts lightly over a church roof and the city. Curtains flutter.", "The couch lifts over the city."),
            (14, 16, "The couch travels smoothly under stars and a thin moon toward a quiet valley. Do not repeat the close palace flying pose.", "The couch flies on under the moon."),
            (17, 20, "They rest in the valley, eat, and Zubaydah plays a lute before they choose Alexandria.", "They rest, and Zubaydah plays a tune."),
            (21, 23, "The couch rises a second time and sets them down near the lights of Alexandria.", "The couch sets them down by the city lights."),
            (24, 27, "The couch fades. The three friends sit by a small fire and watch the moon.", "The friends watch the moon by a small fire."),
        ],
    },
    {
        "image": 256,
        "age": "3+",
        "title": "The Bag of Bread and Olives",
        "source": "256-v04-kazi-orders-disputed-bag-opened.png",
        "keep": "Keep the grey-bearded Kazi in the grey turban and blue robe, the two claimants, and the bag of bread, lemon, cheese, and olives, exactly as on the title card.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 5, "Night palace. The sleepless Caliph sits with Ja’afar and sends for a storyteller. Lamps glow. No bag yet.", "The sleepless Caliph sends for a tale."),
            (6, 10, "In a busy street, Ali the Persian and a hill man argue over one bag. People point them toward the Kazi.", "Two men argue over one bag."),
            (11, 18, "In court the two men shout and wave, claiming treasures that could never fit in one bag. The Kazi listens.", "They claim treasures that could never fit."),
            (19, 23, "The Kazi orders the bag opened. Everyone leans in to look. The bag is still closed.", "The Kazi orders the bag opened."),
            (24, 26, "The bag opens. Only bread, a lemon, cheese, and olives tumble out, as on the title card.", "Only bread, cheese, and olives tumble out."),
            (27, 28, "The Caliph laughs on his cushions. The heavy night feeling is gone.", "The Caliph laughs, and the night feels lighter."),
        ],
    },
    {
        "image": 343,
        "age": "3+",
        "title": "The Man in the Halter",
        "source": "343-v05-simpleton-turns-finds-halter-mans.png",
        "keep": "Keep the boy in the red-and-white striped shirt and blue trousers, the man in the tan robe, the rope halter, and the grey donkey, exactly as on the title card. Do not add Easter eggs.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 5, "The simple man leads a grey donkey by a halter along a sunny road. Two sharpers watch from the side.", "The simple man leads his donkey down the road."),
            (6, 9, "One sharper slips the donkey free. The other puts the empty halter over his own head.", "A sharper puts the empty halter on himself."),
            (10, 14, "The simple man tugs the rope, turns around, and finds a man standing in the halter, both surprised.", "He turns and finds a man in the halter."),
            (15, 22, "The sharper tells a wondrous tale, hands lifted, claiming he used to be the donkey. The simple man listens, amazed.", "The sharper says he used to be the donkey."),
            (23, 26, "The kind simple man lifts off the halter and lets the stranger go. The donkey is not in sight.", "The simple man lifts the halter and lets him go."),
            (27, 31, "The simple man walks home alone with the empty halter over his arm.", "He walks home with the empty halter."),
        ],
    },
    {
        "image": 344,
        "age": "3+",
        "title": "The Ass Who Came Back",
        "source": "344-v05-market-simpleton-finds-own-ass.png",
        "keep": "Keep the boy in the blue coat, orange tunic, and white turban, and the grey donkey with the nick in one ear, exactly as on the title card. Do not fill the stalls with Easter eggs.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 5, "On the road the simple man finds a man in a halter claiming to be his donkey. The real donkey is gone.", "A man in a halter claims to be the donkey."),
            (6, 10, "At home his wife hears the tale, then sends him to market with a purse to buy a donkey.", "His wife sends him to market for a donkey."),
            (11, 15, "In the busy market he spots his own grey donkey, nick in one ear, waiting to be sold.", "He finds his own donkey in the market."),
            (16, 20, "He leans close and whispers into the donkey’s ear, one finger at his lips, as on the title card.", "He whispers into the donkey’s ear."),
            (21, 25, "He walks away with his purse still shut. Later he tells his wife he found their donkey.", "He walks away with his purse still shut."),
            (26, 28, "Night. He hangs the old halter on its peg. The stall is still empty.", "The old halter hangs on its peg."),
        ],
    },
    {
        "image": 387,
        "age": "5+",
        "title": "Checkmate",
        "source": "387-v05-tawaddud-checkmates-chess-expert-third.png",
        "keep": "Keep Tawaddud in the blue dress with long black hair, the grey-haired chess expert in the brown robe, and the Caliph in the white turban and blue-and-gold robe, exactly as on the title card. Do not add a kitten unless it sits quietly in a corner.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 3, "Tawaddud stands in the Caliph’s hall as the chess expert arrives in a tall hat and fine cloak.", "The chess expert comes into the Caliph’s hall."),
            (4, 5, "Tawaddud and the expert sit at the chessboard. She quietly drives his king into a corner.", "Tawaddud drives the expert’s king into a corner."),
            (6, 8, "They play a second careful game. Tawaddud offers a wager for a third. The Caliph watches from his couch.", "They play a second game, then a wager."),
            (9, 11, "Tawaddud gives up queen, rook, and knight. Those pieces sit off the board. The empty squares look strange.", "She gives up queen, rook, and knight."),
            (12, 13, "Tawaddud checkmates the expert a third time. His hat sits slightly crooked. She stays calm.", "Tawaddud checkmates the expert a third time."),
            (14, 23, "The expert lays his hat and cloak beside the board. The Caliph sends a fresh cloak.", "The expert lays his hat and cloak by the board."),
            (24, 24, "Later Tawaddud walks in the palace garden and remembers the quiet chess moves. The hall is behind her.", "Tawaddud walks in the garden after the games."),
        ],
    },
    {
        "image": 512,
        "age": "6+",
        "title": "A Palace in One Night",
        "source": "512-v06-al-raad-al-kasif-jinn.png",
        "keep": "Keep Judar in the blue robe and blue turban, the translucent blue jinni with gold trim, Judar’s mother in purple, and the golden palace, exactly as on the title card. Tiny helper figures may appear only as distant builders.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 3, "Judar comes home to Cairo holding a plain seal-ring. The street is ordinary. No palace yet.", "Judar comes home with a plain seal-ring."),
            (4, 6, "His mother welcomes him. The family shares a simple supper on mats in a small house.", "The family shares a simple supper."),
            (7, 9, "Judar rubs the ring. Tall Al-Ra’ad appears, bending under the ceiling beam, friendly and huge.", "Judar rubs the ring, and the jinni comes."),
            (10, 13, "Judar asks for a golden palace. The jinni sinks into the floor as the family stares.", "Judar asks the jinni for a golden palace."),
            (14, 16, "Night. Helpers raise golden walls and hang doors under the moon. The family is asleep inside the old house.", "Helpers raise the palace under the moon."),
            (17, 19, "Morning. A golden palace stands where empty ground was the night before. The family stares from the doorway.", "A golden palace stands in the morning."),
            (20, 24, "The family walks the cool halls, then climbs to the roof as Cairo lamps come on.", "They walk the halls, then watch Cairo lamps."),
            (25, 30, "Judar’s mother blesses the new home. The palace stands quiet under the stars.", "The new palace stands quiet under the stars."),
        ],
    },
    {
        "image": 745,
        "age": "3+",
        "title": "The Jar of Butter",
        "source": "745-v09-fakir-raises-staff-beat-son.png",
        "keep": "Keep the Fakir with the grey beard, brown-and-orange robe, wooden staff, and hanging butter jar, exactly as on the title card. Do not add the goat, the mice, or any extra animals.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 3, "The Fakir hangs a full jar of butter above his bed and sits with his staff across his knees. The jar is whole.", "The Fakir hangs the jar of butter above his bed."),
            (4, 8, "He daydreams with half-closed eyes. Soft dream pictures of a ewe, a flock, land, and a fine house float above him. The jar is still whole.", "He daydreams of flocks, land, and a fine house."),
            (9, 14, "In the dream he scolds an imaginary boy and wags his staff in the air. The boy is faint and dreamlike. The jar still hangs whole.", "He pretends to scold an imaginary boy."),
            (15, 18, "The staff swings up, strikes the hanging jar, and butter spills over his hair and beard. Comic, not scary.", "The staff strikes the jar, and butter spills."),
            (19, 23, "The Fakir sits still, dripping butter, then laughs at the vanished dream. The broken jar pieces lie on the floor.", "He sits dripping, then laughs at the dream."),
            (24, 28, "A servant brings a basin of water. Later the Fakir sits in the sun with his staff across his knees and makes no more grand plans. The hook above the bed is empty.", "He sits in the sun and makes no more grand plans."),
        ],
    },
    {
        "image": 754,
        "age": "3+",
        "title": "The Blind Man and the Cripple",
        "source": "754-v09-blind-man-bears-cripple-back.png",
        "keep": "Keep the blind man in the brown robe and brown turban, and the smiling cripple in the blue vest, exactly as on the title card. Keep the blocky fruit garden.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 4, "The two friends rest in a kind person’s fruit garden. The blind man sits. The cripple sits beside him. Fruit hangs overhead.", "The two friends rest in a fruit garden."),
            (5, 11, "The cripple looks up at ripe fruit he cannot reach. An overseer reminds them to keep the trees whole.", "The fruit hangs high, out of easy reach."),
            (12, 14, "The blind man carries the cripple on his shoulders so they can reach the fruit together, as on the title card.", "The blind man carries his friend to the fruit."),
            (15, 18, "They walk from tree to tree. The cripple picks fruit and points the way. The blind man walks steadily.", "Together they pick fruit from tree to tree."),
            (19, 22, "They rest in the shade with fruit in their laps, smiling after the shared walk.", "They rest in the shade with fruit in their laps."),
            (23, 28, "The overseer brings water. The two friends make ready to travel on.", "The overseer brings water, and they travel on."),
        ],
    },
    {
        "image": 825,
        "age": "3+",
        "title": "The Honey Cake",
        "source": "825-v10-fatimah-demands-vermicelli-cake-dressed.png",
        "keep": "Keep Ma’aruf in the grey turban and brown robe, Fatimah in the red-and-gold dress, and the tall honey cake, exactly as on the title card. Do not add the mouse unless it stays tiny in a corner.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 3, "Ma’aruf the cobbler sits in his small shop. Fatimah stands in the doorway. No cake yet.", "Ma’aruf sits in his small cobbler shop."),
            (4, 9, "Fatimah asks for a honey cake. Ma’aruf turns out an empty purse. A single button falls, as on the title card.", "Fatimah asks for a honey cake."),
            (10, 16, "Ma’aruf waits in the shop for work that does not come. His purse is empty. He looks hungry.", "Ma’aruf waits for work that does not come."),
            (17, 20, "He stops at a cake stall, looks at a shining honey cake, and walks on without it.", "He looks at the honey cake and walks on."),
            (21, 26, "Fatimah meets him at the door. His hands hold no parcel. The empty purse sits on the table.", "He comes home with no honey cake."),
            (27, 30, "The lamp is lit. They sit together and agree to try again tomorrow for a honey cake.", "They agree to try again tomorrow."),
        ],
    },
    {
        "image": 904,
        "age": "3+",
        "title": "The Boys Who Played Judge",
        "source": "904-s03-moonlight-boy-playing-kazi-tastes.png",
        "keep": "Keep the boy-judge in the teal robe and cream turban, the other boys in bright robes, and the jar of olives, exactly as on the title card. Night scenes keep the moon and lanterns.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 4, "Ali Khwajah hides gold under olives in a jar and leaves the closed jar with a merchant friend.", "Ali Khwajah leaves a jar of olives with a friend."),
            (5, 8, "Years later he returns, opens the jar, and finds only fresh olives and no gold. He looks puzzled.", "He opens the jar and finds only olives."),
            (9, 12, "The Caliph walks Baghdad in disguise at night, lanterns glowing, listening in the streets.", "The Caliph walks Baghdad in disguise."),
            (13, 17, "Moonlit boys play at judge on a rug. The boy-judge asks to see the jar of olives.", "Moonlit boys play at judge."),
            (18, 23, "The boy-judge and the play olive-sellers taste the olives, very serious and very small.", "The boys taste the olives from the jar."),
            (24, 27, "The children declare the olives fresh. The hidden Caliph watches from the shadow of an arch.", "The hidden Caliph watches the children judge."),
        ],
    },
    {
        "image": 908,
        "age": "2+",
        "title": "The Ivory Tube",
        "source": "908-s03-prince-ali-looks-ivory-tube.png",
        "keep": "Keep Prince Ali in the blue-and-gold robe and jewelled turban, the ivory tube, and the grey-bearded broker, exactly as on the title card. A tiny palace may sparkle only inside the lens, never as lettering.",
        "orientation": "landscape 3:2 for every slide.",
        "slides": [
            (1, 3, "Prince Ali walks through the busy brick market of Shiraz among lamps, cloth, and brokers.", "Prince Ali walks through the market of Shiraz."),
            (4, 7, "A broker holds up a small ivory tube and names a huge price. Nearby shoppers laugh.", "A broker offers a small ivory tube."),
            (8, 11, "The broker calmly offers the ivory tube to Prince Ali on a shady bench.", "The broker offers the tube to Prince Ali."),
            (12, 13, "Prince Ali looks through the ivory tube. A faraway palace sparkles in the lens, as on the title card.", "Prince Ali sees a faraway palace in the tube."),
            (14, 17, "Prince Ali pays for the tube. Later he sits by a lamp, looking through it again with joy.", "Prince Ali keeps the ivory tube and looks again."),
        ],
    },
]


def render_story(story: dict) -> str:
    slides = story["slides"]
    lines = [
        f"## Image {story['image']}",
        f"- Age: {story['age']}",
        f"- Title: {story['title']}",
        f"- Scene slides: {len(slides)}",
        f"- New pictures: {len(slides)}",
        f"- Orientation: {story['orientation']}",
        f"- Style lock: `docs/tiles/{story['image']:03d}.jpg`",
        f"- Burton source: `{story['source']}`",
        f"- Keep: {story['keep']}",
        "",
    ]
    for index, slide in enumerate(slides, start=1):
        start, end, beat, caption = slide[:4]
        orientation = slide[4] if len(slide) > 4 else "landscape 3:2"
        para = f"{start}" if start == end else f"{start}–{end}"
        lines.extend(
            [
                f"### Slide {index}",
                f"- Paragraphs: {para}",
                "- Reuse existing scene: no",
                f"- Orientation: {orientation}",
                f"- Beat: {beat}",
                f"- Caption: {caption}",
                f"- Prompt: {prompt(beat, story['keep'], index == 1, orientation)}",
                "",
            ]
        )
    return "\n".join(lines)


def main() -> None:
    markdown = OUT.read_text(encoding="utf-8")
    if "## Image 4\n" in markdown or "## Image 745\n" in markdown:
        raise SystemExit("Round-2 stories are already in play-slides.md")
    head, _sep, _totals = markdown.partition("## Totals")
    head = head.replace(
        "This round covers ten stories: **020**, **143**, **148**, **149**, **307**, **440**, **443**, **444**, **676**, and **893**.",
        "This file covers the ten finished v2 stories, then the 18 remaining voiced stories remade in v2.",
    )
    new_count = sum(len(story["slides"]) for story in STORIES)
    body = head.rstrip() + "\n\n" + "\n".join(render_story(story) for story in STORIES)
    totals = (
        "## Totals\n\n"
        "- Stories with v2 prompts: 28\n"
        "- Existing v2 pictures kept: 48\n"
        f"- New pictures this round: {new_count}\n"
    )
    OUT.write_text(body + "\n" + totals, encoding="utf-8")
    print(f"wrote {OUT} ({new_count} new slides)")


if __name__ == "__main__":
    main()
