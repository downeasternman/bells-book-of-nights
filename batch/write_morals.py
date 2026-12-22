#!/usr/bin/env python3
"""Write a closing moral into each story JSON and markdown file."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs" / "stories"
MARKDOWN = ROOT / "stories"

MORALS = {
    4: "Courage and a well-told tale can stand up to a harsh rule. Shahrazad is ready to try.",
    5: "A trick that shifts your work onto a friend can come back to your own stall. Eat, stand up, and do the day’s work.",
    10: "A strange catch can empty the basket and still leave a smile. Mend the net, and try the bright water again.",
    11: "The fourth cast may bring a sealed jar, not fish. Smoke from copper can rise until it becomes a giant.",
    12: "A giant who answers kindness with boasts can go back under the seal. Keep the cap shut, and carry the quiet jar home.",
    15: "Look where a faithful falcon looks before you lift the cup. A struck cup may have saved the king.",
    18: "Even a pan of supper can speak if you listen. The fish kept their promise, and the kitchen saw it.",
    20: "A hidden wrong can be undone. The fish can become people again, and the city can come back into the day.",
    28: "Some shores pull every nail from the wood. Climb on, rest by the dome, and wait for what morning brings.",
    37: "Kindness can find its way into the hall when pride has chosen poorly. The ifrits came to set a better match beside a poor one.",
    39: "Follow a dear face only so far. Some roads belong to the child, and the cook must turn back to his shop.",
    45: "A Friday visit can wait forever if the talk never stops. A tidy head is no use if the guest never leaves the bottles.",
    46: "Ask before you board. Not every boat on the river is a feast, and fine manners will not find the guests.",
    49: "A fright can end in a sneeze, a laugh, and a king’s kind word. The hunchback can stand up alive among them.",
    60: "A guest who shares the work may earn a place at the table. The Caliph fried the fish and sat among them as one who had earned his supper.",
    67: "An honest house can keep a hidden guest safe. Give a quiet room, clean water, and a lamp, and sleep across the courtyard.",
    71: "Shared bread can lead a lost son back to care. Kindness on the road can still find him a bed and a bowl of broth.",
    101: "On the night of a birth, a warm room and a kiss matter more than later duties. The baby prince is enough.",
    143: "Hurry can fall into the pit that care walks around. A pit is a hard teacher, and solid ground is the safer path.",
    148: "Friends who warn each other can send danger away. The Crow called the dogs, and the meadow grew quiet again.",
    149: "A small friend can repay a kindness in the night. By morning the gold is gone from the pillow, and the two of them rest beside it in the wall.",
    150: "A small bird is safest with small feet. Do not try to lift a ram, and do not borrow an eagle’s dream.",
    151: "Soft holy talk can hide a hungry plan. The dates that fall may fill another creature’s den.",
    155: "Trying to help is good. Next time, look for the net before you land.",
    166: "A locked tower can hold a lesson for a while. The prince may refuse, and still the well stays dry until the wider road begins.",
    177: "A snatched jewel can start a long road. Keep walking toward the one you love, even when the next city is strange.",
    184: "Hidden gold can open a way forward when the road is long. Pack the jewel with care, and wait for the ship.",
    187: "A true laugh can give away the one you thought was lost. Sit together, tell the long road, and hold the hand that found you.",
    208: "A hidden note can tell a lost friend she is not forgotten. Morning can feel like a door that might open.",
    217: "A child belongs in the open rooms of home. The quiet room below can still be his, but supper belongs at the family table.",
    218: "A first day is only a first day. The trade is learned by many mornings.",
    236: "A jewel, a flying couch, and friends can find a way out without force. Tonight they flew; tomorrow they can walk.",
    245: "Take one pearl from a wonder, not a boast. Still hope the lost camel found her own way home.",
    247: "A night of unexpected kindness is worth remembering without boasting. Baghdad can be ordinary again in the morning.",
    256: "Open the bag. Wild boasts cannot put treasure where only bread, cheese, and olives sit.",
    257: "A quiet judge can solve the knot and carry thanks home in the humblest bag. Gold need not travel in a proud purse.",
    259: "An empty basket teaches you to keep walking. A full basket teaches you not to forget the people still walking.",
    260: "Even a lazy youth can grow into a guest a palace will honour. The roof can bow, and the idle boy can sleep as a man.",
    261: "Ask for a profit from China, and a diver may come home instead. The ape who brought up jewels was not the bargain anyone named.",
    286: "Kindness once received likes to be practised. Push a loaf, even if the bowl is plain clay and not gold.",
    297: "An unwanted fish can hide a pearl. Keep the wonder like a small lamp, useful, bright, and easy to share.",
    300: "A dream told at the right time can send a man home. Dig under your own fountain, and drink the water that tastes like home.",
    306: "A kingdom needs warning, hours, and wonder. Both the peacock and the flying horse can be the right gift.",
    307: "A wooden horse can leave the ground and still come home. The gifts were real, and the sky held a wonder at noon.",
    308: "Turn the pin, and the horse flies. Some flights go on past sight, with only the wind and the creak of the saddle.",
    313: "A rider who knows the pin can rise above an army. Hold the reins lightly, and turn the horse toward home.",
    315: "A long journey can still be a choice freely made. The sash, the meadow, and the stars can all belong to the rider who chose the road.",
    319: "Search until you find the one left behind. Then bring her home, and sit together after the danger.",
    324: "A feared beast can be the guide who sets you on the true path. Remember the lion as a shower of the way, not only as a danger.",
    343: "A simple heart can be fooled by a clever tale. Yesterday he led a donkey; today a man stood in the halter.",
    344: "Keep a promise, even a whispered one. Tomorrow ask plain questions, and do not buy a donkey on a tale alone.",
    356: "Skill, patience, and stone laid with care built the pyramids. A king can spend a fortune trying to break them and still learn more by opening with care.",
    364: "Watch a wonder from a safe course. Do not throw stones at a giant bird; keep the feather and the tale.",
    381: "Answer a strange question honestly. A hard road can end in a quiet house, and the ceiling can keep its gold until it chooses to speak.",
    385: "Learning spoken clearly can open a palace door. A Caliph can listen, and a young scholar can rest after the first meeting.",
    387: "Careful moves, one after another, can beat a proud expert. Being careful is better than being nervous.",
    411: "Wait bravely when others leave you behind. The sticky pit may hide more than honey.",
    412: "Strange hosts can still be courteous. Surprise can turn to wonder when the hall is kind.",
    421: "Follow gently. Some creatures lead you to water, not to a catch.",
    425: "Keep your knife and your own two feet. Not every merchant’s plan is yours, and the sewn bundle can be left behind.",
    439: "Two men can share one name. A porter can rest, eat, and hear how a merchant came by a harder road.",
    440: "Cling to the simple mercy. Not every green shore is land, and a wooden tub can keep you afloat.",
    442: "Look closely. A white dome may be an egg, not a hill, and the ship that left you sleeping may already be gone.",
    443: "Bind yourself to a chance of escape, then thank the bird and trouble it no more.",
    444: "A clever hold on falling meat can lift you out of a deadly valley. Walk on with the merchants, no longer alone.",
    453: "A rider on your shoulders may not climb down until wit unseats him. A gourd and a nap can do what strength cannot.",
    455: "A comic trade can fill a stranded man’s store. Toss a pebble, catch a coconut, and let the apes have the last chatter.",
    462: "Open a sealed bottle with care. Some jinn go in peace if you let them, and the nets can be mended after.",
    464: "Rub the brass hand, and the horseman will point the true road. Follow the way he shows, even after dark.",
    466: "Some cities keep their secret. Rest outside the seamless wall, and wait for morning.",
    486: "Wait in the shade with a signal fire. A strange flight can still end in hope of a ship.",
    491: "Greedy visitors can lock themselves in with their own disguises. The lady can take the road while the cupboard keeps its famous company.",
    492: "A clever escape can leave proud men to a quiet breakfast. The cupboard can stand open, and the city can smile by noon.",
    506: "A friend can draw dinner out of empty-looking bags. Rest, fed and safe, beside the one who shared the road.",
    512: "A gift is safest when it is used for kindness. Remember the leaking roof, and do not grow proud of a palace raised in one night.",
    563: "A stubborn guest may learn that a queen’s water can change more than thirst. The king who would not bow slept as an ape.",
    611: "Family can come walking on the sea, dry-footed, to a window full of light. The White City can welcome visitors from under the water.",
    613: "Keep the promise to come home. A walk in the deep is a visit, and the shore still waits in the sun.",
    635: "Wonder is enough for one night. Gold that is real can rest until morning, even if the powder’s secret is not yet known.",
    667: "Treasures named in a fight still leave the listener to walk on. Remember the rod and the cap, and keep to your own road.",
    676: "An empty net can still bring a riddle. Listen before you strike, and cast once more when the ape asks.",
    677: "A morning of empty nets can end with a talking ape and a fish as big as a lamb. Walk the quiet road, and keep the wonder hidden under leaves.",
    686: "A stirring chest may hide a sleeping guest, not a monster. A broken lock can still end in a simple kindness.",
    745: "Grand plans built on unsold butter can smash the real jar. Keep today’s gift for today.",
    754: "Each friend can lend what the other lacks. Together they can pick the fruit, carefully, gladly, and in peace.",
    778: "The catch in the net may be a person. The sea can send a friend, not a monster.",
    782: "A friend can lead you under the water and bring you safely back to land. The visit can be a wonder and still end at home.",
    825: "An empty purse cannot buy tonight’s cake. Try again tomorrow, and keep the wish.",
    893: "Fortune can visit without asking, and a kite can carry the visit away. Go back to the rope, turn after turn.",
    904: "A child at play may ask the question the grown court never asked. Taste the olives, and the fresh fruit can tell the truth.",
    908: "A small tube can show a far palace. Pay the honest price, and keep the wonder for the evening lamp.",
}


def markdown_path(image: int) -> Path:
    matches = sorted(MARKDOWN.glob(f"{image:03d}-*.md"))
    if len(matches) != 1:
        raise SystemExit(f"Expected one markdown file for {image:03d}, found {matches}")
    return matches[0]


def write_json(image: int, moral: str) -> None:
    path = DOCS / f"{image:03d}.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    data["moral"] = moral
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def write_markdown(image: int, moral: str) -> None:
    path = markdown_path(image)
    text = path.read_text(encoding="utf-8").rstrip() + "\n"
    marker = "\nMoral: "
    if marker in text:
        text = text[: text.index(marker)].rstrip() + "\n"
    path.write_text(text + f"\nMoral: {moral}\n", encoding="utf-8")


def main() -> None:
    json_ids = {int(path.stem) for path in DOCS.glob("*.json")}
    if json_ids != set(MORALS):
        missing = sorted(json_ids - set(MORALS))
        extra = sorted(set(MORALS) - json_ids)
        raise SystemExit(f"Moral list mismatch. missing={missing} extra={extra}")
    for image, moral in sorted(MORALS.items()):
        write_json(image, moral)
        write_markdown(image, moral)
        print(f"wrote moral {image:03d}")


if __name__ == "__main__":
    main()
