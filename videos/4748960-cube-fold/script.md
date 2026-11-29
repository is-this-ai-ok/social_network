# Cube Fold

Steam 4748960 · $2.99 full price · Games Under Five, with a developer intro (500 FINGER FILLET's format: dev intro → trailer → outro, 30s)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, short, to record as `devintro.wav`] First game: the intro plays over this game's own trailer, blurred.

> Cube Fold is the debut game from Giorgi Gogeishvili.

Agent's draft, 9 words (~3.3s at 2.7 words/s). The creator's own words replace it; no dashes.

[GAMEPLAY] the game's trailer, unblurred, to 30s

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

## About the developer

- Developer and publisher: Giorgi Gogeishvili (store page). Demo feedback thread from Aug 5 ([thread](https://steamcommunity.com/app/4748960/discussions/0/589560061703079035/)).
- Thin: country (Georgia) and solo are guesses, so the intro leaves them out.

More in `data/shortlist.md` ("Ready for video (Nov 25, 2026)").

## Notes

- **Short intro (Nov 25, creator's call):** just "debut game" (it's the developer's only Steam game; nothing else found on itch). With a ~3–7s intro the blur clears early, so re-pick `clipStart` from the reviewer's notes once it's recorded.

- **short-reviewer (Nov 25), on the draft:** **Reviewer: drop the dev intro** (no hook; solo and Georgia are guesses) and run `clipStart: 10.8` so Level 10 lands at 0.7s. If the intro stays: `clipStart = 10.8 − (dev.end − .7)`. Store hook: the cube unfolds into new shapes as it moves. The one negative review: levels 31 and 44 nearly identical, bugs in 46–49.

- **Clip.** TODO once the intro is recorded.
- **Ledger.** In `data/ledger.csv`; not featured before.
