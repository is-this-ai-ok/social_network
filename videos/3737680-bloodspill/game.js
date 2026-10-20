// Per-game values for this deck (see the format1 skill). Title: Bloodspill
window.GAME = {
  id: 3737680,
  name: "Bloodspill",     // short name: what the voiceover says and the outro types into search
  titleLines: ["BLOODSPILL"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Bloodspill"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.50",
  fullPrice: "$4.50",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 2.0,         // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds (gameplay ~2-41; OUT NOW card from ~41)
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [4.95, "BLOODSPILL."],
    [5.75, "A RETRO ARENA SHOOTER|WHERE ONE HIT KILLS."],
    [8.7, "DEATHMATCH AND|CAPTURE THE FLAG,"],
    [10.2, "WITH SLIDING, JUMPING,|AND INSTANT RESPAWNS."],
    [12.78, "BUT THERE'S|NO RAILGUN."],
    [14.2, "YOU GET A CROSSBOW|THAT RELOADS EVERY SHOT,"],
    [16.45, "AND A SWORD|THAT CAN PARRY."],
    [18.07, "SERVERS ARE|PLAYER HOSTED|AND OFTEN QUIET,"],
    [20.33, "SO BRING FRIENDS,|OR PLAY WITH BOTS."],
  ],
  rating: { desc: "Very Positive", count: 69 },  // Steam purchases, 2026-10-15 (62 positive, 7 negative)
  itch: { name: "Quake III Arena", logo: "itch_logo.png" },  // the big game: name, and its official logo (in this folder)
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    itch: 1.95,            // the money bag starts itching (wiggle, itch rays) -- just before "Scratch"
    scratch: 2.15,         // the back scratcher rakes; the dialog opens .75s later -- aim it at "Quake 3"
    rating: 5.0,          // the rating row appears -- with the title
    trailer: 4.6,         // cut to the trailer: the pause after "...for a fiver"
    outro: 21.98,          // cut to the desktop: the pause before "Go to Steam"
    steam: 22.5,          // double-click lands .14s later -- "Steam"
    search: 22.95,        // search-bar click .11s later -- "Search"
    wishlist: 23.9,       // button press .15s later -- "Wishlist"
    cart: 24.5,           // "cart"
    buy: 26.2,            // "buy"
  },
};
