# Old Man's Sushi

Steam 5117340 · $2.00 full price (10% off as of Nov 13) · Games Under Five, 500 FINGER FILLET's format (dev intro, no info card or reaction)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, 9.2s recorded (devintro.m4a, trimmed to the speech), trailer heavily blurred and ducked; the three earlier games' Steam headers pop in on "Three on Steam"]

> Kekik in the Bag makes tiny cozy games. Three on Steam, all rated Positive or better, and Raccoon Cocoon hit Very Positive. This is number four.

Draft B, as recorded; devintro.m4a trimmed to 9.45s (about 1.7s of near-silence after the last word). The blur clears at 10.25s, at trailer 6s (the creator's pick); 18.9s of gameplay follow.

[GAMEPLAY, ~18s, the trailer at full volume from the blur clearing (trailer 16s) to 34.0s, no narration: rolling sushi at the counter, the "Find Antiques" boat scene (F. Flintstone's pot), Grandpa's To-Do List, the boat at night, then 2.5s of the trailer's Old Man's Sushi title card]

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

30s total.

## Facts for the intro

- **Who.** Kekik in the Bag, self-published. Its Steam curator page says "making tiny games." ([curator](https://store.steampowered.com/curator/45790469)). Small social following ([Instagram](https://www.instagram.com/kekikinthebag/), [X](https://x.com/kekikinthebag), per `data/shortlist.md`). "Kekik" is Turkish for thyme, but nothing found says where they're based, so don't say Turkey. No personal names found; the drafts use the studio name.
- **Track record.** Three earlier games, all developed and published by Kekik in the Bag (Steam store pages, Nov 13 2026):
  - [Raccoon Cocoon: A Cozy Puzzle Game](https://store.steampowered.com/app/3666490/) (Nov 5, 2025, $4.99): **Very Positive (83% of 61)**. "Join Grandma Raccoon and help her organize the little details of life in a relaxing way."
  - [Scrub Dudes](https://store.steampowered.com/app/4241300/) (Mar 14, 2026, $2.99): Positive (93% of 16). "Enjoy this cozy handcrafted world."
  - [Raccoon Packer: A Cozy Puzzle Game](https://store.steampowered.com/app/4590400/) (Jun 23, 2026, $3.99): Positive (100% of 14).
- **Old Man's Sushi.** "Grandpa wants to leave his sushi shop to you, but he doubts you're ready. Catch fresh fish, roll delicious sushi, collect antiques, and clear Grandpa's To-Do List to prove your worth!" (store page). Released Nov 4, 2026. $2.00 full price. Windows and Mac.
- **Reviews.** 5 user reviews, all positive (no Steam score label yet, so don't call it "Positive"). "a cozy and charming little game"; "Good view + cozy and short"; "thank you grandfather now it's my shop"; "Fun but super small game!"

## Notes

- **Intro trimmed (Nov 13).** `devintro.m4a` cut to the speech only (9.2s, from just before the first sound to just after the last word); the blur now clears at 10.25s (was 10.4s). Untrimmed copy: `devintro_untrimmed.m4a`.

- **Trailer from 6s after the intro (the creator's pick).** `trailer.mp4` = `trailer_full.mp4` 26.6–36.3s (to-do list and title card) under the blur, then a hard cut to `trailer_full.mp4` 6s as the blur lifts (10.4s). The unblurred gameplay is trailer 6–24.8s: fishing, repairing the island, preparing sushi, into "Find Antiques". It skips the to-do list menu and no longer ends on the title card.

- **Clip.** `clipStart` 5.5, so the clip ends at 34.0s, 2.5s into the trailer's title card (31.5–36.5s; no dates or "wishlist" text on it). The 4:5 crop cuts the title to "Man's Sushi"; the old man and his sushi stay in. The trailer is too short (36.6s) to end before its to-do list menus (27–31s), so ~3.5s of the unblurred part is that menu. The gameplay has a small "Demo v1" watermark bottom right (mostly outside the crop). Moves with the intro's recorded length.
- **Audio.** The trailer is nearly silent (-42 LUFS, peaks -19.7 dBFS). `trailer.mp4` is `trailer_orig.mp4` through loudnorm (I=-11, TP=-1.5), so the clip lands at -15.0 LUFS. A ~28 dB boost: listen in the preview for hiss.
- **Content.** No content descriptors on Steam. No AI disclosure.
- **Length.** Short: reviewers logged 1.3 to 2.7 hours ("cozy and short", "super small").
- **Ledger.** In `data/ledger.csv` (Nov 13). Not featured before.
- **Recording.** `devintro.wav` in this folder.
