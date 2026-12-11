"""Batch-fetch attested Wikimedia Commons script evolution SVGs into public/evolution/commons."""
from concurrent.futures import ThreadPoolExecutor, as_completed
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(r"d:\安阳APP设计")
SEMANTIC_HUB = ROOT / "src" / "data" / "semanticHub.ts"
OUT_JSON = ROOT / "src" / "data" / "evolutionCommons.json"
OUT_DIR = ROOT / "public" / "evolution" / "commons"
OUT_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {"User-Agent": "AnyangOracleApp/1.0 (https://example.org; dev@example.org) Python/3.13"}

STYLE_MAP = {
    "bronze": ["bronze", "bigseal"],
    "seal": ["seal"],
    "clerical": ["clerical-han", "clerical", "clerical-tang", "clerical-qing", "clerical-modern"],
    "manuscript": ["silk", "slip", "chu-silk", "chu-slip", "qin-slip", "han-slip"],
    "oracle": ["oracle"],
}


def collect_target_chars() -> list[str]:
    text = SEMANTIC_HUB.read_text(encoding="utf-8")
    chars = re.findall(r"c\('[^']+',\s*'([^']+)'", text)
    roots = re.findall(r"chars:\s*\[([^\]]+)\]", text)
    rchars = [x.strip().strip("'\"") for r in roots for x in r.split(",") if x.strip()]
    extra = list(
        "安陽日月旦春福鼎光弓口林見女明木山水雨玉心星風雲龍鳳虎鹿犬馬鳥魚舟車花華舞樂行步走來去飛"
        "人家門天雪雷火土石竹友愛樂好喜夢酒食飲冊書龜貝王民國和寧曦慧智剛強瑞邑宿學道秋冬夜昼晝生"
        "川泉谷冰美壽吉羊牛象豕夕辰歲年高京大中上小"
    )
    simps = list("阳龙凤风云马鸟龟门东车长乐见鱼书贝礼国和学宁灵华岁气爱飞")
    merged = []
    for ch in chars + rchars + extra + simps:
        if len(ch) == 1 and ch not in merged:
            merged.append(ch)
    return merged


def query_commons_files(titles: list[str]) -> dict[str, dict]:
    found: dict[str, dict] = {}
    batch_size = 45
    total_batches = (len(titles) + batch_size - 1) // batch_size
    for b_idx in range(total_batches):
        batch = titles[b_idx * batch_size : (b_idx + 1) * batch_size]
        params = urllib.parse.urlencode({
            "action": "query",
            "titles": "|".join(batch),
            "prop": "imageinfo",
            "iiprop": "url",
            "format": "json",
        })
        url = f"https://commons.wikimedia.org/w/api.php?{params}"
        req = urllib.request.Request(url, headers=HEADERS)
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            pages = data.get("query", {}).get("pages", {})
            for page in pages.values():
                if "missing" in page or "imageinfo" not in page:
                    continue
                title = page["title"]
                info = page["imageinfo"][0]
                found[title] = {
                    "url": info["url"],
                    "description": info.get("descriptionurl")
                    or f"https://commons.wikimedia.org/wiki/{urllib.parse.quote(title)}",
                }
        except Exception as exc:
            print(f"Batch {b_idx+1}/{total_batches} error: {exc}", flush=True)
        time.sleep(0.08)
    return found


def download_one(url: str, dest: Path) -> bool:
    if dest.exists() and dest.stat().st_size > 100:
        return True
    for attempt in range(3):
        req = urllib.request.Request(url, headers=HEADERS)
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                data = resp.read()
            if len(data) < 80:
                return False
            dest.write_bytes(data)
            time.sleep(0.15)
            return True
        except Exception:
            time.sleep(0.8 * (attempt + 1))
    return False


def main():
    existing: dict = json.loads(OUT_JSON.read_text(encoding="utf-8")) if OUT_JSON.exists() else {}
    chars = collect_target_chars()
    print(f"Checking {len(chars)} target characters on Wikimedia Commons...", flush=True)

    titles: list[str] = []
    for ch in chars:
        for suffixes in STYLE_MAP.values():
            for suffix in suffixes:
                titles.append(f"File:{ch}-{suffix}.svg")

    found = query_commons_files(titles)
    print(f"Found {len(found)} Commons SVGs across {len(titles)} candidates.", flush=True)

    tasks = []
    for ch in chars:
        entry = existing.setdefault(ch, {})
        for stage, suffixes in STYLE_MAP.items():
            if stage in entry and (ROOT / "public" / "evolution" / entry[stage]["file"]).exists():
                continue
            for suffix in suffixes:
                t = f"File:{ch}-{suffix}.svg"
                if t not in found:
                    continue
                hex_code = f"u{ord(ch):04x}"
                rel_file = f"commons/{hex_code}-{suffix}.svg"
                dest = ROOT / "public" / "evolution" / rel_file
                tasks.append((ch, stage, suffix, found[t], rel_file, dest))
                break

    print(f"Downloading {len(tasks)} new SVG files...", flush=True)
    downloaded = 0
    with ThreadPoolExecutor(max_workers=2) as pool:
        fut_map = {pool.submit(download_one, info["url"], dest): (ch, stage, suffix, info, rel_file) for ch, stage, suffix, info, rel_file, dest in tasks}
        for fut in as_completed(fut_map):
            ch, stage, suffix, info, rel_file = fut_map[fut]
            if fut.result():
                existing.setdefault(ch, {})[stage] = {
                    "style": suffix,
                    "description": info["description"],
                    "file": rel_file,
                }
                downloaded += 1

    cleaned = {k: v for k, v in existing.items() if v}
    OUT_JSON.write_text(json.dumps(cleaned, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    clerical_count = sum(1 for v in cleaned.values() if "clerical" in v)
    bronze_count = sum(1 for v in cleaned.values() if "bronze" in v)
    seal_count = sum(1 for v in cleaned.values() if "seal" in v)
    ms_count = sum(1 for v in cleaned.values() if "manuscript" in v)
    print(
        f"Done! Downloaded {downloaded} new SVGs. Total chars={len(cleaned)} | bronze={bronze_count} seal={seal_count} clerical={clerical_count} manuscript={ms_count}",
        flush=True,
    )


if __name__ == "__main__":
    main()
