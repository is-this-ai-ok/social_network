# In Full Bloom

Steam 3810240 · $3.50 full price · This Fiver Just Dropped · released Nov 5, 2026 · by obleak games

## Script (v2 layout, `index_v2.html`)

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[GAMEPLAY, 15s, trailer at full volume]

[INFO, 2s] Positive (29) · 20–30 minutes · $3.50

[REACTION, ~18s at a normal pace (49 words)] the creator's words, grammar corrected 2026-11-06:
"I love this art style. The shading looks like pen drawing, and you get a disturbing feeling just by looking at it. A total eye pleaser for me. I hope there are more mechanics than dragging food into the baby's mouth. But I wouldn't mind just doing that, either."

[OUTRO, ~0.8s] Steam window, Add to Cart click

## Old script (v1 layout, kept for reference)

[HOOK]
"You've got $5 a month for games. And this fiver just dropped."

[GAME, trailer: the creature's mouth, the toy-strewn room, the town, the city]
"It's called In Full Bloom. It's a creepy Tamagotchi crossed with Katamari. You feed a baby creature anything you can grab. Bugs, houses, a whole bus. It grows, and it keeps eating, from your neighborhood out to entire continents. It looks like Tim Burton and Junji Ito made a game together. It's short, about thirty minutes. But you won't forget it."

[ACTION]
"So go to Steam. Search 'In Full Bloom.' Wishlist it, cart it, and for $3.50 buy it."

## Where the lines come from

Store page + 20 Steam community reviews scraped 2026-11-06 (19 recommended, 1 not).

- **Tamagotchi x Katamari.** Store page: *"a Tamagotchi inspired Katamari-like about a creature with never-ending hunger."* Reviewer: *"Feeding a creepy horror tamagotchi is right up my alley!"*
- **Anything you can grab, the bus.** Store page: *"Nothing is too big or too little to chew!"* Reviewer: *"When i was able to feed the bus, my inner desires were fulfilled."* Japanese review mentions bugs.
- **Neighborhood to continents.** Store page: *"From neighbourhoods to continents and beyond."*
- **Tim Burton and Junji Ito.** Store page: *"visuals inspired by the work of Tim Burton and Junji Ito."* A French review also calls out the Tim Burton side.
- **About thirty minutes.** Reviewer hours are mostly 0.4 to 0.7; a Japanese review: clear in about 20 minutes. The one negative: *"I can't recommand a 20min experience for money."*

## Notes

- **Content warning.** Store page: *"This short game contains depictions of eating and vomiting."* Bugs too. Worth a beat in the VO, or not; your call.
- **Other lines you could swap in:** *"I felt like a bird-parent feeding its young. Then I felt like a bird-parent feeding something that is definitely not its young."*; *"Beautifully horrible!"*; *"Also runs well on mac!"*
- **Price is $3.50**, so the voiceover says "three fifty."
- **Rating.** Store page All Reviews (Steam purchases): Positive, 29 reviews (2026-11-06).
- **Clip.** trailer.mp4 (trailer 1 of 2) is 60s and dark. 0 to 6s gameplay; ~6 to 8s "a short game by obleak"; ~12 to 18s black text cards ("To keep it happy, keep it fed."); 18 to ~38s gameplay (the creature in the room, the town, the city), dimmer from ~38s; ~48s the logo. `clipStart` 18. If you'd rather open on the mouth shot, 0 works but runs through the black cards. Trailer 2 is unchecked (`fetch_assets.py 3810240 --trailer 1 --force`).
- **Clip (v2).** trailer.mp4 is now Steam's 2nd trailer, the Release Announcement Trailer (60s; brighter than the launch trailer). `clipStart` 20: the sandbox, the "There is only one way." card ~28–30s, the town 31–46s, dark from ~46s. 15s gameplay + 2s info + a 10s reaction ends at 47s.
- **Voiceover.** Recorded as `voiceover.wav`; `voiceover.m4a` is 14.83s (prep_voice.py). Word times from whisper-cli (small.en). Captions follow what was said (the original wording, not the corrected draft). trailer.mp4 is now built from both Steam trailers (see game.js); the originals are trailer_announce.mp4 / trailer_launch.mp4.
- **Ledger.** In `data/ledger.csv` (sourced 2026-11-06), not featured.
