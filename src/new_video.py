#!/usr/bin/env python3
"""Start (or refresh) one Games Under Five video in its folder, videos/<appid>-<slug>/: copy the deck
(src/template/: index.html, deck.js, deck.css) in and write game.js with everything
data/details/<appid>.json already knows (id, full price), plus a script.md stub if there's no script
yet. Videos always show the full price, never a sale price: discounts come and go, and the video
outlives them.

Usage: python3 src/new_video.py <appid> [--force]

The rest of game.js is judgment and is left as TODO / null to fill in (see the games-under-five
skill): the short name typed into Steam's search, the store title's line breaks, the All Reviews row,
the length, where the trailer clip starts, and -- once the reaction is recorded -- the timeline and
captions in GAME.v2. The deck is a copy, not a link, so per-video tweaks to index.html stay with that
video; --force re-copies index.html / deck.* but never touches an existing game.js or script.md.
"""
import argparse
import json
import shutil
import sys

import videos_index
from videos import REPO_ROOT, video_dir


GAME_JS = """// Per-game values for this video's deck (see the games-under-five skill). Title: {title}
window.GAME = {{
  id: {id},
  name: "TODO",           // short name: the info card's title and what the outro types into Steam's search
  storeLines: ["TODO"],   // the outro's store title, 1-2 lines
  price: "{price}",
  fullPrice: "{full}",    // always the full price (discounts come and go)
  rating: {{ desc: "TODO", count: null }},  // store page "All Reviews" row (Steam purchases); count stays null when Steam shows "N user reviews"
  playtime: "TODO",       // the info card's LENGTH, e.g. "2–3 hours" (store page claim / reviewer hours)
  clipStart: null,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
}};

// The timeline in seconds from the start of the video (the preview runs on the wall clock), the
// gameplay crop, and the reaction's captions. voice/outro/end assume a 10s reaction until it's recorded.
window.GAME.v2 = {{
  trailer: .7,        // intro → gameplay
  info: 18.7,         // 18s of gameplay (15–20), then the info panel; the trailer ducks
  voice: 20.7,        // the reaction voiceover starts (2s of info first)
  outro: 30.7,        // just after the reaction ends: voice + voiceover.m4a's length + .15
  end: 31.5,          // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .15,          // trailer volume once the info is up
  reaction: [],       // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word (after recording)
}};
"""

SCRIPT_MD = """# {title}

Steam {id} · {price} full price · Games Under Five

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[GAMEPLAY, 15–20s, trailer at full volume]

[INFO, 2s] {title} · TODO rating · TODO length · {price}

[REACTION, ~10s] the creator's own take (to record)

[OUTRO, ~0.8s] Steam window, Add to Cart click

## Facts to react to

TODO: what the game is, its hook, who made it, length and price, each with its source (store page / reviews).

## Notes

- **Criticism:** TODO
- **Rating.** TODO
- **Clip.** TODO
- **Ledger.** TODO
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
        print(f"warning: full price {usd(price['initial_price_usd_cents'])} is over $5 -- the creator's call whether to make it", file=sys.stderr)
    full = usd(price["initial_price_usd_cents"])

    out = video_dir(a.appid)
    if (out / "index.html").exists() and not a.force:
        sys.exit(f"{out.relative_to(REPO_ROOT)} already has a deck (--force re-copies the template, keeping game.js)")
    template = REPO_ROOT / "src" / "template"
    for f in ("index.html", "deck.js", "deck.css"):
        shutil.copyfile(template / f, out / f)

    game = out / "game.js"
    if game.exists():
        print(f"kept existing {game.relative_to(REPO_ROOT)}", file=sys.stderr)
    else:
        game.write_text(GAME_JS.format(title=details["title"], id=a.appid, price=full, full=full))
        print(f"wrote {game.relative_to(REPO_ROOT)} -- fill in the TODO / null fields", file=sys.stderr)

    script = out / "script.md"
    if not script.exists():
        script.write_text(SCRIPT_MD.format(title=details["title"], id=a.appid, price=full))
        print(f"wrote {script.relative_to(REPO_ROOT)} -- fill in the TODOs", file=sys.stderr)
    videos_index.main()
    print(out.relative_to(REPO_ROOT))


if __name__ == "__main__":
    main()
