// Per-game values for this deck (see the format1 skill). Title: POOL LOOP
window.GAME = {
  id: 4287460,
  name: "Pool Loop",      // short name: what the voiceover says and the outro types into search
  titleLines: ["POOL LOOP"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["POOL LOOP"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$2.99",
  fullPrice: "$2.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 18.3,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds (to 37.95; button panel 24.6 on "red button", SAFE 25.3 on "hit green", DISTORTED 28.0 on "back to zero", dark pool 32.6 on "underwater"; brief black 19.3-19.97)
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [5.26, "IT'S CALLED|POOL LOOP."],
    [6.92, "YOU'RE TRAPPED IN AN|INDOOR POOL THAT|KEEPS REPEATING."],
    [9.35, "SWIM A LAP|AND LOOK HARD."],
    [10.7, "ANYTHING WRONG,|HIT THE RED BUTTON."],
    [11.9, "ALL NORMAL,|HIT GREEN."],
    [14.21, "GUESS WRONG AND|YOU'RE BACK TO ZERO."],
    [15.8, "THAT'S THE|EXIT 8 LOOP,"],
    [17.36, "BUT WITH BUTTONS|INSTEAD OF|TURNING AROUND,"],
    [19.48, "THE LOOP GOES|UNDERWATER."],
    [21.2, "IT'S SHORT,|ABOUT AN HOUR,"],
    [22.15, "AND SOME ANOMALIES|ARE REALLY|HARD TO SPOT."],
  ],
  rating: { desc: "Positive", count: 45 },  // Steam purchases, 2026-10-16
  playtime: "About 1 hour", // "shouldn't take more than an hour"; reviewer median 1.7h incl. achievement runs
  itch: { name: "The Exit 8", logo: "itch_logo.png" },  // the big game: name, and its official logo (in this folder)
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    itch: 1.85,           // the money bag starts itching (wiggle, itch rays) -- just before "Scratch"
    scratch: 2.25,        // the back scratcher rakes; the dialog opens .75s later -- "Exit 8" (3.00)
    rating: 5.3,          // the rating row appears -- with the title
    playtime: 21.6,       // the LENGTH row -- "about an hour"
    trailer: 4.95,        // cut to the trailer: the pause after "...for a fiver"
    outro: 24.6,          // cut to the desktop: the pause before "So go to Steam"
    steam: 25.19,         // double-click lands .14s later -- "Steam"
    search: 25.6,         // search-bar click .11s later -- "Search"
    wishlist: 26.59,      // button press .15s later -- "Wishlist"
    cart: 27.33,          // "cart"
    buy: 28.99,           // "buy"
  },
};
