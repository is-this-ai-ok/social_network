#!/usr/bin/env python3
"""Refresh "This Fiver Just Dropped" candidates: full price <=$5, released
within the lookback window. Search-only -- makes no API calls beyond Steam's
search/results page (no appdetails, no appreviews).

Steam's search/results page (plain HTML, not json=1), filtered server-side to
price<=$5 + Games + hide-F2P, embeds everything this script uses directly in
each row: release date, final price, the pre-discount ("full") price,
discount %, tag ids, and -- only once a game has enough reviews for Steam to
compute a score (~10+) -- an exact review count and score descriptor. Below
that threshold the row just doesn't carry a review count; this script leaves
it as null rather than making a separate appreviews call to fill it in.
Consequently there's no "at least 1 review" filter here anymore -- price and
release date are the only hard filters.

Two sort modes (--sort-by):
  released (default): sort_by=Released_DESC. With an explicit `--days N`,
    the cutoff is N days back from today (e.g. "new releases from the last 3
    weeks" -> --days 21). Without it, the cutoff is dynamic:
    max(release_date across data/candidates/format1.json) - 1 day (the -1 is
    a buffer in case a previous run only caught part of that day's releases),
    falling back to 30 days if the file doesn't exist yet / has no candidates.
    Since the pool is sorted by date, this stops as soon as a row crosses the
    cutoff -- cheap, even for a multi-week window.
  reviews: sort_by=Reviews_DESC, cutoff is a fixed `--days`-day window from
    today (default 30). Recent, low-review games are scattered through the whole filtered
    catalog under this sort (not clustered at one end), so there's no early
    exit -- the entire filtered pool gets paginated through. Useful for an
    occasional full re-scan, not the routine incremental update.

Diffs against data/candidates/format1.json:
  - new game (not in the file yet)                      -> added
  - existing game, fresh review_count is a higher number -> updated
  - existing game, fresh review_count is null or no higher -> left alone
    (a null here never overwrites a previously-known count)

Existing entries are never removed, even once a game ages out of the
lookback window.

Also prints a "Needs reviews:" line of appids to pass to get_reviews.py:
new or updated games (count went null -> N, or rose) whose review_count is
10+. Null or under-10 counts are left out.

Usage: python3 find_new_releases.py [--sort-by released|reviews] [--days N] [--max-price 500] [--cc us]
Output: JSON list on stdout (the full merged candidate list), most-recent first.
"""
import argparse
import html
import json
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timedelta
from pathlib import Path

UA = "Mozilla/5.0"
DATE_FORMATS = ["%b %d, %Y", "%B %d, %Y", "%d %b, %Y", "%d %B, %Y"]
REPO_ROOT = Path(__file__).resolve().parents[1]
CANDIDATES_PATH = REPO_ROOT / "data" / "candidates" / "format1.json"

# Steam's storefront is unauthenticated, rate-limits aggressively (429s show
# up well under 1 req/sec sustained), and occasionally throws a transient
# 502/503/504 under load. Pace every call and retry on all of these rather
# than tuning by trial and error per run.
REQUEST_DELAY_SECONDS = 1.5
RETRY_BACKOFF_SECONDS = 8
MAX_RETRIES = 6
RETRYABLE_STATUS_CODES = {429, 500, 502, 503, 504}

ROW_RE = re.compile(r'<a href="https://store\.steampowered\.com/app/(\d+)/.*?</a>\s*(?=<a href|<!-- End List Items -->|\Z)', re.S)
TITLE_RE = re.compile(r'<span class="title">([^<]+)</span>')
TAGIDS_RE = re.compile(r'data-ds-tagids="(\[[^\]]*\])"')
RELEASED_RE = re.compile(r'search_released responsive_secondrow">\s*([^<]+?)\s*</div>', re.S)
FINAL_PRICE_RE = re.compile(r'data-price-final="(\d+)"')
ORIGINAL_PRICE_RE = re.compile(r'discount_original_price">\$([\d.]+)</div>')
DISCOUNT_PCT_RE = re.compile(r'data-discount="(\d+)"')
REVIEW_TOOLTIP_RE = re.compile(r'data-tooltip-html="([^"]+)"')
REVIEW_COUNT_IN_TOOLTIP_RE = re.compile(r'of the ([\d,]+) user reviews')
REVIEW_DESC_IN_TOOLTIP_RE = re.compile(r'^([^&]+)')

# get_reviews.py is only worth running once a game has this many reviews.
MIN_REVIEWS_FOR_FETCH = 10

