#!/usr/bin/env python3
"""Point every catalog entry at its read-along audio and timings."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "docs" / "catalog.json"


def main() -> None:
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    missing = []
    for item in catalog:
        sid = f"{item['image']:03d}"
        audio = ROOT / "docs" / "audio" / f"{sid}.mp3"
        timings = ROOT / "docs" / "timings" / f"{sid}.json"
        if not (audio.is_file() and timings.is_file()):
            missing.append(sid)
            continue
        item["audio"] = f"audio/{sid}.mp3"
        item["timings"] = f"timings/{sid}.json"
    if missing:
        raise SystemExit(f"missing audio or timings: {missing}")
    CATALOG.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wired {len(catalog)} stories")


if __name__ == "__main__":
    main()
