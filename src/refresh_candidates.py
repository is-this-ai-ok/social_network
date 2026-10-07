#!/usr/bin/env python3
"""Refresh Format 1 candidates for the last N days and report what changed.

Usage: python3 src/refresh_candidates.py [--days 30] [--pull-stale]

Runs both find_new_releases.py scans, because each misses what the other catches:
  1. --sort-by released   newest games since the last run, including ones with too few reviews
                          (<~10) for Steam's search to show a count
  2. --sort-by reviews    every game released in the last --days, so older entries' review
                          counts get refreshed too (slow: pages through the whole <=$5 catalog)
Then prints:
  - new candidates (most reviews first) and existing ones whose review_count went up
  - games with a data/reviews/<appid>.json pull that's now behind the latest count; with
    --pull-stale, re-pulls those via get_reviews.py
"""
import argparse
import json
import subprocess
import sys

from videos import REPO_ROOT

CANDIDATES = REPO_ROOT / "data" / "candidates" / "format1.json"
REVIEWS_DIR = REPO_ROOT / "data" / "reviews"


def load():
    return {c["steam_id"]: c for c in json.loads(CANDIDATES.read_text())} if CANDIDATES.exists() else {}


def scan(*args):
    # find_new_releases.py dumps the whole merged list on stdout; its progress and summary go to stderr
    subprocess.run([sys.executable, str(REPO_ROOT / "src" / "find_new_releases.py"), *args],
                   stdout=subprocess.DEVNULL, check=True)


def line(c, extra=""):
    full, now = c["full_price_usd"], c["current_price_usd"]
    price = f"${full:.2f}" + (f" (now ${now:.2f})" if now != full else "")
    return f"  {c['steam_id']:>8}  {c['title'][:44]:44}  {c['release_date']:13}  {price:20}  {extra}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--days", type=int, default=30)
    ap.add_argument("--pull-stale", action="store_true", help="re-pull reviews for games whose data/reviews file is behind")
    a = ap.parse_args()

    before = load()
    scan("--sort-by", "released", "--days", str(a.days))
    scan("--sort-by", "reviews", "--days", str(a.days))
    after = load()

    new = sorted((c for i, c in after.items() if i not in before), key=lambda c: -(c["review_count"] or 0))
    updated = [(before[i], c) for i, c in after.items() if i in before and c["review_count"] != before[i]["review_count"]]
    stale = []
    for path in sorted(REVIEWS_DIR.glob("*.json")):
        c = after.get(int(path.stem))
        have = json.loads(path.read_text())["total_reviews"]
        if c and (c["review_count"] or 0) > have:
            stale.append((c, have))

    print(f"\nNEW ({len(new)}, most reviews first)")
    for c in new:
        print(line(c, f"{c['review_count'] or '<10'} {c['review_score_desc'] or ''}"))
    print(f"\nMORE REVIEWS ({len(updated)})")
    for b, c in sorted(updated, key=lambda p: -(p[1]["review_count"] - (p[0]["review_count"] or 0))):
        print(line(c, f"{b['review_count'] or '<10'} -> {c['review_count']} {c['review_score_desc']}"))
    print(f"\nREVIEW PULLS BEHIND ({len(stale)})")
    for c, have in stale:
        print(line(c, f"{have} -> {c['review_count']}"))

    if a.pull_stale:
        for c, _ in stale:
            print(f"\nre-pulling {c['steam_id']} {c['title']}")
            subprocess.run([sys.executable, str(REPO_ROOT / "src" / "get_reviews.py"), str(c["steam_id"])],
                           stdout=subprocess.DEVNULL, check=True)
    elif stale:
        print("\n(--pull-stale re-pulls these)")


if __name__ == "__main__":
    main()
