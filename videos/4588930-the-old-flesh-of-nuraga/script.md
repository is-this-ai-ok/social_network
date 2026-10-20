# The Old Flesh of Nuraga

Steam 4588930 · $3.99 full price · released Aug 27, 2026 · Studio Ortica (Loan Shark, Birdswatching) · This Fiver Just Dropped

## Script (draft, the creator rewords freely; ~30s at a normal pace)

[HOOK, intro: pouch, fiver drops, "THIS FIVER JUST DROPPED"]
"You've got $5 a month for games. And this fiver just dropped."

[GAME, trailer]
"The Old Flesh of Nuraga. You're stranded in the desert with your Grandpa.
Ring a bell to find what's buried in the sand, then clean it off.
Some of it is food. Some of it is cursed. And Grandpa keeps telling you to dig deeper.
It's about two hours with multiple endings, and it's more story than game. Go in blind."

[ACTION, outro]
"So go to Steam. Search 'Old Flesh of Nuraga.' Wishlist it, cart it, and for $3.99 buy it."

## Cue words

- `fiver` → ~.33s before "fiver"
- `trailer` → pause after "just dropped" · `outro` → pause before "Go to Steam"
- `rating` → with the title (no line for it in the VO) · `playtime` → "about two hours"

## Why each claim holds (store page + data/reviews/4588930.json)

- Stranded with Grandpa, bull dead, sheltering in ruins: store page.
- Bell + clean the find: store page ("Use a divinatory bell to reveal hidden objects beneath the sand... clean it of dirt, but be careful not to damage it"); trailer shows both.
- Food vs cursed relics, Grandpa pushes you deeper: store page ("Some are mundane, like a potato; others are cursed relics... He pushes you to dig deeper and deeper").
- About two hours: store page says 1 to 2 hours; reviewer median playtime 2.2h (137 reviews).
- Multiple endings: store page; "branching paths for multiple endings" (top English review).
- Go in blind: "Best experienced blind. Great visual style/atmosphere, well-written and witty dialogue" (top English review, 21 votes).

## Honest caveat (kept in the VO on purpose)

- "More story than game": the top negative review (6 votes) says "its barely a game, its more of a interactive 3d" story. Fair warning for the $5 budget viewer.

## Not in the VO (the creator's call)

- Steam purchases only: Very Positive, 144 of 151 (95%). Reviews come in many languages (German, Italian, Spanish...), only ~1% Chinese.
- A German reviewer warns of heavy themes (care for a loved one to the point of self-destruction); the game itself warns players before starting.
- Studio Ortica's earlier games (Loan Shark, Birdswatching) came up in reviews as a reason expectations were high.

## Notes

- **Voiceover.** Recorded as `voiceover.wav` (no Voice Memos transcript). Trimmed speech is 28.18s at the natural pace (not stretched). Room noise needed `--threshold -35 --pause-threshold -30`, and the pause after "just dropped" (3.29 to 3.89) only shows at -25 dB. Word times from whisper-cli (small.en) on slices, checked against the loudness envelope: the full-file pass put "cart" ~0.5s early. Said "so go in blind" (added "so"); captions follow what was said.
- Trailer: "OUT NOW" trailer, 76s. 0 to ~12s is desert/sky establishing shots (dead bull at ~6s); ~12s on is gameplay: the bell, digging, the red "Remove the debris / Clean the artifact" screens, Grandpa by the pot, then darker ruin corridors from ~32s. `clipStart` 12.
