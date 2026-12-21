#!/usr/bin/env python3
"""Point Phase 1 catalog entries at audio, timings, and slide cues."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "docs" / "catalog.json"
PHASE1 = [
    5, 148, 149, 151, 908,
    10, 12, 143, 256, 343, 344, 676, 745, 754, 825, 893, 904,
    11, 20, 28, 236, 307, 387,
    440, 443, 444, 512, 782,
]


def main() -> None:
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    wanted = set(PHASE1)
    found = set()
    for item in catalog:
        image = item["image"]
        if image not in wanted:
            continue
        found.add(image)
        sid = f"{image:03d}"
        audio = ROOT / "docs" / "audio" / f"{sid}.mp3"
        timings = ROOT / "docs" / "timings" / f"{sid}.json"
        slides = ROOT / "docs" / "slides" / f"{sid}.json"
        missing = [path.name for path in (audio, timings, slides) if not path.is_file()]
        if missing:
            raise SystemExit(f"{sid} missing {missing}")
        item["audio"] = f"audio/{sid}.mp3"
        item["timings"] = f"timings/{sid}.json"
        item["slides"] = f"slides/{sid}.json"
    if found != wanted:
        raise SystemExit(f"catalog missing {sorted(wanted - found)}")
    CATALOG.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wired {len(found)} Phase 1 stories")


if __name__ == "__main__":
    main()
