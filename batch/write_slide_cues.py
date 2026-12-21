#!/usr/bin/env python3
"""Write docs/slides/NNN.json cue times from v2 beats and paragraph timings."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROMPTS = ROOT / "prompts" / "play-slides.md"
DOCS = ROOT / "docs"
OUT = DOCS / "slides"


def load_beats() -> dict[int, dict]:
    markdown = PROMPTS.read_text(encoding="utf-8")
    stories = {}
    for block in re.split(r"^## Image ", markdown, flags=re.M)[1:]:
        if block.startswith("Totals"):
            continue
        image = int(block.split("\n", 1)[0].strip())
        title = re.search(r"^- Title: (.*)$", block, re.M).group(1).strip()
        slides = []
        for slide in re.split(r"^### Slide ", block, flags=re.M)[1:]:
            number = int(slide.split("\n", 1)[0].strip())
            start = int(re.search(r"^- Paragraphs: (\d+)", slide, re.M).group(1))
            caption = re.search(r"^- Caption: (.*)$", slide, re.M).group(1).strip()
            src = f"slides/v2/{image:03d}-slide-{number}.jpg"
            slides.append(
                {
                    "slide": number,
                    "paragraph": start,
                    "src": src,
                    "caption": caption,
                }
            )
        stories[image] = {"title": title, "slides": slides}
    return stories


def write_cues(image: int | None = None) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    beats = load_beats()
    for story_id, story in beats.items():
        if image is not None and story_id != image:
            continue
        timings_path = DOCS / "timings" / f"{story_id:03d}.json"
        if not timings_path.is_file():
            raise SystemExit(f"Missing timings for {story_id:03d}")
        timings = json.loads(timings_path.read_text(encoding="utf-8"))
        paragraphs = timings["paragraphs"]
        cues = [
            {
                "src": f"tiles/{story_id:03d}.jpg",
                "startMs": 0,
                "caption": story["title"],
            }
        ]
        for slide in story["slides"]:
            para = paragraphs[slide["paragraph"] - 1]
            start_ms = int(para.get("startMs") or 0)
            if start_ms <= cues[-1]["startMs"]:
                start_ms = cues[-1]["startMs"] + 1
            cues.append(
                {
                    "src": slide["src"],
                    "startMs": start_ms,
                    "paragraph": slide["paragraph"],
                    "caption": slide["caption"],
                }
            )
        dest = OUT / f"{story_id:03d}.json"
        dest.write_text(json.dumps(cues, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"wrote {dest.name} ({len(cues)} cues)")


def main() -> None:
    write_cues()


if __name__ == "__main__":
    main()
