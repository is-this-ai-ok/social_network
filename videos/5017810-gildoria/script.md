# Gildoria

Steam 5017810 · $4.99 full price · This Fiver Just Dropped · released Nov 5, 2026 · by LoudScream

## Script (v2 layout, `index_v2.html`)

[INTRO, ~0.7s] "Games under five." (`assets/games_under_five.js`)

[GAMEPLAY, 18s, trailer at full volume]

[INFO, 2s] Very Positive (102) · About 2 hours · $4.99

[REACTION, ~30s at a normal pace (80 words)] the creator's words, grammar corrected 2026-11-06:
"I'm seeing a lot of organizing games under five dollars. I've covered Paver: Tidy Up Together and Deleted Wiki, and I've also looked at Wand & Order, Bunker Tidy Up, and Quarantine Lab Sort. I see why. If you like listening to a podcast while doing the dishes, like me, there's a satisfying comfort at the end. Chasing that feeling in a dragon's den, a bunker, a lab, or a magic shop feels natural, and it keeps players coming back."
  - Wand & Order (app 4981570, "Wand & Order: Tidy up the magic shop!") is $5.99 full price, so it isn't under $5; the others are (Paver $4.99, Deleted Wiki $3.99, Bunker Tidy Up $4.99, Quarantine Lab Sort $4.99).

[OUTRO, ~0.8s] Steam window, Add to Cart click

## Old script (v1 layout, kept for reference)

[HOOK]
"You've got $5 a month for games. And this fiver just dropped."

[GAME, trailer: the gold-flooded lair, the chest filling, treasures found, the shelves]
"It's called Gildoria. A dragon hoarded gold for centuries and never cleaned up once. You get a bag. Suck up mountains of coins, fill the chests, and dig out the treasures buried underneath, then put each one back on its shelf. And yes, you can pet the cats. It's short, about two hours. But it's cozy the whole way through."

[ACTION]
"So go to Steam. Search 'Gildoria.' Wishlist it, cart it, and for $4.99 buy it."

## Where the lines come from

Store page + 25 Steam community reviews scraped 2026-11-06 (21 recommended, 4 not).

- **Dragon never tidied.** Store page: *"For a few hundred years, a dragon collected and never once tidied up."*
- **Bag, chests.** Store page: *"Aim your bag and pull coins straight off the pile... Pour them into the chests around the lair."*
- **Dig out treasures, shelves.** Store page: *"Spot something glinting through the coins, dig it free, carry it to the shelves."* Reviewer: *"My favorite part is spotting the corner of a book sticking out and digging around it."*
- **Cats.** Store page: *"Every single one can be petted. The game keeps count."*
- **About two hours.** Nearly every review: *"Done with it after 2h 6min"*, *"finished is 1 hour 54 minutes"*, *"completed it in a little over 2 hours."*

## Notes

- **The length is the risk for a $5 budget.** All 4 negative reviews are about it being too short (*"I 100% completed it... in just under the refund window"*; *"basically, it's just the demo with an extra hour"*). The script says two hours plainly; your call whether that's worth the month's fiver.
- **Other lines you could swap in:** *"a dream for people with ADHD"*; *"an unexpectedly endearing dragon"*; the bag upgrades make clearing feel great (*"once you upgrade the bag, clearing those piles of gold feels pretty satisfying"*).
- **Rating.** Store page All Reviews (Steam purchases): Very Positive, 102 reviews (2026-11-06).
- **Clip.** trailer.mp4 is 70s. 0 to 6s is the empty throne; ~6 to 9s the Gildoria logo; 10s on is gameplay (coin pile, chest 030/500, New Treasure Found, shelves, skill book); ~64s the logo again. `clipStart` 10.
- **Clip (v2).** `clipStart` 9, just past the logo; gameplay runs to ~64s, so any reaction length fits.
- **Voiceover.** Recorded as `voiceover.wav`; `voiceover.m4a` is 24.63s (prep_voice.py). Word times from whisper-cli (small.en). Captions follow what was said, with the game names spelled as on Steam. The five games named get their Steam header images (`covered/<appid>.jpg`) on screen as they're said, held until "I see why" (`GAME.v2.cards`). An earlier take, "Project - 11:6:26, 2.14 PM.wav", ended up in the Mycelarium folder; not used.
- **Ledger.** In `data/ledger.csv` (sourced 2026-11-06), not featured.
