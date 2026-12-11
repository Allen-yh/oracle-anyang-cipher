import csv
import json
import os
import re
import shutil
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(r"d:\安阳APP设计")
JGW1203_DIR = ROOT / "_vendor" / "jgw1203" / "data"
JIAGUWEN_DIR = ROOT / "_vendor" / "JiaGuWen"
OUT_DATA = ROOT / "public" / "data"
OUT_RUBBINGS = ROOT / "public" / "rubbings"

OUT_DATA.mkdir(parents=True, exist_ok=True)
OUT_RUBBINGS.mkdir(parents=True, exist_ok=True)

# 1. Load JiaGuWen rubbing image index (char -> list of filenames)
rubbing_map: dict[str, str] = {}
jgw_index_path = JIAGUWEN_DIR / "index.json"
if jgw_index_path.exists():
    with open(jgw_index_path, "r", encoding="utf-8") as f:
        items = json.load(f)
    for item in items:
        ch = item.get("name", "").strip()
        img = item.get("image", "").strip()
        if ch and img and ch not in rubbing_map:
            src_img = JIAGUWEN_DIR / "i" / img
            if src_img.exists():
                rubbing_map[ch] = img

# 2. Load provenance_manifest.csv and extract svg_polyline paths
entries = []
copied_images = set()

manifest_path = JGW1203_DIR / "provenance_manifest.csv"
svg_dir = JGW1203_DIR / "svg_polyline"

with open(manifest_path, "r", encoding="utf-8-sig") as f:
    reader = csv.DictReader(f)
    for row in reader:
        gid = int(row["glyph_id"])
        svg_file = svg_dir / f"{gid:04d}.svg"
        if not svg_file.exists():
            continue
        svg_text = svg_file.read_text(encoding="utf-8")
        vb_match = re.search(r'viewBox="([^"]+)"', svg_text)
        view_box = vb_match.group(1) if vb_match else "0 0 32 32"
        paths = re.findall(r'<path\s+d="([^"]+)"', svg_text)
        if not paths:
            continue

        char = (row.get("modern_char") or "").strip()
        rubbing_file = rubbing_map.get(char, "")
        if rubbing_file and rubbing_file not in copied_images:
            shutil.copy2(JIAGUWEN_DIR / "i" / rubbing_file, OUT_RUBBINGS / rubbing_file)
            copied_images.add(rubbing_file)

        entries.append({
            "id": gid,
            "char": char,
            "unicode": (row.get("unicode") or "").strip(),
            "pinyin": (row.get("pinyin") or "").strip(),
            "confidence": (row.get("identity_confidence") or "high").strip(),
            "variants": int(row["n_source_variants"]) if row.get("n_source_variants") else 1,
            "note": (row.get("identity_note") or "").strip(),
            "viewBox": view_box,
            "paths": paths,
            "rubbing": rubbing_file,
        })

out_file = OUT_DATA / "oracleCorpus.json"
with open(out_file, "w", encoding="utf-8") as f:
    json.dump(entries, f, ensure_ascii=False, separators=(",", ":"))

print(f"Exported {len(entries)} SVG glyphs and {len(copied_images)} rubbing images.")
print(f"Corpus JSON size: {out_file.stat().st_size / 1024:.1f} KB")
