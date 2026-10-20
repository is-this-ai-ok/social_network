// Per-game values for this deck (see the format1 skill). Title: Crack the Pack
window.GAME = {
  id: 4614210,
  name: "Crack the Pack",  // short name: what the voiceover says and the outro types into search
  titleLines: ["CRACK THE PACK"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Crack the Pack"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$2.99",
  fullPrice: "$2.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  rating: { desc: "Very Positive", count: 191 }, // Steam store page "All Reviews" row, shown under the title (checked 2026-10-07)
  clipStart: 2,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [2.56, "IT'S CALLED|CRACK THE PACK."],
    [3.46, "VERY POSITIVE|ON STEAM, WITH|191 REVIEWS."],
    [5.92, "YOU OPEN|BOOSTER PACKS,"],
    [6.81, "SELL THE CARDS, AND|BUY BETTER PACKS."],
    [8.18, "ONE REVIEWER'S|WARNING:"],
    [9.1, "DON'T OPEN IT|IF YOU'VE GOT"],
    [10.47, "ANYTHING TO DO IN|THE NEXT FOUR HOURS."],
    [12.02, "IT STARTS SLOW,|THEN SHIFTS INTO|FIFTH GEAR,"],
    [13.83, "UNTIL THOUSANDS|OF CARDS ARE FLYING|ACROSS YOUR SCREEN."],
    [16.18, "ONE PLAYER FINALLY|PULLED THE CHASE CARD"],
    [17.33, "THEY'D BEEN|HUNTING FOR:"],
    [18.24, "'THOUGH FINANCIALLY|RUINED,"],
    [19.3, "I HAVE NEVER BEEN|SO HAPPY IN MY LIFE.'"],
    [20.56, "ANOTHER WROTE:"],
    [21.12, "THE ART'S GREAT,|THE HUMOR'S GREAT,"],
    [22.08, "THE NUMBERS GOING|UP ARE GREAT."],
    [23.34, "IT'S 4 A.M."],
    [23.96, "MY NIGHT WON'T|BE GREAT."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 1.22,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 2.43,        // cut to the trailer: the pause after "...just dropped"
    rating: 3.45,         // the rating row pops in under the title -- "Very Positive"
    outro: 25.15,         // cut to the desktop: the pause before "Go to Steam"
    steam: 25.4,          // double-click lands .14s later -- "Steam"
    search: 25.81,        // search-bar click .11s later -- "Search"
    wishlist: 26.67,      // button press .15s later -- "Wishlist"
    cart: 27.27,          // "cart"
    buy: 28.79,           // "buy"
  },
};
