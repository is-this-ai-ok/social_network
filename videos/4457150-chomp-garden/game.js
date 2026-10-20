// Per-game values for this deck (see the format1 skill). Title: Chomp Garden
window.GAME = {
  id: 4457150,
  name: "Chomp Garden",           // short name: what the voiceover says and the outro types into search
  titleLines: ["CHOMP GARDEN"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Chomp Garden"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$2.99",
  fullPrice: "$2.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 0,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  rating: { desc: "Very Positive", count: 83 },
  playtime: "1–2 hours",
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [4.36, "CHOMP GARDEN."],
    [5.48, "YOU'RE A TINY LAMP,"],
    [6.48, "AND EVERY FIREFLY|YOU GRAB MAKES|YOUR LIGHT BIGGER."],
    [9.82, "PROBLEM IS, THE|PLANTS GROW TOWARD|THE LIGHT."],
    [11.04, "AND THEY BITE."],
    [11.9, "IT'S A COZY LITTLE|SOKOBAN PUZZLER"],
    [14.65, "WITH ABOUT|50 LEVELS,"],
    [16.3, "AND EVERY SINGLE|STEAM REVIEW|IS POSITIVE."],
    [18.72, "IT'S SHORT,|ABOUT 2 HOURS,"],
    [20.24, "BUT FOR UNDER|3 BUCKS,"],
    [21.54, "REVIEWERS ARE|CALLING IT A STEAL."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 2.55,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.95,        // cut to the trailer: the pause after "...just dropped"
    rating: 16.5,         // the ALL REVIEWS row pops in -- "every single Steam review is positive"
    playtime: 18.84,      // the LENGTH row pops in -- "about 2 hours"
    outro: 23.2,          // cut to the desktop: the pause before "Go to Steam"
    steam: 23.75,          // double-click lands .14s later -- "Steam"
    search: 24.2,         // search-bar click .11s later -- "Search"
    wishlist: 26.05,       // button press .15s later -- "Wishlist"
    cart: 26.65,           // "cart"
    buy: 28.35,            // "buy"
  },
};
