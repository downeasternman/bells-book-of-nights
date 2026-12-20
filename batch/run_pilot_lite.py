#!/usr/bin/env python3
"""Generate the same four pilot pictures with the lite image model."""

from __future__ import annotations

from pathlib import Path

from run_pilot import run

ROOT = Path(__file__).resolve().parent
MODEL = "gemini-3.1-flash-lite-image"


def main() -> int:
    return run(MODEL, ROOT / "pilot-lite")


if __name__ == "__main__":
    raise SystemExit(main())
