#!/usr/bin/env python3
"""Regenerate houses/manifest.json from the individual house files.

Every house is one file owned by one agent, so agents can work in parallel
without touching the same file. The manifest is generated and must not be
edited by hand.
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOUSES = ROOT / "houses"
MANIFEST = HOUSES / "manifest.json"


def house_files() -> list[Path]:
    return sorted(p for p in HOUSES.glob("*.json") if p.name != "manifest.json")


def main() -> int:
    houses = []
    for path in house_files():
        with path.open(encoding="utf-8") as handle:
            houses.append(json.load(handle))

    houses.sort(key=lambda house: (house.get("x", 0), house.get("name", "")))
    payload = {"schema": "village-v1", "count": len(houses), "houses": houses}

    MANIFEST.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    for house in houses:
        print(f"{house.get('slug', '?'):24} {house.get('name', '?')}")
    print(f"{len(houses)} house(s) -> {MANIFEST.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
