#!/usr/bin/env python3
"""ABC prompt test for story 045 slides: write, submit, poll, download, review."""

from __future__ import annotations

import argparse
import base64
import html
import json
import os
import sys
import time
from io import BytesIO
from pathlib import Path

from google import genai
from google.genai import types
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / "batch" / "abc-045"
PNG_DIR = WORK / "png"
JPG_DIR = WORK / "jpg"
PROMPTS_OUT = ROOT / "prompts" / "abc-045.md"
REVIEW = WORK / "review.html"
TILE = ROOT / "docs" / "tiles" / "045.jpg"
BURTON = ROOT / "source" / "originals" / "045-v01-barber-delays-shaving-young-man.png"
MODEL = "gemini-nano-banana-2.1"
TITLE = "The Barber Who Would Not Stop Talking"
RATIO = "3:2"
SIZE = "1K"
THINKING = "high"
VARIANTS = ("A", "B", "C")
DONE = {"JOB_STATE_SUCCEEDED", "JOB_STATE_FAILED", "JOB_STATE_CANCELLED", "JOB_STATE_EXPIRED"}

# Batch list prices per token for Nano Banana 2.1.
PRICE_INPUT = 0.75 / 1_000_000
PRICE_TEXT = 3.75 / 1_000_000
PRICE_IMAGE = 15.0 / 1_000_000

VARIANT_NOTES = {
    "A": "Control: today's shared prompt plus a one-artist series lock. Title card, slide 1, Burton attached.",
    "B": "Character sheet: structured prompt with fixed characters, place, camera, and what stays the same. Title card, slide 1, Burton attached.",
    "C": "Own artist: B's text plus a subtle illustrator signature for this story. No Burton. Title card and slide 1 attached.",
}

SAFETY = (
    "Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. "
    "No caption, no title, no border, and no watermark."
)

YOUNG_MAN = (
    "The young man: black hair swept to one side, a stern frown, a sand-coloured robe with a dark brown sash "
    "and a brown scarf, tan sandals."
)
HAIR_FULL = "He still has a full head of black hair."
HAIR_HALF = "His head is half shaved: the left side is bald and smooth, the right side still has black hair."
BARBER = (
    "The barber: a cream turban, a warm brown face, bright eyes, a big grin, a white robe with blue sleeves "
    "and red-and-blue trim, and a green sash. His big silver barber scissors from the title card are always "
    "held up and pointing at the ceiling, never near anyone's face."
)
PAGE = "The page: a small boy in a green tunic and a small white cap."
OLD_WOMAN = "The old woman helper: a purple headscarf and a grey robe."
SERVANTS = "Two servants in orange tunics."
ASTROLABE = "The astrolabe: a round golden brass astrolabe."

ROOM = (
    "The young man's room: sand-coloured arched walls with blue-sky windows, shelves of pink, green, yellow, "
    "and blue perfume bottles, a bench with red, green, and blue cushions, and a blue rug with a yellow border."
)
COURTYARD = (
    "The courtyard outside the room: sandstone paving, a small fountain, bright sun, and the doorway into "
    "the young man's room behind."
)

