# Farm to Fortune

Steam 5025010 · $2.99 full price · This Fiver Just Dropped · released Oct 30, 2026 · by Delayed Victory

## Script (v2 layout, prototype in `index_v2.html`)

[INTRO, ~0.7s, "GAMES UNDER $5" dialog + money bag]
"Games under five." (recorded: `assets/games_under_five.wav`, trimmed and sped up into `assets/games_under_five.js`)

[GAMEPLAY, ~18s, trailer at full volume, no voiceover]

[INFO, ~2s, Steam-style card: title, ALL REVIEWS, LENGTH, PRICE; trailer ducks]

[REACTION, ~10s, trailer keeps playing under it]
"Farm to Fortune. It looks like one of those games my wife plays on her phone. I always wanted to try them, but never liked the ads and the monetization. Now I can."

Alternate endings:
- "...Now I can. Windows only, though."
- "...but never liked the ads. This is three bucks, and that's it."
- "...but never liked the ads. Here, you pay once and just farm."

[OUTRO, ~0.8s, Steam window, Add to Cart click]
"Cart it on Steam." (suggested; not settled)

### Where the reaction's claims come from

- **No ads, no monetization.** Steam appdetails (2026-11-06): no in-app purchases category; one-time $2.99. The only add-on is the optional **Farm to Fortune - Supporter Pack** (app 5128060, $1.99): the soundtrack, sold as a way to support the developers. It doesn't touch gameplay. (App 5111910 is the free demo.)
- **A phone-style farming game.** Reviewers make the same comparison: *"it scratches the same itch as farmville did!"*; an Italian review: FarmVille on Facebook; a Brazilian one: Colheita Feliz on Orkut.
- **Windows only.** appdetails platforms: Windows yes, Mac no, Linux no.

## Old script (v1 layout, kept for reference)

[HOOK]
"You've got $5 a month for games. And this fiver just dropped."

[GAME, trailer: planting rows, the market, the upgrade tree, the greenhouse]
"It's called Farm to Fortune. Plant crops, sell them in your farm shop, and pour every coin back into better tools and more land. Reviewers keep calling it FarmVille, and one finished it in a single sitting because they couldn't stop. Four or five hours to max it out. And it's only $2.99."

[ACTION]
"So go to Steam. Search 'Farm to Fortune.' Wishlist it, cart it, and for $2.99 buy it."

## Where the lines come from

Store page + 38 Steam community reviews scraped 2026-11-06 (35 recommended, 3 not).

- **Plant, sell, reinvest, more land.** Store page: *"Grow crops, sell them in your shop, and reinvest everything you earn. Better tools, more land, richer harvests."*
- **FarmVille.** *"it scratches the same itch as farmville did!"*; an Italian review compares it to FarmVille on Facebook; a Brazilian one to Colheita Feliz on Orkut (FarmVille's Brazilian cousin).
- **Single sitting.** *"i 'beat' it in ONE sitting. once i started i couldn't stop."*
- **Four or five hours.** *"I honestly couldn't spend more then 4 hours on it"*; Japanese reviews: whole upgrade tree in ~3 to 4 hours. Completionists go further: *"11 hours later, ive hit all achievements. i prestiged twice"*; one at 32.9h.

## Notes

- **Criticism I left out:** prestige adds nothing new (several reviews); upgrades are a forced order; automation is thin, so it stays hands-on (a Japanese review: you never escape the manual work); one German review had repeated crashes.
- **Rating.** Steam search row: Very Positive, 224 reviews (2026-11-06). Refresh before render.
- **Clip.** trailer.mp4 is 50s, gameplay from frame 0 to ~44s (planting, market, skill tree, level up, greenhouse, beehives, tractor), then the logo / Wishlist Now card. `clipStart` 0.
- **Ledger.** In `data/ledger.csv` (sourced 2026-11-06), not featured.
