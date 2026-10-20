// Per-game values for this deck (see the format1 skill). Title: The Last Good Boy
window.GAME = {
  id: 3524950,
  name: "The Last Good Boy",           // short name: what the voiceover says and the outro types into search
  titleLines: ["THE LAST GOOD BOY"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["The Last Good Boy"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  rating: { desc: "Positive", count: 11 }, // Steam store page "All Reviews" row, Steam purchases only (checked 2026-10-15)
  playtime: "30–40 hours",  // store page claim; a 100% reviewer logged 35h
  clipStart: 60.6,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [3.3, "IT'S CALLED|THE LAST GOOD BOY."],
    [5.0, "POSITIVE ON STEAM,"],
    [5.65, "AND THE DEVELOPER|SAYS 30 TO 40 HOURS."],
    [8.25, "YOU PLAY RAMON,|A LITTLE SHIH TZU,"],
    [10.05, "SEARCHING FOR HIS|MISSING FRIENDS."],
    [11.15, "CHOP, MINE, FISH|AND CATCH BUGS,"],
    [14.15, "THEN GEAR UP AND|FIGHT MONSTERS."],
    [16.2, "AND RAMON IS BASED|ON THE DEVELOPER'S|REAL DOG."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 1.92,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.2,        // cut to the trailer: the pause after "...just dropped"
    rating: 5.0,          // the ALL REVIEWS row pops in -- "Positive"
    playtime: 6.85,       // the LENGTH row pops in -- "30 to 40 hours"
    outro: 19.0,          // cut to the desktop: the pause before "Go to Steam"
    steam: 19.43,          // double-click lands .14s later -- "Steam"
    search: 19.88,         // search-bar click .11s later -- "Search"
    wishlist: 21.73,       // button press .15s later -- "Wishlist"
    cart: 22.69,           // "cart"
    buy: 24.45,            // "buy"
  },
};
