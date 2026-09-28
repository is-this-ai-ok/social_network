#!/usr/bin/env python3
"""Deep-dive a shortlist of Format 1 candidates: full appdetails record
(price, contact, description, artwork, genres) + SteamSpy tags, plus a
runtime proxy computed from reviews we already have on disk.

Deliberately skips the appreviews API call that lookup_game.py makes --
data/reviews/<appid>.json already holds that for these games. Runtime is
NOT sourced from an API (SteamSpy's average_forever/median_forever is
almost always 0 for releases this new, and HowLongToBeat isn't on this
repo's network allowlist) -- instead it's computed locally from the
playtime_forever_minutes already sitting in data/reviews/<appid>.json.
That's total logged playtime at time of review, not a confirmed
completion time, so treat it as a rough proxy only.

Usage: python3 src/get_details.py <appid> [<appid> ...] [--cc us]
Output: JSON array on stdout. Also merges results into data/details/<appid>.json
and logs/updates data/ledger.csv (ledger convention borrowed from lookup_game.py,
but data/details is this script's own directory, separate from data/games/
which is lookup_game.py's schema).
"""
import argparse
import csv
import json
import statistics
import sys
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

UA = "Mozilla/5.0"
REPO_ROOT = Path(__file__).resolve().parent.parent
DETAILS_DIR = REPO_ROOT / "data" / "details"
REVIEWS_DIR = REPO_ROOT / "data" / "reviews"
LEDGER_PATH = REPO_ROOT / "data" / "ledger.csv"
LEDGER_FIELDS = ["steam_id", "title", "format", "date_sourced", "verdict", "featured_date", "notes"]

# Same rate-limit reality as lookup_game.py / find_new_releases.py.
REQUEST_DELAY_SECONDS = 1.5
RETRY_BACKOFF_SECONDS = 8
MAX_RETRIES = 6
RETRYABLE_STATUS_CODES = {429, 500, 502, 503, 504}


def fetch_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(MAX_RETRIES):
        try:
            with urllib.request.urlopen(req, timeout=15) as r:
                data = json.loads(r.read().decode("utf-8"))
            time.sleep(REQUEST_DELAY_SECONDS)
            return data
        except urllib.error.HTTPError as e:
            if e.code in RETRYABLE_STATUS_CODES and attempt < MAX_RETRIES - 1:
                time.sleep(RETRY_BACKOFF_SECONDS * (attempt + 1))
                continue
            raise
        except (urllib.error.URLError, TimeoutError):
            if attempt < MAX_RETRIES - 1:
                time.sleep(RETRY_BACKOFF_SECONDS * (attempt + 1))
                continue
            raise
    raise RuntimeError(f"exhausted retries fetching {url}")


def get_appdetails(appid, cc):
    url = f"https://store.steampowered.com/api/appdetails?appids={appid}&cc={cc}"
    response = fetch_json(url)
    # Steam sometimes keys the response by a different (but related) appid
    # than the one requested -- don't assume response[str(appid)] exists.
    entry = response.get(str(appid)) or next(iter(response.values()), {})
    if not entry or not entry.get("success"):
        return None
    return entry["data"]


def get_steamspy(appid):
    url = f"https://steamspy.com/api.php?request=appdetails&appid={appid}"
    try:
        return fetch_json(url)
    except Exception:
        return {}


def runtime_from_local_reviews(appid):
    """Runtime proxy computed from the review dump already in data/reviews/.

    Not a confirmed "time to finish" -- it's whatever playtime reviewers
    had logged at the moment they wrote their review.
    """
    path = REVIEWS_DIR / f"{appid}.json"
    if not path.exists():
        return None

    data = json.loads(path.read_text(encoding="utf-8"))
    minutes = [
        r.get("playtime_forever_minutes")
        for r in data.get("reviews", [])
        if r.get("playtime_forever_minutes") is not None
    ]
    if not minutes:
        return None

    return {
        "source": f"data/reviews/{appid}.json",
        "sample_size": len(minutes),
        "average_hours": round(statistics.mean(minutes) / 60, 1),
        "median_hours": round(statistics.median(minutes) / 60, 1),
        "min_hours": round(min(minutes) / 60, 1),
        "max_hours": round(max(minutes) / 60, 1),
        "caveat": "total playtime logged at time of review, not a confirmed completion time",
    }


