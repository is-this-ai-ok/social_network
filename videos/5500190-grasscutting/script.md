# GrassCutting

Steam 5500190 · $2.99 full price · Games Under Five, with a developer intro (500 FINGER FILLET's format: dev intro → trailer → outro, 30s)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, short, to record as `devintro.wav`] First game: the intro plays over this game's own trailer, blurred.

> GrassCutting is the debut game from Leeeeo.

Agent's draft, 7 words (~2.6s at 2.7 words/s). The creator's own words replace it; no dashes.

[GAMEPLAY] the game's trailer, unblurred, to 30s

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

## About the developer

- Only game under Leeeeo; no reviews as of Nov 25 (store page). Nothing public about the developer.
- **Check before upload:** "no reviews yet" may stop being true.

More in `data/shortlist.md` ("Ready for video (Nov 25, 2026)").

## Notes

- **Short intro (Nov 25, creator's call):** just "debut game" (it's the developer's only Steam game; nothing else found on itch). With a ~3–7s intro the blur clears early, so re-pick `clipStart` from the reviewer's notes once it's recorded.

- **short-reviewer (Nov 25), on the draft:** **Reviewer: drop the dev intro** (no facts; "one of the first people to play it" goes stale) and run `clipStart: 0` (clip can't start later than 6.08). If it stays: `clipStart = 12.2 − (dev.end − .7)`. Store hook: a breather after an intense session, a fresh random map each run. Still no reviews on Nov 25.

- **Clip.** TODO once the intro is recorded.
- **Ledger.** In `data/ledger.csv`; not featured before.
