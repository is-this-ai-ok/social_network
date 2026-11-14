# LetterZ: The Paths of Letters

Steam 5365100 · $2.99 full price · Games Under Five, 500 FINGER FILLET's format (dev intro, no info card or reaction)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, 11.18s recorded (devintro.m4a, trimmed to the speech), trailer heavily blurred and ducked; Exoblast's and Noreya's Steam headers show while the intro is about the studio]

> **E.** Hina founded Dreamirl in Toulouse, France in 2018, grew to about a dozen people, then went back to working solo. If Scrabble and Factorio had a kid, it would look like Hina's new game.

Draft E, the creator's, as recorded (transcribed; it wasn't in this file). Facts: founded 2018 in Toulouse and "a dozen ambitious and hard-working employees" ([press kit](https://www.dreamirl.com/presskit/)), then solo ([dreamirl.com](https://dreamirl.com/)). The Scrabble/Factorio line echoes a French Steam review. The blur clears at 12.23s; 17.0s of gameplay follow. Drafts C and D went unused.

[GAMEPLAY, ~18s, the trailer at full volume from the blur clearing (trailer 29.5s) to 47.5s, no narration: the end of the "Complete the lexicon" word list, then letter factories with conveyor belts of letters growing into a big network ("Play at your own pace"), then 2.5s of the trailer's LetterZ logo]

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

30s total.

## Facts for the intro

- **Who Hina is (coordinator, Nov 13; DuckDuckGo snippets).** Hina Rogliano, who goes by Inateno online, is Dreamirl's founder. The evidence:
  - X [@Inateno](https://x.com/Inateno): display name "Hina ~ making Emberfall" (Emberfall is a Dreamirl game, [itch](https://dreamirl.itch.io/emberfall)). Bio: "Androgyn dad of 2 making a lot of stuff. Video games, cars and 3D printing. FR/EN THEY/THEM". Has posted about Dreamirl since 2013.
  - LinkedIn ([inateno](https://fr.linkedin.com/in/inateno)): "Hina Rogliano · Teacher / game dev / singer / web dev / pilot / crafter … I'm an Indie game developer, musician and drift pilote … senior technical creative director".
  - GitHub ([Inateno](https://github.com/Inateno)): "Rogliano Hina".
  - [Game Developer](https://www.gamedeveloper.com/author/antoine-rogliano): the same person as "CEO and Creative Director at Dreamirl". Older pages use a different first name; current profiles use Hina, so use Hina.
  - Instagram ([@inateno](https://www.instagram.com/inateno/)): "I build cars with 3d printing and drift them hard - MX5/ Miata".
  - [dreamirl.com](https://dreamirl.com/): "a gaming and multimedia studio created in 2018 located in Toulouse. After years growing the team, and financial decisions, I've decided to go back to a smaller scope and now work solo." The game's Steam update posts are first person too ("I've made a new update").
- **Dreamirl on Steam** (search, Nov 13): Exoblast (2022, free, Mostly Positive, 316), Noreya: The Gold Project (2024, $9.99, Mostly Positive, 113), Locked in a room while: Visiting an old Castle (2024, $2.99).


- **Who.** Developer **Hina**, publisher **Dreamirl** (store page). Hina has no other Steam games and nothing about them personally turned up (`data/developers/5365100.json`, `data/shortlist.md`), so no pronouns beyond "they" and no claim that Hina is part of Dreamirl.
- **Dreamirl.** "A gaming and multimedia studio created in 2018 located in Toulouse"; its founder adds "After years growing the team, and financial decisions, I've decided to go back to a smaller scope and now work solo." ([dreamirl.com](https://dreamirl.com/), search snippet). Earlier described as "located in Toulouse (France) with a dozen ambitious and hard-working employees" ([presskit](https://www.dreamirl.com/presskit/), snippet). Games: Noreya: The Gold Project, Exoblast, Jurassic Snap, Locked in a room while: Visiting an old Castle ([itch.io](https://dreamirl.itch.io/), snippet).
- **Exoblast.** Developed and published by Dreamirl, Jan 31, 2022, free. "The first competitive shoot'em up in 1 VS 1" ([exoblast.dreamirl.com](https://exoblast.dreamirl.com/), snippet); "a mix of shoot'em up and arcade game, pimped with synthwave and pixelart" ([store](https://store.steampowered.com/app/725100/)). Mostly Positive (79% of 316).
- **LetterZ.** "An automation game where you extract, transport, and assemble letters to form words" ... "your resources aren't ore, oil, or electricity… but letters." (store page). Released Nov 6, 2026 (Japanese press says Nov 7 local time: [AppBank](https://www.appbank.net/2026/11/08/game/3158788.php)). $2.99 full price. Windows and Linux.
- **Reviews.** **Positive (90% of 11)** (store page, Nov 13 2026). Mostly French. One reviewer: "Si le scrabble et Factorio avaient un rejeton, il pourrait ressembler à LetterZ" (if Scrabble and Factorio had a kid, it might look like LetterZ). Others: "Satisfying and it gets even better once you get the hang of it"; "Addictive and not so easy". One negative: stuck after two minutes, unclear instructions.

## Notes

- **Intro trimmed (Nov 13).** `devintro.m4a` cut to the speech only (11.18s, from just before the first sound to just after the last word); the blur now clears at 12.23s (was 12.9s). Untrimmed copy: `devintro_untrimmed.m4a`.

- **Trailer restarts after the intro (the creator's pick).** `trailer.mp4` = `trailer_full.mp4` 19.0–31.2s under the blur, then a hard cut to `trailer_full.mp4` 0:00 exactly as the blur lifts (12.9s). The unblurred gameplay is the trailer's first 16.3s: "AN IDLE FACTORY GAME WITH LETTERS AND WORDS", "UNLOCK NEW LETTERS", "IMPROVE YOUR PRODUCTION", into "MAKE IT FASTER". It no longer ends on the logo. `trailer_full.mp4` is the normalized trailer, `trailer_orig.mp4` the raw download.

- **Clip.** `clipStart` 19, so the clip ends at 47.5s, 2.5s into the logo (45–50s; no dates on it). The trailer's captions ("COMPLETE THE LEXICON", "PLAY AT YOUR OWN PACE") and the LetterZ logo are full width, so the 4:5 crop cuts them at the sides (the logo reads "etterZ"). The first ~1.5s unblurred is the end of the word list menu, the rest is factory gameplay. Moves with the intro's recorded length.
- **Audio.** Trailer -17.6 LUFS over the clip: `trailer.mp4` is `trailer_orig.mp4` normalized to -14 LUFS (the clip now -14.9), no gain.
- **Content.** No content descriptors on Steam. **AI disclosure** on the store page: "AI is used as a code-assistant to develop and debug the game, but also for translations and some graphical assets or icons." Worth knowing for a channel called Is This AI OK.
- **Thin facts.** Nothing about Hina; the Dreamirl facts are search snippets (dreamirl.com isn't on the allowlist).
- **Length.** Reviewers logged 0.6 to 17.9 hours, most 1 to 6.
- **Ledger.** In `data/ledger.csv` (Nov 13). Not featured before.
- **Recording.** `devintro.wav` in this folder.
