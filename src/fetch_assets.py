#!/usr/bin/env python3
"""Download a game's trailer and header image for its Format 1 deck, from data/details/<appid>.json.

Usage: python3 src/fetch_assets.py <appid> [--trailer N] [--force]

Into the video's folder (videos/<appid>-<slug>/, created if needed -- see videos.py):
  trailer.mp4   trailer N (default 0 = first listed in artwork.trailers), best video + audio
  header.jpg    artwork.header_image (the outro's store/search/cart thumbnail)

Steam serves trailers as DASH (.mpd), and this machine's ffmpeg has no DASH demuxer, so the
segments are fetched here (init + numbered chunks, concatenated into fragmented MP4) and ffmpeg
only muxes video + audio into one file. Existing files are kept unless --force.
"""
import argparse
import json
import math
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from videos import REPO_ROOT, video_dir

UA = "Mozilla/5.0"
NS = {"d": "urn:mpeg:dash:schema:mpd:2011"}
SEGMENT_WORKERS = 8


def get(url, retries=4):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(retries):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in {429, 500, 502, 503, 504} and attempt < retries - 1:
                time.sleep(4 * (attempt + 1))
                continue
            raise
        except (urllib.error.URLError, TimeoutError):
            if attempt < retries - 1:
                time.sleep(4 * (attempt + 1))
                continue
            raise


def iso_seconds(s):  # "PT51.3S" / "PT1M2.5S"
    m = re.fullmatch(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?", s)
    h, mi, se = (float(x) if x else 0 for x in m.groups())
    return h * 3600 + mi * 60 + se


def fetch_dash(mpd_url, out, max_height=None, quiet=False):
    """Best video (no taller than max_height, if given) + best audio from a DASH manifest into out."""
    base = mpd_url.split("?")[0].rsplit("/", 1)[0] + "/"
    mpd = ET.fromstring(get(mpd_url))
    total = iso_seconds(mpd.get("mediaPresentationDuration"))
    with tempfile.TemporaryDirectory() as tmp:
        tracks = []
        for kind in ("video", "audio"):
            aset = mpd.find(f".//d:AdaptationSet[@contentType='{kind}']", NS)
            if aset is None:
                continue
            reps = aset.findall("d:Representation", NS)
            if max_height and kind == "video":
                reps = [r for r in reps if int(r.get("height", 0)) <= max_height] or reps
            rep = max(reps, key=lambda r: int(r.get("bandwidth", 0)))
            tpl = rep.find("d:SegmentTemplate", NS)
            if tpl is None:  # (Elements with no children are falsy, so no `or` here)
                tpl = aset.find("d:SegmentTemplate", NS)
            rid, start = rep.get("id"), int(tpl.get("startNumber", 1))
            count = math.ceil(total / (int(tpl.get("duration")) / int(tpl.get("timescale"))))
            name = lambda t: base + t.replace("$RepresentationID$", rid)
            path = Path(tmp) / f"{kind}.mp4"
            urls = [name(tpl.get("initialization"))]
            for n in range(start, start + count):
                media = re.sub(r"\$Number%0(\d+)d\$", lambda m: str(n).zfill(int(m.group(1))), tpl.get("media"))
                urls.append(name(media.replace("$Number$", str(n))))
            # Segments come off the CDN in parallel; map() keeps them in order.
            with open(path, "wb") as f, ThreadPoolExecutor(SEGMENT_WORKERS) as pool:
                for i, chunk in enumerate(pool.map(get, urls)):
                    f.write(chunk)
                    if not quiet:
                        print(f"\r  {kind} {i}/{count}", end="", file=sys.stderr)
            if not quiet:
                print(file=sys.stderr)
            tracks.append(path)
        args = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y"]
        for t in tracks:
            args += ["-i", str(t)]
        for i in range(len(tracks)):
            args += ["-map", f"{i}:0"]
        subprocess.run(args + ["-c", "copy", "-movflags", "+faststart", str(out)], check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("appid", type=int)
    ap.add_argument("--trailer", type=int, default=0, help="index into artwork.trailers (default 0)")
    ap.add_argument("--force", action="store_true", help="re-download even if the file exists")
    a = ap.parse_args()

    details = json.loads((REPO_ROOT / "data" / "details" / f"{a.appid}.json").read_text())
    art = details["artwork"]
    out = video_dir(a.appid)
    ok = True

    trailer = out / "trailer.mp4"
    if trailer.exists() and not a.force:
        print(f"have {trailer.relative_to(REPO_ROOT)}", file=sys.stderr)
    elif not art.get("trailers"):
        print("no trailers listed in details -- the deck needs one", file=sys.stderr)
        ok = False
    else:
        t = art["trailers"][a.trailer]
        print(f"trailer {a.trailer}: {t['name']}", file=sys.stderr)
        if ".mpd" in t["mp4"]:
            fetch_dash(t["mp4"], trailer)
        else:
            trailer.write_bytes(get(t["mp4"]))
        print(f"saved {trailer.relative_to(REPO_ROOT)}", file=sys.stderr)

    header = out / "header.jpg"
    if header.exists() and not a.force:
        print(f"have {header.relative_to(REPO_ROOT)}", file=sys.stderr)
    else:
        try:
            img = get(art["header_image"])
            header.write_bytes(img)
            print(f"saved {header.relative_to(REPO_ROOT)}", file=sys.stderr)
        except (urllib.error.URLError, OSError) as e:
            host = urllib.request.urlparse(art["header_image"]).hostname
            print(f"header image failed ({e}). If the sandbox blocked {host}, allow it (dashboard → Domains)"
                  " -- until then the deck uses a trailer frame for the thumbnails.", file=sys.stderr)
            ok = False
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
