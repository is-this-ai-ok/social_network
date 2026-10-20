# CONCRETE BURIAL

Steam 4810070 · $3.99 full price · This Fiver Just Dropped · released Sep 17, 2026 · by Games From The Abyss (Brazil), published by DreadXP

## Script

About 90 words. The recording was read as written.

[HOOK — on the pouch and the fiver]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — trailer, announcement cut from 0:25: blood spraying from shots, the glowing red gun, splattered walls. The "All Reviews: Very Positive (163)" row pops in on "Very Positive", and the "Length: 1–2 hours" row on "All in two hours"]
"It's called Concrete Burial. Very Positive on Steam. Your gun fires your own blood, so every shot costs you health. And something is always watching: lock eyes, and it drags you into its nightmare. One player got scared, sweated, raged, and had an existential crisis at the ending. All in two hours. There's no save, so play it in one sitting."

[ACTION — on-screen text overlays each step]
"So go to Steam. Search 'Concrete Burial.' Wishlist it, cart it, and for $3.99 buy it."

## Where the lines come from

`data/reviews/4810070.json`, fetched 2026-09-23: 106 reviews, 87 positive (82%), Very Positive. Some quotes are my translations.

- **Very Positive, 163.** Steam-purchase reviews from the appreviews API, checked 2026-10-07: 134 positive of 163. The total including key activations is 168. The deck shows "(163)", and the script leaves the count out. Re-check right before recording and update `rating.count` in `game.js`.
- **Blood gun.** Store page: "a weapon that uses your own blood as ammunition." Players: *"the gun is hooked up to her arm and uses her HP as ammo… it forces you to be careful about how you should progress"*; *"The mechanics are all about managing your life. Shooting and meleeing both consume health"*; *"the run n gun while collecting blood was hella fun"*; *"Gun feels GREAT to shoot. Real meaty."* A Spanish review says the same blood is your health, your ammo, and what moves the puzzles.
- **Lock eyes.** The Protector Entity, or Watcher. *"She's always watching you. If you get too close, she traps you in a nightmarish dimension, and you have to escape by shooting the masks and finding the exit."* A Russian reviewer: if you look at it, *"it drags you into its lair and you have to quickly break 2 masks or die"* (my translation). The store page says "Avoid the ancient entity that is always watching." Players: *"the Watcher that scared the soul out of me the first time I encountered them"*; *"the protective entity scared me so much i started sweating."*
- **Scared, sweated, raged, existential crisis.** Russian, 2.1h: *"За два часа прохождения я успел обосраться от страха, попотеть, побомбить и словить экзистенциальный кризис с концовки"* ("In two hours of playing I managed to be scared shitless, sweat, rage, and catch an existential crisis from the ending"). I cleaned up "scared shitless" to "scared."
- **1–2 hours, one sitting, no saves.** Store page: "designed to be completed in a single sitting of 1-2 hours." The median reviewer had played 1.2h when they reviewed. There's no save: *"If you exit the game, you lose all progress."* I put that in the script because a viewer with $5 needs to know it before buying.

Other lines you could swap in:
- *"Es el juego en el que más tensión vas a sentir en todo el año"* ("the most tension you'll feel all year"), Spanish.
- *"This game will do you super dirty, and catch you with every cheap trick in the book. The real question here is 'Can you beat it anyways?'"*
- *"It was good enough for me to gift 5 copies of it to friends."*
- *"If you end up buying it, just know you absolutely can escape the protector entity after you lock eyes - it is not a failure state. Don't give up like I did the first few times."*
- It unlocks a speedrun mode after you finish.

## Notes

- **The main criticism. You decide whether to address it.** Most of the negative reviews (19 of 106) are the same complaint: trial and error, instant-death pits, too few checkpoints, and no save. One says *"THIS IS A PLATFORMER! Don't be fooled by the fps tag."* The final combat room (the crown) gets singled out. Several players who recommend it say the same things but still call it worth it for the price. The "no save" line is the only part of this that's in the script.
- **Other criticism I left out:** the meta ending splits people, the shooting is slow, controls can't be rebound, and there's no borderless fullscreen.
- **Trailer.** `trailer.mp4` is the **Announcement Trailer** (61s), not the first-listed "Out Now" trailer (37s). The Out Now trailer has only about 12s of gameplay, and the clip needs about 20s. `clipStart` is 25.5s: blood spray at ~26s, combat at 31–35s, splattered walls and the glowing gun at 40–43s, corridors to ~46s. The trailer goes red at ~53s, then key art and a "September 17th 2026 / Wishlist now" card, so the clip ends before those. To get the Out Now trailer back, run `fetch_assets.py 4810070 --trailer 0 --force`.
- **Voiceover.** The creator's `voiceover.wav` (2026-10-07) is 42.4s: 30.8s of speech, then 11.7s of silence. `prep_voice.py` trimmed it to 30.8s at the original speed, so the render runs about 31.3s. The creator asked not to speed it up when it's within ±2s of 30. `prep_voice` found no pauses, so the scene cuts and caption starts come from a 10ms loudness scan of `voiceover.m4a` (gaps more than 30 dB below peak). The word times come from `SDKROOT=…/MacOSX26.5.sdk swift src/transcribe.swift voiceover.m4a`.
- **Ledger.** 4810070 is in `data/ledger.csv` (sourced 2026-09-23) with no `featured_date`.
