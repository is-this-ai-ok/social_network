#!/usr/bin/env python3
"""Write videos/index.html: one card per videos/<appid>-<slug>/ folder that has a deck, linking to its
index.html (and the rendered .mp4 when there is one). A browser can't list a folder opened from
file://, so the page is regenerated instead: new_video.py runs this after making a deck, and it can be
run by hand any time.

Usage: python3 src/videos_index.py
"""
import html
import re

from videos import REPO_ROOT, VIDEOS

PAGE = """<!doctype html>
<meta charset="utf-8">
<title>Videos</title>
<style>
  body {{ margin: 24px; background: #fff; color: #000; font: 14px/1.3 Geneva, Chicago, monospace; }}
  h1 {{ font-size: 18px; border-bottom: 2px solid #000; padding-bottom: 6px; }}
  .grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px; }}
  .card {{ border: 2px solid #000; box-shadow: 3px 3px 0 #000; }}
  .card a.deck {{ display: block; color: inherit; text-decoration: none; }}
  .card img {{ display: block; width: 100%; aspect-ratio: 460 / 215; object-fit: cover; border-bottom: 2px solid #000; }}
  .card .name {{ padding: 6px 8px 0; font-weight: bold; }}
  .card .meta {{ padding: 2px 8px 8px; font-size: 12px; }}
  .card .meta a {{ color: inherit; }}
  .card:hover {{ background: #000; color: #fff; }}
</style>
<h1>Videos ({count})</h1>
<div class="grid">
{cards}
</div>
"""

CARD = """<div class="card">
  <a class="deck" href="{folder}/index.html">{img}<div class="name">{name}</div></a>
  <div class="meta">{appid} · {price}{mp4}</div>
</div>"""


def field(js, key):
    m = re.search(rf'^\s*{key}:\s*"([^"]*)"', js, re.M)
    return m.group(1) if m else ""


def main():
    folders = [d for d in VIDEOS.iterdir() if (d / "index.html").exists()]
    # newest folder first
    folders.sort(key=lambda d: getattr(d.stat(), "st_birthtime", d.stat().st_mtime), reverse=True)
    cards = []
    for d in folders:
        game = d / "game.js"
        js = game.read_text() if game.exists() else ""
        appid = d.name.split("-", 1)[0]
        name = field(js, "name")
        if not name or name == "TODO":
            name = d.name
        mp4s = sorted(d.glob("[0-9]*.mp4")) or sorted(d.glob("[0-9]*.mov"))
        cards.append(CARD.format(
            folder=html.escape(d.name),
            img=f'<img src="{html.escape(d.name)}/header.jpg" alt="">' if (d / "header.jpg").exists() else "",
            name=html.escape(name),
            appid=html.escape(appid),
            price=html.escape(field(js, "fullPrice") or field(js, "price")),
            mp4=f' · <a href="{html.escape(d.name)}/{html.escape(mp4s[0].name)}">{mp4s[0].suffix[1:]}</a>' if mp4s else "",
        ))
    out = VIDEOS / "index.html"
    out.write_text(PAGE.format(count=len(cards), cards="\n".join(cards)))
    print(out.relative_to(REPO_ROOT))


if __name__ == "__main__":
    main()
