#!/usr/bin/env python3
"""Load the 91 story rows and write batch requests that each attach one original picture."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PROJECT = ROOT.parent
PROMPTS = PROJECT / "prompts" / "cards-and-scenes.md"
ORIGINALS = PROJECT / "source" / "originals"
JSONL = ROOT / "requests.jsonl"
PILOT_NUMBERS = (5, 440)


def _section(markdown: str, heading: str) -> str:
    match = re.search(rf"^## {re.escape(heading)}\n\n(.+?)(?=\n## |\Z)", markdown, re.M | re.S)
    if match is None:
        raise SystemExit(f"Missing section: {heading}")
    return match.group(1).strip()


def load_rows() -> list[dict]:
    markdown = PROMPTS.read_text(encoding="utf-8")
    title_template = _section(markdown, "Shared title-card prompt")
    scene_template = _section(markdown, "Shared scene prompt")
    blocks = re.split(r"^### Image ", markdown, flags=re.M)[1:]
    rows = []
    for block in blocks:
        number = int(block.split("\n", 1)[0].strip())
        fields = {}
        for key in ("Source", "Title", "Theme", "Card beat", "Scene beat", "Scene ratio"):
            found = re.search(rf"^- {re.escape(key)}: (.*)$", block, re.M)
            if found is None:
                raise SystemExit(f"Image {number} is missing {key}.")
            fields[key] = found.group(1).strip().strip("`")
        if fields["Scene ratio"] not in {"2:3", "3:2"}:
            raise SystemExit(f"Image {number} has an unexpected scene ratio.")
        source = ORIGINALS / fields["Source"]
        if not source.is_file():
            raise SystemExit(f"Missing copied original: {source.name}")
        stem = fields["Source"].removesuffix(".png")
        orientation = "portrait 2:3" if fields["Scene ratio"] == "2:3" else "landscape 3:2"
        title_prompt = (
            title_template.replace("{theme}", fields["Theme"])
            .replace("{card beat}", fields["Card beat"])
            .replace("{title}", fields["Title"])
        )
        scene_prompt = scene_template.replace("{orientation}", orientation)
        rows.append(
            {
                "number": number,
                "source": fields["Source"],
                "title": fields["Title"],
                "scene_ratio": fields["Scene ratio"],
                "title_key": f"{stem}-title",
                "scene_key": f"{stem}-scene",
                "title_file": f"{stem}-title.png",
                "scene_file": f"{stem}-scene.png",
                "title_prompt": title_prompt,
                "scene_prompt": scene_prompt,
            }
        )
    if len(rows) != 91:
        raise SystemExit(f"Expected 91 rows, found {len(rows)}.")
    if len({row["source"] for row in rows}) != 91:
        raise SystemExit("Source filenames are not unique.")
    return rows


def request_record(key: str, prompt: str, ratio: str, file_uri: str, mime: str) -> dict:
    return {
        "key": key,
        "request": {
            "contents": [
                {
                    "role": "user",
                    "parts": [
                        {"text": prompt},
                        {"file_data": {"file_uri": file_uri, "mime_type": mime}},
                    ],
                }
            ],
            "generation_config": {
                "responseModalities": ["TEXT", "IMAGE"],
                "imageConfig": {"aspectRatio": ratio, "imageSize": "1K"},
                "thinkingConfig": {"thinkingLevel": "minimal"},
            },
        },
    }


def write_jsonl(rows: list[dict], uris: dict[str, tuple[str, str]], skip_keys: set[str]) -> int:
    written = 0
    with JSONL.open("w", encoding="utf-8") as handle:
        for row in rows:
            uri, mime = uris[row["source"]]
            jobs = (
                (row["title_key"], row["title_prompt"], "16:9"),
                (row["scene_key"], row["scene_prompt"], row["scene_ratio"]),
            )
            for key, prompt, ratio in jobs:
                if key in skip_keys:
                    continue
                handle.write(json.dumps(request_record(key, prompt, ratio, uri, mime), ensure_ascii=False) + "\n")
                written += 1
    return written


def main() -> int:
    rows = load_rows()
    print(f"Validated {len(rows)} stories.")
    print(f"Title cards {len(rows)}")
    print(f"Scenes {len(rows)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
