# Ballpeak

Steam 5462420 · $2.99 full price · Games Under Five, with a developer intro (500 FINGER FILLET's format: dev intro → trailer → outro, 30s)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, ~10s, to record as `devintro.wav`] **Reclaim Home**'s Steam trailer plays sharp over the band during the intro (`prev_clip.mp4`: Trailer, from 0s (wake up in the cottage, then the house is torn away and floats off), 12s, audio loudness-normalized then at 15% so it sits under the voice; source `prev_5405810.mp4`). Wire up after recording: `GAME.v2.insert = { src: "prev_clip.mp4", at: .7, until: dev.end }`.

> RawiGames' first Steam game, Reclaim Home, was a free story adventure. Seventeen days later came Ballpeak, which a reviewer calls a modern spiritual successor to Ballance.

Agent's draft, 26 words (~9.6s at 2.7 words/s). The creator's own words replace it; no dashes.

[GAMEPLAY] the game's trailer, unblurred, to 30s

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

## About the developer

- Reclaim Home: free, Oct 29, 2026, published by Persis Play, Mostly Positive 10 ([store](https://store.steampowered.com/app/5405810/)). Ballpeak: Nov 15.
- "Modern spiritual successor to Ballance": a Steam review (data/reviews/community/5462420.json). Nothing public about the people.

More in `data/shortlist.md` ("Ready for video (Nov 25, 2026)").

## Notes

- **short-reviewer (Nov 25), on the draft:** Keep the dev intro. `prev_clip.mp4` recut to Reclaim Home 0–12s (the old 13–25 cut had letterbox bars at 19.5–21.5). `clipStart = 24 − (dev.end − .7)` (≈ 13.5): blur clears on the purple ball on a thin beam over the void; ends ~41.9, before the title at 55. Ballance is a niche reference; the concrete hook is the five ball types. A review counts 15 levels + 5 bonus. On a 34% sale now: use $2.99 only.

- **Clip.** TODO once the intro is recorded.
- **Ledger.** In `data/ledger.csv`; not featured before.
