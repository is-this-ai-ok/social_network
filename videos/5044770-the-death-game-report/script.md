# The Death Game Report

Steam 5044770 · $3.99 full price · This Fiver Just Dropped · released Sep 1, 2026 · by shu3

## Script

[HOOK — on the terminal / glitch footage]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — trailer: typing record names, the roster, the CONFIRMED stamp]
"It's called The Death Game Report. One reviewer bought it on a whim, expecting nothing. Their words: 'Boy, was I wrong.' Players say they lost track of time and played straight through to the end. When the clues finally clicked, one got chills down their spine. Another teared up reading the students' last words. And when it's over, it feels like finishing a mystery novel in one sitting. Heads up, though: it's Japanese-only for now."

[ACTION — on-screen text overlays each step]
"So go to Steam. Search 'The Death Game Report.' Wishlist it, and ask the devs for an English version."

## Where the lines come from

`data/reviews/5044770.json`, fetched 2026-09-24. The pitch is about what players felt, not the premise or the review score. Most reviews are in Japanese. The quotes below are my translations.

- **"Boy, was I wrong."** English review, 4.5h: *"I bought it on a whim without expecting too much. Boy, was I wrong."*
- **Lost track of time, played to the end.** This is the most common reaction (夢中): *"時間を忘れて夢中になってプレイできました"* ("I lost track of time, totally absorbed"). The most-upvoted review (38 votes): *"プレイ開始から夢中になってクリアまで遊び"* ("hooked from the start, played straight through to the end").
- **Chills when the clues click.** *"真相に気付いた時は、背筋がゾクゾクしました"* ("when I realized the truth, I got chills down my spine"). The same reviewer said the dots connecting *"ドパります"* (gives them a dopamine rush). Several others describe the moment the dots connect (点と点がつながる) as the best part.
- **Teared up.** *"読むたびにそのドラマや心情を想像してしまい、ウルっとしながらプレイしました"* ("every time I read one I imagined their drama and feelings; I played with tears in my eyes"). An English reviewer: *"You genuinely empathize with these high school kids."*
- **Mystery novel in one sitting.** From the most-upvoted review: *"一冊のミステリ文庫を一気読みし終えたあとのような満足感"* ("the satisfaction of finishing a mystery paperback in one sitting").
- Other experience lines, if you want to swap one in: one player, after finishing, went back through the records and found foreshadowing everywhere (*"悔しい！"*, "so frustrating I missed it!"). Another was so focused they didn't notice the hint button until after they'd beaten the game. Another called it "a dense three hours" (濃密な3時間).

## Notes

- **Voiceover.** The creator's recording, `the_death_game_report.wav` (2026-10-06), replaced the scratch TTS. It went in as `voiceover_raw.m4a` (ALAC, lossless) via `prep_voice.py --threshold -36 --pause-threshold -34`, because the default -45 counted the first 1.2s of room noise as speech. It has no embedded transcript, so the word times came from `SDKROOT=…/MacOSX26.5.sdk swift src/transcribe.swift voiceover.m4a`. The scene cuts and caption starts are set from the loudness gaps, not the transcript's word starts, which run early across pauses.
- **Deck changes for this video only** (`index.html`, not the template). On the store page, a "Languages: Japanese" box with a **Discussions** button replaces the buy box. Step 4 (on "ask") presses Discussions, and the new-discussion form opens and types "English version please?". Step 5 (on "English version") presses **Post Discussion** and shows "✓ Posted". It uses the same click and key sounds as the template.

- **Japanese-only.** Steam's `supported_languages` is just "Japanese" (checked 2026-09-29), even though the store text is in English. A US viewer who buys this can't read it. The English reviews are all positive (26 of 26), but those players got through with a dictionary or Google Lens. That's why the script has a heads-up. **You decide whether this game fits Format 1 while it's Japanese-only.** A Chinese reviewer says a Chinese version is coming "next month at the earliest." I haven't seen anything about an English version.
- Criticism I left out, since the pitch is the high points: experienced players find it easy and too short; the story borrows heavily from Battle Royale; the pixel font is small (there's a large-text option); two negative reviews suspect some AI-written prose.
- **Ending.** There's no "cart it / buy it", because English players can't play it yet. The ending is wishlist, then ask the devs for an English version. The deck's outro (search → wishlist → cart → payment) will need a different last step for this video.
- Ledger: 5044770 is in `data/ledger.csv` (sourced 2026-09-24) with no `featured_date`, so it hasn't been featured yet.
