#!/usr/bin/env python3
"""Pull every review for one appid from Steam's appreviews endpoint --
reviews only, no appdetails/SteamSpy calls (unlike lookup_game.py).

Paginates via the cursor Steam returns until the pool is exhausted (or
--max-reviews is hit), since popular candidates can carry thousands of
reviews across many 100-per-page requests.

Usage: python3 get_reviews.py <appid> [<appid> ...] [--language all] [--max-reviews N]
Output: JSON on stdout (one record, or a list of records for several appids),
and each saved to data/reviews/<appid>.json.
"""
import argparse
import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

UA = "Mozilla/5.0"
REPO_ROOT = Path(__file__).resolve().parents[1]
REVIEWS_DIR = REPO_ROOT / "data" / "reviews"

# Same rate-limit reality as find_new_releases.py / lookup_game.py: Steam's
# storefront API throws 429s well under 1 req/sec sustained, and occasional
# transient 500/502/503/504s under load.
REQUEST_DELAY_SECONDS = 1.5
RETRY_BACKOFF_SECONDS = 8
MAX_RETRIES = 6
RETRYABLE_STATUS_CODES = {429, 500, 502, 503, 504}
PAGE_SIZE = 100
# filter=all sorts by helpfulness within a day_range window and *excludes*
# reviews outside it -- omitting day_range defaults to a small window, which
# silently drops most of a game's reviews. Max it out to cover all-time.
DAY_RANGE_ALL_TIME = 9223372036854775807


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


def fetch_review_page(appid, cursor, language, cc):
    url = (
        f"https://store.steampowered.com/appreviews/{appid}"
        f"?json=1&language={language}&purchase_type=all&filter=all"
        f"&day_range={DAY_RANGE_ALL_TIME}&cc={cc}&num_per_page={PAGE_SIZE}"
        f"&cursor={urllib.parse.quote(cursor)}"
    )
    return fetch_json(url)


def format_timestamp(ts):
    if ts is None:
        return None
    return datetime.fromtimestamp(ts, tz=timezone.utc).strftime("%Y-%m-%d")


def trim_review(r):
    return {
        "recommendation_id": r.get("recommendationid"),
        "voted_up": r.get("voted_up"),
        "votes_up": r.get("votes_up"),
        "votes_funny": r.get("votes_funny"),
        "weighted_vote_score": r.get("weighted_vote_score"),
        "posted_date": format_timestamp(r.get("timestamp_created")),
        "updated_date": format_timestamp(r.get("timestamp_updated")),
        "playtime_at_review_minutes": r.get("author", {}).get("playtime_at_review"),
        "playtime_forever_minutes": r.get("author", {}).get("playtime_forever"),
        "written_during_early_access": r.get("written_during_early_access"),
        "primarily_steam_deck": r.get("primarily_steam_deck"),
        "reviewer_personaname": r.get("author", {}).get("personaname"),
        "reviewer_profile_url": r.get("author", {}).get("profile_url"),
        "reviewer_num_reviews": r.get("author", {}).get("num_reviews"),
        "text": r.get("review"),
    }


def fetch_all_reviews(appid, language, cc, max_reviews):
    cursor = "*"
    seen_cursors = set()
    all_reviews = []
    query_summary = {}
    pages_fetched = 0

    while True:
        page = fetch_review_page(appid, cursor, language, cc)
        pages_fetched += 1
        if pages_fetched == 1:
            query_summary = page.get("query_summary", {})

        reviews = page.get("reviews", [])
        if not reviews:
            break

        all_reviews.extend(trim_review(r) for r in reviews)

        if max_reviews is not None and len(all_reviews) >= max_reviews:
            all_reviews = all_reviews[:max_reviews]
            break

        next_cursor = page.get("cursor")
        if not next_cursor or next_cursor in seen_cursors:
            break  # Valve's own guidance: an unchanged cursor means no more pages.
        seen_cursors.add(next_cursor)
        cursor = next_cursor

        print(f"[progress] fetched {len(all_reviews)} reviews ({pages_fetched} pages)", file=sys.stderr)

    return query_summary, all_reviews, pages_fetched


def save_record(record):
    REVIEWS_DIR.mkdir(parents=True, exist_ok=True)
    path = REVIEWS_DIR / f"{record['steam_id']}.json"
    path.write_text(json.dumps(record, indent=2, ensure_ascii=False), encoding="utf-8")
    return path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("appids", type=int, nargs="+", metavar="appid")
    parser.add_argument("--language", default="all", help="Steam review language filter (default: all)")
    parser.add_argument("--cc", default="us")
    parser.add_argument("--max-reviews", type=int, default=None, help="stop after this many reviews (default: fetch all)")
    parser.add_argument("--no-save", action="store_true", help="skip writing to data/reviews (stdout only)")
    args = parser.parse_args()

    records = []
    for appid in args.appids:
        query_summary, reviews, pages_fetched = fetch_all_reviews(appid, args.language, args.cc, args.max_reviews)

        record = {
            "steam_id": appid,
            "total_reviews": query_summary.get("total_reviews"),
            "total_positive": query_summary.get("total_positive"),
            "total_negative": query_summary.get("total_negative"),
            "review_score_desc": query_summary.get("review_score_desc"),
            "fetched_count": len(reviews),
            "pages_fetched": pages_fetched,
            "reviews": reviews,
        }
        records.append(record)

        if not args.no_save:
            path = save_record(record)
            print(f"Saved to {path.relative_to(REPO_ROOT)}", file=sys.stderr)

    print(json.dumps(records[0] if len(records) == 1 else records, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
