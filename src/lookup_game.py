#!/usr/bin/env python3
"""Pull one structured game record from Steam + SteamSpy for a given appid.

Usage: python3 src/lookup_game.py <appid> [--reviews N] [--cc us]
Output: JSON on stdout.
"""
import argparse
import csv
import json
import sys
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

UA = "Mozilla/5.0"
REPO_ROOT = Path(__file__).resolve().parents[1]
GAMES_DIR = REPO_ROOT / "data" / "games"
LEDGER_PATH = REPO_ROOT / "data" / "ledger.csv"
LEDGER_FIELDS = ["steam_id", "title", "format", "date_sourced", "verdict", "featured_date", "notes"]

# Same rate-limit reality as find_new_releases.py: Steam's storefront API
# throws 429s well under 1 req/sec sustained, and occasional transient
# 500/502/503/504s under load.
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
        except (urllib.error.URLError, TimeoutError) as e:
            if attempt < MAX_RETRIES - 1:
                time.sleep(RETRY_BACKOFF_SECONDS * (attempt + 1))
                continue
            raise
    raise RuntimeError(f"exhausted retries fetching {url}")


def get_appdetails(appid, cc):
    url = f"https://store.steampowered.com/api/appdetails?appids={appid}&cc={cc}"
    data = fetch_json(url).get(str(appid), {})
    if not data.get("success"):
        return None
    return data["data"]


def get_reviews(appid, num_reviews):
    url = (
        f"https://store.steampowered.com/appreviews/{appid}"
        f"?json=1&language=english&purchase_type=all&num_per_page={num_reviews}&filter=recent"
    )
    return fetch_json(url)


def get_steamspy_tags(appid):
    url = f"https://steamspy.com/api.php?request=appdetails&appid={appid}"
    try:
        data = fetch_json(url)
    except Exception:
        return {}
    return data.get("tags", {}) if isinstance(data.get("tags"), dict) else {}


def build_record(appid, cc="us", num_reviews=5):
    details = get_appdetails(appid, cc)
    if details is None:
        return {"steam_id": appid, "error": "appdetails lookup failed (bad appid or region-locked)"}

    review_data = get_reviews(appid, num_reviews)
    summary = review_data.get("query_summary", {})
    sample_reviews = [
        {
            "voted_up": r.get("voted_up"),
            "playtime_at_review_minutes": r.get("author", {}).get("playtime_at_review"),
            "written_during_early_access": r.get("written_during_early_access"),
            "primarily_steam_deck": r.get("primarily_steam_deck"),
            "reviewer_personaname": r.get("author", {}).get("personaname"),
            "reviewer_profile_url": r.get("author", {}).get("profile_url"),
            "text": r.get("review"),
        }
        for r in review_data.get("reviews", [])
    ]

    tags = get_steamspy_tags(appid)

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
        "tags": tags,
        "platforms": details.get("platforms", {}),
        "controller_support": details.get("controller_support"),
        "metacritic": details.get("metacritic"),
        "content_descriptors": details.get("content_descriptors"),
        "required_age": details.get("required_age"),
        "dlc_count": len(details.get("dlc", [])),
        "reviews": {
            "total_reviews": summary.get("total_reviews"),
            "total_positive": summary.get("total_positive"),
            "total_negative": summary.get("total_negative"),
            "review_score_desc": summary.get("review_score_desc"),
            "sample": sample_reviews,
        },
    }


def save_record(record):
    GAMES_DIR.mkdir(parents=True, exist_ok=True)
    path = GAMES_DIR / f"{record['steam_id']}.json"
    path.write_text(json.dumps(record, indent=2, ensure_ascii=False), encoding="utf-8")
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
    parser.add_argument("appid", type=int)
    parser.add_argument("--cc", default="us", help="Steam country code for pricing (default: us)")
    parser.add_argument("--reviews", type=int, default=5, help="number of sample reviews to include")
    parser.add_argument("--format", default="format1", help="which format this lookup is for (ledger tracking)")
    parser.add_argument("--no-save", action="store_true", help="skip writing to data/ (stdout only)")
    args = parser.parse_args()

    record = build_record(args.appid, cc=args.cc, num_reviews=args.reviews)
    print(json.dumps(record, indent=2, ensure_ascii=False))

    if not args.no_save and "error" not in record:
        path = save_record(record)
        update_ledger(record, args.format)
        print(f"\nSaved to {path.relative_to(REPO_ROOT)} and logged in data/ledger.csv", file=sys.stderr)


if __name__ == "__main__":
    main()
