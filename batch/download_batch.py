#!/usr/bin/env python3
"""Download the finished batch and save title cards and scenes under their planned names."""

from __future__ import annotations

import base64
import json
import os
import shutil
import sys
from io import BytesIO
from pathlib import Path

from google import genai
from PIL import Image

from build_requests import load_rows

ROOT = Path(__file__).resolve().parent
PROJECT = ROOT.parent
JOB = ROOT / "job.json"
PILOT = ROOT / "pilot"
TITLE_DIR = PROJECT / "title-cards"
SCENE_DIR = PROJECT / "scenes"
FAILURES = ROOT / "failures.md"
RESULT = ROOT / "results.jsonl"


def save_png(data: bytes, dest: Path) -> None:
    if data.startswith(b"\x89PNG"):
        dest.write_bytes(data)
        return
    image = Image.open(BytesIO(data))
    image.save(dest, format="PNG")


def image_from_response(response: dict) -> bytes | None:
    candidates = response.get("candidates") or []
    if not candidates:
        return None
    parts = (((candidates[0] or {}).get("content") or {}).get("parts")) or []
    for part in parts:
        inline = part.get("inlineData") or part.get("inline_data")
        if not inline:
            continue
        data = inline.get("data")
        if not data:
            continue
        if isinstance(data, str):
            return base64.b64decode(data)
        return data
    return None


def main() -> int:
    if not os.environ.get("GEMINI_API_KEY"):
        print("GEMINI_API_KEY is missing. Load it from the Keychain, then run this again.", file=sys.stderr)
        return 1
    if not JOB.is_file():
        print("No job.json yet. Submit the batch first.", file=sys.stderr)
        return 1

    rows = load_rows()
    destinations = {}
    for row in rows:
        destinations[row["title_key"]] = TITLE_DIR / row["title_file"]
        destinations[row["scene_key"]] = SCENE_DIR / row["scene_file"]

    TITLE_DIR.mkdir(exist_ok=True)
    SCENE_DIR.mkdir(exist_ok=True)
    for row in rows:
        for filename, dest in (
            (row["title_file"], TITLE_DIR / row["title_file"]),
            (row["scene_file"], SCENE_DIR / row["scene_file"]),
        ):
            pilot = PILOT / filename
            if pilot.is_file() and not dest.is_file():
                shutil.copy2(pilot, dest)

    record = json.loads(JOB.read_text(encoding="utf-8"))
    client = genai.Client(http_options={"api_version": "v1beta"})
    batch_job = client.batches.get(name=record["job_name"])
    if batch_job.state.name != "JOB_STATE_SUCCEEDED":
        print(f"Job is {batch_job.state.name}. Download waits for success.", file=sys.stderr)
        return 1

    result_name = batch_job.dest.file_name
    content = client.files.download(file=result_name)
    text = content.decode("utf-8") if isinstance(content, bytes) else str(content)
    RESULT.write_text(text, encoding="utf-8")

    saved = 0
    failures = []
    seen = set()
    for line in text.splitlines():
        if not line.strip():
            continue
        parsed = json.loads(line)
        key = parsed.get("key")
        seen.add(key)
        dest = destinations.get(key)
        if dest is None:
            failures.append((key or "(missing key)", "The result key is not in the story list."))
            continue
        if parsed.get("error"):
            failures.append((key, json.dumps(parsed["error"], ensure_ascii=False)))
            continue
        data = image_from_response(parsed.get("response") or {})
        if not data:
            failures.append((key, "The model returned no image."))
            continue
        save_png(data, dest)
        saved += 1

    for key in destinations:
        if key not in seen and not destinations[key].is_file():
            failures.append((key, "The result file has no line for this key."))

    lines = ["# Batch failures", ""]
    if failures:
        for key, reason in failures:
            lines.append(f"- `{key}`: {reason}")
    else:
        lines.append("None.")
    FAILURES.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Saved {saved} batch images.")
    print(f"Failures: {len(failures)}")
    return 0 if not failures else 1


if __name__ == "__main__":
    raise SystemExit(main())
