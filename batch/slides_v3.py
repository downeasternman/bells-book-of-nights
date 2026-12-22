#!/usr/bin/env python3
"""Slides for the remaining stories: render specs, submit Batch waves, review, and wire into the site."""

from __future__ import annotations

import argparse
import base64
import html
import json
import os
import shutil
import sys
import time
from io import BytesIO
from pathlib import Path

from google import genai
from google.genai import types
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / "batch" / "slides-v3"
SPECS = WORK / "specs"
PNG_DIR = WORK / "png"
JPG_DIR = WORK / "jpg"
USAGE = WORK / "usage.json"
PROMPTS_DIR = ROOT / "prompts" / "slides-v3"
DOCS = ROOT / "docs"
CATALOG = DOCS / "catalog.json"
TILES = DOCS / "tiles"
ORIGINALS = ROOT / "source" / "originals"
SITE_SLIDES = DOCS / "slides"
SITE_V2 = SITE_SLIDES / "v2"
MODEL = "gemini-nano-banana-2.1"
RATIO = "3:2"
SIZE = "1K"
THINKING = "high"
SPEND_STOP = 18.0
DONE = {"JOB_STATE_SUCCEEDED", "JOB_STATE_FAILED", "JOB_STATE_CANCELLED", "JOB_STATE_EXPIRED"}

# Batch list prices per token for Nano Banana 2.1.
PRICE_INPUT = 0.75 / 1_000_000
PRICE_TEXT = 3.75 / 1_000_000
PRICE_IMAGE = 15.0 / 1_000_000

GROUPS = {
    1: [15, 18, 37, 39, 46, 49, 60, 67],
    2: [71, 101, 150, 155, 166, 177, 184, 187],
    3: [208, 217, 218, 245, 247, 257, 259, 260],
    4: [261, 286, 297, 300, 306, 308, 313, 315],
    5: [319, 324, 356, 364, 381, 385, 411, 412],
    6: [421, 425, 439, 442, 453, 455, 462, 464],
    7: [466, 486, 491, 492, 506, 563, 611, 613],
    8: [635, 667, 677, 686, 778, 782],
}

SAFETY = (
    "Make the moment funny and safe for bedtime: no blood, no wounds, no weapons aimed at anyone. "
    "No caption, no title, no border, and no watermark."
)
STYLE = (
    "Roblox toy-block world. Blocky avatars, cylinder limbs, block heads, simple faces, glossy bright plastic, "
    "saturated colour, and soft even lighting that suits each place. Use the same lens, lighting, and palette in "
    "every picture."
)
STAYS = "STAYS THE SAME: faces, clothes, colours, props, places. CHANGES: only the moment and the camera."


def load_spec(image: int) -> dict:
    path = SPECS / f"{image:03d}.json"
    if not path.is_file():
        raise SystemExit(f"Missing spec: {path.relative_to(ROOT)}")
    return json.loads(path.read_text(encoding="utf-8"))


def key_for(image: int, slide: int) -> str:
    return f"{image:03d}-slide-{slide}"


def characters(spec: dict, slide: dict) -> str:
    text = " ".join(spec["characters"][name] for name in slide["cast"])
    if slide.get("state"):
        text += f" {slide['state']}"
    return text


def build_prompt(spec: dict, slide: dict) -> str:
    total = len(spec["slides"])
    refs = "The first attached picture is the title card. It sets the style and the characters."
    if slide["slide"] > 1:
        refs += " The second attached picture is slide 1 of this series. Match it as closely as the title card."
    refs += " The last attached picture is an old painting. Use it only for the story, never for its painting style."
    lines = [
        f'STORY SERIES: Picture {slide["slide"]} of {total} for one children\'s picture book, "{spec["title"]}." '
        "One artist draws every picture in the set.",
        f"REFERENCES: {refs}",
        f"STYLE: {STYLE}",
        f"CHARACTERS (look exactly the same in every picture they appear in): {characters(spec, slide)}",
        f"PLACE: {spec['places'][slide['place']]}",
        STAYS,
        f"CAMERA: {slide['camera']}",
        f"MOMENT: {slide['moment']}",
        f"RULES: {SAFETY} Landscape 3:2.",
    ]
    return "\n".join(lines)


