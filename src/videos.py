"""Where one video's files live: videos/<appid>-<slug>/, e.g. videos/4241920-brazilian-drug-dealer-before-4/.

Everything for that video goes in its folder -- script.md, voiceover_raw.m4a / voiceover.m4a /
voiceover.json, trailer.mp4, header.jpg, the deck (index.html, game.js, deck.js, deck.css) and the
rendered <appid>.mp4 (older videos: <appid>.mov). data/ stays sourcing-only; the slug comes from data/details/<appid>.json.
"""
import json
import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
VIDEOS = REPO_ROOT / "videos"


def slug(title):
    """'BRAZILIAN DRUG DEALER BEFORE 4: DEMONS FROM ...' -> 'brazilian-drug-dealer-before-4'."""
    short = re.split(r":| - | – | — ", title)[0]
    s = re.sub(r"[^a-z0-9]+", "-", short.lower()).strip("-")
    return s[:41].rsplit("-", 1)[0] if len(s) > 40 else s


def video_dir(appid, create=True):
    """The existing folder for appid, or (create=True) a new one named from its details title."""
    found = sorted(VIDEOS.glob(f"{appid}-*"))
    if found:
        return found[0]
    if (VIDEOS / str(appid)).is_dir():
        return VIDEOS / str(appid)
    if not create:
        raise SystemExit(f"no videos/{appid}-*/ folder yet")
    title = json.loads((REPO_ROOT / "data" / "details" / f"{appid}.json").read_text())["title"]
    d = VIDEOS / (f"{appid}-{slug(title)}" if slug(title) else str(appid))
    d.mkdir(parents=True)
    return d
