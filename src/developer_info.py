#!/usr/bin/env python3
"""Who made this game? A developer/publisher profile from Steam alone, for the creator's read.

Usage: python3 src/developer_info.py <appid> [<appid> ...]
Needs data/details/<appid>.json (get_details.py) first.

Per game, into data/developers/<appid>.json and a summary on stdout:
  developers / publishers / self_published   from details
  contact                                    support email / URL / website the developer typed into Steam
  links                                      every outbound link in the store description (socials,
                                             Discord, itch.io...), unwrapped from Steam's linkfilter
  catalog                                    for each developer and publisher name: every game Steam lists
                                             under it (search/results?developer= / ?publisher=, newest
                                             first) with release date, price and review summary

Only Steam is on the network allowlist, so the developer's own site and socials are listed, not
fetched; reading those needs the creator to allow the domains.
"""
import html
import json
import re
import sys
import urllib.parse
from pathlib import Path

from find_new_releases import fetch_text, parse_search_rows

REPO_ROOT = Path(__file__).resolve().parents[1]
DETAILS_DIR = REPO_ROOT / "data" / "details"
OUT_DIR = REPO_ROOT / "data" / "developers"

HREF_RE = re.compile(r'href="([^"]+)"')


def description_links(details):
    """Outbound links in the store description, unwrapped from steamcommunity.com/linkfilter/?u=."""
    links = []
    for href in HREF_RE.findall(details.get("description", {}).get("about") or ""):
        href = html.unescape(href)
        if "linkfilter" in href:
            href = urllib.parse.parse_qs(urllib.parse.urlparse(href).query).get("u", [href])[0]
        if href.startswith("http") and href not in links:
            links.append(href)
    return links


def catalog(role, name):
    """Every game Steam lists under this developer/publisher name, newest first."""
    games, start = [], 0
    while True:
        url = ("https://store.steampowered.com/search/results/?sort_by=Released_DESC&cc=us&category1=998"
               f"&{role}={urllib.parse.quote(name)}&count=100&start={start}")
        rows = parse_search_rows(fetch_text(url))
        games += [{
            "steam_id": r["steam_id"],
            "title": r["title"],
            "release_date": r["release_date"],
            "full_price_usd": r["full_price_cents"] / 100 if r["full_price_cents"] is not None else 0,
            "review_count": r["review_count_from_search"],
            "review_score_desc": r["review_desc_from_search"],
        } for r in rows]
        if len(rows) < 100:
            return games
        start += 100


def profile(appid):
    details = json.loads((DETAILS_DIR / f"{appid}.json").read_text(encoding="utf-8"))
    devs, pubs = details.get("developers") or [], details.get("publishers") or []
    record = {
        "steam_id": appid,
        "title": details["title"],
        "developers": devs,
        "publishers": pubs,
        "self_published": set(devs) == set(pubs),
        "contact": details.get("contact", {}),
        "links": description_links(details),
        "catalog": {},
    }
    for role, names in (("developer", devs), ("publisher", pubs)):
        for name in names:
            key = f"{role}: {name}"
            if role == "publisher" and name in devs:
                continue  # self-published: same list as the developer's
            record["catalog"][key] = catalog(role, name)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / f"{appid}.json").write_text(json.dumps(record, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return record


def summary(r):
    lines = [f"{r['steam_id']} {r['title']}",
             f"  developer: {', '.join(r['developers']) or '?'}  publisher: "
             f"{'self-published' if r['self_published'] else ', '.join(r['publishers']) or '?'}"]
    c = r["contact"]
    lines.append(f"  contact: {c.get('website') or '-'} | {c.get('support_email') or '-'} | {c.get('support_url') or '-'}")
    if r["links"]:
        lines.append(f"  links: {' '.join(r['links'])}")
    for key, games in r["catalog"].items():
        others = [g for g in games if g["steam_id"] != r["steam_id"]]
        lines.append(f"  {key}: {len(games)} game(s) on Steam" + ("" if others else " (this is the only one)"))
        for g in others[:10]:
            reviews = f"{g['review_score_desc']} ({g['review_count']})" if g["review_count"] else "<10 reviews"
            lines.append(f"    {g['release_date'] or '?':>13}  ${g['full_price_usd']:.2f}  {reviews:<26} {g['title']}")
        if len(others) > 10:
            lines.append(f"    ... {len(others) - 10} more")
    return "\n".join(lines)


def main():
    appids = [int(a) for a in sys.argv[1:]]
    if not appids:
        sys.exit(__doc__)
    for appid in appids:
        print(summary(profile(appid)), flush=True)


if __name__ == "__main__":
    main()
