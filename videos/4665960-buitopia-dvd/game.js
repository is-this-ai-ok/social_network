// Per-game values for this deck (see the format1 skill). Title: Buitopia DVD
window.GAME = {
  id: 4665960,
  name: "Buitopia DVD",   // short name: what the voiceover says and the outro types into search
  titleLines: ["BUITOPIA DVD"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Buitopia DVD"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 5.0,         // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds (DVD boot 1-5, Jess on the TV from ~5; end cards from ~44)
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [4.05, "BUITOPIA DVD,"],
    [4.98, "FROM ANIMATOR|BEN WHEELE."],
    [7.6, "IT'S A REAL|DVD GAME,"],
    [9.02, "STARTED BACK IN 2006|AND FINALLY FINISHED."],
    [12.2, "CLICK THROUGH|OLD DVD MENUS,"],
    [14.0, "MAKE CHOICES,|SOLVE PUZZLES,"],
    [15.6, "AND HUNT DOWN|EVERY ENDING."],
    [17.38, "VOICE ACTING,|AN ORIGINAL SOUNDTRACK,"],
    [19.3, "AND THE DISC FILE|TO BURN YOUR OWN."],
    [21.48, "IT'S WEIRD AND|IT'S NOT FOR EVERYONE,"],
    [23.2, "BUT EVERY STEAM|REVIEW IS POSITIVE."],
  ],
  rating: { desc: "Positive", count: 19 },  // Steam purchases, 2026-10-15 (19 positive, 0 negative)
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 2.22,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.75,        // cut to the trailer: the pause after "...just dropped"
    rating: 23.35,         // the ALL REVIEWS row pops in -- "every Steam review is positive"
    outro: 25.25,          // cut to the desktop: the pause before "Go to Steam"
    steam: 25.78,          // double-click lands .14s later -- "Steam"
    search: 26.23,        // search-bar click .11s later -- "Search"
    wishlist: 28.0,       // button press .15s later -- "Wishlist"
    cart: 28.53,           // "cart"
    buy: 30.55,            // "buy"
  },
};