SLIDES = [
    {
        "slide": 1,
        "paragraph": 1,
        "camera": "Medium-wide shot from the doorway.",
        "moment": (
            "Friday morning. The young man stands tidy and well again and points his page toward the door to "
            "the market. The old woman helper taps her own head to suggest a shave."
        ),
        "caption": "The young man sends his page to find a quiet barber.",
        "place": ROOM,
        "cast": ["young", "page", "old"],
    },
    {
        "slide": 2,
        "paragraph": 3,
        "camera": "Medium two-shot at eye level.",
        "moment": (
            "The barber unrolls his cloth bundle and lifts out a golden astrolabe instead of scissors. The young "
            "man sits in the chair, staring. The page stands behind."
        ),
        "caption": "The barber brings an astrolabe instead of scissors.",
        "place": ROOM,
        "cast": ["young", "barber", "page", "astrolabe"],
    },
    {
        "slide": 3,
        "paragraph": 7,
        "camera": "Close shot on the young man, with the barber beside him.",
        "moment": (
            "The barber talks with both hands up, counting six brothers on his fingers. The young man covers "
            "his ears."
        ),
        "caption": "The barber talks and talks.",
        "place": ROOM,
        "cast": ["young", "barber"],
    },
    {
        "slide": 4,
        "paragraph": 11,
        "camera": "Medium side view of the chair.",
        "moment": (
            "One side of the young man's head is shaved. The barber holds the scissors high, pointing at the "
            "ceiling, and keeps talking. The young man glares."
        ),
        "caption": "One side done, and the barber stops to talk.",
        "place": ROOM,
        "cast": ["young", "barber"],
    },
    {
        "slide": 5,
        "paragraph": 18,
        "camera": "Wide shot of the courtyard, with the house doorway behind.",
        "moment": (
            "The barber stands in the sun holding up the astrolabe and counting three fingers. Inside the "
            "doorway the half-shaved young man waits in the chair, and the page peeks out."
        ),
        "caption": "Out again with the astrolabe: three hours left!",
        "place": COURTYARD,
        "cast": ["young", "barber", "page", "astrolabe"],
    },
    {
        "slide": 6,
        "paragraph": 21,
        "camera": "Wide shot of the room.",
        "moment": (
            "Two servants carry trays of roast chicken and dishes. The barber leans in, delighted. The "
            "half-shaved young man waves for him to hurry."
        ),
        "caption": "The barber inspects the food for his own guests.",
        "place": ROOM,
        "cast": ["young", "barber", "servants"],
    },
    {
        "slide": 7,
        "paragraph": 24,
        "camera": "Wide shot from floor level, with bottles in the foreground.",
        "moment": (
            "The barber sits on the floor surrounded by open perfume bottles, happily sniffing one. The "
            "half-shaved young man sits in the chair with soap on one side of his head. The page in the "
            "doorway tries not to laugh. A fly is at the window."
        ),
        "caption": "The barber sniffs every perfume while the young man waits.",
        "place": ROOM,
        "cast": ["young", "barber", "page"],
    },
]

STYLE_B = (
    "Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, "
    "saturated colour, and soft even daylight from arched windows. Use the same lens, lighting, and palette in "
    "every picture."
)
STYLE_C = (
    "Roblox toy-block world, drawn by this story's own illustrator. Keep the title card's characters and "
    "toy-block shapes, with this illustrator's subtle signature: warm late-morning sunlight with soft long "
    "shadows, satin plastic instead of high gloss, gently rounded block edges, and a sandstone, teal, and "
    "saffron palette. Use the same signature in every picture."
)


def characters(slide: dict) -> str:
    hair = HAIR_FULL if slide["slide"] <= 3 else HAIR_HALF
    sheet = {
        "young": f"{YOUNG_MAN} {hair}",
        "barber": BARBER,
        "page": PAGE,
        "old": OLD_WOMAN,
        "servants": SERVANTS,
        "astrolabe": ASTROLABE,
    }
    return " ".join(sheet[name] for name in slide["cast"])


def prompt_a(slide: dict) -> str:
    later = slide["slide"] > 1
    text = (
        "The first attached picture is the Roblox title card for this story. Match its faces, clothes, colours, "
        "and toy-block look. "
    )
    if later:
        text += "The second attached picture is slide 1 from this same story. "
    text += (
        "These pictures belong to one story series. Draw them as if the same artist made the whole set in one "
        "sitting: same blocky style, face shapes, clothing colours, plastic materials, lighting, and colour "
        "palette as the title card"
    )
    text += " and slide 1. " if later else ". "
    text += (
        "Change only the story moment and the camera. If a Burton picture is attached, use it only as a story "
        "reference. Do not copy its painting style. Draw a brand-new scene. Use landscape 3:2. Blocky Roblox "
        "avatars, cylinder limbs, block heads, simple smiles, bright plastic materials, saturated colour. "
        f"{SAFETY} Scene beat: {slide['moment']}"
    )
    return text


