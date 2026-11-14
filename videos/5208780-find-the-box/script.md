# Find The Box

Steam 5208780 · $2.99 full price · Games Under Five, 500 FINGER FILLET's format (dev intro, no info card or reaction)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, 6.78s recorded (devintro.m4a, trimmed to the speech), trailer heavily blurred and ducked; the creator's three Cube posters pop in on "the Cube movies"]

> Taco Games makes mobile games. This is their first on Steam. Their new game reminded me of the Cube movies back in the 90s.

Draft 3, the creator's, as recorded. The blur clears at 7.83s; 21.4s of gameplay follow. Posters (the creator's, `poster/`, cropped to 2:3 in `covered/`): Cube (1997), Cube 2: Hypercube (2002), Cube Zero (2004). Only the first came out in the 90s.

[GAMEPLAY, ~18s, the trailer at full volume from the blur clearing (trailer 13s) to 31.0s, no narration: first-person digging through a brown block room, a dark tunnel, a pink hall full of glowing orbs, a blue tiled room, then smashing through a room of pink creatures. Ends on the last digging shot, just before the logo card]

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

30s total.

## Facts for the intro

- **Who.** Steam lists Taco Games as developer and publisher, with support site [tacoinc.info](https://www.tacoinc.info/) ([store page](https://store.steampowered.com/app/5208780/Find_The_Box/)). That site's search snippet: "Taco INC, Fresh & Fun Mobile Games! ... We're a small team passionate about creating enjoyable and engaging mobile games." (DuckDuckGo snippet only; the page itself isn't on the allowlist.) No personal names found; the drafts use the studio name and "their".
- **Track record.** No earlier Steam games: Find The Box is the only title under the developer Taco Games (`data/developers/5208780.json`). Pre-launch it had "4 followers and 48 wishlists" ([steamdata.ai](https://steamdata.ai/game/5208780/find-the-box), snippet, captured while the game was "upcoming").
- **The patch.** A reviewer (7.0 hrs): "In the previous version of this review, I noted a bunch of balance issues, but the dev has since patched them all" (Steam reviews, `data/reviews/community/5208780.json`).
- **Find The Box.** "There is a box buried in a cube of a million blocks. Find it. Be Happy." A first-person digging game, "slow and relaxing, or fast and destructive": level up, pick spells and modifiers, race global leaderboards (store page; the long description says "one million+ blocks"). Released Nov 4, 2026. $2.99 full price. Windows only.
- **Reviews.** 7 user reviews, 6 positive (not enough for a Steam score label, so don't call it "Positive"). "it's exactly what you pay for and a bit more, good time killer, found the box. 10/10"; "break stuff good"; one negative: fell through the map and couldn't pause.

## Notes

- **Intro trimmed (Nov 13).** `devintro.m4a` cut to the speech only (6.78s, from just before the first sound to just after the last word); the blur now clears at 7.83s (was 8.7s). Untrimmed copy: `devintro_untrimmed.m4a`.

- **Clip.** `clipStart` 2.5, so the clip ends at 31.0s, the last gameplay frame before the trailer cuts to black and its logo card, which says "Coming November 4th" (outdated, and the logo sits at the left edge, so it would be cut by the 4:5 crop anyway). The blurred part covers the opening rooms; the unblurred part is all gameplay. Moves with the intro's recorded length.
- **Audio.** Trailer -17.5 LUFS over the clip: `trailer.mp4` is `trailer_orig.mp4` normalized to -14 LUFS (the clip now -12.5), no gain.
- **Content.** No content descriptors on Steam. No AI disclosure.
- **Thin facts.** Nothing personal about the team; "mobile games" rests on the support URL plus a search snippet.
- **Length.** Reviewers logged 0.3 to 9.8 hours; runs are replayable (builds, leaderboards).
- **Ledger.** In `data/ledger.csv` (Nov 13). Not featured before.
- **Recording.** `devintro.wav` in this folder.
