#!/usr/bin/env python3
"""Bake multi-voice pilot MP3s and word timings for Bell's Book of Nights."""

from __future__ import annotations

import argparse
import asyncio
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
TTS = Path(__file__).resolve().parent
PILOT_IDS = ["005", "010", "004", "825", "387"]
FFMPEG = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"
FFPROBE = shutil.which("ffprobe") or "/opt/homebrew/bin/ffprobe"


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def spoken_wording(text: str) -> str:
    return text.replace("Allah", "God")


def ticks_to_ms(ticks: int) -> int:
    return int(ticks) // 10000


def probe_ms(path: Path) -> int:
    out = subprocess.check_output(
        [
            FFPROBE,
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "csv=p=0",
            str(path),
        ],
        text=True,
    ).strip()
    return int(round(float(out) * 1000))


def encode_mono(src: Path, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    subprocess.check_call(
        [
            FFMPEG,
            "-y",
            "-i",
            str(src),
            "-ac",
            "1",
            "-b:a",
            "48k",
            str(dest),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def concat_escape(path: Path) -> str:
    return str(path.resolve()).replace("'", r"'\''")


def concat_mp3(parts: list[Path], dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    listing = dest.parent / f"{dest.stem}.concat.txt"
    listing.write_text("".join(f"file '{concat_escape(part)}'\n" for part in parts), encoding="utf-8")
    subprocess.check_call(
        [
            FFMPEG,
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(listing),
            "-c",
            "copy",
            str(dest),
        ]
    )
    listing.unlink(missing_ok=True)


async def synth_segment(text: str, voice: str, rate: str, pitch: str, dest: Path) -> list[dict]:
    dest.parent.mkdir(parents=True, exist_ok=True)
    words = []

    async def run(use_pitch: str) -> list[dict]:
        collected = []
        communicate = edge_tts.Communicate(
            text,
            voice,
            rate=rate,
            pitch=use_pitch,
            boundary="WordBoundary",
        )
        with dest.open("wb") as handle:
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    handle.write(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    collected.append(
                        {
                            "text": chunk["text"],
                            "offset": chunk["offset"],
                            "duration": chunk["duration"],
                        }
                    )
        return collected

    try:
        words = await run(pitch)
    except Exception as exc:
        print(f"  pitch {pitch} failed ({exc}); retrying with +0Hz", file=sys.stderr)
        words = await run("+0Hz")
    if not dest.exists() or dest.stat().st_size == 0:
        raise RuntimeError(f"no audio written for: {text[:60]}")
    return words


def whitespace_tokens(text: str) -> list[str]:
    return [tok for tok in text.split() if tok]


def letters(text: str) -> str:
    return "".join(c for c in text.casefold() if c.isalnum())


def cached_words(raw, encoded, words_path, request_path, request):
    if not all(p.is_file() and p.stat().st_size for p in (raw, encoded, words_path)):
        return None
    if not request_path.exists() or load_json(request_path) != request:
        return None
    words = load_json(words_path)
    return words if letters("".join(w["text"] for w in words)) == letters(request["text"]) else None


async def build_story(story_id: str) -> None:
    story = load_json(DOCS / "stories" / f"{story_id}.json")
    paragraphs = list(story["paragraphs"])
    moral = (story.get("moral") or "").strip()
    if moral:
        paragraphs.append(moral)
    seg_path = TTS / "segments" / f"{story_id}.json"
    payload = load_json(seg_path)
    if not payload.get("reviewed") and payload.get("flags"):
        raise SystemExit(f"{story_id}: review segments and clear flags before baking")

    out_dir = TTS / "out" / story_id
    out_dir.mkdir(parents=True, exist_ok=True)
    timings_path = DOCS / "timings" / f"{story_id}.json"
    previous = load_json(timings_path) if timings_path.exists() else {}

    speak_parts = []
    para_words: dict[int, list[dict]] = {i: [] for i in range(len(paragraphs))}
    encoded_parts = []
    cursor_ms = 0
    tts_word_count = 0

    print(f"Building {story_id} ({len(payload['segments'])} segments)")
    for index, segment in enumerate(payload["segments"]):
        role = segment["role"]
        spec = payload["roles"].get(role) or load_json(TTS / "cast.json")[role]
        text = spoken_wording(segment["text"]).strip()
        if not text:
            continue
        speak_parts.append(text)
        raw_path = out_dir / f"seg-{index:03d}.raw.mp3"
        enc_path = out_dir / f"seg-{index:03d}.mp3"
        words_path = out_dir / f"seg-{index:03d}.words.json"
        print(f"  {index:03d} {role:10s} {spec['voice']} {spec['pitch']} :: {text[:64]}")
        request_path = out_dir / f"seg-{index:03d}.request.json"
        request = dict(text=text, role=role, spec=spec)
        # Adopt a legacy segment only if the last build agrees on the voice
        # and the actual word boundaries agree with the current script.
        if (not request_path.exists() and words_path.exists()
                and previous.get("roles", {}).get(role) == spec
                and text in previous.get("speakText", "")
                and letters("".join(w["text"] for w in load_json(words_path))) == letters(text)):
            request_path.write_text(json.dumps(request), encoding="utf-8")
        words = cached_words(raw_path, enc_path, words_path, request_path, request)
        if words is None:
            with tempfile.TemporaryDirectory(dir=out_dir) as tmp:
                raw, encoded = Path(tmp) / raw_path.name, Path(tmp) / enc_path.name
                words = await synth_segment(text, spec["voice"], spec["rate"], spec["pitch"], raw)
                if letters("".join(w["text"] for w in words)) != letters(text):
                    raise ValueError(f"Spoken words do not match segment {index} of {story_id}")
                encode_mono(raw, encoded)
                raw.replace(raw_path)
                encoded.replace(enc_path)
                words_path.write_text(json.dumps(words), encoding="utf-8")
                request_path.write_text(json.dumps(request), encoding="utf-8")
        raw_ms = probe_ms(raw_path)
        enc_ms = probe_ms(enc_path)
        scale = (enc_ms / raw_ms) if raw_ms else 1.0
        encoded_parts.append(enc_path)
        tts_word_count += len(words)
        for word in words:
            start = cursor_ms + int(round(ticks_to_ms(word["offset"]) * scale))
            end = cursor_ms + int(round(ticks_to_ms(word["offset"] + word["duration"]) * scale))
            if end <= start:
                end = start + 40
            para_words[segment["paraIndex"]].append(
                {
                    "text": word["text"],
                    "startMs": start,
                    "endMs": min(end, cursor_ms + enc_ms),
                    "role": role,
                }
            )
        cursor_ms += enc_ms

    speak_text = " ".join(speak_parts)
    spoken_tokens = whitespace_tokens(speak_text)
    if spoken_tokens:
        drift = abs(tts_word_count - len(spoken_tokens)) / len(spoken_tokens)
        print(f"  tokens tts={tts_word_count} text={len(spoken_tokens)} drift={drift:.1%}")
        if drift > 0.05:
            print(f"  WARNING: token mismatch above 5% for {story_id}")

    audio_path = DOCS / "audio" / f"{story_id}.mp3"
    concat_mp3(encoded_parts, audio_path)
    duration_ms = probe_ms(audio_path)

    timed_paragraphs = []
    search_from = 0
    for para_index, paragraph in enumerate(paragraphs):
        words = para_words[para_index]
        start_char = speak_text.find(paragraph[:24].replace("“", "").replace("”", "").strip()[:12], search_from)
        # Character bounds follow concatenated spoken segments for this paragraph.
        para_speak = " ".join(
            seg["text"].strip()
            for seg in payload["segments"]
            if seg["paraIndex"] == para_index and seg["text"].strip()
        )
        start_char = speak_text.find(para_speak, search_from) if para_speak else search_from
        if start_char < 0:
            start_char = search_from
        end_char = start_char + len(para_speak)
        search_from = end_char
        timed_paragraphs.append(
            {
                "text": spoken_wording(paragraph),
                "startChar": start_char,
                "endChar": end_char,
                "startMs": words[0]["startMs"] if words else 0,
                "endMs": words[-1]["endMs"] if words else 0,
                "words": words,
            }
        )

    timings = {
        "image": int(story_id),
        "voice": "multi",
        "rate": "-5%",
        "durationMs": duration_ms,
        "speakText": speak_text,
        "roles": payload["roles"],
        "paragraphs": timed_paragraphs,
    }
    timings_path.write_text(json.dumps(timings, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    size_kb = audio_path.stat().st_size / 1024
    print(f"  wrote {audio_path.name} ({size_kb:.0f} KB, {duration_ms} ms) and {timings_path.name}")


async def main_async(ids: list[str]) -> None:
    for story_id in ids:
        await build_story(story_id)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--id", dest="story_id")
    args = parser.parse_args()
    ids = [args.story_id] if args.story_id else PILOT_IDS
    asyncio.run(main_async(ids))


if __name__ == "__main__":
    main()