def references(spec: dict, slide_no: int) -> list[Path]:
    image = spec["image"]
    refs = [TILES / f"{image:03d}.jpg"]
    if slide_no > 1:
        refs.append(JPG_DIR / f"{key_for(image, 1)}.jpg")
    refs.append(ORIGINALS / spec["burton"])
    return refs


def mime_for(path: Path) -> str:
    return "image/png" if path.suffix.lower() == ".png" else "image/jpeg"


def group_dir(group: int) -> Path:
    return WORK / f"group-{group}"


def job_path(group: int, wave: int, retry: bool) -> Path:
    return group_dir(group) / f"job-wave{wave}{'-retry' if retry else ''}.json"


def wave_items(group: int, wave: int) -> list[tuple[dict, dict]]:
    items = []
    for image in GROUPS[group]:
        spec = load_spec(image)
        for slide in spec["slides"]:
            if (slide["slide"] == 1) == (wave == 1):
                items.append((spec, slide))
    return items


def require_key() -> None:
    if not os.environ.get("GEMINI_API_KEY"):
        raise SystemExit("GEMINI_API_KEY is missing. Load it from the Keychain, then run this again.")


def client() -> genai.Client:
    return genai.Client(http_options={"api_version": "v1beta"})


def total_spend() -> float:
    if not USAGE.is_file():
        return 0.0
    return sum(v["cost"] for v in json.loads(USAGE.read_text(encoding="utf-8")).values())


def cmd_render(group: int) -> int:
    PROMPTS_DIR.mkdir(parents=True, exist_ok=True)
    lines = [f"# Slides v3, group {group}", ""]
    count = 0
    for image in GROUPS[group]:
        spec = load_spec(image)
        lines += [f"## {image:03d} · {spec['title']} ({spec['age']}, {len(spec['slides'])} slides)", ""]
        lines.append(f"- Title card: `docs/tiles/{image:03d}.jpg`")
        lines.append(f"- Burton: `source/originals/{spec['burton']}`")
        lines += ["", "**Characters**", ""]
        for name, desc in spec["characters"].items():
            lines.append(f"- `{name}`: {desc}")
        lines += ["", "**Places**", ""]
        for name, desc in spec["places"].items():
            lines.append(f"- `{name}`: {desc}")
        lines += ["", "| # | Para | Camera | Place | Cast | Moment | Caption |", "|---|---|---|---|---|---|---|"]
        for s in spec["slides"]:
            moment = s["moment"] + (f" *State: {s['state']}*" if s.get("state") else "")
            lines.append(
                f"| {s['slide']} | {s['paragraph']} | {s['camera']} | {s['place']} | {', '.join(s['cast'])} | "
                f"{moment} | {s['caption']} |"
            )
            count += 1
        lines.append("")
    lines += ["## Full prompts", ""]
    for image in GROUPS[group]:
        spec = load_spec(image)
        for s in spec["slides"]:
            refs = ", ".join(f"`{p.relative_to(ROOT)}`" for p in references(spec, s["slide"]))
            lines += [f"### {key_for(image, s['slide'])}", f"- References: {refs}", "", "```", build_prompt(spec, s), "```", ""]
    out = PROMPTS_DIR / f"group-{group}.md"
    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {out.relative_to(ROOT)} with {count} slides.")
    return 0


