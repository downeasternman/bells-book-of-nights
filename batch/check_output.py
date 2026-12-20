#!/usr/bin/env python3
"""Count saved pictures and check that each one has the planned shape."""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

from build_requests import load_rows

PROJECT = Path(__file__).resolve().parent.parent
TITLE_DIR = PROJECT / "title-cards"
SCENE_DIR = PROJECT / "scenes"


def ratio_ok(path: Path, expected: str) -> bool:
    with Image.open(path) as image:
        width, height = image.size
    value = width / height
    if expected == "16:9":
        return 1.70 <= value <= 1.85
    if expected == "3:2":
        return 1.40 <= value <= 1.60 and width > height
    if expected == "2:3":
        return 0.62 <= value <= 0.72 and height > width
    return False


def main() -> int:
    rows = load_rows()
    problems = []
    titles = 0
    scenes = 0
    for row in rows:
        title = TITLE_DIR / row["title_file"]
        scene = SCENE_DIR / row["scene_file"]
        if title.is_file():
            titles += 1
            if not ratio_ok(title, "16:9"):
                problems.append(f"{title.name} is not close to 16:9.")
        else:
            problems.append(f"Missing title card {title.name}.")
        if scene.is_file():
            scenes += 1
            if not ratio_ok(scene, row["scene_ratio"]):
                problems.append(f"{scene.name} is not close to {row['scene_ratio']}.")
        else:
            problems.append(f"Missing scene {scene.name}.")
    print(f"Title cards: {titles}")
    print(f"Scenes: {scenes}")
    if problems:
        for problem in problems:
            print(problem)
        return 1
    print("All saved pictures match the planned shapes.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
