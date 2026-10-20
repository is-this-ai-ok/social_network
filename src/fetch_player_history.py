#!/usr/bin/env python3
"""Pull Steam concurrent-player history for every game in analysis/games.csv
from SteamCharts, for the post-launch drop-off analysis.

SteamCharts only keeps monthly resolution for anything older than ~a month
(the chart JSON is one point per month, then hourly for the recent tail), so
the unit here is the month: average and peak concurrent players, read off the
app page's monthly table. Weekly history lives on SteamDB, which blocks
scripted requests -- export those CSVs by hand if weekly is ever needed.

Raw pages are cached in analysis/raw/ and never re-fetched unless --refresh.

Usage: python3 fetch_player_history.py [--refresh]
Output: analysis/monthly_players.csv
"""
import argparse
import csv
import html
import re
import time
import urllib.error
import urllib.request
from datetime import datetime
from pathlib import Path

UA = "Mozilla/5.0"
REPO_ROOT = Path(__file__).resolve().parents[1]
ANALYSIS_DIR = REPO_ROOT / "analysis"
RAW_DIR = ANALYSIS_DIR / "raw"
GAMES_CSV = ANALYSIS_DIR / "games.csv"
OUT_CSV = ANALYSIS_DIR / "monthly_players.csv"

# One page at a time, politely spaced (see CLAUDE.md).
REQUEST_DELAY_SECONDS = 3
RETRY_BACKOFF_SECONDS = 10
MAX_RETRIES = 4
RETRYABLE_STATUS_CODES = {429, 500, 502, 503, 504}

ROW_RE = re.compile(
    r'<td class="month-cell left">\s*(\w+ \d{4})\s*</td>\s*'
    r'<td class="right num-f">([\d.]+)</td>\s*'
    r'<td[^>]*>[^<]*</td>\s*<td[^>]*>[^<]*</td>\s*'
    r'<td class="right num">(\d+)</td>'
)


def fetch_page(appid, refresh):
    path = RAW_DIR / f"{appid}.html"
    if path.exists() and not refresh:
        return path.read_text(encoding="utf-8")
    req = urllib.request.Request(f"https://steamcharts.com/app/{appid}", headers={"User-Agent": UA})
    for attempt in range(MAX_RETRIES):
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                text = r.read().decode("utf-8")
            break
        except urllib.error.HTTPError as e:
            if e.code in RETRYABLE_STATUS_CODES and attempt < MAX_RETRIES - 1:
                time.sleep(RETRY_BACKOFF_SECONDS * (attempt + 1))
                continue
            raise
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")
    time.sleep(REQUEST_DELAY_SECONDS)
    return text


def parse_months(page):
    """Completed calendar months only; the 'Last 30 Days' row is skipped."""
    rows = []
    for month, avg, peak in ROW_RE.findall(html.unescape(page)):
        rows.append((datetime.strptime(month, "%B %Y").date(), float(avg), int(peak)))
    return sorted(rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true", help="re-fetch pages already cached in analysis/raw/")
    args = parser.parse_args()

    out = []
    for game in csv.DictReader(GAMES_CSV.open()):
        appid = game["steam_appid"]
        launch = datetime.strptime(game["steam_release"], "%Y-%m-%d").date()
        months = parse_months(fetch_page(appid, args.refresh))
        for month, avg, peak in months:
            out.append({
                "name": game["name"],
                "steam_appid": appid,
                "month": month.strftime("%Y-%m"),
                # Launch month is month 0.
                "months_since_launch": (month.year - launch.year) * 12 + month.month - launch.month,
                "avg_players": round(avg, 1),
                "peak_players": peak,
            })
        print(f"{game['name']}: {len(months)} months")

    with OUT_CSV.open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(out[0]))
        w.writeheader()
        w.writerows(out)
    print(f"Saved {len(out)} rows to {OUT_CSV.relative_to(REPO_ROOT)}")


if __name__ == "__main__":
    main()
