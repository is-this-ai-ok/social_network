// Per-game values for this deck (see the format1 skill). Title: Next Reign: Kingdom
window.GAME = {
  id: 4536900,
  name: "Next Reign: Kingdom", // short name: what the voiceover says and the outro types into search
  titleLines: ["NEXT REIGN: KINGDOM"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Next Reign: Kingdom"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  rating: { desc: "Very Positive", count: 159 }, // Steam store page "All Reviews" row, shown under the title (checked 2026-10-07)
  playtime: "~17 hours",  // median reviewer playtime in data/reviews/4536900.json (17.1h)
  clipStart: 25.6,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [4.17, "IT'S CALLED|NEXT REIGN: KINGDOM."],
    [6.04, "VERY POSITIVE|ON STEAM, WITH|159 REVIEWS,"],
    [9.02, "AND REVIEWERS PUT IN|ABOUT 17 HOURS."],
    [11.96, "YOU START AS THE LORD|OF ONE WHEAT FIELD."],
    [14.0, "PUT YOUR PEOPLE|TO WORK,"],
    [15.58, "RAISE A TOWN,"],
    [16.5, "MARCH YOUR ARMY|ON A DRAGON."],
    [18.28, "THEN START YOUR|NEXT REIGN, STRONGER."],
    [20.7, "ONE PLAYER BUILT IT|ALL FOR THE BALD|GUY'S SMILE,"],
    [23.42, "AND ENDED UP|BUILDING IT|FOR THEMSELVES."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 2.55,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.95,        // cut to the trailer: the pause after "...just dropped"
    rating: 6.04,         // the ALL REVIEWS row pops in -- "Very Positive"
    playtime: 10.9,       // the LENGTH row pops in -- "17 hours"
    outro: 25.8,          // cut to the desktop: the pause before "Go to Steam"
    steam: 26.25,         // double-click lands .14s later -- "Steam"
    search: 26.72,        // search-bar click .11s later -- "Search"
    wishlist: 28.28,      // button press .15s later -- "Wishlist"
    cart: 29.22,          // "cart"
    buy: 30.74,           // "buy"
  },
};
