#!/usr/bin/env python3
"""Search YouTube for a topic and download each result's thumbnail.

Reads the video list out of the search page's embedded ytInitialData JSON (no
API key). That blob is YouTube's internal format and changes without notice,
so if this suddenly finds 0 videos, the parser needs updating, not the query.

Thumbnails come from i.ytimg.com: maxresdefault (1280x720) when the uploader
provided one, else hqdefault (480x360), which always exists.

Usage: python3 youtube_search.py "arc raiders loses 90% players" [--no-thumbs]
Output: analysis/youtube/<slug>/results.json (+ results.csv) and <videoId>.jpg
"""
import argparse
import csv
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36"
REPO_ROOT = Path(__file__).resolve().parents[1]
OUT_ROOT = REPO_ROOT / "analysis" / "youtube"
REQUEST_DELAY_SECONDS = 1
# YouTube serves a 120x90 gray placeholder (~1 KB) instead of a 404 for some missing sizes.
MIN_THUMB_BYTES = 2000


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en-US"})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read()


def text_of(field):
    if not field:
        return ""
    return field.get("simpleText") or "".join(r.get("text", "") for r in field.get("runs", []))


def search(query):
    page = get("https://www.youtube.com/results?search_query=" + urllib.parse.quote(query)).decode("utf-8")
    marker = "var ytInitialData = "
    data, _ = json.JSONDecoder().raw_decode(page[page.index(marker) + len(marker):])

    videos = []
    def walk(o):
        if isinstance(o, dict):
            v = o.get("videoRenderer")
            if v:
                videos.append({
                    "video_id": v["videoId"],
                    "title": text_of(v.get("title")),
                    "channel": text_of(v.get("ownerText")),
                    "published": text_of(v.get("publishedTimeText")),
                    "views": text_of(v.get("viewCountText")),
                    "length": text_of(v.get("lengthText")),
                    "url": f"https://www.youtube.com/watch?v={v['videoId']}",
                })
            for x in o.values():
                walk(x)
        elif isinstance(o, list):
            for x in o:
                walk(x)
    walk(data)
    return videos


def download_thumb(video_id, out_dir):
    path = out_dir / f"{video_id}.jpg"
    if path.exists():
        return path.name
    for size in ("maxresdefault", "hqdefault"):
        try:
            img = get(f"https://i.ytimg.com/vi/{video_id}/{size}.jpg")
        except urllib.error.HTTPError:
            continue
        if len(img) >= MIN_THUMB_BYTES:
            path.write_bytes(img)
            time.sleep(REQUEST_DELAY_SECONDS)
            return path.name
    return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query")
    parser.add_argument("--no-thumbs", action="store_true", help="save the result list only")
    args = parser.parse_args()

    slug = re.sub(r"[^a-z0-9]+", "-", args.query.lower()).strip("-")
    out_dir = OUT_ROOT / slug
    out_dir.mkdir(parents=True, exist_ok=True)

    videos = search(args.query)
    for v in videos:
        v["thumbnail"] = None if args.no_thumbs else download_thumb(v["video_id"], out_dir)
        print(f"{v['video_id']}  {v['views']:>15}  {v['published']:>10}  {v['channel']} — {v['title']}")

    (out_dir / "results.json").write_text(json.dumps({"query": args.query, "videos": videos}, indent=2, ensure_ascii=False), encoding="utf-8")
    with (out_dir / "results.csv").open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(videos[0]) if videos else ["video_id"])
        w.writeheader()
        w.writerows(videos)
    print(f"\n{len(videos)} videos -> {out_dir.relative_to(REPO_ROOT)}/")


if __name__ == "__main__":
    main()