def steamspy_runtime(steamspy):
    if not steamspy:
        return None
    avg = steamspy.get("average_forever") or 0
    med = steamspy.get("median_forever") or 0
    if not avg and not med:
        return None
    return {
        "source": "steamspy",
        "average_hours": round(avg / 60, 1),
        "median_hours": round(med / 60, 1),
        "caveat": "SteamSpy estimate",
    }


def build_record(appid, cc="us"):
    details = get_appdetails(appid, cc)
    if details is None:
        return {"steam_id": appid, "error": "appdetails lookup failed (bad appid or region-locked)"}

    steamspy = get_steamspy(appid)
    price = details.get("price_overview", {})

    return {
        "steam_id": details.get("steam_appid"),
        "title": details.get("name"),
        "release_date": details.get("release_date", {}).get("date"),
        "developers": details.get("developers", []),
        "publishers": details.get("publishers", []),
        "contact": {
            "support_email": details.get("support_info", {}).get("email") or None,
            "support_url": details.get("support_info", {}).get("url") or None,
            "website": details.get("website"),
        },
        "price": {
            "currency": price.get("currency"),
            "initial_price_usd_cents": price.get("initial"),
            "final_price_usd_cents": price.get("final"),
            "discount_percent": price.get("discount_percent"),
            "is_full_price_under_5": (price.get("initial") or 0) <= 500 if price else None,
        },
        "description": {
            "short": details.get("short_description"),
            "about": details.get("about_the_game"),
        },
        "artwork": {
            "header_image": details.get("header_image"),
            "screenshots": [s.get("path_full") for s in details.get("screenshots", [])],
            "trailers": [
                {"name": m.get("name"), "mp4": m.get("dash_h264"), "thumbnail": m.get("thumbnail")}
                for m in details.get("movies", [])
            ],
        },
        "genres": [g.get("description") for g in details.get("genres", [])],
        "tags": steamspy.get("tags", {}) if isinstance(steamspy.get("tags"), dict) else {},
        "runtime": {
            "steamspy": steamspy_runtime(steamspy),
            "reviewer_playtime_proxy": runtime_from_local_reviews(appid),
        },
    }


def save_record(record):
    """Merge into data/details/<id>.json (idempotent re-runs)."""
    DETAILS_DIR.mkdir(parents=True, exist_ok=True)
    path = DETAILS_DIR / f"{record['steam_id']}.json"
    existing = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    existing.update(record)
    path.write_text(json.dumps(existing, indent=2, ensure_ascii=False), encoding="utf-8")
    return path


def update_ledger(record, fmt):
    LEDGER_PATH.parent.mkdir(parents=True, exist_ok=True)
    rows = []
    if LEDGER_PATH.exists():
        with open(LEDGER_PATH, newline="", encoding="utf-8") as f:
            rows = list(csv.DictReader(f))

    steam_id = str(record["steam_id"])
    existing = next((r for r in rows if r["steam_id"] == steam_id), None)
    if existing:
        existing["title"] = record.get("title") or existing["title"]
        existing["date_sourced"] = date.today().isoformat()
    else:
        rows.append(
            {
                "steam_id": steam_id,
                "title": record.get("title"),
                "format": fmt,
                "date_sourced": date.today().isoformat(),
                "verdict": "",
                "featured_date": "",
                "notes": "",
            }
        )

    with open(LEDGER_PATH, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=LEDGER_FIELDS)
        writer.writeheader()
        writer.writerows(rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("appids", type=int, nargs="+")
    parser.add_argument("--cc", default="us", help="Steam country code for pricing (default: us)")
    parser.add_argument("--format", default="format1", help="which format this lookup is for (ledger tracking)")
    parser.add_argument("--no-save", action="store_true", help="skip writing to data/ (stdout only)")
    args = parser.parse_args()

    records = [build_record(appid, cc=args.cc) for appid in args.appids]
    print(json.dumps(records, indent=2, ensure_ascii=False))

    if not args.no_save:
        for record in records:
            if "error" in record:
                continue
            path = save_record(record)
            update_ledger(record, args.format)
            print(f"Saved to {path.relative_to(REPO_ROOT)}", file=sys.stderr)


if __name__ == "__main__":
    main()
