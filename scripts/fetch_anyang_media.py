"""Fetch verified Wikimedia Commons photography of Anyang landmarks & Shang artifacts into public/assets/anyang/."""
import json
import time
import urllib.parse
import urllib.request
from pathlib import Path

OUT_DIR = Path(r"d:\安阳APP设计\public\assets\anyang")
OUT_DIR.mkdir(parents=True, exist_ok=True)
HEADERS = {"User-Agent": "AnyangOracleApp/1.0 (https://example.org; dev@example.org) Python/3.13"}

# Curated exact Wikimedia Commons File titles observed from search + a few additional Yinxu queries
EXACT_TARGETS = {
    "houmuwu-ding.jpg": "File:HouMuWuDingFullView.jpg",
    "fuhao-owl-zun.jpg": "File:Fuhao Owl Zun front.jpg",
    "yinxu-chariot.jpg": "File:Shang Chariot from Yinxu (Anyang) 03.jpg",
    "yinxu-chariot-pit.jpg": "File:Shang Chariot Sacrificial Pit 03.jpg",
    "ox-oracle-bone.jpg": "File:Shang Ox Bone Oracle Bone 01.jpg",
    "wenfeng-pagoda.jpg": "File:1450s Ming Rebuild of Wenfeng Pagoda, Anyang 5.jpg",
    "writing-museum.jpg": "File:National Museum of Chinese Writing, Anyang.jpg",
    "youli-city.jpg": "File:羑里城 周公庙 神武绝伦 - panoramio.jpg",
    "shang-bronze-jue.jpg": "File:Shang Bronze Jue 01.jpg",
    "fuhao-jade-phoenix.jpg": "File:Shang Jade Phoenix, Fu Hao Tomb, c. 1200 BC.jpg",
    "oracle-plastron-museum.jpg": "File:National Museum of Chinese Writing - Tortoise Plastron Oracle Bone Art.jpg",
    "bronze-simuwu-copy.jpg": "File:Shang Bronze Si Mu Wu Fang Ding, Copy (30960698357).jpg",
    "yinxu-new-museum.jpg": "File:Exterior, Yinxu Museum 20241002-A.jpg",
    "yinxu-1928-dig.jpg": "File:1928年10月殷墟试掘.jpg",
    "yh127-pit.jpg": "File:Oracle bones pit.JPG",
    "xiaotun-palace-earth.jpg": "File:Rammed Earth Floor of Shang Palace (10197372283).jpg",
    "fuhao-tomb-statue.jpg": "File:Fu Hao Tomb and Statue, c. 1200 BC, Reign of King Wu Ding, Shang Dynasty.jpg",
    "fuhao-bronze-yue.jpg": "File:Fuhao Bronze Yue, Replica (10197312056).jpg",
    "fuhao-bronze-mirror.jpg": "File:Shang Bronze Mirror - Fu Hao Tomb.jpg",
    "fuhao-jade-dragon.jpg": "File:Shang Jade Dragon.jpg",
    "fuhao-jade-tiger.jpg": "File:Shang Jade Tiger.jpg",
    "shang-tiger-qing.jpg": "File:20251026 Stone Qing with Tiger Design.jpg",
    "fuhao-turquoise-ge.jpg": "File:20251026 Bronze Ge Inlaid with Turquoise from Fu Hao's Tomb.jpg",
    "yinxu-horse-arrows.jpg": "File:Horse bits and Arrowheads excavated from Yinxu.jpg",
    "yinxu-carved-bone.jpg": "File:殷墟夔龍紋雕花骨.jpg",
    "yinxu-divination-bones.jpg": "File:Yinxu Oracle Bone Inscriptions for Divination (10185440455).jpg",
}


def resolve_urls(titles: list[str]) -> dict[str, str]:
    params = urllib.parse.urlencode({
        "action": "query",
        "titles": "|".join(titles),
        "prop": "imageinfo",
        "iiprop": "url",
        "iiurlwidth": "880",
        "format": "json",
    })
    url = f"https://commons.wikimedia.org/w/api.php?{params}"
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    pages = data.get("query", {}).get("pages", {})
    out = {}
    for p in pages.values():
        if "imageinfo" in p:
            info = p["imageinfo"][0]
            out[p["title"]] = info.get("thumburl") or info["url"]
    return out


def main():
    urls = resolve_urls(list(EXACT_TARGETS.values()))
    print(f"Resolved {len(urls)}/{len(EXACT_TARGETS)} image URLs", flush=True)
    for filename, title in EXACT_TARGETS.items():
        dest = OUT_DIR / filename
        if dest.exists() and dest.stat().st_size > 1000:
            print(f"Cached: {filename}", flush=True)
            continue
        url = urls.get(title)
        if not url:
            print(f"Missing title: {title}", flush=True)
            continue
        for attempt in range(3):
            try:
                req = urllib.request.Request(url, headers=HEADERS)
                with urllib.request.urlopen(req, timeout=18) as resp:
                    data = resp.read()
                dest.write_bytes(data)
                print(f"Saved: {filename} ({len(data)} bytes)", flush=True)
                time.sleep(0.35)
                break
            except Exception as exc:
                print(f"Retry {attempt+1} {filename}: {exc}", flush=True)
                time.sleep(1.0)


if __name__ == "__main__":
    main()
