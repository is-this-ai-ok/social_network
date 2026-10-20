# POOL LOOP

Steam 4287460 · $2.99 full price · Scratch That Itch for a Fiver · itch: The Exit 8 · released Sep 22, 2026 · by Oneul Bros

## Script (draft, the creator rewords freely; ~30s at a normal pace)

[HOOK, intro: money bag drops, gets itchy, a back scratcher scratches it, "SCRATCH THAT [Exit 8] ITCH FOR A FIVER"]
"You've got $5 a month for games. Scratch that Exit 8 itch for a fiver."

[GAME, trailer: the looping pool, the SAFE / DISTORTED buttons, the underwater section]
"It's called Pool Loop. You're trapped in an indoor pool that keeps repeating. Swim a lap and look hard. Anything wrong, hit the red button. All normal, hit green. Guess wrong and you're back to zero. That's the Exit 8 loop, but with buttons instead of turning around, and the loop goes underwater. It's short, about an hour, and some anomalies are really hard to spot."

[ACTION, outro]
"So go to Steam. Search 'Pool Loop.' Wishlist it, cart it, and for $2.99 buy it."

## Cue words

- `itch` → just before "Scratch" (the bag starts itching)
- `scratch` → ~.75s before "Exit 8" (the dialog opens on the name)
- `trailer` → pause after "fiver" · `outro` → pause before "So go to Steam"
- `playtime` (optional) → "about an hour" · `rating` (optional) → with the title

## Why each Exit 8 claim holds

From the store page and `data/reviews/4287460.json` (55 reviews, 46 positive, Very Positive). The developer's note says it outright: *"POOL LOOP was inspired by INSIDE, The Exit 8, Who's at the door?, and The Cabin Factory."*

- **A place that keeps repeating.** Store page: *"You are trapped in an endlessly looping indoor swimming pool."* The Exit 8 is the same idea in a subway corridor.
- **Swim a lap and look.** English review: *"a cool little anomaly game where you swim across a indoor swimming pool and look for anomalies."* The trailer shows a LAP counter on the wall.
- **Red if wrong, green if normal.** Store page: *"If anything feels wrong, press the RED button. If everything seems normal, press the GREEN button. Make the wrong call, and the loop continues."* The trailer cards say SAFE (green) / DISTORTED (red).
- **Back to zero.** *"There were times I would think the pool was 100% clear just to be sent around again set to 0."* A Korean review: *"I thought I'd beaten it, and the moment I did, I was back at 0."*
- **The Exit 8 loop.** *"At first glance it is very similar to Exit 8, and the gameplay loop is"*; *"Pretty fun exit 8 like game"*; *"enjoyable for fans of Exit 8-style observation games."* A Korean review: *"an Exit 8-type with a different gimmick."* Another Korean review rates it higher quality than The Exit 8.
- **Buttons instead of turning around.** In The Exit 8 you turn back when you see an anomaly and keep walking when you don't. Here you press a button. *"The RED/GREEN judgment mechanic is simple but keeps you focused on every small detail."*
- **The loop goes underwater.** Store page: *"The loop doesn't end at the surface. Dive beneath the water and discover what lies below."* Review: *"the underwater sections add some nice variety and mystery."*
- **About an hour.** *"It shouldn't take more than an hour to complete."* Reviewer median playtime is 1.7h (runs for achievements push it up).
- **Hard to spot.** *"My biggest complaint was that some of the anomalies were very difficult to spot."* Several ask for feedback on what you missed: *"add that whenever you got it wrong, it tells you what was different."*

Other lines you could swap in:
- **Scarier than Exit 8.** *"This game got me BAD with some jumpscares… the scares and creepy-factor are so much higher."* *"I genuinely got goosebumps at some of the scares."* One German reviewer found it the opposite, *"clean and cozy like exit 8."*
- **Thalassophobia.** *"I love Thalassophobia. I have Thalassophobia. 11/10 would lovingly fear the depths of the waters."* A German review: *"especially suited for people with thalassophobia."*
- **A hidden true ending.** Korean reviewers say there's a secret ending behind a locked locker and a yellow button, nearly impossible to find on your own.
- **Funny anomalies.** *"anomalies were funny like upside down head guy and hanging man."*
- **Cheap.** *"Considering it costs less than a bottle of soda, this is a pretty good game."*

## Notes

- **The Exit 8 costs $3.99 itself** (Steam, checked 2026-10-16), so the pitch isn't "can't afford the big game." It's "already escaped Exit 8 and want another loop." If you want to say that, a line like "Already escaped Exit 8?" fits after the hook.
- **Criticism I left out**, past "short" and "hard to spot":
  - At launch the underwater section didn't show up for some players; a patch fixed it. One Russian reviewer called it *"a terrible parody of EXIT 8"* on day one, then updated: *"in fact there are many more anomalies."*
  - Some runs have few anomalies (*"in 16 floors I found only 2 anomalies"*); a Korean player found the lifeguard-ring tell that gives every anomaly away.
  - Some judgments feel unfair; a leftover sound effect after a death anomaly can look like an anomaly on the next lap.
  - A couple of Chinese reviews say it's worse than The Exit 8 for the price.
- **Itch logo.** `itch_logo.png` is The Exit 8's Steam `logo.png` (appid 2653790), recolored from white to black for the white dialog and cropped; the original is `itch_logo_orig.png`.
- **Clip.** trailer.mp4 is 64.6s: corridor and pool 0–9s, "INSPECT POOLS" card 9–13s, lanes and underwater 13–17s, poolside 17–23s, SAFE / OR / DISTORTED cards ~25–29s, the DANGER button ~29s, the dark pool with the RUN button ~33–43s, "NO EXIT" ~44–46s. `clipStart` is 18.3 (clip runs 19.65s, to 37.95): the button panel at 24.6 lands on "hit the red button", SAFE on "all normal, hit green", DISTORTED on "back to zero", and the dark sunken pool on "the loop goes underwater". There's a brief black frame in the trailer at 19.3–19.97 (between "Pool Loop" and "You're trapped").
- **Voiceover.** 29.9s at the natural pace. WAV, so word times are from whisper-cli on short cuts plus the loudness envelope; pauses at -30 dB.
- **Deck extras.** The rating row shows Steam's "Positive (45)" (Steam purchases, 2026-10-16) with the title, and a LENGTH row "About 1 hour" on "about an hour". The rating isn't in the VO; drop either row if you'd rather not show it.
- **Ledger.** 4287460 is in `data/ledger.csv` as format1 (sourced 2026-10-16); plus a format2 row with `itch: The Exit 8`.
