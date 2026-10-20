// Per-game values for this deck (see the format1 skill). Title: Thank You Bus Driver
window.GAME = {
  id: 5067360,
  name: "Thank You Bus Driver",   // short name: what the voiceover says and the outro types into search
  titleLines: ["THANK YOU", "BUS DRIVER"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Thank You Bus Driver"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 3.75,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds (logo card 0-3.7; gameplay to 22.9, then the ALWAYS title card)
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [5.85, "THANK YOU|BUS DRIVER,"],
    [7.43, "FROM DOUBLE FINE."],
    [8.68, "RACE THE CLOCK|ACROSS TOWN,"],
    [10.12, "CUT THROUGH|CORN FIELDS,"],
    [11.65, "AND EVERY THANK YOU|BUYS YOU MORE TIME."],
    [13.45, "BUT IT'S A BUS,|NOT A TAXI."],
    [14.98, "THE STOPS|ARE FIXED,"],
    [16.0, "AND YOUR REAL JOB|IS THE RIDERS."],
    [17.65, "BREAK A RULE,|GET SLAPPED."],
    [18.88, "BREAK IT AGAIN,|YOU'RE OFF THE BUS."],
    [20.62, "IT'S SHORT,|THREE TO|FIVE HOURS."],
    [22.4, "BUT IF YOU MISS|THAT CRAZY TAXI RUSH,|THIS IS IT."],
  ],
  rating: { desc: "Positive", count: 37 },  // Steam purchases, 2026-10-14
  playtime: "3–5 hours",  // reviewers: "finished in 3 hours", "100% in 5 hours"
  itch: { name: "Crazy Taxi", logo: "itch_logo.png" },  // the big game: name, and its official logo (in this folder)
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    itch: 2.2,           // the money bag starts itching (wiggle, itch rays) -- just before "Scratch"
    scratch: 2.6,        // the back scratcher rakes; the dialog opens .75s later -- aim it at "Crazy Taxi"
    rating: 5.9,         // the rating row appears -- with the title
    playtime: 21.35,       // the LENGTH row -- "three to five hours"
    trailer: 5.5,        // cut to the trailer: the pause after "...for a fiver"
    outro: 25.25,          // cut to the desktop: the pause before "Go to Steam"
    steam: 26.08,          // double-click lands .14s later -- "Steam"
    search: 26.49,         // search-bar click .11s later -- "Search"
    wishlist: 27.9,       // button press .15s later -- "Wishlist"
    cart: 28.7,           // "cart"
    buy: 30.43,            // "buy"
  },
};
