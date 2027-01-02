#!/usr/bin/env python3
"""Offline preflight for an authorized provincial Yunnan Yi font + mapped repertoire.

Usage: python scripts/validate-yunnan-yi-font.py FONT MAP.json LICENSE.txt
Requires fontTools. Does not download, install, modify, or publish fonts.
A pass validates technical consistency only, never legal rights or glyph meaning.
"""
import argparse
import hashlib
import json
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.boundsPen import BoundsPen

REPERTOIRE = 2536

def private_use(cp):
    return 0xE000 <= cp <= 0xF8FF or 0xF0000 <= cp <= 0xFFFFD or 0x100000 <= cp <= 0x10FFFD

def require(condition, message):
    if not condition:
        raise ValueError(message)

def validate(font_path, mapping_path, license_path, expected=REPERTOIRE):
    font_path, mapping_path, license_path = map(Path, (font_path, mapping_path, license_path))
    record = json.loads(mapping_path.read_text(encoding="utf-8"))
    require(record.get("standard") == "Yunnan standardized Yi, 2024 provincial repertoire", "Wrong or unverified standard")
    require(record.get("mappingVersion") and record.get("fontVersion"), "Version identifiers missing")
    require(isinstance(record.get("source"), str) and record["source"].startswith("https://"), "Character-map source missing")
    license_text = license_path.read_text(encoding="utf-8").strip()
    require(bool(license_text), "Redistribution license documentation missing")
    require(record.get("licenseSha256") == hashlib.sha256(license_path.read_bytes()).hexdigest(), "License document checksum mismatch")
    require(record.get("fontSha256") == hashlib.sha256(font_path.read_bytes()).hexdigest(), "Font checksum mismatch")
    entries = record["entries"]
    require(isinstance(entries, list) and len(entries) == expected, f"Expected {expected} provincial repertoire entries")
    ids, codepoints, glyphs = set(), set(), set()
    with TTFont(font_path) as font:
        cmap = font.getBestCmap() or {}
        glyph_set = font.getGlyphSet()
        fs_type = font["OS/2"].fsType if "OS/2" in font else 0
        require(not fs_type & 0x0002, "Font metadata restricts embedding")
        require(not fs_type & 0x0200, "Font metadata restricts embedding to bitmaps")
        require(bool(cmap), "Font lacks a Unicode cmap")
        for entry in entries:
            identifier = entry.get("id")
            require(isinstance(identifier, str) and identifier.strip() and identifier not in ids, "Missing or duplicate repertoire ID")
            value = entry.get("codepoint")
            require(isinstance(value, str) and value.startswith("U+"), f"{identifier}: invalid codepoint")
            cp = int(value[2:], 16)
            require(private_use(cp) and cp not in codepoints, f"{identifier}: mapping must use unique PUA, not Latin, Han or Liangshan")
            glyph = cmap.get(cp)
            require(glyph and glyph != ".notdef" and glyph not in glyphs, f"{identifier}: missing or duplicate font glyph mapping")
            pen = BoundsPen(glyph_set)
            glyph_set[glyph].draw(pen)
            bounds = pen.bounds
            require(bounds and bounds[2] > bounds[0] and bounds[3] > bounds[1], f"{identifier}: blank or degenerate glyph")
            require(isinstance(entry.get("sourceDetail"), str) and entry["sourceDetail"].strip(), f"{identifier}: missing character-table locator")
            ids.add(identifier)
            codepoints.add(cp)
            glyphs.add(glyph)
    return {"technicalPreflight": "pass", "mappedCharacters": len(ids),
            "fontSha256": record["fontSha256"], "mappingVersion": record["mappingVersion"],
            "legalAndLinguisticReview": "not established by this test", "publicationReady": False}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("font")
    parser.add_argument("mapping")
    parser.add_argument("license")
    args = parser.parse_args()
    try:
        print(json.dumps(validate(args.font, args.mapping, args.license), ensure_ascii=False))
    except (ValueError, KeyError, OSError, TypeError) as exc:
        parser.exit(1, f"Font preflight failed: {exc}\n")
