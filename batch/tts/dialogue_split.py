#!/usr/bin/env python3
"""Split pilot stories into narrator and character speech segments."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
TTS = Path(__file__).resolve().parent
PILOT_IDS = ["005", "010", "004", "825", "387"]
OPEN_Q = "“"
CLOSE_Q = "”"

SPEECH_VERBS = r"(?:said|asked|cried|called|answered|whispered|shouted)"

STORY_SPEAKERS = {
    "005": [
        (r"Broad-o[’']Brow", "bull"),
        (r"Father of Waking", "ass"),
        (r"\bBull\b", "bull"),
        (r"\bAss\b", "ass"),
        (r"\bmerchant\b", "merchant"),
        (r"\bfarm hand\b", "male"),
        (r"\bploughman\b", "male"),
    ],
    "010": [
        (r"\bfisherman\b", "fisherman"),
        (r"\bchild\b", "child"),
        (r"\bchildren\b", "child"),
    ],
    "004": [
        (r"\bShahrazad\b", "shahrazad"),
        (r"\bDunyazad\b", "dunyazad"),
        (r"\bwazir\b", "wazir"),
        (r"\bKing Shahryar\b", "king"),
        (r"\bking\b", "king"),
    ],
    "825": [
        (r"Ma[’']aruf", "maaruf"),
        (r"\bFatimah\b", "fatimah"),
        (r"pastry seller", "seller"),
        (r"\bseller\b", "seller"),
    ],
    "387": [
        (r"\bTawaddud\b", "tawaddud"),
        (r"Abu al-Husn", "abu"),
        (r"\bCaliph\b", "caliph"),
        (r"Harun al-Rashid", "caliph"),
        (r"chess player", "expert"),
        (r"\bexpert\b", "expert"),
        (r"\bprofessor\b", "expert"),
    ],
}

GENDER = {
    "narrator": None,
    "male": "m",
    "female": "f",
    "bull": "m",
    "ass": "m",
    "merchant": "m",
    "fisherman": "m",
    "child": "f",
    "shahrazad": "f",
    "wazir": "m",
    "dunyazad": "f",
    "king": "m",
    "maaruf": "m",
    "fatimah": "f",
    "seller": "m",
    "tawaddud": "f",
    "caliph": "m",
    "expert": "m",
    "abu": "m",
}


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def names_in(text: str, story_id: str) -> list[tuple[int, str]]:
    found = []
    for pattern, role in STORY_SPEAKERS[story_id]:
        for match in re.finditer(pattern, text):
            found.append((match.start(), role))
    found.sort()
    return found


def last_role(text: str, story_id: str, gender: str | None = None) -> str | None:
    found = names_in(text, story_id)
    if gender:
        found = [item for item in found if GENDER.get(item[1]) == gender]
    return found[-1][1] if found else None


def explicit_role(text: str, story_id: str) -> str | None:
    found = names_in(text, story_id)
    return found[0][1] if found else None


def split_chunks(paragraph: str) -> list[tuple[str, str, int, int]]:
    chunks = []
    i = 0
    n = len(paragraph)
    while i < n:
        if paragraph[i] == OPEN_Q:
            close = paragraph.find(CLOSE_Q, i + 1)
            if close < 0:
                chunks.append(("narr", paragraph[i:], i, n))
                break
            chunks.append(("quote", paragraph[i + 1 : close], i + 1, close))
            i = close + 1
        else:
            nxt = paragraph.find(OPEN_Q, i)
            if nxt < 0:
                nxt = n
            chunks.append(("narr", paragraph[i:nxt], i, nxt))
            i = nxt
    return chunks


def speaker_from_after(after: str, story_id: str, before_context: str) -> tuple[str | None, bool]:
    stripped = after.lstrip()
    named = re.match(
        rf"^,? ?{SPEECH_VERBS} (?:the )?(.+?)(?:\.|,|$)",
        stripped,
        flags=re.IGNORECASE,
    )
    if named:
        role = explicit_role(named.group(1), story_id)
        if role:
            return role, False
    pronoun = re.match(
        rf"^,? ?(he|she) {SPEECH_VERBS}\b",
        stripped,
        flags=re.IGNORECASE,
    )
    if pronoun:
        gender = "m" if pronoun.group(1).lower() == "he" else "f"
        role = last_role(before_context, story_id, gender)
        return role, role is None
    said_name = re.match(
        rf"^,? ?{SPEECH_VERBS} ([A-Z][^,.]+)",
        stripped,
    )
    if said_name:
        role = explicit_role(said_name.group(1), story_id)
        if role:
            return role, False
    return None, False


def speaker_from_before(before: str, story_id: str, before_context: str) -> tuple[str | None, bool]:
    tail = before.rstrip()
    if re.search(rf"{SPEECH_VERBS}", tail, flags=re.IGNORECASE) or re.search(
        r"thought", tail, flags=re.IGNORECASE
    ):
        named = last_role(tail, story_id)
        if named:
            return named, False
        if re.search(r"\bshe\b", tail, flags=re.IGNORECASE):
            role = last_role(before_context, story_id, "f")
            return role, role is None
        if re.search(r"\bhe\b", tail, flags=re.IGNORECASE):
            role = last_role(before_context, story_id, "m")
            return role, role is None
        return None, True
    named_before = last_role(tail, story_id)
    if named_before:
        return named_before, False
    return None, False


def spoken_wording(text: str) -> str:
    return text.replace("Allah", "God")


def clean_spoken(text: str) -> str:
    text = spoken_wording(text)
    text = text.replace(OPEN_Q, "").replace(CLOSE_Q, "")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def split_story(story_id: str, cast: dict) -> dict:
    story = load_json(DOCS / "stories" / f"{story_id}.json")
    segments = []
    flags = []
    last_speaker = None
    story_so_far = ""

    for para_index, paragraph in enumerate(story["paragraphs"]):
        paragraph = spoken_wording(paragraph)
        chunks = split_chunks(paragraph)
        para_context = story_so_far + " " + paragraph
        i = 0
        while i < len(chunks):
            kind, text, start, end = chunks[i]
            spoken = clean_spoken(text)
            if kind == "narr":
                if spoken:
                    segments.append(
                        {
                            "role": "narrator",
                            "text": spoken,
                            "paraIndex": para_index,
                            "charStart": start,
                            "charEnd": end,
                        }
                    )
                i += 1
                continue

            before = chunks[i - 1][1] if i > 0 and chunks[i - 1][0] == "narr" else ""
            after = chunks[i + 1][1] if i + 1 < len(chunks) and chunks[i + 1][0] == "narr" else ""
            before_context = (story_so_far + " " + paragraph[: chunks[i][2]]).strip()
            role, unsure = speaker_from_after(after, story_id, before_context)
            continued = False
            if role is None:
                role, unsure = speaker_from_before(before, story_id, before_context)
            if role is None and last_speaker and i >= 2 and chunks[i - 2][0] == "quote":
                # Second quote in the same turn: “A,” he said, “B.”
                role = last_speaker
                continued = True
                unsure = False
            if role is None and last_speaker:
                role = last_speaker
                unsure = True
            if role is None:
                role = "male"
                unsure = True
            if (unsure and not continued) or role not in cast:
                flags.append(
                    {
                        "paraIndex": para_index,
                        "reason": "ambiguous_speaker",
                        "quote": spoken[:80],
                    }
                )
            last_speaker = role
            if spoken:
                segments.append(
                    {
                        "role": role,
                        "text": spoken,
                        "paraIndex": para_index,
                        "charStart": start,
                        "charEnd": end,
                    }
                )
            i += 1
        story_so_far += " " + paragraph

    roles = {key: cast[key] for key in sorted({seg["role"] for seg in segments} | {"narrator"})}
    return {
        "image": int(story_id),
        "reviewed": False,
        "roles": roles,
        "segments": segments,
        "flags": flags,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--id", dest="story_id")
    args = parser.parse_args()
    cast = load_json(TTS / "cast.json")
    ids = [args.story_id] if args.story_id else PILOT_IDS
    out_dir = TTS / "segments"
    out_dir.mkdir(parents=True, exist_ok=True)
    for story_id in ids:
        data = split_story(story_id, cast)
        path = out_dir / f"{story_id}.json"
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"{story_id}: {len(data['segments'])} segments, {len(data['flags'])} flags -> {path}")
        for flag in data["flags"]:
            print(f"  flag p{flag['paraIndex']}: {flag['reason']} :: {flag['quote']}")


if __name__ == "__main__":
    main()
