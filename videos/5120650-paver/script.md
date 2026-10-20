# Paver: Tidy Up Together

Steam 5120650 · $4.99 full price · This Fiver Just Dropped · released Sep 18, 2026 · by Games Together

## Script

[HOOK — on the scattered-plaza flyover]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — trailer: tiles snapping into the pattern, the co-op players, the finished plaza; Steam's "All Reviews: Very Positive (396)" row pops in under the title on "Very Positive"]
"It's called Paver: Tidy Up Together. Very Positive on Steam, with 396 reviews. Four thousand paving stones, and you put every one back. Sounds like a chore. But a real-life tiler plays it to unwind after work. Players say they fall into a flow, and then, poof, it's done. One only stopped to eat and go to the bathroom. Bring a friend, though, and it gets heated: one couple spent two hours arguing over which way a tile looks prettier. And when that last stone drops in, one player got goosebumps just looking at what they'd built."

[ACTION — on-screen text overlays each step]
"So go to Steam. Search 'Paver: Tidy Up Together.' Wishlist it, cart it, and for $4.99 buy it."

## Where the lines come from

- **Very Positive, 396 reviews.** The store page's "All Reviews" row, checked 2026-10-07. That count is Steam purchases only; the API total with key activations is 437. It's growing fast: `data/reviews/5120650.json` had 263 on 2026-10-06. Re-check it right before recording and update the line and `rating.count` in `game.js` to match.

`data/reviews/5120650.json` (263 reviews, 234 positive, Very Positive). The pitch is about what players felt, not the premise or the score. Many reviews aren't in English; those quotes are my translations.

- **Four thousand paving stones.** The store page says 4,064 pavers on one castle plaza.
- **A real-life tiler unwinds with it.** English review, 2.8h: *"I work as a tiler myself, and I really love hopping into this game to unwind after my shift."* A Russian reviewer says much the same: *"you come home after a 12-hour shift on a construction site and start laying tile again, cool!"*
- **Flow, then "poof, you're done."** English, 7.9h: *"the brain goes brr hard. You get into a flow and just keep going and then suddenly, poof, you're done! 100%ed in about six hours."*
- **Only stopped to eat and go to the bathroom.** Portuguese, 6.3h: *"só parei de jogar pra comer e ir no banheiro, não queria parar"* ("I only stopped playing to eat and go to the bathroom, I didn't want to stop").
- **The couple arguing over a tile.** Russian, 3.0h: *"мы с девушкой уже второй час на полном серьезе спорим, в какую сторону красивее развернуть плитку"* ("my girlfriend and I have been seriously arguing for two hours now about which way the tile looks prettier"). The same review says it's the opposite of Overcooked: you sit side by side, breathe out, and take your time, and every piece that clicks into place is *"a little shot of pure dopamine."*
- **Goosebumps at the finished result.** English, 3.0h: *"When you spend so many hours putting a puzzle together and look at the finished result, you immediately get goosebumps."* Others: *"I find myself stopping and just looking around at the finished areas."*

Other lines you could swap in:
- **Co-op.** *"Came here to relax and chill, ended up screaming at my teammate over misplaced virtual tiles. If you want to test your friendship and your OCD at the same time, this is it."* This one reads a bit like marketing copy, so I used the couple instead. A Chinese reviewer: *"while playing online I suddenly realized the tile patterns connect, so you can really feel everyone finished one thing together."* A Taiwanese reviewer: playing with strangers is even more fun.
- **Calm.** *"pure meditation"*, *"I turned my brain off and completed all of the achievements"*, and from a Russian review, *"by the time you finish laying it all, you'll forget all your worldly problems."*
- **Funny.** A Korean reviewer: *"I repent for cursing at badly laid sidewalk blocks. Sidewalk pavers, earn lots of money."* Another: *"The game was so fun I found the tutorial after the ending."* A 3am player says a stranger silently joined their open room and jumped in their face.
- **Easy to read.** Several players like that you match by shape and color, so there's no memorizing which shelf an item belongs on.

## Notes

- **Name to search.** The script says the full "Paver: Tidy Up Together" (23 characters typed in the outro). "Paver" alone is shorter to say and type, but I haven't checked that it's the top Steam suggestion.
- **Criticism I left out**, since the pitch is the high points:
  - It's short: one map, about 3 hours with skills and 5–7 without. "Only one map" is the most common complaint.
  - Bugs at launch: tiles that won't place, and last pieces that go missing. Several reviewers say an update fixed the missing pieces.
  - Several players got motion sickness, including one group of three friends.
  - The mouse goes out of sync in windowed mode.
  - The online room is public by default.
  - It's the third game in the developer's "Tidy Up Together" series. One reviewer says the earlier VHS game used AI art and praises this one for having none. One negative review calls it an AI game without giving details.
- **Clip.** `clipStart` is 8.5s, just after the PAVER logo card (which runs to ~8s), so the clip covers the tiles snapping in and the co-op footage at ~22–30s. The trailer's own red caption banners (14–50s) show at the top of the clip. The finished plaza is at ~52–56s, if you'd rather end on it.
- **Ledger.** 5120650 is in `data/ledger.csv` with no `featured_date`, so it hasn't been featured yet.
