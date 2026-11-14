# Cowboy!Duel!

Steam 4876560 · $2.39 full price · Games Under Five, 500 FINGER FILLET's format (dev intro, no info card or reaction)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, 7.12s recorded (devintro.m4a, trimmed to the speech), trailer heavily blurred and ducked; no cards, this is the developer's first game]

> **C.** Developer ZeyranIndividual is brand new on Steam. Don't know much about them, but their new game reminded me of this scene from Back to the Future.

Draft C, the creator's, as recorded (transcribed; it wasn't in this file).

[FILM CLIP, 8.7–13.4s, sharp, over the trailer band, its own audio] The Wild Gunman arcade scene from **Back to the Future Part II** (1989): YouTube "Back to the Future - It Is Wild Gunman" (Top Clips, https://www.youtube.com/watch?v=EH5v7a9iw80), 0:14–0:21 (all of `bttf_raw.mp4`), sped up 1.5x to 4.7s. `bttf.mp4` (normalized to -16 LUFS).

[GAMEPLAY, 15.8s, the trailer at full volume from the end of the film clip (trailer 30.4s) to 46.3s, no narration: a first-person duel on the red-sky street ("Pull the trigger", shots, coins in the air), then the manual reload (cylinder open, "Unload shooted bullet", "Again"), ending on the comic "POP!OUT" burst as the spent shell flies, just before a white flash]

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

30s total.

## Facts for the intro

- **Who.** ZeyranIndividual, self-published (Steam). Nothing personal turned up: no website, no social links on the store page, only a support email. "Individual" in the name suggests a solo developer, but no source says so, so the drafts phrase it as a guess (A) or leave it out (B). No pronouns known: singular "they/their".
- **Track record.** None: Cowboy!Duel! is the only game under the name on Steam ([Steam search, developer "ZeyranIndividual"](https://store.steampowered.com/search/?developer=ZeyranIndividual)). A soundtrack DLC is listed, free, coming "December 2026" ([Cowboy!Duel! Soundtrack](https://store.steampowered.com/app/5490910/CowboyDuel_Soundtrack/)).
- **Cowboy!Duel!** "A fast-paced Western cowboy duel game. Load your revolver, steady your breathing, and fire in the split second between life and death"; "Open your cylinder and load each bullet carefully, following the rhythm of its rotation"; three modes (3-Heart Duel, Coin Collection, 5-Heart Showdown); online PvP against friends ([store page](https://store.steampowered.com/app/4876560/CowboyDuel/)). Released Nov 12, 2026. $2.39 full price.
- **Reviews.** 1 user review on the All Reviews row (Nov 13). Three positive reviews visible ([community sample](../../data/reviews/community/4876560.json)): "gameplay is fairly limited for a new game but still is enjoyable and unique... love the art and music too" (1.0 hrs), and two in Chinese: "Not bad, first time playing this style of game, very novel!" (0.3 hrs) and "The art style is good, it captures a cowboy duel" (3.0 hrs).

## Notes

- **Intro trimmed (Nov 13).** `devintro.m4a` cut to the speech only (7.12s, from just before the first sound to just after the last word); the blur now clears at 8.17s (was 8.7s). Untrimmed copy: `devintro_untrimmed.m4a`.

- **Film clip rights.** The Back to the Future Part II scene is Universal's footage. Short, with commentary, but YouTube Content ID / TikTok may still claim, mute or block it. The creator's call.
- **Which film.** The Wild Gunman scene is from Part II (1989); the intro says "Back to the Future".

- **Clip.** `trailer.mp4` is the store's second trailer ("game trailer2", `fetch_assets.py 4876560 --trailer 1`); the first is mostly black text cards between short shots, with no logo card. Neither has a clean title card. `clipStart` 17.8, so the clip ends at 46.3s on the "POP!OUT" burst, before a white flash and a letterboxed "YOU WON THE DUEL" screen whose text settles at the far left, outside the 4:5 crop. The unblurred stretch (from 28.3s) is real gameplay, but the last ~11s of it is the reload animation; if the creator wants more shooting, `clipStart` 6.9 ends at 35.4s mid duel instead (less clean an ending). Tutorial text and Chinese subtitles are centred and fit the crop. Moves with the intro's recorded length.
- **Audio.** The trailer came in quiet (-21.6 LUFS over the clip). `trailer.mp4` is `trailer_orig.mp4` normalized (loudnorm -14), now -15.4 over the clip, level with the other videos.
- **Reviews mostly Chinese.** 2 of the 3 sampled reviews are Chinese, which the channel's sourcing rule usually skips; the creator picked it anyway.
- **AI disclosure.** The store page says AI was used for "Some sfx or musics; Some Skins" (the soundtrack DLC may include some of it).
- **Content.** No content descriptors. Western gun violence; the first trailer shows blood splatter and a "Bloodbath" mode, the chosen clip doesn't. An in-game "Lottery" (single pull / 9 pulls) unlocks skins, apparently with in-game coins; no real-money purchases are listed on the store. Windows only (no Mac or Linux). Online PvP with very few players so far may mean few opponents (not checked).
- **Thin facts.** Only Steam facts are verifiable; the intro can't say anything about the person.
- **Length.** Short sessions; sampled reviewers had 0.3, 1.0 and 3.0 hours on record.
- **Ledger.** In `data/ledger.csv` (from `get_details.py`, Nov 13). Not featured before.
- **Recording.** `devintro.wav` in this folder.
