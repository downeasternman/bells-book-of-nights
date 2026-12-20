#!/usr/bin/env python3
"""Generate the four Nano Banana 2.1 pilot pictures for images 5 and 440."""

from __future__ import annotations

import os
import sys
from io import BytesIO
from pathlib import Path

from google import genai
from google.genai import types
from PIL import Image

from build_requests import ORIGINALS, PILOT_NUMBERS, load_rows

ROOT = Path(__file__).resolve().parent
PILOT = ROOT / "pilot"
MODEL = "gemini-nano-banana-2.1"


def save_png(data: bytes, mime: str, dest: Path) -> None:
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


def generate(client, model: str, prompt: str, ratio: str, reference: Path, dest: Path) -> None:
    parts = [
        prompt,
        types.Part.from_bytes(data=reference.read_bytes(), mime_type="image/png"),
    ]
    config = types.GenerateContentConfig(
        response_modalities=["TEXT", "IMAGE"],
        image_config=types.ImageConfig(aspect_ratio=ratio, image_size="1K"),
        thinking_config=types.ThinkingConfig(thinking_level="minimal"),
    )
    try:
        response = client.models.generate_content(model=model, contents=parts, config=config)
    except Exception:
        config = types.GenerateContentConfig(
            response_modalities=["TEXT", "IMAGE"],
            image_config=types.ImageConfig(aspect_ratio=ratio, image_size="1K"),
        )
        response = client.models.generate_content(model=model, contents=parts, config=config)
    saved = False
    candidates = response.candidates or []
    response_parts = candidates[0].content.parts if candidates else []
    for part in response_parts:
        found = image_bytes(part)
        if found is None:
            continue
        save_png(found[0], found[1], dest)
        saved = True
        break
    if not saved:
        raise RuntimeError("The model returned no image.")


def run(model: str, out_dir: Path) -> int:
    if not os.environ.get("GEMINI_API_KEY"):
        print("GEMINI_API_KEY is missing. Load it from the Keychain, then run this again.", file=sys.stderr)
        return 1
    rows = {row["number"]: row for row in load_rows()}
    out_dir.mkdir(exist_ok=True)
    client = genai.Client(http_options={"api_version": "v1beta"})
    failures = 0
    for number in PILOT_NUMBERS:
        row = rows[number]
        reference = ORIGINALS / row["source"]
        jobs = (
            (row["title_file"], row["title_prompt"], "16:9"),
            (row["scene_file"], row["scene_prompt"], row["scene_ratio"]),
        )
        for filename, prompt, ratio in jobs:
            dest = out_dir / filename
            print(f"Generating {dest.name} at {ratio} with {model}...")
            try:
                generate(client, model, prompt, ratio, reference, dest)
                print(f"Saved {dest}")
            except Exception as exc:  # noqa: BLE001 - report the pilot failure and continue
                failures += 1
                print(f"FAILED {dest.name}: {exc}", file=sys.stderr)
    return 1 if failures else 0


def main() -> int:
    return run(MODEL, PILOT)


if __name__ == "__main__":
    raise SystemExit(main())
