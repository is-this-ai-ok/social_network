# Boltz

Steam 4852840 · $1.99 full price · Games Under Five, 500 FINGER FILLET's format (dev intro, no info card or reaction)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, 8.62s recorded (devintro.m4a, trimmed to the speech), trailer heavily blurred and ducked; Mindlabor's four earlier games pop in as a 2×2 grid of Steam headers]

> Mindlabor is a solo developer from Istanbul. Four puzzle games on Steam, and every single one is rated Very Positive. This is number five.

Draft A, as recorded. The blur clears at 9.67s.

[GAMEPLAY, 18.8s, the trailer at full volume from the blur clearing to its BOLTZ logo (trailer 35–36.8s), no narration]

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

30s total.

## Facts for the intro

- **Who.** Mindlabor calls itself "a 'solo dev' indie game studio and publisher" making "simple, relaxing and peaceful" logic puzzles ([mindlabor.dev](https://mindlabor.dev/)). Based in **Istanbul** ([BoardGameGeek wiki](https://boardgamegeek.com/wiki/page/company:53577); showed Quadrata at Gaming Istanbul 2022, [r/mindlabor](https://www.reddit.com/r/mindlabor/comments/ws9aml/we_will_be_in_the_indie_area_of_gaming_istanbul/)). The developer's personal name isn't public in anything found.
- **Track record.** Four earlier games, **all Very Positive** on Steam (Steam search, Nov 13 2026): Quadrata (Oct 2022, $4.98, 98 reviews), Lovux (Jul 2023, $4.98, 90), Netoo (Mar 2026, free, 84), Pight (Aug 2026, $4.98, 65; inspired by Minecraft redstone).
- **Boltz.** "A minimalist logic puzzle where you try to remove all the target bolts and nuts on the screen", with new mechanics "approximately every 10 levels" (store page). Released Nov 11, 2026. $1.99 full price.
- **Reviews.** Positive (14). "Lasted longer than a cup of coffee and only cost half as much!"; "If the other Mindlabor games seem too difficult I think this will be better speed for you to jump into"; "I finished all the puzzles... in just over 30 minutes."

## Notes

- **Intro trimmed (Nov 13).** `devintro.m4a` cut to the speech only (8.62s, from just before the first sound to just after the last word); the blur now clears at 9.67s (was 10.4s). Untrimmed copy: `devintro_untrimmed.m4a`.

- **Clip.** The whole trailer is gameplay, with the puzzles in the middle of the frame, so the 4:5 crop loses nothing. `clipStart` is set so the clip ends on the BOLTZ logo (35–36.8s); it moves with the intro's recorded length.
- **Audio.** The trailer came in quiet (-22.9 LUFS). `trailer.mp4` is `trailer_orig.mp4` normalized to -14 LUFS, so it sits a little above the voice (-16), like 500 FINGER FILLET.
- **Short.** About 30 minutes of play: a fair point for the audience, but this format has no reaction to say it.
- **Ledger.** In `data/ledger.csv` (from `get_details.py`, Nov 13). Not featured before.
- **Recording.** `devintro.wav` in this folder.
