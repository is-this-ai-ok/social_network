# Golfcremental

Steam 4901780 · $2.99 full price · Games Under Five, with a developer intro (500 FINGER FILLET's format: dev intro → trailer → outro, 30s)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, ~10s, to record as `devintro.wav`] **Teeth Cutter**'s Steam trailer plays sharp over the band during the intro (`prev_clip.mp4`: Main Trailer, from 6s (the phobia vignettes; skips the opening text cards), 12s, audio loudness-normalized then at 15% so it sits under the voice; source `prev_4125490.mp4`). Wire up after recording: `GAME.v2.insert = { src: "prev_clip.mp4", at: .7, until: dev.end }`.

> Phillip Hubbard makes horror games. One short for Teeth Cutter got over 800 thousand views. Now Phillip has made a golf game where every hole in one makes you money.

Agent's draft, 30 words (~11.1s at 2.7 words/s). The creator's own words replace it; no dashes.

[GAMEPLAY] the game's trailer, unblurred, to 30s

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

## About the developer

- Solo, first-person patch notes ([news](https://store.steampowered.com/news/app/4901780)); United States on [YouTube](https://www.youtube.com/@PhillipHubbardGames/about).
- Six Steam games since 2023, mostly horror and clickers; Teeth Cutter (May 2026, $6.99, Mostly Positive 15).
- Teeth Cutter short "this job is tearing you down": 830K views ([short](https://www.youtube.com/shorts/qZ4D0UbkBlk)).

More in `data/shortlist.md` ("Ready for video (Nov 25, 2026)").

## Notes

- **Draft revised (Nov 25)** after the short-reviewer pass: opens on the horror fact ("mostly" dropped, since he also makes clickers), "over 800 thousand" (the short had 830,201 views on Nov 25), and the last line says what you do (store page: hole in ones earn money). Reviewer's timing plan: blur clears on the cut at trailer 13.4s (`clipStart = 14.1 − dev.end`), the clip stops before the 31.47s title card; recut `prev_clip.mp4` as Thalassophobia 6.4–9.9 + Ergophobia 13.79–17.54 so the teeth machine is up under "Teeth Cutter", with `insert.until` on "golf game".

- **Clip.** TODO once the intro is recorded.
- **Ledger.** In `data/ledger.csv`; not featured before.