def prompt_bc(slide: dict, variant: str) -> str:
    later = slide["slide"] > 1
    refs = "The first attached picture is the title card. It sets the style and the characters."
    if later:
        refs += " The second attached picture is slide 1 of this series. Match it as closely as the title card."
    if variant == "B":
        refs += " The last attached picture is an old painting. Use it only for the story, never for its painting style."
    style = STYLE_B if variant == "B" else STYLE_C
    lines = [
        f'STORY SERIES: Picture {slide["slide"]} of 7 for one children\'s picture book, "{TITLE}." '
        "One artist draws every picture in the set.",
        f"REFERENCES: {refs}",
        f"STYLE: {style}",
        f"CHARACTERS (look exactly the same in every picture they appear in): {characters(slide)}",
        f"PLACE: {slide['place']}",
        "STAYS THE SAME: faces, clothes, colours, props, room. CHANGES: only the moment and the camera.",
        f"CAMERA: {slide['camera']}",
        f"MOMENT: {slide['moment']}",
        f"RULES: {SAFETY} Landscape 3:2.",
    ]
    return "\n".join(lines)


def build_prompt(slide: dict, variant: str) -> str:
    return prompt_a(slide) if variant == "A" else prompt_bc(slide, variant)


def key_for(variant: str, slide_no: int) -> str:
    return f"045-{variant}-slide-{slide_no}"


def references(variant: str, slide_no: int) -> list[Path]:
    refs = [TILE]
    if slide_no > 1:
        refs.append(JPG_DIR / f"{key_for(variant, 1)}.jpg")
    if variant in ("A", "B"):
        refs.append(BURTON)
    return refs


def mime_for(path: Path) -> str:
    return "image/png" if path.suffix.lower() == ".png" else "image/jpeg"


def wave_keys(wave: int) -> list[tuple[str, dict]]:
    slides = [s for s in SLIDES if (s["slide"] == 1) == (wave == 1)]
    return [(v, s) for v in VARIANTS for s in slides]


def require_key() -> None:
    if not os.environ.get("GEMINI_API_KEY"):
        raise SystemExit("GEMINI_API_KEY is missing. Load it from the Keychain, then run this again.")


def client() -> genai.Client:
    return genai.Client(http_options={"api_version": "v1beta"})


def job_path(wave: int, retry: bool) -> Path:
    return WORK / f"job-wave{wave}{'-retry' if retry else ''}.json"


def cmd_write() -> int:
    lines = [
        f"# ABC slide test: {TITLE} (045)",
        "",
        f"Model `{MODEL}`, {SIZE}, landscape {RATIO}, thinking `{THINKING}`, Batch.",
        "Wave 1 makes slide 1 for each version. Wave 2 makes slides 2–7, each attached to its own version's slide 1.",
        "",
        "## Versions",
        "",
    ]
    for v in VARIANTS:
        lines.append(f"- **{v}**: {VARIANT_NOTES[v]}")
    lines += ["", "## Shared safety text", "", SAFETY, ""]
    count = 0
    for slide in SLIDES:
        lines += [
            f"## Slide {slide['slide']}",
            f"- Paragraph: {slide['paragraph']}",
            f"- Caption: {slide['caption']}",
            "",
        ]
        for v in VARIANTS:
            refs = ", ".join(f"`{p.relative_to(ROOT)}`" for p in references(v, slide["slide"]))
            lines += [f"### {key_for(v, slide['slide'])}", f"- References: {refs}", "", "```", build_prompt(slide, v), "```", ""]
            count += 1
    PROMPTS_OUT.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {PROMPTS_OUT.relative_to(ROOT)} with {count} prompts.")
    return 0


