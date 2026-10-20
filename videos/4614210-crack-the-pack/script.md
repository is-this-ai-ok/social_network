# Crack the Pack

Steam 4614210 · $2.99 full price · This Fiver Just Dropped · released Oct 2, 2026 · by Doigt (solo dev)

## Script

[HOOK — on the pack being torn open]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — trailer: packs bursting, NEW! cards, the collection, the card flood; Steam's "All Reviews: Very Positive (191)" row pops in under the title on "Very Positive"]
"It's called Crack the Pack. Very Positive on Steam, with 191 reviews. You open booster packs, sell the cards, and buy better packs. One reviewer's warning: don't open it if you've got anything to do in the next four hours. It starts slow, then shifts into fifth gear, until thousands of cards are flying across your screen. One player finally pulled the chase card they'd been hunting for: 'Though financially ruined, I have never been so happy in my life.' Another wrote: the art's great, the humor's great, the numbers going up are great. It's 4 a.m. My night won't be great."

[ACTION — on-screen text overlays each step]
"So go to Steam. Search 'Crack the Pack.' Wishlist it, cart it, and for $2.99 buy it."

## Where the lines come from

- **Very Positive, 191 reviews.** The store page's "All Reviews" row, checked 2026-10-07: 94% of 191. That count is Steam purchases only. The API total with key activations is 197, and `data/reviews/4614210.json` (fetched the day before) has 190. Re-check it right before recording and update the line and `rating.count` in `game.js` to match.

`data/reviews/4614210.json`, fetched 2026-10-06: 190 reviews, 179 positive, Very Positive. The pitch is about what players felt. Most reviews are in French; those quotes are my translations.

- **The loop.** Store page: open booster packs, buy upgrades, collect over 1,001 cards and their variants, and build up to an automated booster factory.
- **"Anything to do in the next four hours."** English, 4.7h: *"I don't really play this type of game, and never expected it to hook me as much as it did! … Don't open this game if you've got anything you need to be doing in the next 4 hours. Heed my warning… Or don't."*
- **Slow, then fifth gear.** French, 3.0h: *"Le jeu commence doucement, quand on commence à se dire que ça serait bien que ça aille un peu plus vite, on passe directement la 5e et on dirait un autre jeu !!!"* ("It starts slowly, and just when you're thinking it'd be nice if it went a bit faster, it jumps straight into fifth gear and feels like a different game!"). Another nearly refunded it after 5 minutes because it was slow: *"hang in there, it's part of the game."*
- **Thousands of cards flying.** English, 2.1h: *"feeling like you broke the game when thousands of cards go flying into your screen is so so good."*
- **"Financially ruined."** English: *"After buying dozens and dozens of packs, I finally pulled the RGB chase card I've been looking for. Though financially ruined, I have never been so happy in my life!"* It's tongue-in-cheek, and it's about the in-game money.
- **4 a.m.** French, 3.8h: *"La DA est super, l'humour est super, les effets sonores sont super, la dopamine est super, les chiffres qui montent sont super, la progression est super, il est 4h du matin ma nuit va pas être super"* ("The art is great, the humor is great, the sound effects are great, the dopamine is great, the numbers going up are great, the progression is great, it's 4am and my night's not going to be great"). Another: *"I tunneled on it for 4 hours. I stopped because it's 3 in the morning."*

Other lines you could swap in:
- **The bankruptcy card.** The "Crazy Gift" reward can randomly drop your money to zero. *"Let's go gambling! Aww, bankruptcy! Aww, bankruptcy! Aww, bankruptcy!"* One player got bankrupted at 998 and then at 999 cards. It's a sore point too: two negative reviews blame it.
- **Got lost in it.** *"I paused the video I had playing on the side, my dopamine was maxed."* From a joke review: *"I finished my game, I'll finally be able to see my kids again, they must have grown so much."* A first-timer: *"my first incremental and even my very first clicker, and I was hooked right away."*
- **The cards.** The cards are drawn as jokes, and players single out favorites like *"Pied discutable"* ("questionable foot"). A voice yells the name of each new 4-star card: *"(BBBILLYYYYYYY)"*.
- **One-time purchase.** *"As someone hooked on TCG booster opening and gachas… this game shows you can have fun opening boosters for a one time purchase."*

## Notes

- **Language.** Steam lists English with full audio, plus French, Polish and Turkish (checked 2026-10-06). The trailer shows the French UI. Two reviewers say the keyboard stays on AZERTY whatever layout setting you choose, which matters for US players on QWERTY.
- **Criticism I left out**, since the pitch is the high points:
  - It's short: 2–4 hours to finish, often 100% in one run. Most reviewers say that's fine for the price.
  - The late game slows down. You end up waiting, unskippable pop-ups stack up, and the screen gets cluttered.
  - Several players warn about flashing lights and motion. There's a setting to reduce them, but one reviewer still thinks it's borderline for photosensitive players, and a few got headaches.
  - The bankruptcy RNG, above.
  - A couple of crashes.
  - Some of the humor is French in-jokes, like the "MON PERE" card and a Tasty Crousty comparison.
- **Names.** The review lines are about "crack" as in addiction ("it's actually crack", "a helluva drug"). I kept the script to the pack-opening, and the drug puns are yours to add if you want them.
- **Clip.** The trailer is only 40s: gameplay for 0–30s, the logo at ~30s, black at ~32–34s. `clipStart` is 2s, which skips the dark first frames. At this script's length the clip runs to about 25s, before the logo.
- **Ledger.** 4614210 was added to `data/ledger.csv` on 2026-10-06 and has no `featured_date`.
