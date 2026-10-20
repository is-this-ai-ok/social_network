# The Last Good Boy

Steam 3524950 · $4.99 full price · This Fiver Just Dropped · released Sep 4, 2026 · by vkaike2 (solo dev, first game, three years in development)

## Script

[HOOK — on the intro]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — trailer: fighting monsters on the conveyor, "Find your friends!", ending on the real dog Ramon; Steam's "All Reviews: Positive (11)" row pops in on "Positive", the LENGTH row on "thirty to forty hours"]
"It's called The Last Good Boy. Positive on Steam, and the developer says thirty to forty hours. You play Ramon, a little shih tzu searching for his missing friends. Chop, mine, fish and catch bugs, then gear up and fight monsters. And Ramon is based on the developer's real dog."

[ACTION — on-screen text overlays each step]
"So go to Steam. Search 'The Last Good Boy.' Wishlist it, cart it, and for $4.99 buy it."

About 88 words, roughly 30–32s at the pace of earlier videos. The value angle is the hours: thirty to forty hours for $4.99.

## Where the lines come from

- **Positive on Steam.** Steam's "All Reviews" row (Steam purchases only), checked 2026-10-15: 11 positive, 0 negative, "Positive". The cached `data/reviews/3524950.json` has 31 reviews (30 up, 1 down) because it also counts key activations: beta testers, curators, a review copy. Re-check right before recording and update `rating.count` in `game.js`. Steam only shows "Very Positive" from 50 reviews up, so "Positive" will hold for a while.
- **Thirty to forty hours.** The store page: *"Between 30 and 40 hours of gameplay."* That's the developer's claim, which is why the line says "the developer says." Reviewers back it up: the median reviewer playtime is 10.1h, but many are still mid-game; one reviewer who 100%ed it has 35h (*"definitely inflated from AFKing… but I think you get a lot of bang for your buck"*), a Japanese reviewer cleared it at 31h, and others are at 54h, 61h, 107h. It's an idle game, so some of that is the game running in the background.
- **Ramon, a shih tzu, missing friends.** The store page: *"you play as a brown shih tzu on a journey to find his missing friends."*
- **Chop, mine, fish, catch bugs.** The four gathering skills on the store page: woodcutting, mining, fishing, bug catching. Each has its own mini-game (the trailer shows them).
- **Gear up and fight monsters.** Five crafting stations, enchanting with up to 3 modifiers, 12 monsters and 3 bosses (store page). Monsters walk in on a conveyor belt in the trailer; a Russian reviewer: *"the monsters on the conveyor made me smile."*
- **Based on the developer's real dog.** The store page: *"This game is inspired by my real-life dog, Ramon."* The trailer ends on real footage of him.

Other lines you could swap in:
- **Every Steam review is a thumbs up.** 11 of 11 Steam-purchase reviews are positive.
- **Bang for your buck.** The 100% reviewer above.
- **Idle while you work.** *"you can always just go afk for 10-60 minutes, then jump in, spend the things that you gathered… and set up another idle session."* Or: *"fun game to play while you are doing other things."*
- **Forager meets Melvor Idle.** One English reviewer's comparison; another says it reminded them a lot of Forager, with more linear progression.
- **No brainer.** *"At this price its a no brainer and you should get it right now!!!!"*
- **The dev.** Several reviewers say bugs were fixed within days, WASD movement was added after feedback, and the dev helped one player past the second boss on Discord.

## Notes

- **Name to search.** "The Last Good Boy" (17 characters typed in the outro).
- **Criticism I left out**, since the pitch is the high points:
  - The grind for combat upgrades scales up and can feel padded (*"Does the resource grind to fight mobs scale obscenely to pad gametime? Yes 100%"*). A Chinese reviewer notes you only have one character, so resources are gathered one at a time and the late game drags.
  - The one negative review (a developer-provided review copy, 9.8h, "Painfully Bad") says it feels like you're taking care of the dog rather than letting him idle: it needs more babysitting than a true idler.
  - "Unpolished and a little janky", a bug-catching mini-game some found hard, an achievement grind.
  - One reviewer said the length was too *short* for how much gameplay there is per hour.
- **Clip.** The trailer is 91s: gathering and mini-games first, then monster fights on the conveyor, "Find your friends!" at ~66s, the dungeon ~66–73.6s, real footage of Ramon 73.6–77.6s, and the logo card from 77.6s. `clipStart` is 60.6s and the clip runs 15.8s (60.6–76.4s), so "Find your friends!" lands on "searching for his missing friends" and the real dog comes in on "And Ramon is based on the developer's real dog." The chop/mine/fish line plays over dungeon footage: the gathering shots are at the start of the trailer, too far away to fit in one clip.
- **Voiceover.** Recorded as `voiceover.wav` (no Voice Memos transcript). Trimmed speech is 25.47s at your natural pace; I didn't stretch it to 29.5s, since that would play the voice at 0.86x. Word times come from whisper-cli (small.en), run in slices for tighter alignment.
- **Ledger.** 3524950 had no earlier row in `data/ledger.csv`, so it has never been featured; `new_video.py` added it as sourced 2026-10-15.
