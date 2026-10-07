// Per-game values for this deck (see the format1 skill). Title: BRAZILIAN DRUG DEALER BEFORE 4: DEMONS FROM THE PORTAL TO HELL I OPENED ARE STILL IN THE FAVELA AND NOW I HAVE TO SAVE MAMADAS FROM RONALDO
window.GAME = {
  id: 4241920,
  name: "Brazilian Drug Dealer Before 4",           // short name: what the voiceover says and the outro types into search
  titleLines: ["BRAZILIAN DRUG", "DEALER BEFORE 4"],  // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Brazilian Drug Dealer", "Before 4"],  // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 18,          // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [3.61, "IT'S CALLED BRAZILIAN|DRUG DEALER BEFORE 4"],
    [6.25, "AND YEAH, THAT'S|REALLY THE NAME."],
    [7.75, "IT'S A QUAKE-ENGINE|BOOMER SHOOTER,"],
    [9.85, "AND REVIEWERS ARE|CALLING THE MOVEMENT"],
    [11.41, "'AWESOME' AND|'REALLY WELL|BALANCED.'"],
    [13.33, "ONE GUY HAS 24 HOURS|LOGGED THE DAY IT|CAME OUT."],
    [16.57, "IT'S ABSURD,|IT'S CHAOTIC,"],
    [18.31, "AND PEOPLE CAN'T STOP|PLAYING IT."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 2.12,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.5,         // cut to the trailer: the pause after "...just dropped"
    outro: 19.6,          // cut to the desktop: the pause before "Go to Steam"
    steam: 20.38,         // double-click lands .14s later -- "Steam"
    search: 20.85,        // search-bar click .11s later -- "Search"
    wishlist: 23.22,      // button press .15s later -- "Wishlist"
    cart: 23.94,          // "cart"
    buy: 25.67,           // "buy"
  },
};
