#!/usr/bin/env python3
"""Start (or refresh) one Format 1 or Format 2 video's deck in its folder, videos/<appid>-<slug>/: copy
the template (src/format1_template/, or src/format2_template/ with --format 2) in and write game.js with everything data/details/<appid>.json
already knows (id, full price), plus a script.md stub if there's no script yet. Decks always show
the full price, never a sale price: discounts come and go, and the video outlives them.

Usage: python3 src/new_video.py <appid> [--format 2] [--force]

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


GAME_JS = """// Per-game values for this deck (see the format1 skill). Title: {title}
window.GAME = {{
  id: {id},
  name: "TODO",           // short name: what the voiceover says and the outro types into search
  titleLines: ["TODO"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["TODO"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "{price}",
  fullPrice: "{full}",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: null,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [],           // under the trailer: [[voiceover second, "LINE 1|LINE 2"], ...], ~21 chars/line, bold sans like titleLines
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

# Format 2 ("Scratch That Itch for a Fiver"): the same deck with its own intro. `itch` is the big game
# whose itch this one scratches; its official logo goes in the video folder as itch_logo.png.
GAME_JS_2 = GAME_JS.replace(
    "  cues: {{",
    """  itch: {{ name: "TODO", logo: "itch_logo.png" }},  // the big game: name, and its official logo (in this folder)
  cues: {{""",
).replace(
    """    fiver: null,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: null,        // cut to the trailer: the pause after "...just dropped"
""",
    """    itch: null,           // the money bag starts itching (wiggle, itch rays) -- just before "Scratch"
    scratch: null,        // the back scratcher rakes; the dialog opens .75s later -- aim it at the big game's name
    trailer: null,        // cut to the trailer: the pause after "...for a fiver"
""",
)

SCRIPT_MD = """# {title}

Steam {id} · {price} full price · This Fiver Just Dropped

## Script

[HOOK — on gameplay footage]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — cut to fast gameplay]
"TODO"

[ACTION — on-screen text overlays each step]
"Go to Steam. Search 'TODO.' Wishlist it, cart it, and for {price} buy it."
"""

SCRIPT_MD_2 = SCRIPT_MD.replace("This Fiver Just Dropped", "Scratch That Itch for a Fiver").replace(
    '"You\'ve got $5 a month for games. And this fiver just dropped."',
    '"You\'ve got $5 a month for games. Scratch that TODO itch for a fiver."',
).replace("[GAME — cut to fast gameplay]", "[GAME — cut to fast gameplay: what feels like the big game, and what doesn't]")


def usd(cents):
    return f"${cents / 100:.2f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("appid", type=int)
    ap.add_argument("--format", type=int, choices=(1, 2), default=1, help="1 = This Fiver Just Dropped, 2 = Scratch That Itch for a Fiver")
    ap.add_argument("--force", action="store_true", help="re-copy the template files into an existing deck")
    a = ap.parse_args()

    details = json.loads((REPO_ROOT / "data" / "details" / f"{a.appid}.json").read_text())
    price = details["price"]
    if not price.get("is_full_price_under_5"):
        print(f"warning: full price {usd(price['initial_price_usd_cents'])} is over $5 -- not a Format 1 game", file=sys.stderr)
    full = usd(price["initial_price_usd_cents"])

    out = video_dir(a.appid)
    if (out / "index.html").exists() and not a.force:
        sys.exit(f"{out.relative_to(REPO_ROOT)} already has a deck (--force re-copies the template, keeping game.js)")
    template = REPO_ROOT / "src" / f"format{a.format}_template"
    for f in ("index.html", "deck.js", "deck.css"):
        shutil.copyfile(template / f, out / f)

    game = out / "game.js"
    if game.exists():
        print(f"kept existing {game.relative_to(REPO_ROOT)}", file=sys.stderr)
    else:
        game.write_text((GAME_JS_2 if a.format == 2 else GAME_JS).format(title=details["title"], id=a.appid, price=full, full=full))
        print(f"wrote {game.relative_to(REPO_ROOT)} -- fill in the TODO / null fields", file=sys.stderr)

    script = out / "script.md"
    if not script.exists():
        script.write_text((SCRIPT_MD_2 if a.format == 2 else SCRIPT_MD).format(title=details["title"], id=a.appid, price=full))
        print(f"wrote {script.relative_to(REPO_ROOT)} -- replace the TODOs with what was actually said", file=sys.stderr)
    print(out.relative_to(REPO_ROOT))


if __name__ == "__main__":
    main()
