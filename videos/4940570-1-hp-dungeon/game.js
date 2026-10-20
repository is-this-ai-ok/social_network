// Per-game values for this deck (see the format1 skill). Title: 1 HP DUNGEON
window.GAME = {
  id: 4940570,
  name: "1 HP Dungeon",           // short name: what the voiceover says and the outro types into search
  titleLines: ["1 HP DUNGEON"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["1 HP DUNGEON"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  rating: { desc: "Positive", count: 12 },  // Steam purchases, 2026-10-16 (12 positive, 0 negative)
  playtime: "2–3 hours",  // reviewer median 2.2h (data/reviews, 28 reviews)
  clipStart: 38,          // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [3.45, "IT'S CALLED|1 HP DUNGEON."],
    [5.27, "EVERYTHING|HAS 1 HP."],
    [6.76, "THE MONSTERS,|THE BOSSES, AND YOU."],
    [8.49, "ONE HIT AND|YOUR RUN IS OVER."],
    [10.21, "GRAB WILD SPELLS|AND WEAPONS,"],
    [11.84, "AND FIGHT DOWN TO|THE DRAGON KING."],
    [13.9, "BRING UP TO|5 FRIENDS."],
    [15.48, "WHEN YOU DIE, THEY|CLEAR THE ROOM TO|BRING YOU BACK."],
    [17.95, "ONE PLAYER SAID IT'S|A THOUSAND TIMES|BETTER WITH FRIENDS."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 1.64,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.1,         // cut to the trailer: the pause after "...just dropped"
    rating: 3.45,         // the rating row pops in under the title -- with the name
    playtime: 5.27,       // the LENGTH row -- "Everything has 1 HP"
    outro: 20.8,          // cut to the desktop: the pause before "So go to Steam"
    steam: 21.22,         // double-click lands .14s later -- "Steam"
    search: 21.9,         // search-bar click .11s later -- "Search"
    wishlist: 23.73,      // button press .15s later -- "Wishlist"
    cart: 24.43,          // "cart"
    buy: 26.39,           // "buy"
  },
};
