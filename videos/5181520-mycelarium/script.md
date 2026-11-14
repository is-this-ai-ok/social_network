# Mycelarium

Steam 5181520 · $4.99 full price · This Fiver Just Dropped · released Nov 3, 2026 · by PLAN KAPKAN

## Script (v2 layout, `index_v2.html`)

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[GAMEPLAY, 15s, trailer at full volume]

[INFO, 2s] Very Positive (461) · 2–5 hours · $4.99

[REACTION, ~5s at a normal pace (14 words)] the creator's words, grammar corrected 2026-11-06:
"Mushrooms are cool, and I want them to thrive and take over my screen."

[OUTRO, ~0.8s] Steam window, Add to Cart click

## Old script (v1 layout, kept for reference)

[HOOK]
"You've got $5 a month for games. And this fiver just dropped."

[GAME, trailer: title, mycelium spreading underground, the mushroom forest on top]
"It's called Mycelarium. You're a mushroom. Fling threads of mycelium through the dirt, find water and food, and grow a fungal empire underground. Hedgehogs will try to eat your mushrooms. There's no fail state, and the music is great. It's short, two to five hours. But for one cozy afternoon, it hits."

[ACTION]
"So go to Steam. Search 'Mycelarium.' Wishlist it, cart it, and for $4.99 buy it."

## Where the lines come from

Store page + 32 Steam community reviews scraped 2026-11-06 (26 recommended, 6 not). The appreviews API was blocking us that day, so there's no `data/reviews/5181520.json` yet.

- **Fling threads.** Store page: *"Aim new growth with a slingshot-style control system."* Reviewer: *"Shooting out little snaking tendrils is oddly satisfying."*
- **Water and food, fungal empire.** Store page: *"Collect underground food pockets and connect to water reservoirs"*, *"a vast, self-sustaining fungal empire."*
- **Hedgehogs.** Store page: *"Hedgehogs wander across the surface."* Reviewer: *"a mushroom stealing hedgehog"*; a Russian review: never thought hedgehogs would make them this indignant.
- **No fail state.** Store page: *"Play at your own pace with no hard fail state."*
- **Music.** *"great sound design and visuals"*, *"Great soundtrack, simple yet interesting mechanics."*
- **Two to five hours.** Reviewer hours cluster 1.3 to 7.4. *"Took me a little over 2.5h to finish"*; *"there's genuinely nothing to do after about 2 hours"*; a Russian review got every achievement in ~2.5h.

## Notes

- **Criticism I left out:** late game lag with a big network (several reviews, positive and negative; one says patch 1.02 fixed it); surface mushrooms can be ignored entirely; one exploit breaks it (rush the infinite water reservoir).
- **Rating.** Store page All Reviews (Steam purchases): Very Positive, 461 reviews (2026-11-06).
- **Clip.** trailer.mp4 is 38s. 0 to 6s is the logo; 6 to ~28s is gameplay with caption cards ("MEDITATIVE INCREMENTAL GAME", "GROW A FUNGAL EMPIRE", "12 TYPES OF MUSHROOMS"); ~28s on is the PLAY THE DEMO end card. `clipStart` 6 gives ~22s before the end card.
- **Clip (v2).** `clipStart` 2: the trailer's logo over gameplay until ~5s, then gameplay with the trailer's own captions ("GROW A FUNGAL EMPIRE", "12 TYPES OF MUSHROOMS") to ~29s, then the PLAY THE DEMO card. 15s gameplay + 2s info + a 10s reaction ends at 29s: a reaction longer than ~10s runs into the end card. The 4:5 crop cuts the trailer's captions at the sides.
- **Voiceover.** `voiceover.wav` (the 14:44 retake, title said correctly); `voiceover.m4a` is 5.87s (prep_voice.py). Word times from whisper-cli (small.en).
- **Ledger.** In `data/ledger.csv` (sourced 2026-11-06), not featured.
