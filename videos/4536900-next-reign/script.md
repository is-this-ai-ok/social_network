# Next Reign: Kingdom

Steam 4536900 · $4.99 full price · This Fiver Just Dropped · released Sep 3, 2026 · by Tiny Tulip Games (first game)

## Script

[HOOK — on the lone wheat field]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — trailer: one field and a few workers, the village filling in, the mine and smithy, the stone town, the FIGHT card and battles; Steam's "All Reviews: Very Positive (159)" row pops in on "Very Positive", the LENGTH row on "seventeen hours"]
"It's called Next Reign: Kingdom. Very Positive on Steam, with 159 reviews, and reviewers put in about seventeen hours. You start as the lord of one wheat field. Put your people to work, raise a town, march your army on a dragon. Then start your next reign, stronger. One player built it all for the bald guy's smile, and ended up building it for themselves."

[ACTION — on-screen text overlays each step]
"So go to Steam. Search 'Next Reign: Kingdom.' Wishlist it, cart it, and for $4.99 buy it."

About 88 words, which is roughly 30–32s at the pace of earlier videos. The GAME beat has three parts: the review score, the playtime, and the role you play (you found the realm, defend it, and pass it down from one reign to the next).

## Where the lines come from

- **Very Positive, 159 reviews.** Steam's "All Reviews" row (Steam purchases only), checked 2026-10-07: 148 positive and 11 negative, about 93%. `data/reviews/4536900.json` had 147 when it was fetched. Re-check it right before recording and update the line and `rating.count` in `game.js` to match.
- **Seventeen hours.** The median total playtime of the 147 reviewers in `data/reviews/4536900.json` is 17.1h (mean 22.3h). This is total playtime at review time, not a completion time. Completion numbers from reviewers line up with it:
  - *"Ive 100% it in "just" 10 hours but that's due to using a speed-up… else it would have easily taken 15 hours+… with 0 idle play."* (the most helpful review)
  - *"Probably bout 15-25 hours of gameplay on this one."*
  - *"~20 hours of core progression, 100+ prestige upgrades, hundreds of in-run upgrades."*
  - German: 13.5h for all achievements. Korean: 100% in under 14–15h.
  - The game is an incremental, so some of that time is spent running in the background. Reviewers stress that it's played actively, though: *"I never really did idle, because there is always something to do."*
- **Lord of one wheat field.** The store page: *"What starts as a single field slowly grows into a thriving medieval kingdom."* A long English review describes it as *"the fantasy of transforming an almost empty piece of land into a functioning medieval realm."* "Lord" is my word. Reviewers mostly describe the loop, not feeling like a ruler.
- **People to work, a town, an army on a dragon.** A reviewer: *"You start simple, harvest some wheat, employ some farmers to do it for you, build a house… then it escalates… combat, research, crafting, naval missions."* The dragon is the late-game fight: *"I basically just called the game done since I had killed the dragon"* and *"Loved the dragon cave combat scene!!!"*
- **Your next reign, stronger.** This is the prestige reset, which is where the title comes from. A German review calls your first run *"die erste Regentschaft"* ("the first reign"). You keep most of what you built: *"restart with permanent boost bonuses and with an accelerated start village."*
- **The bald guy's smile.** Japanese, 13.8h. The "bald guy" is the advisor in the bottom-right corner who gives the hints: *"ハゲの笑顔が見たくて ハゲの笑顔がどうしても見たくて ハゲの村を一心不乱に開拓して ハゲの村を脅かす敵を屠って 気がついたら1日が終わっていた … ハゲのために進めていた国づくりが気付いたら自分のための国づくりになっていた"* ("I wanted to see the bald guy's smile. I so badly wanted to see the bald guy's smile. I single-mindedly developed the bald guy's village and slaughtered the enemies threatening it, and before I knew it, the day was over… The nation-building I'd been doing for the bald guy had, before I knew it, become nation-building for myself."). It's my translation. The reviewer also got every achievement and says they were absorbed for two days.

Other lines you could swap in:
- **9 PM to 6 AM.** English, 43.3h: *"I started playing at 9 PM, learned the game, and then I blinked. It was 6 AM. Be careful and go to sleep."*
- **King or Sisyphus.** Chinese, positive review: *"到底扮演的是国王还是西西弗斯"* ("Am I playing a king, or Sisyphus?"), about resource shortages that never run out.
- **One more upgrade.** English: *"Next Reign: Kingdom has that perfect "just one more upgrade" feeling."*
- **Value.** *"The game has a HUGE amount of content, that it's almost illegal to sell this cheap."* Others: *"it goes for the price of a large coffee"*, and a Turkish reviewer says you get $30 worth of fun and time for $3.
- **It keeps opening up.** *"When you think you've seen it all, something new comes along."* A German reviewer: *"Whenever you think 'well, that's it for content,' something new comes along."* Another played the demo, worried the full game wouldn't have enough left, and wrote: *"How wrong I was."*
- **Cozy, no pressure.** *"the game never rushes you"*, *"a chill and cozy little incremental"*, *"good for a bit of unwind after work."*
- **Forget everything.** *"be careful you will forget about the existence of your cats and dogs and wife and kids while playing this game."* A German reviewer only turned it on to switch their brain off, then went to bed too late three evenings running.
- **The developer.** Several reviewers say the solo developer, "Matt", reached out personally and patched their problems (a Linux crash fixed within days, the gold-era grind eased). One reviewer flipped a negative review to positive because of it.
- **It ends.** *"I like that it was finite/had an ending. I don't actually want to grind forever."*

## Notes

- **Name to search.** The script says the full "Next Reign: Kingdom" (19 characters typed in the outro).
- **Criticism I left out**, since the pitch is the high points:
  - The mid-to-late game can drag. Small resource caps mean you can't just leave it idle, and some found it *"staring at the monitor, clicking between tabs."* Patches have since raised limits and eased gold costs.
  - It's spreadsheet-like. The combat is simple and some unlocks aren't explained. One tip from a reviewer: if you get stuck, read the achievements.
  - The Prosperity mechanic and the prestige set-up chores annoyed several players.
  - Some UI text is small and the screen gets cluttered. There are a few crash and FPS reports.
  - It's 11 negative reviews out of 159. Most are about grind or pacing, and two of them are in Chinese.
- **Clip.** The trailer is 66s: gameplay runs 0–~47s (black at ~6s, a dark shot at ~32s, a FIGHT card at ~44s), then the logo and "Wishlist Now!" from ~48s. `clipStart` is 25.6s and the clip runs ~21.9s (25.6–47.4s). That's the town for the name and rating, troops on "march your army" (~38s), the crowned prestige tree on "next reign, stronger" (~40–41.7s), COLLECT / castle / BUILD / FIGHT on the bald-guy line, and the battle footage last. It ends just before the logo card at ~48s. The "lord of one wheat field" line lands on the smithy, not a field: the trailer's lone-field shots (0–13s) are too far from its battles to fit in one clip. The bald guy is the old advisor on the store header art, which shows on the outro's store page. I'll set the final value once the voiceover fixes the clip length.
- **Ledger.** 4536900 is in `data/ledger.csv` (sourced 2026-10-07) with no `featured_date`, so it hasn't been featured.
