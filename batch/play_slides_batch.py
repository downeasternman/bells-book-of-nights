#!/usr/bin/env python3
"""Submit, poll, download, and export Phase 1 play-slide pictures."""

from __future__ import annotations

import argparse
import base64
import json
import os
import re
import sys
import time
from io import BytesIO
from pathlib import Path

from google import genai
from google.genai import types
from PIL import Image

ROOT = Path(__file__).resolve().parent
PROJECT = ROOT.parent
PROMPTS = PROJECT / "prompts" / "play-slides.md"
ORIGINALS = PROJECT / "source" / "originals"
JSONL = ROOT / "play-slides-requests.jsonl"
JOB = ROOT / "play-slides-job.json"
RESULT = ROOT / "play-slides-results.jsonl"
PNG_DIR = ROOT / "play-slides-png"
JPG_DIR = PROJECT / "docs" / "slides"
FAILURES = ROOT / "play-slides-failures.md"
MODEL = "gemini-nano-banana-2.1"
DONE = {
    "JOB_STATE_SUCCEEDED",
    "JOB_STATE_FAILED",
    "JOB_STATE_CANCELLED",
    "JOB_STATE_EXPIRED",
}


def load_jobs() -> list[dict]:
    markdown = PROMPTS.read_text(encoding="utf-8")
    jobs = []
    for block in re.split(r"^## Image ", markdown, flags=re.M)[1:]:
        if block.startswith("Totals"):
            continue
        image = int(block.split("\n", 1)[0].strip())
        source = re.search(r"^- Source: `(.*)`$", block, re.M).group(1)
        orientation = re.search(r"^- Orientation: (.*)$", block, re.M).group(1).strip()
        ratio = "2:3" if "2:3" in orientation else "3:2"
        path = ORIGINALS / source
        if not path.is_file():
            raise SystemExit(f"Missing original: {source}")
        for slide in re.split(r"^### Slide ", block, flags=re.M)[1:]:
            number = int(slide.split("\n", 1)[0].strip())
            reuse = re.search(r"^- Reuse existing scene: (yes|no)$", slide, re.M).group(1)
            prompt = re.search(r"^- Prompt: (.*)$", slide, re.M).group(1).strip()
            if reuse == "yes":
                continue
            jobs.append(
                {
                    "image": image,
                    "slide": number,
                    "key": f"{image:03d}-slide-{number}",
                    "source": source,
                    "ratio": ratio,
                    "prompt": prompt,
                    "png": f"{image:03d}-slide-{number}.png",
                    "jpg": f"{image:03d}-slide-{number}.jpg",
                }
            )
    if len(jobs) != 151:
        raise SystemExit(f"Expected 151 new pictures, found {len(jobs)}.")
    return jobs


def request_record(job: dict, file_uri: str, mime: str) -> dict:
    return {
        "key": job["key"],
        "request": {
            "contents": [
                {
                    "role": "user",
                    "parts": [
                        {"text": job["prompt"]},
                        {"file_data": {"file_uri": file_uri, "mime_type": mime}},
                    ],
                }
            ],
            "generation_config": {
                "responseModalities": ["TEXT", "IMAGE"],
                "imageConfig": {"aspectRatio": job["ratio"], "imageSize": "1K"},
                "thinkingConfig": {"thinkingLevel": "minimal"},
            },
        },
    }


def require_key() -> None:
    if not os.environ.get("GEMINI_API_KEY"):
        raise SystemExit("GEMINI_API_KEY is missing. Load it from the Keychain, then run this again.")


