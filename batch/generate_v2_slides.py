#!/usr/bin/env python3
"""Generate one story's Play slides, locking style to the title card and previous slide."""

from __future__ import annotations

import argparse
import os
import re
import sys
from io import BytesIO
from pathlib import Path

from google import genai
from google.genai import types
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PROMPTS = ROOT / "prompts" / "play-slides.md"
ORIGINALS = ROOT / "source" / "originals"
TILES = ROOT / "docs" / "tiles"
OUT = ROOT / "docs" / "slides" / "v2"
PNG_DIR = ROOT / "batch" / "play-slides-v2-png"
MODEL = "gemini-nano-banana-2.1"


def mime_for(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix in {".jpg", ".jpeg"}:
        return "image/jpeg"
    if suffix == ".png":
        return "image/png"
    if suffix == ".webp":
        return "image/webp"
    raise SystemExit(f"Unknown image type: {path}")


def load_story(image: int) -> dict:
    markdown = PROMPTS.read_text(encoding="utf-8")
    for block in re.split(r"^## Image ", markdown, flags=re.M)[1:]:
        if block.startswith("Totals"):
            continue
        number = int(block.split("\n", 1)[0].strip())
        if number != image:
            continue
        source = re.search(r"^- Burton source: `(.*)`$", block, re.M).group(1)
        slides = []
        for slide in re.split(r"^### Slide ", block, flags=re.M)[1:]:
            slide_no = int(slide.split("\n", 1)[0].strip())
            orientation = re.search(r"^- Orientation: (.*)$", slide, re.M).group(1)
            ratio = "2:3" if "2:3" in orientation else "3:2"
            prompt = re.search(r"^- Prompt: (.*)$", slide, re.M).group(1).strip()
            slides.append({"slide": slide_no, "ratio": ratio, "prompt": prompt})
        return {"image": image, "source": source, "slides": slides}
    raise SystemExit(f"Story {image} is not in {PROMPTS}")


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


def generate_slide(client, story: dict, slide: dict, previous: Path | None) -> Path:
    sid = f"{story['image']:03d}"
    tile = TILES / f"{sid}.jpg"
    burton = ORIGINALS / story["source"]
    if not tile.is_file():
        raise SystemExit(f"Missing title card: {tile}")
    if not burton.is_file():
        raise SystemExit(f"Missing Burton original: {burton}")
    parts = [
        slide["prompt"],
        types.Part.from_bytes(data=tile.read_bytes(), mime_type="image/jpeg"),
    ]
    if previous is not None:
        parts.append(types.Part.from_bytes(data=previous.read_bytes(), mime_type="image/jpeg"))
    parts.append(types.Part.from_bytes(data=burton.read_bytes(), mime_type=mime_for(burton)))
    config = types.GenerateContentConfig(
        response_modalities=["TEXT", "IMAGE"],
        image_config=types.ImageConfig(aspect_ratio=slide["ratio"], image_size="1K"),
        thinking_config=types.ThinkingConfig(thinking_level="minimal"),
    )
    png = PNG_DIR / f"{sid}-slide-{slide['slide']}.png"
    saved = False
    last_error = "no image"
    for attempt in range(1, 4):
        response = client.models.generate_content(model=MODEL, contents=parts, config=config)
        candidates = response.candidates or []
        content = candidates[0].content if candidates else None
        response_parts = content.parts if content is not None and content.parts else []
        for part in response_parts:
            found = image_bytes(part)
            if found is None:
                continue
            save_png(found[0], found[1], png)
            saved = True
            break
        if saved:
            break
        last_error = f"empty response on attempt {attempt}"
        print(f"Retry {sid} slide {slide['slide']}: {last_error}")
    if not saved:
        raise SystemExit(f"No image returned for {sid} slide {slide['slide']} ({last_error})")
    jpg = OUT / f"{sid}-slide-{slide['slide']}.jpg"
    OUT.mkdir(parents=True, exist_ok=True)
    with Image.open(png) as image:
        image.convert("RGB").save(jpg, format="JPEG", quality=86, optimize=True)
    print(f"Saved {jpg.relative_to(ROOT)}")
    return jpg


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("image", type=int)
    parser.add_argument("--slide", type=int, default=0)
    args = parser.parse_args()
    if not os.environ.get("GEMINI_API_KEY"):
        print("GEMINI_API_KEY is missing.", file=sys.stderr)
        return 1
    story = load_story(args.image)
    client = genai.Client(http_options={"api_version": "v1beta"})
    previous = None
    for slide in story["slides"]:
        jpg = OUT / f"{story['image']:03d}-slide-{slide['slide']}.jpg"
        if args.slide and slide["slide"] != args.slide:
            if jpg.is_file():
                previous = jpg
            continue
        if args.slide == 0 and jpg.is_file():
            previous = jpg
            print(f"Keep existing {jpg.relative_to(ROOT)}")
            continue
        previous = generate_slide(client, story, slide, previous)
        if args.slide:
            break
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