def cmd_submit(group: int, wave: int, only: list[str]) -> int:
    require_key()
    spent = total_spend()
    if spent >= SPEND_STOP:
        print(f"Spend is ${spent:.2f}, at or past the ${SPEND_STOP:.0f} stop.", file=sys.stderr)
        return 1
    retry = bool(only)
    record_path = job_path(group, wave, retry)
    if record_path.is_file():
        print(f"A job is already recorded at {record_path.relative_to(ROOT)}. Remove it to resubmit.", file=sys.stderr)
        return 1
    items = wave_items(group, wave)
    if only:
        items = [(sp, s) for sp, s in items if key_for(sp["image"], s["slide"]) in set(only)]
        if len(items) != len(set(only)):
            print("Some --only keys are not in this wave.", file=sys.stderr)
            return 1
    c = client()
    uploaded: dict[Path, tuple[str, str]] = {}
    for spec, s in items:
        for path in references(spec, s["slide"]):
            if path in uploaded:
                continue
            if not path.is_file():
                print(f"Missing reference: {path}", file=sys.stderr)
                return 1
            f = c.files.upload(file=str(path), config=types.UploadFileConfig(display_name=path.name, mime_type=mime_for(path)))
            uploaded[path] = (f.uri, f.mime_type or mime_for(path))
            print(f"Uploaded {path.relative_to(ROOT)}")
    group_dir(group).mkdir(parents=True, exist_ok=True)
    jsonl = group_dir(group) / f"requests-wave{wave}{'-retry' if retry else ''}.jsonl"
    with jsonl.open("w", encoding="utf-8") as handle:
        for spec, s in items:
            parts = [{"text": build_prompt(spec, s)}]
            for path in references(spec, s["slide"]):
                uri, mime = uploaded[path]
                parts.append({"file_data": {"file_uri": uri, "mime_type": mime}})
            record = {
                "key": key_for(spec["image"], s["slide"]),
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
    job = c.batches.create(model=MODEL, src=up.name, config={"display_name": f"bell-slides-v3-g{group}-{jsonl.stem}"})
    record_path.write_text(
        json.dumps(
            {"job_name": job.name, "jsonl_file": up.name, "keys": [key_for(sp["image"], s["slide"]) for sp, s in items]},
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"Created batch job {job.name} with {len(items)} requests.")
    return 0


def cmd_poll(group: int, wave: int, retry: bool) -> int:
    require_key()
    name = json.loads(job_path(group, wave, retry).read_text(encoding="utf-8"))["job_name"]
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


def cmd_download(group: int, wave: int, retry: bool) -> int:
    require_key()
    name = json.loads(job_path(group, wave, retry).read_text(encoding="utf-8"))["job_name"]
    c = client()
    job = c.batches.get(name=name)
    if job.state.name != "JOB_STATE_SUCCEEDED":
        print(f"Job is {job.state.name}.", file=sys.stderr)
        return 1
    content = c.files.download(file=job.dest.file_name)
    text = content.decode("utf-8") if isinstance(content, bytes) else str(content)
    suffix = f"wave{wave}{'-retry' if retry else ''}"
    (group_dir(group) / f"results-{suffix}.jsonl").write_text(text, encoding="utf-8")
    PNG_DIR.mkdir(parents=True, exist_ok=True)
    JPG_DIR.mkdir(parents=True, exist_ok=True)
    usage_log = json.loads(USAGE.read_text(encoding="utf-8")) if USAGE.is_file() else {}
    saved, failed = 0, []
    for line in text.splitlines():
        if not line.strip():
            continue
        parsed = json.loads(line)
        key = parsed.get("key", "(no key)")
        response = parsed.get("response") or {}
        usage = response.get("usageMetadata") or {}
        usage_log[f"group{group}-{suffix}:{key}"] = {"usage": usage, "cost": round(cost_of(usage), 5)}
        data = image_from_response(response)
        if not data:
            failed.append(key)
            continue
        png = PNG_DIR / f"{key}.png"
        Image.open(BytesIO(data)).save(png, format="PNG")
        with Image.open(png) as image:
            image.convert("RGB").save(JPG_DIR / f"{key}.jpg", format="JPEG", quality=86, optimize=True)
        saved += 1
    USAGE.write_text(json.dumps(usage_log, indent=2) + "\n", encoding="utf-8")
    print(f"Saved {saved} pictures. No image: {failed or 'none'}. Spend so far: ${total_spend():.3f}")
    return 0 if not failed else 1


def cmd_review(group: int) -> int:
    rows = []
    for image in GROUPS[group]:
        spec = load_spec(image)
        cells = [
            f'<td><img src="../../../docs/tiles/{image:03d}.jpg" alt="title card"><small>Title card</small></td>'
        ]
        for s in spec["slides"]:
            jpg = JPG_DIR / f"{key_for(image, s['slide'])}.jpg"
            if jpg.is_file():
                cells.append(
                    f'<td><a href="../jpg/{jpg.name}"><img src="../jpg/{jpg.name}" alt="{jpg.stem}"></a>'
                    f"<small>{s['slide']}. {html.escape(s['caption'])}</small></td>"
                )
            else:
                cells.append(f"<td>missing<br><small>{html.escape(s['caption'])}</small></td>")
        rows.append(f"<tr><th>{image:03d}<br><small>{html.escape(spec['title'])}</small></th>{''.join(cells)}</tr>")
    out = group_dir(group) / "review.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        "<!doctype html><meta charset=utf-8>"
        f"<title>Slides v3 group {group}</title>"
        "<style>body{font-family:system-ui;margin:16px}table{border-collapse:collapse}"
        "td,th{border:1px solid #ccc;padding:4px;vertical-align:top;text-align:left}"
        "img{width:260px;display:block}small{display:block;font-weight:normal;max-width:260px}</style>"
        f"<h1>Slides v3, group {group}</h1><table>{''.join(rows)}</table>",
        encoding="utf-8",
    )
    print(f"Wrote {out.relative_to(ROOT)}")
    return 0


def paragraph_starts(image: int) -> list[int]:
    """Start time (ms) of each paragraph, from docs/timings/NNN.json."""
    path = DOCS / "timings" / f"{image:03d}.json"
    if not path.is_file():
        raise SystemExit(f"Missing timings for {image:03d}")
    return [int(p.get("startMs") or 0) for p in json.loads(path.read_text(encoding="utf-8"))["paragraphs"]]


def write_cues(image: int, title: str, slides: list[dict]) -> None:
    starts = paragraph_starts(image)
    cues = [{"src": f"tiles/{image:03d}.jpg", "startMs": 0, "caption": title}]
    for s in slides:
        if not 1 <= s["paragraph"] <= len(starts):
            raise SystemExit(f"{image:03d} slide {s['slide']}: paragraph {s['paragraph']} not in timings")
        start_ms = starts[s["paragraph"] - 1]
        if start_ms <= cues[-1]["startMs"]:
            start_ms = cues[-1]["startMs"] + 1
        cues.append(
            {
                "src": f"slides/v2/{key_for(image, s['slide'])}.jpg",
                "startMs": start_ms,
                "paragraph": s["paragraph"],
                "caption": s["caption"],
            }
        )
    (SITE_SLIDES / f"{image:03d}.json").write_text(json.dumps(cues, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def add_to_catalog(images: list[int]) -> None:
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    for item in catalog:
        if item["image"] in images:
            item["slides"] = f"slides/{item['image']:03d}.json"
    CATALOG.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def wire_story(image: int, title: str, slides: list[dict], source_jpg) -> None:
    SITE_V2.mkdir(parents=True, exist_ok=True)
    for s in slides:
        src = source_jpg(s["slide"])
        if not src.is_file():
            raise SystemExit(f"Missing picture: {src}")
        shutil.copyfile(src, SITE_V2 / f"{key_for(image, s['slide'])}.jpg")
    write_cues(image, title, slides)
    print(f"Wired {image:03d} with {len(slides)} slides.")


def cmd_wire(group: int | None, story: int | None) -> int:
    if story == 45:
        sys.path.insert(0, str(ROOT / "batch"))
        import abc_045

        slides = [{"slide": s["slide"], "paragraph": s["paragraph"], "caption": s["caption"]} for s in abc_045.SLIDES]
        wire_story(45, abc_045.TITLE, slides, lambda n: abc_045.JPG_DIR / f"045-B-slide-{n}.jpg")
        add_to_catalog([45])
        return 0
    images = GROUPS[group] if group else [story]
    for image in images:
        spec = load_spec(image)
        wire_story(image, spec["title"], spec["slides"], lambda n, image=image: JPG_DIR / f"{key_for(image, n)}.jpg")
    add_to_catalog(images)
    return 0


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["render", "submit", "poll", "download", "review", "wire"])
    parser.add_argument("--group", type=int, choices=sorted(GROUPS))
    parser.add_argument("--story", type=int)
    parser.add_argument("--wave", type=int, choices=[1, 2], default=1)
    parser.add_argument("--only", nargs="*", default=[])
    parser.add_argument("--retry", action="store_true", help="poll/download the retry job for this wave")
    args = parser.parse_args()
    if args.command == "wire":
        if not args.group and not args.story:
            parser.error("wire needs --group or --story")
        return cmd_wire(args.group, args.story)
    if not args.group:
        parser.error(f"{args.command} needs --group")
    if args.command == "render":
        return cmd_render(args.group)
    if args.command == "submit":
        return cmd_submit(args.group, args.wave, args.only)
    if args.command == "poll":
        return cmd_poll(args.group, args.wave, args.retry)
    if args.command == "download":
        return cmd_download(args.group, args.wave, args.retry)
    return cmd_review(args.group)


if __name__ == "__main__":
    raise SystemExit(main())
