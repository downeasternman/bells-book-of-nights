#!/usr/bin/env python3
"""Write docs/slides/NNN.json cue times from Phase 1 beats and paragraph timings."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROMPTS = ROOT / "prompts" / "play-slides.md"
DOCS = ROOT / "docs"
OUT = DOCS / "slides"


def load_beats() -> dict[int, list[dict]]:
    markdown = PROMPTS.read_text(encoding="utf-8")
    stories = {}
    for block in re.split(r"^## Image ", markdown, flags=re.M)[1:]:
        if block.startswith("Totals"):
            continue
        image = int(block.split("\n", 1)[0].strip())
        slides = []
        for slide in re.split(r"^### Slide ", block, flags=re.M)[1:]:
            number = int(slide.split("\n", 1)[0].strip())
            start = int(re.search(r"^- Paragraphs: (\d+)–", slide, re.M).group(1))
            reuse = re.search(r"^- Reuse existing scene: (yes|no)$", slide, re.M).group(1) == "yes"
            src = f"scenes/{image:03d}.jpg" if reuse else f"slides/{image:03d}-slide-{number}.jpg"
            slides.append({"slide": number, "paragraph": start, "src": src})
        stories[image] = slides
    return stories


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    beats = load_beats()
    for image, slides in beats.items():
        timings_path = DOCS / "timings" / f"{image:03d}.json"
        if not timings_path.is_file():
            raise SystemExit(f"Missing timings for {image:03d}")
        timings = json.loads(timings_path.read_text(encoding="utf-8"))
        paragraphs = timings["paragraphs"]
        cues = [{"src": f"tiles/{image:03d}.jpg", "startMs": 0}]
        for slide in slides:
            para = paragraphs[slide["paragraph"] - 1]
            start_ms = int(para.get("startMs") or 0)
            if start_ms <= cues[-1]["startMs"]:
                start_ms = cues[-1]["startMs"] + 1
            cues.append({"src": slide["src"], "startMs": start_ms})
        dest = OUT / f"{image:03d}.json"
        dest.write_text(json.dumps(cues, indent=2) + "\n", encoding="utf-8")
        print(f"wrote {dest.name} ({len(cues)} cues)")


if __name__ == "__main__":
    main()
