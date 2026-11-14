#!/usr/bin/env python3
"""Fallback for when Steam's appreviews API is blocked (it sometimes 302s every request to the store
homepage for a while): read a game's store-page "All Reviews" row and scrape its public community
review pages instead.

Usage: python3 src/community_reviews.py <appid> [<appid> ...]

Per game, prints the store page's All Reviews row -- what the info card shows (Steam purchases
only), e.g. "Very Positive (461)", or "3 user reviews" when there are too few for a score -- and
saves up to ~60 reviews (top-rated and most recent, English and all languages; recommended or not,
hours on record, text) to data/reviews/community/<appid>.json. That's a sample to read, not every
review the way get_reviews.py gets them, so it doesn't feed get_details.py's runtime proxy.
"""
import html
import json
import re
import sys
import time
import urllib.request

from videos import REPO_ROOT

OUT = REPO_ROOT / "data" / "reviews" / "community"
UA = {"User-Agent": "Mozilla/5.0", "Cookie": "birthtime=0; lastagecheckage=1-0-1990; wants_mature_content=1"}
DELAY = 1.5  # seconds between requests; Steam rate-limits hard


def get(url):
    time.sleep(DELAY)
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20).read().decode("utf-8", "ignore")


def all_reviews_row(appid):
    """(desc, count) from the store page's All Reviews row; count is None for "N user reviews"."""
    s = get(f"https://store.steampowered.com/app/{appid}/?l=english&cc=us")
    i = s.find('<a class="user_reviews_summary_row"')
    if i < 0:
        return None, None
    block = s[i:i + 2500]
    desc = re.search(r'game_review_summary[^"]*"[^>]*>([^<]*)<', block)
    count = re.search(r'responsive_hidden">\s*\(([\d,]+)\)', block)
    return (desc.group(1).strip() if desc else None), (int(count.group(1).replace(",", "")) if count else None)


def community_reviews(appid):
    seen = {}
    for sort in ("toprated", "mostrecent"):
        for lang in ("english", "all"):
            for p in (1, 2, 3):
                s = get(f"https://steamcommunity.com/app/{appid}/homecontent/?userreviewsoffset={(p - 1) * 10}&p={p}"
                        f"&numperpage=10&browsefilter={sort}&appid={appid}&appHubSubSection=10&l=english"
                        f"&filterLanguage={lang}&searchText=&maxInappropriateScore=100")
                for card in s.split('class="apphub_Card ')[1:]:
                    title = re.search(r'class="title">(.*?)<', card)
                    hours = re.search(r'class="hours">(.*?)<', card)
                    body = re.search(r'apphub_CardTextContent">(.*?)</div>\s*(?:<div|$)', card, re.S)
                    if not body:
                        continue
                    text = re.sub(r'<div class="date_posted">.*?</div>', "", body.group(1), flags=re.S)
                    text = html.unescape(" ".join(re.sub(r"<br>|<[^>]+>", " ", text).split()))
                    seen[text[:80]] = {"recommended": (title.group(1) == "Recommended") if title else None,
                                       "hours": hours.group(1).strip() if hours else None, "text": text}
    return list(seen.values())


def main():
    appids = [int(a) for a in sys.argv[1:]]
    if not appids:
        sys.exit("usage: python3 src/community_reviews.py <appid> [<appid> ...]")
    OUT.mkdir(parents=True, exist_ok=True)
    for appid in appids:
        desc, count = all_reviews_row(appid)
        reviews = community_reviews(appid)
        record = {"appid": appid, "all_reviews": {"desc": desc, "count": count}, "fetched": time.strftime("%Y-%m-%d"), "reviews": reviews}
        (OUT / f"{appid}.json").write_text(json.dumps(record, ensure_ascii=False, indent=1))
        row = f"{desc} ({count})" if count is not None else desc
        print(f"{appid}: All Reviews {row} · {len(reviews)} reviews ({sum(1 for r in reviews if r['recommended'] is False)} not recommended)"
              f" -> {(OUT / f'{appid}.json').relative_to(REPO_ROOT)}")


if __name__ == "__main__":
    main()
