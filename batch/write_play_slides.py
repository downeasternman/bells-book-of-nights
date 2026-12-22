#!/usr/bin/env python3
"""Write prompts/play-slides.md for Phase 1 scene review."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROMPTS = ROOT / "prompts" / "cards-and-scenes.md"
OUT = ROOT / "prompts" / "play-slides.md"
CATALOG = json.loads((ROOT / "docs" / "catalog.json").read_text(encoding="utf-8"))
CATALOG_BY_ID = {item["image"]: item for item in CATALOG}

SCENE_COUNTS = {"2+": 5, "3+": 6, "5+": 7, "6+": 8}

SHARED = (
    "The attached picture is the story reference. Keep the people, animals, and key object of this beat. "
    "Redraw it as a brand-new Roblox-style scene picture. Use {orientation}. Blocky Roblox avatars, "
    "cylinder limbs, block heads, simple smiles, bright plastic materials, saturated colour. "
    "Cover every body from neck to ankle. Make the moment funny and safe for bedtime: no blood, no wounds, "
    "no weapons aimed at anyone. No lettering, no caption, no title, no border, and no watermark. "
    "Do not copy the reference painting style. Scene beat: {beat}"
)

# Each tuple: (paragraph_start, paragraph_end, beat, reuse_existing)
BEATS: dict[int, list[tuple[int, int, str, bool]]] = {
    4: [
        (1, 3, "King Shahryar’s pale palace by the sea; at dawn a bride is sent home with dates while the quiet streets lose their wedding music.", False),
        (4, 6, "The grey-bearded wazir sits in his courtyard at night, too heavy-hearted to eat, after finding no willing bride.", False),
        (7, 12, "Shahrazad, calm and chin up, tells her father she will marry the king and keep a story going until dawn.", True),
        (13, 16, "The wazir refuses, then paces; Shahrazad says fear is a poor lock on a good plan.", False),
        (17, 19, "Dunyazad comes in with a lamp and offers to go with her sister and ask for the next part of every tale.", False),
        (20, 22, "The wazir kisses Shahrazad’s forehead and agrees to take her to the palace.", False),
        (23, 25, "Shahrazad stays by the fountain and looks towards the palace roofs, ready for the first long night of stories.", False),
    ],
    5: [
        (1, 2, "A merchant’s cow-house: a tired bull in a rough stall beside a donkey in a clean stall with sweet hay.", False),
        (3, 7, "The merchant sits by the cow-house and overhears the bull complaining to the donkey, startled and amused.", True),
        (8, 9, "The bull lies down in the dusty field and will not pull the plough, while the farm hands tug the yoke.", False),
        (10, 12, "The donkey pulls the plough all day in the hot sun, tired and cross, while the bull rests in the stall.", False),
        (13, 18, "Night cow-house: the donkey warns the bull, and in the morning the bull walks gladly back to the field.", False),
    ],
    148: [
        (1, 2, "A crow and a cat sit as friends under a shady tree at the edge of a quiet meadow.", False),
        (3, 4, "A spotted leopard comes through the grass; the crow flies to the treetop and the cat stays by the trunk.", False),
        (5, 7, "The crow flies low and leads a pack of happy shepherds’ dogs across the meadow.", False),
        (8, 9, "The dogs rush in barking, the leopard runs off, and the cat is safe under the tree.", True),
        (10, 14, "The crow and the cat sit together again in the quiet evening meadow.", False),
    ],
    149: [
        (1, 3, "A mouse peeks from a snug hole in a merchant’s house while a flea tumbles in from the floor.", False),
        (4, 7, "The mouse welcomes the flea, and the two new friends rest together in the hole.", False),
        (8, 12, "The merchant counts shining gold coins by a lamp while the mouse and flea watch from the shadows.", False),
        (13, 14, "The flea nips the sleeping merchant, and the mouse carries the gold away while he sleeps outside.", True),
        (15, 17, "Morning: the merchant looks under his pillow and finds the gold gone, puzzled but unhurt.", False),
    ],
    151: [
        (1, 2, "A hedgehog looks up at a tall date-palm where two pigeons sit in a nest.", False),
        (3, 7, "A wood-pigeon flies down to talk kindly with the hedgehog at the foot of the palm.", False),
        (8, 10, "Two pigeons shake the palm branches and dates rain down onto the ground.", False),
        (11, 12, "The hedgehog gathers fallen dates into his den while the pigeons flap above, pleased.", True),
        (13, 14, "The hedgehog sits round and satisfied at his den with a store of dates.", False),
    ],
    908: [
        (1, 3, "Prince Ali walks through the busy brick market of Shiraz among lamps, cloth, and brokers. His hands are empty. He has not found the ivory tube yet.", False),
        (4, 7, "A broker holds up a small ivory tube and names a huge price while shoppers laugh.", False),
        (8, 11, "The broker calmly offers the ivory tube to Prince Ali on a shady bench.", False),
        (12, 13, "Prince Ali looks through the ivory tube and sees a faraway palace sparkle in the lens.", True),
        (14, 17, "Prince Ali pays for the tube and later sits by a lamp, looking through it again with joy.", False),
    ],
    10: [
        (1, 3, "An old fisherman walks to a bright noon shore with his basket, gulls on the wet sand.", False),
        (4, 8, "The fisherman casts his net; it opens like a flower and then will not come up.", False),
        (9, 12, "He hauls the heavy net ashore and a surprised donkey rolls out of the meshes.", True),
        (13, 17, "The wet donkey shakes spray in a circle, seaweed on one ear, and steps onto the sand.", False),
        (18, 23, "The fisherman laughs as the donkey nudges the empty basket, then trots up the shore path.", False),
        (24, 28, "The fisherman mends his torn net and smiles at the bright water, first strange catch gone home.", False),
    ],
    12: [
        (1, 4, "The fisherman’s first casts bring a donkey, a muddy jar, and broken pots, with no fish.", False),
        (5, 8, "On the fourth cast he hauls up a sealed copper jar and works the lead cap loose.", False),
        (9, 13, "Smoke pours from the jar and becomes a huge comic jinni who looks more loud than cruel.", False),
        (14, 19, "The fisherman asks how such a giant fitted in the little jar, and the jinni boasts.", False),
        (20, 22, "The jinni turns back into smoke and pours into the jar; the fisherman claps the lid on.", True),
        (23, 27, "The fisherman sits by the sealed jar, calm again, and carries it home in his basket.", False),
    ],
    143: [
        (1, 7, "A fox and a wolf share a den; the wolf takes the best place and bumps the fox aside.", False),
        (8, 12, "The fox finds a vineyard gap and sees leaves hiding a deep pit.", False),
        (13, 16, "The careful fox draws back from the hidden pit and thinks of a plan.", False),
        (17, 22, "The fox invites the hungry wolf to the vineyard gap where grapes shine beyond the wall.", False),
        (23, 26, "The wolf walks onto the leafy covering and drops into the pit, unhurt and cross.", True),
        (27, 33, "The fox sits at the rim while the dusty wolf sits in the pit among leaves.", False),
    ],
    256: [
        (1, 5, "The sleepless Caliph sits with Ja’afar and sends for Ali the Persian to tell a tale.", False),
        (6, 10, "Ali and a hill man argue in the street over a bag, and people send them to the Kazi.", False),
        (11, 18, "In court the two men shout wild lists of treasures that could never fit in one bag.", False),
        (19, 23, "The Kazi orders the bag opened while everyone leans in to look.", False),
        (24, 26, "The bag opens and only bread, a lemon, cheese, and olives tumble out.", True),
        (27, 28, "The Caliph laughs on his cushions, the heavy night feeling gone.", False),
    ],
    343: [
        (1, 5, "A simple man leads a grey donkey by a halter while two sharpers watch from the road.", False),
        (6, 9, "One sharper slips the donkey free; the other puts the empty halter over his own head.", False),
        (10, 14, "The simple man tugs the rope, turns around, and finds a man standing in the halter.", True),
        (15, 22, "The sharper tells a wondrous tale that he used to be the donkey.", False),
        (23, 26, "The kind simple man lifts off the halter and lets the stranger go.", False),
        (27, 31, "The simple man walks home alone with the empty halter over his arm.", False),
    ],
    344: [
        (1, 5, "The simple man is tricked again: a man in a halter claims to be his donkey.", False),
        (6, 10, "His wife hears the tale, and later sends him to market to buy a donkey.", False),
        (11, 15, "In the busy market he finds his own grey donkey, nick in one ear, waiting to be sold.", False),
        (16, 20, "He leans close and whispers into the donkey’s ear, finger ready at his lips.", True),
        (21, 25, "He walks away with his purse still shut and tells his wife he found their donkey.", False),
        (26, 28, "At night he hangs the old halter on its peg and sleeps, the stall still empty.", False),
    ],
    676: [
        (1, 5, "Poor Khalifah casts his net in the pale morning river and brings up only weed.", False),
        (6, 9, "On one more cast the net comes up with a one-eyed, limping ape sitting in the meshes.", True),
        (10, 13, "Khalifah lifts the wet ape onto the bank; the ape sits lame-legged and watching.", False),
        (14, 19, "The ape speaks clearly and asks Khalifah not to strike him.", False),
        (20, 24, "Khalifah ties the ape gently by a tree, and the ape points back to the river.", False),
        (25, 30, "Khalifah stands ready for one more cast while the ape watches from the bank.", False),
    ],
    745: [
        (1, 3, "A Fakir hangs a jar of butter above his bed and sits with his staff across his knees.", False),
        (4, 8, "He daydreams of selling the butter, buying flocks, land, a fine house, and a son.", False),
        (9, 14, "In the dream he scolds an imaginary boy and wags his staff in the air.", False),
        (15, 18, "The staff swings up, strikes the hanging jar, and butter spills over his hair and beard.", True),
        (19, 23, "The Fakir sits still, dripping butter, then laughs at the vanished dream.", False),
        (24, 28, "A servant brings water; later the Fakir sits in the sun and makes no more grand plans.", False),
    ],
    754: [
        (1, 4, "A blind man and a cripple travel together and rest in a kind person’s fruit garden.", False),
        (5, 11, "The cripple longs for ripe fruit overhead; the overseer reminds them to keep the trees whole.", False),
        (12, 14, "The blind man carries the cripple on his shoulders so they can reach the fruit together.", True),
        (15, 18, "They walk from tree to tree, the cripple picking fruit and guiding the way.", False),
        (19, 22, "They rest in the shade with fruit in their laps, smiling after the shared walk.", False),
        (23, 28, "The overseer brings water, and the two friends make ready to travel on.", False),
    ],
    825: [
        (1, 3, "Ma’aruf the cobbler sits in his small shop while Fatimah stands in the doorway.", False),
        (4, 9, "Fatimah asks for a honey cake; Ma’aruf turns out an empty purse with only a button.", True),
        (10, 16, "Ma’aruf waits for work that does not come, hungry, with no coins for bread.", False),
        (17, 20, "He stops at the cake stall, looks at the shining honey cake, and walks on without it.", False),
        (21, 26, "Fatimah meets him at the door; his hands hold no parcel, and the purse sits empty on the table.", False),
        (27, 30, "The lamp is lit; they agree to try again tomorrow for a honey cake with honey.", False),
    ],
    893: [
        (1, 5, "Hasan twists rope in Baghdad while two friends decide to test his fortune with gold.", False),
        (6, 8, "Hasan hides most of the gold in his turban and buys hemp and meat in the market.", False),
        (9, 12, "A kite swoops at the meat; Hasan waves it off and his turban slips to the ground.", False),
        (13, 16, "The kite snatches the turban and flies over the roofs while the market crowd shouts.", True),
        (17, 20, "Hasan stands bareheaded in the street, then walks home with hemp and meat.", False),
        (21, 23, "Later he ties a new turban tighter and looks up whenever a bird crosses the street.", False),
    ],
    904: [
        (1, 4, "Ali Khwajah hides gold under olives in a jar and leaves it with a merchant friend.", False),
        (5, 8, "Years later he returns, opens the jar, and finds only fresh olives and no gold.", False),
        (9, 12, "The case goes to the Kazi, then to the Caliph, who walks Baghdad in disguise at night.", False),
        (13, 17, "Moonlit boys play at judge; the boy-judge asks to see the jar of olives.", False),
        (18, 23, "The boy-judge and the play olive-sellers taste the olives, very serious and very small.", True),
        (24, 27, "The children declare the olives fresh, and the hidden Caliph watches from the shadow.", False),
    ],
    11: [
        (1, 4, "The fisherman’s first casts bring a donkey and a muddy jar, and still no fish.", False),
        (5, 8, "On the fourth cast he brings up a sealed copper jar with a lead cap.", False),
        (9, 11, "He opens the jar; a thread of smoke rises from the mouth.", False),
        (12, 14, "The smoke climbs higher than the palms and gathers into a huge comic smoke-giant.", True),
        (15, 18, "The giant bends down, lamp-eyes blinking, and speaks to the startled fisherman.", False),
        (19, 21, "Fisherman and giant stand silent on the shore while waves come in and go out.", False),
        (22, 23, "The last smoke joins the giant, and the empty copper jar lies quiet on the sand.", False),
    ],
    20: [
        (1, 2, "A Sultan finds a quiet black palace and a young prince whose legs are still stone.", False),
        (3, 5, "The prince tells how the city became a lake and the people became coloured fish.", False),
        (6, 9, "The Sultan, in disguise, follows the sorceress toward the lake at dawn.", False),
        (10, 12, "Coloured fish rise from the lake and change back into people.", True),
        (13, 15, "The water draws back and the drowned city returns, streets wet and shining.", False),
        (16, 18, "The prince walks on his own feet and thanks the Sultan in the restored streets.", False),
        (19, 19, "Evening lamps shine in every window while the prince and Sultan watch the city breathe.", False),
    ],
    28: [
        (1, 3, "King Ajib sails with ten ships toward green islands on a fair sea.", False),
        (4, 7, "A look-out sees a dark mountain; the captain warns that iron nails fly to the rock.", False),
        (8, 10, "The ships come under the Magnet Mountain; nails fly out and planks open on the rough sea.", False),
        (11, 12, "Ajib clings to a floating plank and crawls onto the black stone shore.", False),
        (13, 14, "Ajib stands at the foot of the Magnet Mountain and begins to climb.", True),
        (15, 15, "At the summit a yellow dome and a brass horseman wait, quiet against the sky.", False),
        (16, 16, "Ajib looks out from the top, ships gone, the humming mountain behind him.", False),
    ],
    236: [
        (1, 4, "Princess Husn Maryam meets Ala al-Din and Zubaydah in a quiet courtyard by the sea.", False),
        (5, 9, "She draws a shining jewel, speaks, and a cushioned couch appears on the stones.", False),
        (10, 13, "The three sit on the couch and it lifts lightly over the church roof and city.", True),
        (14, 16, "The couch travels smoothly under stars and a thin moon toward a quiet valley.", False),
        (17, 20, "They rest, eat, and Zubaydah plays a soft tune before they choose Alexandria.", False),
        (21, 23, "The couch rises a second time and sets them down near the lights of the city.", False),
        (24, 27, "The couch fades; the three friends sit by a small fire and watch the moon.", False),
    ],
    307: [
        (1, 3, "Three sages bring gifts to King Sabur; the Persian offers a black ebony horse.", False),
        (4, 6, "The ebony horse stands in the palace court while the crowd whispers and waits.", False),
        (7, 9, "The sage turns a small pin and the wooden horse soars smoothly into the sky.", True),
        (10, 12, "King Sabur laughs with delight as the horse curves over gardens and the river.", False),
        (13, 15, "The horse lands gently; the king touches the warm wooden neck.", False),
        (16, 18, "At night the covered horse stands in a quiet hall while a page looks at the stirrup.", False),
        (19, 20, "Stars come out over the palace, the same sky that held a flying wooden horse.", False),
    ],
    387: [
        (1, 3, "Tawaddud stands in the Caliph’s hall as the chess expert arrives in a tall hat and fine cloak.", False),
        (4, 5, "Tawaddud and the expert sit at the chessboard; she quietly drives his king into a corner.", False),
        (6, 8, "They play a second careful game, then Tawaddud offers a wager for a third.", False),
        (9, 11, "She gives up queen, rook, and knight; the empty squares look strange.", False),
        (12, 13, "Tawaddud checkmates the expert a third time; his hat sits slightly crooked.", True),
        (14, 17, "The expert lays his hat and cloak beside the board; the Caliph sends a fresh cloak.", False),
        (18, 24, "The hall grows quiet; later Tawaddud walks in the garden and remembers quiet chess moves.", False),
    ],
    440: [
        (1, 3, "Sindbad sails from Bassorah and later sees a green island like a garden.", False),
        (4, 6, "Sindbad walks inland among trees while the captain suddenly shouts from the ship.", False),
        (7, 9, "The island shivers; people run for the boats as the sand begins to sink.", False),
        (10, 12, "Sindbad reaches the beach too late; the island is gone and he is alone in the waves.", True),
        (13, 14, "A great wooden washing tub bumps his arm, and he clings to it as the ship vanishes.", False),
        (15, 16, "Night stars shine while Sindbad talks to the tub and keeps holding on.", False),
        (17, 18, "The tub drifts to a high green island; Sindbad catches a low branch.", False),
        (19, 19, "He rests, the tub still floating, the quiet shore waiting.", False),
    ],
    443: [
        (1, 2, "Sindbad finds a huge white egg like a dome, and a giant Rukh asleep over it.", False),
        (3, 4, "He ties his turban around the Rukh’s leg and waits under the stars.", False),
        (5, 6, "At dawn the Rukh rises and flies; Sindbad goes with it as the island drops away.", True),
        (7, 9, "From the sky he sees tiny islands and a toy-like ship far below.", False),
        (10, 11, "The Rukh descends to a hillside; Sindbad unties himself and winds the crumpled turban back on.", False),
        (12, 12, "He sits on a warm rock and eats a fruit, legs odd after the long ride.", False),
        (13, 13, "He thanks the empty sky where the Rukh has gone.", False),
        (14, 14, "Ordinary birds sing; Sindbad rests safe on solid ground.", False),
    ],
    444: [
        (1, 2, "Sindbad looks down into a valley whose floor glitters with diamonds.", False),
        (3, 5, "He walks the quiet valley, fills a few pockets, and sleeps in a narrow cave.", False),
        (6, 7, "A bundle of meat falls from the sky onto the diamonds; Sindbad understands the merchants’ trick.", False),
        (8, 9, "An eagle seizes the meat and Sindbad clings underneath as they rise from the valley.", True),
        (10, 12, "The eagle lands on the height; merchants shout and Sindbad stands up among them.", False),
        (13, 15, "Sindbad tells the surprised merchants how the eagle brought him out.", False),
        (16, 17, "The company camps beyond the peaks and shares bread and dates.", False),
        (18, 18, "In the morning Sindbad walks on with the merchants, no longer alone.", False),
    ],
    512: [
        (1, 3, "Judar comes home to Cairo with a plain seal-ring that can call a servant.", False),
        (4, 6, "His mother welcomes him; the family shares a simple supper on mats.", False),
        (7, 9, "Judar rubs the ring and tall Al-Ra’ad appears, bending under the beam.", False),
        (10, 13, "Judar asks for a golden palace; the jinni sinks into the floor as the family stares.", False),
        (14, 16, "While they sleep, helpers raise walls and hang doors under the moon.", False),
        (17, 19, "In the morning a golden palace stands where empty ground was the night before.", True),
        (20, 24, "The family walks the cool halls, then climbs to the roof as Cairo lamps come on.", False),
        (25, 30, "Judar’s mother blesses the new home; the palace stands quiet under the stars.", False),
    ],
    782: [
        (1, 3, "A fisherman and a merman sit talking, fruit and jewels between sand and shallows.", False),
        (4, 7, "The merman dives away and returns with a small jar of magic ointment.", False),
        (8, 12, "Abdullah rubs the yellow ointment on his hands, face, feet, and arms.", False),
        (13, 16, "He steps into the shallows, goes under, opens his eyes, and laughs bubbles on the sandy bottom.", False),
        (17, 20, "The two friends walk the sea floor while fish turn aside and the surface shines like a tent.", True),
        (21, 23, "They pass shells, sideways crabs, and a slow turtle in pale ribbons of light.", False),
        (24, 26, "From a rise of rock Abdullah looks back along the blue road, then gathers a small shell.", False),
        (27, 33, "He returns to the sand, tells his children the tale, and sleeps remembering the tent of water.", False),
    ],
}


def load_meta() -> dict[int, dict]:
    markdown = PROMPTS.read_text(encoding="utf-8")
    meta = {}
    for block in re.split(r"^### Image ", markdown, flags=re.M)[1:]:
        number = int(block.split("\n", 1)[0].strip())
        ratio = re.search(r"^- Scene ratio: (.*)$", block, re.M).group(1).strip()
        source = re.search(r"^- Source: `(.*)`$", block, re.M).group(1)
        meta[number] = {
            "ratio": ratio,
            "orientation": "portrait 2:3" if ratio == "2:3" else "landscape 3:2",
            "source": source,
        }
    return meta


def main() -> None:
    meta = load_meta()
    lines = [
        "# Play-slide scene prompts",
        "",
        "Phase 1 review file. Each story keeps its existing title card. Play uses the scene slides below.",
        "One slide reuses the current scene picture. The others need new pictures.",
        "",
        "## Shared scene prompt",
        "",
        SHARED.replace("{orientation}", "{orientation}").replace("{beat}", "{beat}"),
        "",
        "Fill `{orientation}` and `{beat}` from each slide. Attach the story’s original Burton picture.",
        "",
    ]
    total_new = 0
    for image, beats in BEATS.items():
        item = CATALOG_BY_ID[image]
        age = item["age"]
        expected = SCENE_COUNTS[age]
        if len(beats) != expected:
            raise SystemExit(f"{image}: expected {expected} scenes, got {len(beats)}")
        reuse_count = sum(1 for beat in beats if beat[3])
        if reuse_count != 1:
            raise SystemExit(f"{image}: expected one reused scene, got {reuse_count}")
        info = meta[image]
        new_count = expected - 1
        total_new += new_count
        lines += [
            f"## Image {image}",
            f"- Age: {age}",
            f"- Title: {item['title']}",
            f"- Scene slides: {expected}",
            f"- New pictures: {new_count}",
            f"- Orientation: {info['orientation']}",
            f"- Source: `{info['source']}`",
            "",
        ]
        for index, (start, end, beat, reuse) in enumerate(beats, 1):
            prompt = SHARED.replace("{orientation}", info["orientation"]).replace("{beat}", beat)
            lines += [
                f"### Slide {index}",
                f"- Paragraphs: {start}–{end}",
                f"- Reuse existing scene: {'yes' if reuse else 'no'}",
                f"- Beat: {beat}",
                f"- Prompt: {prompt}",
                "",
            ]
    lines += [
        "## Totals",
        "",
        f"- Stories: {len(BEATS)}",
        f"- New pictures: {total_new}",
        "",
    ]
    if total_new != 151:
        raise SystemExit(f"Expected 151 new pictures, counted {total_new}")
    OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {OUT} ({len(BEATS)} stories, {total_new} new pictures)")


if __name__ == "__main__":
    main()
