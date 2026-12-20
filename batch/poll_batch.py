#!/usr/bin/env python3
"""Poll the recorded Bell title-card batch until it finishes."""

from __future__ import annotations

import json
import os
import sys
import time
from pathlib import Path

from google import genai

ROOT = Path(__file__).resolve().parent
JOB = ROOT / "job.json"
DONE = {
    "JOB_STATE_SUCCEEDED",
    "JOB_STATE_FAILED",
    "JOB_STATE_CANCELLED",
    "JOB_STATE_EXPIRED",
}


def main() -> int:
    if not os.environ.get("GEMINI_API_KEY"):
        print("GEMINI_API_KEY is missing. Load it from the Keychain, then run this again.", file=sys.stderr)
        return 1
    if not JOB.is_file():
        print("No job.json yet. Submit the batch first.", file=sys.stderr)
        return 1
    job_name = json.loads(JOB.read_text(encoding="utf-8")).get("job_name")
    if not job_name:
        print("job.json has no job name.", file=sys.stderr)
        return 1

    client = genai.Client(http_options={"api_version": "v1beta"})
    while True:
        batch_job = client.batches.get(name=job_name)
        state = batch_job.state.name
        print(f"{job_name}: {state}")
        if state in DONE:
            if state == "JOB_STATE_FAILED":
                print(f"Error: {batch_job.error}", file=sys.stderr)
                return 1
            return 0 if state == "JOB_STATE_SUCCEEDED" else 1
        time.sleep(60)


if __name__ == "__main__":
    raise SystemExit(main())
