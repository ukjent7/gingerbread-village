#!/usr/bin/env python3
"""Validate every house file and the generated manifest."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOUSES = ROOT / "houses"
MANIFEST = HOUSES / "manifest.json"

SLUG = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
HEX = re.compile(r"^#[0-9a-fA-F]{6}$")

REQUIRED = {
    "slug": str,
    "name": str,
    "note": str,
    "x": (int, float),
    "y": (int, float),
    "width": (int, float),
    "height": (int, float),
    "wall": str,
    "roof": str,
    "icing": str,
    "candy": str,
    "smoke": bool,
}


def check_house(path: Path) -> list[str]:
    errors: list[str] = []
    try:
        with path.open(encoding="utf-8") as handle:
            house = json.load(handle)
    except (OSError, json.JSONDecodeError) as error:
        return [f"{path.name}: cannot read ({error})"]

    for key, kind in REQUIRED.items():
        if key not in house:
            errors.append(f"{path.name}: missing '{key}'")
        elif not isinstance(house[key], kind):
            errors.append(f"{path.name}: '{key}' has the wrong type")

    slug = house.get("slug", "")
    if slug and not SLUG.match(slug):
        errors.append(f"{path.name}: slug '{slug}' must be lowercase with dashes")
    if slug and slug != path.stem:
        errors.append(f"{path.name}: slug '{slug}' must match the file name")

    for key in ("wall", "roof", "icing", "candy"):
        value = house.get(key, "")
        if value and not HEX.match(value):
            errors.append(f"{path.name}: '{key}' must be a hex colour, got '{value}'")

    for key, low, high in (("x", 0, 100), ("y", 20, 85)):
        value = house.get(key)
        if isinstance(value, (int, float)) and not low <= value <= high:
            errors.append(f"{path.name}: '{key}' must be between {low} and {high}")

    for key, low, high in (("width", 140, 260), ("height", 120, 220)):
        value = house.get(key)
        if isinstance(value, (int, float)) and not low <= value <= high:
            errors.append(f"{path.name}: '{key}' must be between {low} and {high}")

    note = house.get("note", "")
    if isinstance(note, str) and len(note.strip()) < 10:
        errors.append(f"{path.name}: 'note' should be a real sentence")
    return errors


def main() -> int:
    files = sorted(p for p in HOUSES.glob("*.json") if p.name != "manifest.json")
    errors: list[str] = []
    for path in files:
        errors.extend(check_house(path))

    if not files:
        errors.append("no house files found under houses/")

    if MANIFEST.is_file():
        with MANIFEST.open(encoding="utf-8") as handle:
            manifest = json.load(handle)
        slugs = [house.get("slug") for house in manifest.get("houses", [])]
        if len(slugs) != len(set(slugs)):
            errors.append("manifest: duplicate slugs")
        if manifest.get("count") != len(slugs):
            errors.append("manifest: 'count' does not match the number of houses")
        if sorted(slugs) != sorted(p.stem for p in files):
            errors.append("manifest is stale, run tools/build_village.py")
    else:
        errors.append("houses/manifest.json is missing, run tools/build_village.py")

    for error in errors:
        print(f"ERROR {error}")
    if errors:
        return 1
    print(f"OK {len(files)} house(s), manifest in sync")
    return 0


if __name__ == "__main__":
    sys.exit(main())
