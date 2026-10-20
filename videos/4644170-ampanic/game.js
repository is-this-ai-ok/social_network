// Per-game values for this deck (see the format1 skill). Title: AMPANIC
window.GAME = {
  id: 4644170,
  name: "AMPANIC",        // short name: what the voiceover says and the outro types into search
  titleLines: ["AMPANIC"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["AMPANIC"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$3.99",
  fullPrice: "$3.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 0,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [3.24, "IT'S CALLED AMPANIC."],
    [4.7, "AIM PLUS PANIC."],
    [5.92, "YOU RUN A|POTION SHOP,"],
    [7.03, "AND YOU DO EVERY JOB|BY AIMING YOUR MOUSE."],
    [9.4, "CLICK PEOPLE OFF|THE STREET TO|PULL THEM IN."],
    [11.5, "FLICK ACROSS THE FIELD|TO GRAB INGREDIENTS."],
    [14.0, "PROCESS THEM,|MIX THE POTION,|AND HAND IT OVER."],
    [16.68, "EASY, UNTIL THE|ORDERS PILE UP."],
    [18.57, "AND IF ONE CUSTOMER|WALKS OUT,"],
    [20.47, "IT'S GAME OVER."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 1.65,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.2,         // cut to the trailer: the pause after "...just dropped"
    outro: 21.25,         // cut to the desktop: the pause before "Go to Steam"
    steam: 21.87,         // double-click lands .14s later -- "Steam"
    search: 22.37,        // search-bar click .11s later -- "Search"
    wishlist: 23.25,      // button press .15s later -- "Wishlist"
    cart: 23.96,          // "cart"
    buy: 25.76,           // "buy"
  },
};
