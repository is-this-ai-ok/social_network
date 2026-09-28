#!/usr/bin/env python3
"""Start (or refresh) one Format 1 video's deck in its folder, videos/<appid>-<slug>/: copy the
template (src/format1_template/) in and write game.js with everything data/details/<appid>.json
already knows (id, prices, discount), plus a script.md stub if there's no script yet.

Usage: python3 src/new_video.py <appid> [--force]

The rest of game.js is judgment and is left as TODO / null to fill in: the short name you say and
type, how the title breaks across lines, where the trailer clip starts, and the cues (seconds on
the trimmed voiceover -- see prep_voice.py). The deck is a copy, not a link, so per-video tweaks to
index.html stay with that video; --force re-copies index.html / deck.* but never touches an
existing game.js or script.md.
"""
import argparse
import json
import shutil
import sys

from videos import REPO_ROOT, video_dir

TEMPLATE = REPO_ROOT / "src" / "format1_template"

GAME_JS = """// Per-game values for this deck (see the format1 skill). Title: {title}
window.GAME = {{
  id: {id},
  name: "TODO",           // short name: what the voiceover says and the outro types into search
  titleLines: ["TODO"],   // trailer top bar, 1-2 lines of <=21 chars, 5x7 bitmap font (A-Z 0-9 space $.,'":/-!?>)
  storeLines: ["TODO"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "{price}",
  fullPrice: "{full}",
  {discount}// percent; 0 = no badge or strike-through
  clipStart: null,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  cues: {{                 // seconds into voiceover.m4a (the trimmed file)
    fiver: null,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: null,        // cut to the trailer: the pause after "...just dropped"
    outro: null,          // cut to the desktop: the pause before "Go to Steam"
    steam: null,          // double-click lands .14s later -- "Steam"
    search: null,         // search-bar click .11s later -- "Search"
    wishlist: null,       // button press .15s later -- "Wishlist"
    cart: null,           // "cart"
    buy: null,            // "buy"
  }},
}};
"""

SCRIPT_MD = """# {title}

Steam {id} · {price_line} · This Fiver Just Dropped

## Script

[HOOK — on gameplay footage]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — cut to fast gameplay]
"TODO"

[ACTION — on-screen text overlays each step]
"Go to Steam. Search 'TODO.' Wishlist it, cart it, and for {price} buy it."
"""


def usd(cents):
    return f"${cents / 100:.2f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("appid", type=int)
    ap.add_argument("--force", action="store_true", help="re-copy the template files into an existing deck")
    a = ap.parse_args()

    details = json.loads((REPO_ROOT / "data" / "details" / f"{a.appid}.json").read_text())
    price = details["price"]
    if not price.get("is_full_price_under_5"):
        print(f"warning: full price {usd(price['initial_price_usd_cents'])} is over $5 -- not a Format 1 game", file=sys.stderr)
    final, full, discount = usd(price["final_price_usd_cents"]), usd(price["initial_price_usd_cents"]), price.get("discount_percent") or 0

    out = video_dir(a.appid)
    if (out / "index.html").exists() and not a.force:
        sys.exit(f"{out.relative_to(REPO_ROOT)} already has a deck (--force re-copies the template, keeping game.js)")
    for f in ("index.html", "deck.js", "deck.css"):
        shutil.copyfile(TEMPLATE / f, out / f)

    game = out / "game.js"
    if game.exists():
        print(f"kept existing {game.relative_to(REPO_ROOT)}", file=sys.stderr)
    else:
        game.write_text(GAME_JS.format(title=details["title"], id=a.appid, price=final, full=full,
                                       discount=f"discount: {discount},".ljust(24)))
        print(f"wrote {game.relative_to(REPO_ROOT)} -- fill in the TODO / null fields", file=sys.stderr)

    script = out / "script.md"
    if not script.exists():
        price_line = f"{final} ({discount}% off {full})" if discount else final
        script.write_text(SCRIPT_MD.format(title=details["title"], id=a.appid, price=final, price_line=price_line))
        print(f"wrote {script.relative_to(REPO_ROOT)} -- replace the TODOs with what was actually said", file=sys.stderr)
    print(out.relative_to(REPO_ROOT))


if __name__ == "__main__":
    main()
