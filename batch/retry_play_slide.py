#!/usr/bin/env python3
"""Regenerate one missing Phase 1 play slide with the standard image API."""

from __future__ import annotations

import os
import sys
from io import BytesIO
from pathlib import Path

from google import genai
from google.genai import types
from PIL import Image

from play_slides_batch import JPG_DIR, PNG_DIR, load_jobs
from build_requests import ORIGINALS

MODEL = "gemini-nano-banana-2.1"


def save_png(data: bytes, mime: str, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if mime == "image/png" and data.startswith(b"\x89PNG"):
        dest.write_bytes(data)
        return
    image = Image.open(BytesIO(data))
    image.save(dest, format="PNG")


def image_bytes(part) -> tuple[bytes, str] | None:
    inline = getattr(part, "inline_data", None)
    if inline is None or not getattr(inline, "data", None):
        return None
    data = inline.data
    if isinstance(data, str):
        import base64

        data = base64.b64decode(data)
    return data, inline.mime_type or "image/png"


def main() -> int:
    if not os.environ.get("GEMINI_API_KEY"):
        print("GEMINI_API_KEY is missing.", file=sys.stderr)
        return 1
    key = sys.argv[1] if len(sys.argv) > 1 else "010-slide-1"
    job = next(item for item in load_jobs() if item["key"] == key)
    reference = ORIGINALS / job["source"]
    client = genai.Client(http_options={"api_version": "v1beta"})
    parts = [
        job["prompt"],
        types.Part.from_bytes(data=reference.read_bytes(), mime_type="image/png"),
    ]
    config = types.GenerateContentConfig(
        response_modalities=["TEXT", "IMAGE"],
        image_config=types.ImageConfig(aspect_ratio=job["ratio"], image_size="1K"),
        thinking_config=types.ThinkingConfig(thinking_level="minimal"),
    )
    response = client.models.generate_content(model=MODEL, contents=parts, config=config)
    saved = False
    candidates = response.candidates or []
    response_parts = candidates[0].content.parts if candidates else []
    png = PNG_DIR / job["png"]
    for part in response_parts:
        found = image_bytes(part)
        if found is None:
            continue
        save_png(found[0], found[1], png)
        saved = True
        break
    if not saved:
        print("The model returned no image.", file=sys.stderr)
        return 1
    jpg = JPG_DIR / job["jpg"]
    with Image.open(png) as image:
        image.convert("RGB").save(jpg, format="JPEG", quality=86, optimize=True)
    print(f"Saved {jpg}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
