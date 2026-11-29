# PET HUMAN

Steam 5438370 · $1.99 full price · Games Under Five, with a developer intro (500 FINGER FILLET's format: dev intro → trailer → outro, 30s)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, short, to record as `devintro.wav`] First game: the intro plays over this game's own trailer, blurred.

> PET HUMAN is the debut game from Qapps. Heads up: much of its art, music and dialogue was made with AI.

Agent's draft, 21 words (~7.8s at 2.7 words/s). The creator's own words replace it; no dashes.

[GAMEPLAY] the game's trailer, unblurred, to 30s

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

## About the developer

- Only Steam game under Qapps; Arabic UI and dialogue (store page). Tags: Horror, Psychological Horror (SteamSpy). $1.99.
- Nothing public about the people (Iraq is only a guess from the support email). Heavy AI disclosure (sprites, art, music, dialogue).

More in `data/shortlist.md` ("Ready for video (Nov 25, 2026)").

## Notes

- **Short intro (Nov 25, creator's call):** just "debut game" (it's the developer's only Steam game; nothing else found on itch). With a ~3–7s intro the blur clears early, so re-pick `clipStart` from the reviewer's notes once it's recorded.

- **Revised (Nov 25, creator's call): keep the game and say it uses AI. The store's AI disclosure lists character sprites, illustrations, story art, 3D props, music, dialogue and localized text, "selected, edited, and integrated by the developer".**

- **short-reviewer (Nov 25), on the draft:** **Reviewer: drop the dev intro** (nothing known about Qapps, and it would blur the "YOUR LIVESTOCK HAVE HUMAN FACES" shot) and run `clipStart: 2.95`. If it stays: `clipStart: 6.55`, ending before the gore shot at 35. Use `fill: 135` so the trailer's text cards aren't cropped. Heavy AI disclosure (sprites, story art, props, music, dialogue): the creator's call whether to feature it. Fact: "English and Arabic text" (not "fully playable").

- **Clip.** TODO once the intro is recorded.
- **Ledger.** In `data/ledger.csv`; not featured before.