DEFAULT_DAYS = 30

SORT_BY_API_VALUE = {"released": "Released_DESC", "reviews": "Reviews_DESC"}


def fetch_text(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(MAX_RETRIES):
        try:
            with urllib.request.urlopen(req, timeout=15) as r:
                text = r.read().decode("utf-8")
            time.sleep(REQUEST_DELAY_SECONDS)
            return text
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


def parse_release_date(date_str):
    for fmt in DATE_FORMATS:
        try:
            return datetime.strptime(date_str, fmt)
        except ValueError:
            continue
    return None


def parse_search_rows(page_html):
    """Extracts everything this script needs directly from the row markup."""
    rows = []
    for m in ROW_RE.finditer(page_html):
        block = m.group(0)
        appid = int(m.group(1))

        title_m = TITLE_RE.search(block)
        title = html.unescape(title_m.group(1)) if title_m else None

        released_m = RELEASED_RE.search(block)
        release_date = released_m.group(1).strip() if released_m else None

        final_m = FINAL_PRICE_RE.search(block)
        final_cents = int(final_m.group(1)) if final_m else None

        orig_m = ORIGINAL_PRICE_RE.search(block)
        full_price_cents = round(float(orig_m.group(1)) * 100) if orig_m else final_cents

        discount_m = DISCOUNT_PCT_RE.search(block)
        discount_percent = int(discount_m.group(1)) if discount_m else 0

        tagids_m = TAGIDS_RE.search(block)
        tag_ids = json.loads(tagids_m.group(1)) if tagids_m else []

        review_count, review_desc = None, None
        tooltip_m = REVIEW_TOOLTIP_RE.search(block)
        if tooltip_m:
            tooltip = tooltip_m.group(1)
            count_m = REVIEW_COUNT_IN_TOOLTIP_RE.search(tooltip)
            if count_m:
                review_count = int(count_m.group(1).replace(",", ""))
            desc_m = REVIEW_DESC_IN_TOOLTIP_RE.match(tooltip)
            if desc_m:
                review_desc = desc_m.group(1).strip()

        rows.append(
            {
                "steam_id": appid,
                "title": title,
                "release_date": release_date,
                "final_price_cents": final_cents,
                "full_price_cents": full_price_cents,
                "discount_percent": discount_percent,
                "tag_ids": tag_ids,
                "review_count_from_search": review_count,
                "review_desc_from_search": review_desc,
            }
        )
    return rows


def iter_search_rows(cc, max_price_cents, api_sort):
    """Yields every row in the filtered pool (price<=max, Games, no F2P) in
    the given sort order. Paginates via `start` -- Steam caps each request at
    ~100 rows regardless of `count`. Caller decides when to stop."""
    maxprice_dollars = max_price_cents / 100
    start = 0
    page_size = 100
    page_num = 0
    while True:
        url = (
            "https://store.steampowered.com/search/results/"
            f"?sort_by={api_sort}&cc={cc}&category1=998&hidef2p=1"
            f"&maxprice={maxprice_dollars}&count={page_size}&start={start}"
        )
        page_html = fetch_text(url)
        rows = parse_search_rows(page_html)
        if not rows:
            return
        for row in rows:
            yield row
        page_num += 1
        if page_num % 10 == 0:
            print(f"[progress] scanned {page_num} pages ({page_num * page_size} rows so far)", file=sys.stderr)
        start += page_size


def load_existing_candidates():
    if not CANDIDATES_PATH.exists():
        return []
    return json.loads(CANDIDATES_PATH.read_text(encoding="utf-8"))


def compute_cutoff(existing, days_fallback):
    """max(existing release dates) - 1 day, or `days_fallback` days back if
    there's no existing data yet to anchor on."""
    dates = [parse_release_date(c.get("release_date", "")) for c in existing]
    dates = [d for d in dates if d]
    if dates:
        return max(dates) - timedelta(days=1)
    return datetime.now() - timedelta(days=days_fallback)


def fetch_fresh_candidates(cc, max_price, sort_by, cutoff):
    api_sort = SORT_BY_API_VALUE[sort_by]
    candidates = []
    scanned = 0

    for row in iter_search_rows(cc, max_price, api_sort):
        scanned += 1
        if scanned % 1000 == 0:
            print(f"[progress] scanned {scanned} rows, kept {len(candidates)}", file=sys.stderr)

        full_price = row["full_price_cents"]
        if full_price is None or full_price > max_price:
            continue  # discounted down to <=max, but not <=max at full price

        release = parse_release_date(row["release_date"] or "")
        if release is None:
            continue
        if release < cutoff:
            if sort_by == "released":
                # Sorted newest-first by date -- nothing after this can be newer.
                break
            continue  # reviews-sorted: scattered, just skip and keep scanning

        candidates.append(
            {
                "steam_id": row["steam_id"],
                "title": row["title"],
                "release_date": row["release_date"],
                "full_price_usd": full_price / 100,
                "current_price_usd": (row["final_price_cents"] or full_price) / 100,
                "discount_percent": row["discount_percent"],
                "review_count": row["review_count_from_search"],
                "review_score_desc": row["review_desc_from_search"],
            }
        )

    print(f"[progress] done: scanned {scanned} rows, kept {len(candidates)}", file=sys.stderr)
    return candidates


def diff_and_merge(fresh_candidates, existing):
    """Never drops an existing entry, even one that no longer shows up in the
    fresh pool. A null review_count from the fresh pull never overwrites a
    previously-known count -- it only counts as "updated" when we have an
    actual higher number."""
    existing_by_id = {c["steam_id"]: c for c in existing}
    merged_by_id = dict(existing_by_id)
    new_ids, updated_ids = [], []

    for candidate in fresh_candidates:
        sid = candidate["steam_id"]
        prior = existing_by_id.get(sid)
        if prior is None:
            merged_by_id[sid] = candidate
            new_ids.append(sid)
            continue

        new_count = candidate.get("review_count")
        prior_count = prior.get("review_count")
        if new_count is not None and (prior_count is None or new_count > prior_count):
            merged_by_id[sid] = candidate
            updated_ids.append(sid)
        # else: no better info than what's already stored -> leave it alone.

    merged = sorted(
        merged_by_id.values(),
        key=lambda c: parse_release_date(c.get("release_date", "")) or datetime.min,
        reverse=True,
    )
    # Reviews are worth (re)fetching once a game has 10+ reviews, and again
    # whenever that count rises. Null or under-10 counts are skipped.
    needs_reviews_ids = [
        sid for sid in new_ids + updated_ids
        if (merged_by_id[sid].get("review_count") or 0) >= MIN_REVIEWS_FOR_FETCH
    ]
    return merged, new_ids, updated_ids, needs_reviews_ids


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sort-by", choices=["released", "reviews"], default="released")
    parser.add_argument("--days", type=int, default=None, help="lookback window in days from today; released mode without it anchors on format1.json's newest date (30 if empty), reviews mode defaults to 30")
    parser.add_argument("--max-price", type=int, default=500, help="max full price in USD cents")
    parser.add_argument("--cc", default="us")
    parser.add_argument("--no-save", action="store_true", help="dry run: skip diff/merge and writing to data/")
    args = parser.parse_args()

    existing = load_existing_candidates()
    if args.days is not None or args.sort_by == "reviews":
        cutoff = datetime.now() - timedelta(days=args.days or DEFAULT_DAYS)  # fixed window: re-checks older entries' counts too
    else:
        cutoff = compute_cutoff(existing, DEFAULT_DAYS)
    fresh = fetch_fresh_candidates(args.cc, args.max_price, args.sort_by, cutoff)

    if args.no_save:
        fresh.sort(key=lambda c: parse_release_date(c.get("release_date", "")) or datetime.min, reverse=True)
        print(json.dumps(fresh, indent=2, ensure_ascii=False))
        return

    merged, new_ids, updated_ids, needs_reviews_ids = diff_and_merge(fresh, existing)

    CANDIDATES_PATH.parent.mkdir(parents=True, exist_ok=True)
    CANDIDATES_PATH.write_text(json.dumps(merged, indent=2, ensure_ascii=False), encoding="utf-8")

    print(json.dumps(merged, indent=2, ensure_ascii=False))
    print(
        f"\n{len(new_ids)} new, {len(updated_ids)} updated, "
        f"{len(merged) - len(new_ids) - len(updated_ids)} unchanged. "
        f"Saved to {CANDIDATES_PATH.relative_to(REPO_ROOT)}.",
        file=sys.stderr,
    )
    if new_ids:
        print(f"New: {new_ids}", file=sys.stderr)
    if updated_ids:
        print(f"Updated: {updated_ids}", file=sys.stderr)
    if needs_reviews_ids:
        print(f"Needs reviews: {' '.join(str(sid) for sid in needs_reviews_ids)}", file=sys.stderr)


if __name__ == "__main__":
    main()
