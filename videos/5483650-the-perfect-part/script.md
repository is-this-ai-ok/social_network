# The Perfect Part

Steam 5483650 · $4.99 full price · Games Under Five, 500 FINGER FILLET's format (dev intro, no info card or reaction)

## Script

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[DEV INTRO, 10.06s recorded (devintro.m4a, trimmed to the speech), trailer heavily blurred and ducked; The Perfect Robot's Steam header shows while the intro is about what the studio makes]

> UX Productions is a tiny studio in Eskilstuna, Sweden, run by Christian. Games and learning apps for Swedish schools since 2013. Now, a CNC mill game.

Draft E as recorded: the creator ended with "Now, a CNC mill game." rather than the draft's "This is Christian's new game." The captions follow the recording. The blur clears at 11.11s; 18.1s of gameplay follow. Drafts A to D went unused.

[GAMEPLAY, the trailer at full volume from the blur clearing to its end (23.6s): programming the console, the mill and lathe cutting, a brass piece on the lathe, a name tag engraved, the console shell lifted out with confetti, the chess set and the finished shell, then the THE PERFECT PART logo; no narration. The trailer runs out about 4.9s before the outro, see Notes]

[OUTRO, ~0.8s] Steam window with the search, header image and title; the pointer clicks the header image

30s total.

## Facts for the intro

- **More on the studio (coordinator, Nov 13; DuckDuckGo snippets).**
  - One person: the company register lists 1 employee, registered Nov 2013 ([allabolag](https://www.allabolag.se/foretag/ux-productions-ab/eskilstuna/internet-konsulter-operat%C3%B6rer/2K3X98LI5YFHL)). Christian signs the Steam posts: "The Perfect Robot is made by a very small studio. If you're enjoying it, a Steam review makes a huge difference... Christian / UX Productions" ([Steam community](https://steamcommunity.com/app/4367790/)).
  - Own words: "A small studio in Eskilstuna. UX Productions has made games and learning apps in Sweden's Mälardalen region since 2013. Today we make the Perfect games: three games that each do one thing as well as we can make it, with no ads and no subscriptions. We also make tools for Unity developers and learning apps for Swedish schools." ([uxproductions.se](https://uxproductions.se/))
  - Games: The Perfect Robot (Steam, Oct 29, 2026; programming puzzle, four move cards at a time, 57 hand-made levels in six worlds incl. a Halloween world, online play), The Perfect Murder (social deduction, iPhone), The Perfect Race (time-attack laps, iPhone), Tiny Treads (iPhone) ([App Store](https://apps.apple.com/za/developer/ux-productions-ab/id1558423924), [news](https://uxproductions.se/news/the-perfect-robot-out-on-steam/)). Unity tool: SpriteForge, a 3D to 2D sprite baker.
  - Earlier: consulting in systems development, visualization and design ([LinkedIn](https://se.linkedin.com/company/ux-productions-ab)).
  - Left out on purpose: the CEO's age and home address and the company's revenue, which the registers list.


- **Who.** "UX Productions is a game studio in Eskilstuna, Sweden. We make The Perfect Robot, The Perfect Murder and The Perfect Race for Steam, phones and the browser." ([uxproductions.se](https://uxproductions.se/), search snippet). Per the shortlist's reading of the site: making games and learning apps **since 2013**, and the "Perfect" series are games that each do one thing as well as they can, "without ads and without subscriptions" ([uxproductions.se](https://uxproductions.se/), [Swedish site](https://uxproductions.se/sv/)). I couldn't re-check "since 2013", "one thing as well as they can" or the "no ads" wording myself (the site isn't on the allowlist and the search snippets don't show them); confirm before recording either draft (A uses "one thing as well as they can", B the other two). The company register lists a CEO; the drafts deliberately stick to the company.
- **Track record.** **The Perfect Robot** (Oct 29, 2026, $4.99): "Your robot does exactly what you tell it. That's the problem. Program it four cards at a time" ([store page](https://store.steampowered.com/app/4367790/)). 1 review so far, so no rating claimed.
- **The Perfect Part.** "Program a CNC mill and lathe with simple steps, press CYCLE START and watch it cut real G-code. Then the inspector measures your part against the drawing. A short, relaxing game about making things." "19 jobs across three projects: a handheld console shell, a full chess set and your own name tag"; you can play chess with the pieces you made ([store page](https://store.steampowered.com/app/5483650/)). Released Nov 6, 2026. $4.99 full price (25% discount, not used). The trailer's end card says "Out now on Steam, iOS and Android".
- **Reviews.** "1 user reviews" (Nov 13): "I got around 3 hours of gameplay from the current list of jobs... a straightforward, approachable way to see how some things get made."

## Notes

- **Intro trimmed (Nov 13).** `devintro.m4a` cut to the speech only (10.06s, from just before the first sound to just after the last word); the blur now clears at 11.11s (was 12.0s). Untrimmed copy: `devintro_untrimmed.m4a`.

- **Short trailer, fixed.** `trailer.mp4` is `trailer_orig.mp4`'s first 5.4s joined to the whole trailer (0.4s video and audio crossfade at 5.0s), 28.6s in all. The repeated opening plays under the blur; the unblurred gameplay is the original 6.3s to 23.5s, ending on the "Out now on Steam, iOS and Android" logo card.

- **Clip: trailer too short.** The store's only trailer is 23.6s and this format needs 28.5s (`outro - trailer`), so `clipStart` is 0 and the trailer ends at 24.3s in the video. The preview holds the last frame (the logo) for the remaining ~4.9s; the renderer refuses a clip past the trailer's end, so this needs a decision before rendering. Options (the clip length is fixed by the 30s total, so a shorter intro doesn't help): (1) join a few seconds of the opening machining shots in front of the trailer as the blurred part (the join falls under the blur and ducked audio, like In Full Bloom's join); (2) hold the end logo as a still for ~5s; (3) accept a shorter video (about 25s). The first ~10s plays blurred, so the unblurred gameplay starts at the programming console (~10.5s).
- **Cropped text.** The logo card is wider than the 4:5 crop: "THE PERFECT PART" reads, but the "P" and the subtitle "Measure twice, cut once" / "Out now on Steam, iOS and Android" are clipped at the sides.
- **Audio.** -14.2 LUFS, no gain.
- **Content.** No Steam content descriptors.
- **Platforms.** Windows only on Steam (also iOS per the store/trailer).
- **Ledger.** In `data/ledger.csv` (sourced Nov 13). Not featured before.
- **Recording.** `devintro.wav` in this folder.

- **Studio claims confirmed (coordinator).** The studio's Swedish homepage snippet (DuckDuckGo, Nov 13): "UX Productions har gjort spel och lärappar sedan 2013 ... Perfect-spelen: tre spel som var och ett gör en sak så bra vi kan få till den, utan reklam och utan prenumerationer" ("has made games and learning apps since 2013 ... the Perfect games: three games that each do one thing as well as we can, without ads and without subscriptions"). [uxproductions.se/sv](https://uxproductions.se/sv/)