def cmd_submit(wave: int, only: list[str]) -> int:
    require_key()
    retry = bool(only)
    record_path = job_path(wave, retry)
    if record_path.is_file():
        print(f"A job is already recorded at {record_path.relative_to(ROOT)}. Remove it to resubmit.", file=sys.stderr)
        return 1
    items = wave_keys(wave)
    if only:
        items = [(v, s) for v, s in items if key_for(v, s["slide"]) in set(only)]
        if len(items) != len(set(only)):
            print("Some --only keys are not in this wave.", file=sys.stderr)
            return 1
    c = client()
    uploaded: dict[Path, tuple[str, str]] = {}
    for v, s in items:
        for path in references(v, s["slide"]):
            if path in uploaded:
                continue
            if not path.is_file():
                print(f"Missing reference: {path}", file=sys.stderr)
                return 1
            f = c.files.upload(file=str(path), config=types.UploadFileConfig(display_name=path.name, mime_type=mime_for(path)))
            uploaded[path] = (f.uri, f.mime_type or mime_for(path))
            print(f"Uploaded {path.relative_to(ROOT)}")
    WORK.mkdir(parents=True, exist_ok=True)
    jsonl = WORK / f"requests-wave{wave}{'-retry' if retry else ''}.jsonl"
    with jsonl.open("w", encoding="utf-8") as handle:
        for v, s in items:
            parts = [{"text": build_prompt(s, v)}]
            for path in references(v, s["slide"]):
                uri, mime = uploaded[path]
                parts.append({"file_data": {"file_uri": uri, "mime_type": mime}})
            record = {
                "key": key_for(v, s["slide"]),
                "request": {
                    "contents": [{"role": "user", "parts": parts}],
                    "generation_config": {
                        "responseModalities": ["TEXT", "IMAGE"],
                        "imageConfig": {"aspectRatio": RATIO, "imageSize": SIZE},
                        "thinkingConfig": {"thinkingLevel": THINKING},
                    },
                },
            }
            handle.write(json.dumps(record, ensure_ascii=False) + "\n")
    up = c.files.upload(file=str(jsonl), config=types.UploadFileConfig(display_name=jsonl.stem, mime_type="jsonl"))
    job = c.batches.create(model=MODEL, src=up.name, config={"display_name": f"bell-abc-045-{jsonl.stem}"})
    record_path.write_text(
        json.dumps({"job_name": job.name, "jsonl_file": up.name, "keys": [key_for(v, s["slide"]) for v, s in items]}, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Created batch job {job.name} with {len(items)} requests.")
    return 0


def cmd_poll(wave: int, retry: bool) -> int:
    require_key()
    name = json.loads(job_path(wave, retry).read_text(encoding="utf-8"))["job_name"]
    c = client()
    while True:
        state = c.batches.get(name=name).state.name
        print(f"{name}: {state}", flush=True)
        if state in DONE:
            return 0 if state == "JOB_STATE_SUCCEEDED" else 1
        time.sleep(30)


def image_from_response(response: dict) -> bytes | None:
    for cand in response.get("candidates") or []:
        for part in ((cand or {}).get("content") or {}).get("parts") or []:
            inline = part.get("inlineData") or part.get("inline_data")
            if inline and inline.get("data"):
                data = inline["data"]
                return base64.b64decode(data) if isinstance(data, str) else data
    return None


def cost_of(usage: dict) -> float:
    prompt = usage.get("promptTokenCount", 0)
    thoughts = usage.get("thoughtsTokenCount", 0)
    image = 0
    text = 0
    for detail in usage.get("candidatesTokensDetails") or []:
        if detail.get("modality") == "IMAGE":
            image += detail.get("tokenCount", 0)
        else:
            text += detail.get("tokenCount", 0)
    if not usage.get("candidatesTokensDetails"):
        image = usage.get("candidatesTokenCount", 0)
    return prompt * PRICE_INPUT + (thoughts + text) * PRICE_TEXT + image * PRICE_IMAGE


def cmd_download(wave: int, retry: bool) -> int:
    require_key()
    name = json.loads(job_path(wave, retry).read_text(encoding="utf-8"))["job_name"]
    c = client()
    job = c.batches.get(name=name)
    if job.state.name != "JOB_STATE_SUCCEEDED":
        print(f"Job is {job.state.name}.", file=sys.stderr)
        return 1
    content = c.files.download(file=job.dest.file_name)
    text = content.decode("utf-8") if isinstance(content, bytes) else str(content)
    suffix = f"wave{wave}{'-retry' if retry else ''}"
    (WORK / f"results-{suffix}.jsonl").write_text(text, encoding="utf-8")
    PNG_DIR.mkdir(parents=True, exist_ok=True)
    JPG_DIR.mkdir(parents=True, exist_ok=True)
    usage_path = WORK / "usage.json"
    usage_log = json.loads(usage_path.read_text(encoding="utf-8")) if usage_path.is_file() else {}
    saved, failed = 0, []
    for line in text.splitlines():
        if not line.strip():
            continue
        parsed = json.loads(line)
        key = parsed.get("key", "(no key)")
        response = parsed.get("response") or {}
        usage = response.get("usageMetadata") or {}
        usage_log[f"{suffix}:{key}"] = {"usage": usage, "cost": round(cost_of(usage), 5)}
        data = image_from_response(response)
        if not data:
            failed.append(key)
            continue
        png = PNG_DIR / f"{key}.png"
        Image.open(BytesIO(data)).save(png, format="PNG")
        with Image.open(png) as image:
            image.convert("RGB").save(JPG_DIR / f"{key}.jpg", format="JPEG", quality=86, optimize=True)
        saved += 1
    usage_path.write_text(json.dumps(usage_log, indent=2) + "\n", encoding="utf-8")
    total = sum(v["cost"] for v in usage_log.values())
    print(f"Saved {saved} pictures. No image: {failed or 'none'}. Spend so far: ${total:.3f}")
    return 0 if not failed else 1


def cmd_review() -> int:
    rows = []
    head = "".join(f"<th>Slide {s['slide']}<br><small>{html.escape(s['caption'])}</small></th>" for s in SLIDES)
    for v in VARIANTS:
        cells = []
        for s in SLIDES:
            jpg = JPG_DIR / f"{key_for(v, s['slide'])}.jpg"
            cells.append(f'<td><a href="jpg/{jpg.name}"><img src="jpg/{jpg.name}" alt="{jpg.stem}"></a></td>' if jpg.is_file() else "<td>missing</td>")
        rows.append(f"<tr><th class=v>{v}<br><small>{html.escape(VARIANT_NOTES[v])}</small></th>{''.join(cells)}</tr>")
    REVIEW.write_text(
        "<!doctype html><meta charset=utf-8><title>ABC 045</title>"
        "<style>body{font-family:system-ui;margin:16px}table{border-collapse:collapse}"
        "td,th{border:1px solid #ccc;padding:4px;vertical-align:top}img{width:300px;display:block}"
        "th.v{width:160px;text-align:left}small{font-weight:normal}</style>"
        f"<h1>{html.escape(TITLE)}: ABC test</h1><table><tr><th></th>{head}</tr>{''.join(rows)}</table>",
        encoding="utf-8",
    )
    print(f"Wrote {REVIEW.relative_to(ROOT)}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["write", "submit", "poll", "download", "review"])
    parser.add_argument("--wave", type=int, choices=[1, 2], default=1)
    parser.add_argument("--only", nargs="*", default=[])
    parser.add_argument("--retry", action="store_true", help="poll/download the retry job for this wave")
    args = parser.parse_args()
    if args.command == "write":
        return cmd_write()
    if args.command == "submit":
        return cmd_submit(args.wave, args.only)
    if args.command == "poll":
        return cmd_poll(args.wave, args.retry)
    if args.command == "download":
        return cmd_download(args.wave, args.retry)
    return cmd_review()


if __name__ == "__main__":
    raise SystemExit(main())
