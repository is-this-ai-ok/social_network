# SCRAPBOX

Steam 4548830 · $2.00 full price · Games Under Five, with a developer intro (500 FINGER FILLET's format: dev intro → trailer → outro, 30s)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, ~10s, to record as `devintro.wav`] **Hand Simulator**'s Steam trailer plays sharp over the band during the intro (`prev_clip.mp4`: "Trailer Hand Simulator", from 0s (gameplay from the first frame), 12s, audio loudness-normalized then at 15% so it sits under the voice; source `prev_657200.mp4`). Wire up after recording: `GAME.v2.insert = { src: "prev_clip.mp4", at: .7, until: dev.end }`.

> Aleksei Kolotilov and Kostyak of HFM Games made Hand Simulator, which has almost ten thousand Steam reviews. This is their new two dollar sandbox.

Agent's draft, 24 words (~8.9s at 2.7 words/s). The creator's own words replace it; no dashes.

[GAMEPLAY] the game's trailer, unblurred, to 30s

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

## About the developer

- Aleksei Kolotilov ([YouTube](https://www.youtube.com/user/alekseikolotilov/about), Russia) and "Kostyak" ([HFM Kostyak](https://www.youtube.com/user/DeliriumBone/about)) are the studio's contacts in its 2019 devblogs ([studio tour](https://www.youtube.com/watch?v=IoVEH0u060c)).
- HFM Games YouTube lists Russia ([about](https://www.youtube.com/@HFMgames/about)); its GitHub org lists the UAE.
- Hand Simulator (2017): Very Positive, 9,856 reviews. SCRAPBOX is $2.00.

More in `data/shortlist.md` ("Ready for video (Nov 25, 2026)").

## Notes

- **short-reviewer (Nov 25), on the draft:** `clipStart: 13.0`, `outro 29.1`: the blur clears on the crane welding a rocket onto the kart (dev.end 10.4–11.7 all land on welding), ends on the FINISH banner at trailer 41.4. Insert `{ src: "prev_clip.mp4", at: .7, until: dev.end }` (≤ 12.7). Fact: "in Russia" dropped (GitHub org says UAE). The HFM YouTube channel has 517 subscribers, not 101K (shortlist corrected). Check solo play works: its lead genre is Massively Multiplayer.

- **Clip.** TODO once the intro is recorded.
- **Ledger.** In `data/ledger.csv`; not featured before.