def submit() -> int:
    require_key()
    if JOB.is_file():
        existing = json.loads(JOB.read_text(encoding="utf-8"))
        if existing.get("job_name"):
            print(f"A batch job is already recorded: {existing['job_name']}", file=sys.stderr)
            return 1
    jobs = load_jobs()
    client = genai.Client(http_options={"api_version": "v1beta"})
    uris = {}
    uploaded_names = []
    for source in sorted({job["source"] for job in jobs}):
        path = ORIGINALS / source
        uploaded = client.files.upload(
            file=str(path),
            config=types.UploadFileConfig(display_name=path.name, mime_type="image/png"),
        )
        uris[source] = (uploaded.uri, uploaded.mime_type or "image/png")
        uploaded_names.append(uploaded.name)
        print(f"Uploaded {path.name}")
    with JSONL.open("w", encoding="utf-8") as handle:
        for job in jobs:
            uri, mime = uris[job["source"]]
            handle.write(json.dumps(request_record(job, uri, mime), ensure_ascii=False) + "\n")
    uploaded_jsonl = client.files.upload(
        file=str(JSONL),
        config=types.UploadFileConfig(display_name="bell-nights-play-slides", mime_type="jsonl"),
    )
    created = client.batches.create(
        model=MODEL,
        src=uploaded_jsonl.name,
        config={"display_name": "bell-nights-play-slides"},
    )
    record = {
        "job_name": created.name,
        "model": MODEL,
        "jsonl_file": uploaded_jsonl.name,
        "source_files": uploaded_names,
        "request_count": len(jobs),
    }
    JOB.write_text(json.dumps(record, indent=2) + "\n", encoding="utf-8")
    print(f"Created batch job: {created.name}")
    print(f"Requests: {len(jobs)}")
    return 0


def poll() -> int:
    require_key()
    if not JOB.is_file():
        print("No play-slides-job.json yet.", file=sys.stderr)
        return 1
    job_name = json.loads(JOB.read_text(encoding="utf-8"))["job_name"]
    client = genai.Client(http_options={"api_version": "v1beta"})
    while True:
        batch_job = client.batches.get(name=job_name)
        state = batch_job.state.name
        print(f"{job_name}: {state}", flush=True)
        if state in DONE:
            if state == "JOB_STATE_FAILED":
                print(f"Error: {batch_job.error}", file=sys.stderr)
                return 1
            return 0 if state == "JOB_STATE_SUCCEEDED" else 1
        time.sleep(60)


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


def save_png(data: bytes, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if data.startswith(b"\x89PNG"):
        dest.write_bytes(data)
        return
    image = Image.open(BytesIO(data))
    image.save(dest, format="PNG")


def export_jpg(png: Path, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(png) as image:
        image.convert("RGB").save(dest, format="JPEG", quality=86, optimize=True)


def download() -> int:
    require_key()
    jobs = {job["key"]: job for job in load_jobs()}
    record = json.loads(JOB.read_text(encoding="utf-8"))
    client = genai.Client(http_options={"api_version": "v1beta"})
    batch_job = client.batches.get(name=record["job_name"])
    if batch_job.state.name != "JOB_STATE_SUCCEEDED":
        print(f"Job is {batch_job.state.name}. Download waits for success.", file=sys.stderr)
        return 1
    content = client.files.download(file=batch_job.dest.file_name)
    text = content.decode("utf-8") if isinstance(content, bytes) else str(content)
    RESULT.write_text(text, encoding="utf-8")
    PNG_DIR.mkdir(exist_ok=True)
    JPG_DIR.mkdir(parents=True, exist_ok=True)
    saved = 0
    failures = []
    seen = set()
    for line in text.splitlines():
        if not line.strip():
            continue
        parsed = json.loads(line)
        key = parsed.get("key")
        seen.add(key)
        job = jobs.get(key)
        if job is None:
            failures.append((key or "(missing key)", "The result key is not in the slide list."))
            continue
        if parsed.get("error"):
            failures.append((key, json.dumps(parsed["error"], ensure_ascii=False)))
            continue
        data = image_from_response(parsed.get("response") or {})
        if not data:
            failures.append((key, "The model returned no image."))
            continue
        png = PNG_DIR / job["png"]
        save_png(data, png)
        export_jpg(png, JPG_DIR / job["jpg"])
        saved += 1
    for key, job in jobs.items():
        if key not in seen and not (JPG_DIR / job["jpg"]).is_file():
            failures.append((key, "The result file has no line for this key."))
    lines = ["# Play-slide batch failures", ""]
    if failures:
        for key, reason in failures:
            lines.append(f"- `{key}`: {reason}")
    else:
        lines.append("None.")
    FAILURES.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Saved {saved} slide pictures.")
    print(f"Failures: {len(failures)}")
    return 0 if not failures else 1


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["validate", "submit", "poll", "download"])
    args = parser.parse_args()
    if args.command == "validate":
        jobs = load_jobs()
        print(f"Validated {len(jobs)} new slide pictures.")
        return 0
    if args.command == "submit":
        return submit()
    if args.command == "poll":
        return poll()
    return download()


if __name__ == "__main__":
    raise SystemExit(main())
