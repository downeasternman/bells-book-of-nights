#!/usr/bin/env python3
"""Upload the 91 originals and submit one batch for pictures the pilot did not save."""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

from google import genai
from google.genai import types

from build_requests import JSONL, ORIGINALS, PILOT_NUMBERS, load_rows, write_jsonl

ROOT = Path(__file__).resolve().parent
JOB = ROOT / "job.json"
PILOT = ROOT / "pilot"
MODEL = "gemini-nano-banana-2.1"


def main() -> int:
    if not os.environ.get("GEMINI_API_KEY"):
        print("GEMINI_API_KEY is missing. Load it from the Keychain, then run this again.", file=sys.stderr)
        return 1
    if JOB.is_file():
        existing = json.loads(JOB.read_text(encoding="utf-8"))
        if existing.get("job_name"):
            print(f"A batch job is already recorded: {existing['job_name']}", file=sys.stderr)
            return 1

    rows = load_rows()
    skip = set()
    for row in rows:
        if row["number"] not in PILOT_NUMBERS:
            continue
        for filename, key in ((row["title_file"], row["title_key"]), (row["scene_file"], row["scene_key"])):
            if (PILOT / filename).is_file():
                skip.add(key)
    if len(skip) != 4:
        print("The four Nano Banana 2.1 pilot pictures are not all saved yet.", file=sys.stderr)
        return 1

    client = genai.Client(http_options={"api_version": "v1beta"})
    uris = {}
    uploaded_names = []
    for row in rows:
        path = ORIGINALS / row["source"]
        uploaded = client.files.upload(
            file=str(path),
            config=types.UploadFileConfig(display_name=path.name, mime_type="image/png"),
        )
        uris[row["source"]] = (uploaded.uri, uploaded.mime_type or "image/png")
        uploaded_names.append(uploaded.name)
        print(f"Uploaded {path.name}")

    written = write_jsonl(rows, uris, skip)
    uploaded_jsonl = client.files.upload(
        file=str(JSONL),
        config=types.UploadFileConfig(display_name="bell-nights-requests", mime_type="jsonl"),
    )
    print(f"Uploaded {uploaded_jsonl.name}")
    job = client.batches.create(
        model=MODEL,
        src=uploaded_jsonl.name,
        config={"display_name": "bell-nights-title-cards-and-scenes"},
    )
    record = {
        "job_name": job.name,
        "model": MODEL,
        "jsonl_file": uploaded_jsonl.name,
        "source_files": uploaded_names,
        "skipped_pilot_keys": sorted(skip),
        "request_count": written,
    }
    JOB.write_text(json.dumps(record, indent=2) + "\n", encoding="utf-8")
    print(f"Created batch job: {job.name}")
    print(f"Requests: {written}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
