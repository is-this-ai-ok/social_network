# AMPANIC

Steam 4644170 · $3.99 full price · This Fiver Just Dropped · released Oct 15, 2026 · by YuLu (solo dev)

## Script

[HOOK]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — trailer: the shop shelves, the material field, the mixer, orders stacking up]
"It's called AMPANIC. Aim plus panic. You run a potion shop, and you do every job by aiming your mouse. Click people off the street to pull them in. Flick across a field to grab ingredients. Process them, mix the potion, and hand it over. Easy, until the orders pile up. And if one customer walks out, it's game over."

[ACTION]
"So go to Steam. Search 'AMPANIC.' Wishlist it, cart it, and for $3.99 buy it."

## Where the lines come from

The pitch is the play loop, from the store page and the trailer. `data/reviews/4644170.json` (12 reviews, all positive) backs up how it feels.

- **Aim plus panic.** Store page: *"AMPANIC (AIM × PANIC)"*, *"A hyper-fast shopkeeping game where every task is performed with your aim!"*
- **Click people off the street.** Store page: *"First, grab passersby and bring them into your shop."* The trailer shows customers walking along the street strip at the top of the shop.
- **Flick across a field.** Store page: *"Fling your mouse around to collect materials from the field at lightning speed!"* The trailer cuts to a field (tree, mountains) where you click leaves and flowers.
- **Process, mix, hand it over.** Store page: select and process materials, then *"combine materials with tracking aim"* and deliver. The in-game recipe book shows the two steps: material → processing machine → colored orb, then flask + orb → mixer → potion.
- **Orders pile up / one customer walks out.** Store page: *"Customers get angry as time passes and eventually leave… if a customer leaves, it's game over."* A Chinese review: *"被订单塞满，'失误一次即结束'的高压环境"* ("buried in orders, a high-pressure setup where one mistake ends it").

Other lines you could swap in:
- **The story.** Trailer synopsis card: *"Oh, poor elf girl! The massive debt she piled up has ballooned with compound interest into a total disaster."* That's why she's running the shop.
- **More jobs.** Machines need upkeep (trailer: *"Right-click to maintain"*), materials can burn. A Japanese review: *"マルチタスクが苦手な僕、無事に脳がバグって素材を焦がし続ける"* ("I'm bad at multitasking, so my brain glitched and I kept burning my materials").
- **Feel.** *"It really challenges my brain, it's good."* Chinese review: delivering feels punchy, and chain combos are *"爽到爆炸"* ("explosively satisfying"). Korean review: *"내 두뇌를 위한 포션은 없는가"* ("is there no potion for my brain?").
- **Versus mode.** Every customer you serve sends a new customer to your opponent's shop, until their shop falls apart.
- **Difficulty.** Three levels; the easiest is *"enjoyable even for players unfamiliar with mouse controls."*
- **Rating.** Steam's "All Reviews" row is "Positive (10)" (Steam purchases, checked 2026-10-16). "Every review so far is positive" is true but the count is small.

## Notes

- **Criticism I left out:** settings reset between sessions; the crosshair style/color options have a display bug; in co-op, players don't share machines or materials, so it doesn't feel very cooperative.
- **Languages.** English is supported (plus 13 others). The trailer shows a mix of English and Japanese UI.
- **Clip.** trailer.mp4 is 60s. 0–1s is the title card; 1–12s is clean shop gameplay; ~13s the field; 18–24s synopsis/reward/lobby screens (skip); ~31–35s busy shop + mixer close-up; 36–37s GAMEOVER; ~42–45s the logo. `clipStart` is 0: the title card lands on "It's called AMPANIC", and the 18.05s clip (trailer 3.20 → outro 21.25) stops just before the synopsis card at 18.07s. The busy-shop / mixer / GAMEOVER run at ~27–37s is the alternative, but it's only ~10s.
- **Voiceover.** 26.6s at the natural pace (not stretched to 30s). Recorded as a WAV, so word times are from whisper-cli; pauses at -30 dB (the default -40 found none on this recording's noise floor).
- **Ledger.** 4644170 is in `data/ledger.csv` (sourced 2026-10-16), not featured.
