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
    5: "When a friend is tired, it’s kinder to share the work than to teach him a trick.",
    10: "A strange catch can empty the basket and still leave a smile. Mend the net, and try the bright water again.",
    11: "Even when your voice shakes, you can say what you mean.",
    12: "A little fisherman with a clever question can outwit a great big giant.",
    15: "Before you get cross with a friend, stop and look. She may be trying to help.",
    18: "When someone tells you something hard to believe, listen first. Then go and see for yourself.",
    20: "When the Sultan heard what was wrong, he stayed to help put it right. A whole city was glad he did.",
    28: "When the mountain looks too high, take it one step at a time.",
    37: "The Sultan thought about his own hurt feelings. He forgot to ask the bride about hers.",
    39: "Even when you’d love a little more company, it’s kind to stop when someone asks you to.",
    45: "When someone is waiting for a haircut, finish the haircut first. The story can wait.",
    46: "Before you hop on a boat, ask where it’s going. You might be the only one dressed for a feast.",
    49: "Even when everyone agrees, it’s worth taking one more careful look.",
    60: "Even a Caliph can roll up his sleeves and help with supper.",
    67: "A kind host knows when to bring a lamp and when to give a guest some quiet.",
    71: "You don’t have to know someone’s name to share your bread.",
    101: "On the night of a birth, a warm room and a kiss matter more than later duties. The baby prince is enough.",
    143: "The fox looked. The wolf rushed. Look before you step!",
    148: "When a friend is in trouble, you can call for help.",
    149: "It’s good to help a friend. But whose gold was it? It still belonged to the merchant.",
    150: "It’s fine to dream of flying like an eagle. Try lifting a twig before you try a ram!",
    151: "The hedgehog spoke sweetly. Did he share the dates?",
    155: "Trying to help is good. Next time, look for the net before you land.",
    166: "You can say no and still be kind. “Please give me more time” is a good place to start.",
    177: "Even when a jewel catches your eye, ask before you take it.",
    184: "The gardener shared his bread when the prince had little. When the prince found gold, he shared it too.",
    187: "You can change your clothes and put on a crown, but someone who loves you may still know your laugh.",
    208: "A hidden note can tell a lost friend she is not forgotten. Morning can feel like a door that might open.",
    217: "Keeping a child safe means giving him room to grow, too.",
    218: "A first day is only a first day. The trade is learned by many mornings.",
    236: "A gift is only good if it carries people towards safety.",
    245: "You can enjoy a whole city of treasures without filling your bags.",
    247: "Sometimes it’s sweeter to listen to someone sing your song than to tell them you made up the tune.",
    256: "Two tall tales and one little bag. Want the truth? Open the bag!",
    257: "A plain old bag can carry a mule’s supper one minute and a fortune the next. Plain things are worth keeping.",
    259: "An empty basket teaches you to keep walking. A full basket teaches you not to forget the people still walking.",
    260: "Laziness is a cosy blanket, but think of all the fun you miss if you never get up!",
    261: "A friend can be worth more than a handful of jewels. Treat him kindly before you know what he can do.",
    286: "A dog once shared his supper with a hungry man. Now it’s the man’s turn to share.",
    297: "A pearl is a wonderful surprise. Being willing to share it is better still.",
    300: "Sometimes a long trip helps you see what was waiting in your own back garden.",
    306: "You can love the peacock best and I can love the horse best. We can both be right.",
    307: "Before you say, “It’s only wood,” give the horse a chance to fly.",
    308: "Before you fly up into the clouds, ask how to get back down!",
    313: "Sometimes the cleverest way to win a fight is to find a way round it. Or over it!",
    315: "Speak up about the adventure you want. The princess did, and she got to see the world.",
    319: "If you leave a friend behind, go back for her. And when she’s safe, stay awhile.",
    324: "The lion he feared became the guide he needed. First impressions can be wrong.",
    343: "That’s a clever tale. But wait a minute. Where did the donkey go?",
    344: "When a story sounds funny, it’s all right to ask, “Is that really true?”",
    356: "It took great skill to build the pyramids. It took a little wisdom to know when to stop digging.",
    364: "When others start teasing an animal, be the one who says, “Leave it in peace.”",
    381: "When something puzzles you, a good question can be worth its weight in gold.",
    385: "When you’ve worked hard to learn something, stand tall and say what you know.",
    387: "Take your time. Look at the whole board. You might spot a move even the expert missed.",
    411: "Before you count the jars, count your friends. Make sure everyone gets home.",
    412: "A good host knows how to put a frightened guest at ease. The Queen began by offering Hasib something to eat.",
    421: "Sometimes it’s more fun to see where an animal goes than to try to catch it.",
    425: "Someone else may have a plan for you. You still get to ask questions and choose your own next step.",
    439: "You can see a man’s fine house from the street. To know what it cost him, sit down and listen to his story.",
    440: "Never laugh at a plain wooden tub. On the day an island swims away, it might be the most precious thing you own.",
    442: "Take a second look before you decide what something is. Even a hill might hatch!",
    443: "Sindbad needed a way off the island. He looked at his turban and saw a rope. What else could you make from something you have?",
    444: "A story you remember today might help you solve a problem tomorrow. Sindbad found his way out by remembering how the diamonds got out.",
    453: "You can be kind enough to give someone a ride and still say, “That’s enough. Please get down.”",
    455: "One kind way to help someone is to teach them how to do something for themselves.",
    462: "A good way to say thank you is to lend a hand. The jinni mended the fisherman’s net.",
    464: "When you lose your way, slow down and look for clues. A few written words can save a month of wandering.",
    466: "You don’t have to solve every riddle tonight. It will still be there in the morning.",
    486: "Before you say, “I’ll only look,” remember why someone asked you to leave the door shut.",
    491: "When someone comes to you for help, don’t make them promise you a visit first.",
    492: "When the joke is on you, have a laugh, then think about what you’ll do differently next time.",
    506: "Even a friend with magic bags needs to know you’re hungry. It’s all right to speak up.",
    512: "A gift is safest when it is used for kindness. Remember the leaking roof, and do not grow proud of a palace raised in one night.",
    563: "You can stand by what you believe and still speak kindly to someone who believes differently.",
    611: "Even when family lives far away, a warm welcome can make them feel at home.",
    613: "When someone is waiting for you, remember the promise you made to come home.",
    635: "You can be amazed by something wonderful and still ask how it works.",
    667: "Sometimes the best way to help two brothers stop fighting is to sit with them and give each one a turn to talk.",
    676: "Ten empty nets! Take a breath and try once more. The morning isn’t over yet.",
    677: "An empty net doesn’t mean an empty river. Some good things take more than ten tries.",
    686: "You bought a chance to help. That is a better bargain.",
    745: "Dream your big dreams, but watch where you wave that stick! That jar of butter is still there.",
    754: "Each friend can lend what the other lacks. Together they can pick the fruit, carefully, gladly, and in peace.",
    778: "When good luck comes your way, remember the friend who shared his bread with you.",
    782: "You can trust a friend and still ask, “How will we be safe?”",
    825: "An empty purse cannot buy tonight’s cake. Try again tomorrow, and keep the wish.",
    893: "The bird took Hasan’s gold, but it couldn’t take what he knew. He could still make rope.",
    904: "Even a little judge can ask a big question. If these olives are so old, why do they taste so fresh?",
    908: "First take a peek. Does it do what the man says?",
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
