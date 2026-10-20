# Tinker Shot

Steam 3351280 · $4.99 full price · Scratch That Itch for a Fiver

Itch: Angry Birds + Slay the Spire (two big games; the dialog shows one composite logo, `itch_logo.png`).

## Script (draft, for the creator to record)

[HOOK — on gameplay footage]
"You've got $5 a month for games. Scratch that Angry Birds Slay the Spire itch for a fiver."

[GAME — cut to fast gameplay: what feels like the big games, and what doesn't]
"Tinker Shot. You pull back and fling every shot along an arc, just like Angry Birds, and use the level's physics to reach the enemies. But every shot is built from cards. Stack modifiers, like shots that stick to walls, and the right combo clears the whole screen. Between fights you climb a Slay the Spire map of battles, shops, camps and bosses. It's rough around the edges, and enemies soak up a lot of damage. But that itch? Scratched."

[ACTION — on-screen text overlays each step]
"Go to Steam. Search 'Tinker Shot.' Wishlist it, cart it, and for $4.99 buy it."

## Notes

- Two reviewers independently called it "Angry Birds meets Slay the Spire"; 6/53 reviews name Angry Birds, 4 name Slay the Spire, others say Crush the Castle, Peglin, Noita (spell building), Worms.
- Matches, from reviews + trailer: aimed arc shots with physics (Angry Birds); deckbuilding roguelike with a map of battles, shop, camp (Rest / Smith), events and bosses (Slay the Spire); "deck built right, one shot clears the screen" (zh review); "Sticks shots to surfaces" card (trailer).
- Doesn't match: no towers to topple; reviewers say enemy health is too high and it lacks polish ("feels like a Flash-era game").
- Reviewer playtime median 3.2h (roguelike, so no fixed length); left out of the deck.
- **Voiceover.** Recorded as `voiceover.wav` (no Voice Memos transcript). Room noise sits around -35 to -40 dB, so `prep_voice.py` ran with `--threshold -35 --pause-threshold -30`. Trimmed speech was 37.26s; the creator capped the speed-up at 5%, so `--length 35.49` (x1.0499) and the render runs ~36s, longer than the usual 30s. Word times from whisper-cli (small.en) on slices between the pauses. Said "Scratch that Angry Birds Slay the Spire itch" (no "meets"); captions follow the script.
- **Clip.** clipStart 8 (runs to 32.5): shots under the Angry Birds lines, card tooltips/building (13-19s) under "built from cards / stack modifiers", shots under "the right combo". The map (29s) and shop (30-33s) land a few seconds after they're mentioned; clipStart 10 would line those up but puts cards under the Angry Birds lines.
