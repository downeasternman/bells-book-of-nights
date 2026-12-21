#!/usr/bin/env python3
"""Apply reviewed speaker fixes to split segments and mark them reviewed."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

TTS = Path(__file__).resolve().parent
FIXES = TTS / "speaker_fixes.json"


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def apply(story_id: str, fixes: list, cast: dict) -> None:
    path = TTS / "segments" / f"{story_id}.json"
    data = load_json(path)
    for para, prefix, role in fixes:
        if role not in cast:
            raise SystemExit(f"{story_id} p{para}: role {role!r} is not in cast.json")
        matches = [
            seg for seg in data["segments"] if seg["paraIndex"] == para and seg["text"].startswith(prefix)
        ]
        if len(matches) != 1:
            raise SystemExit(f"{story_id} p{para} {prefix!r} matched {len(matches)}")
        matches[0]["role"] = role
        data["flags"] = [
            flag
            for flag in data["flags"]
            if not (flag["paraIndex"] == para and flag["quote"].startswith(prefix[:20]))
        ]
    if data["flags"]:
        raise SystemExit(f"{story_id} leftover flags {data['flags']}")
    unknown = sorted({seg["role"] for seg in data["segments"]} - set(cast))
    if unknown:
        raise SystemExit(f"{story_id} roles missing from cast.json: {unknown}")
    data["roles"] = {key: cast[key] for key in sorted({seg["role"] for seg in data["segments"]} | {"narrator"})}
    data["reviewed"] = True
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{story_id}: {len(fixes)} fixes, reviewed")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--ids", nargs="+", required=True)
    args = parser.parse_args()
    cast = load_json(TTS / "cast.json")
    fixes = load_json(FIXES)
    for story_id in args.ids:
        apply(story_id, fixes.get(story_id, []), cast)


if __name__ == "__main__":
    main()
