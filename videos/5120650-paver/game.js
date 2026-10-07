// Per-game values for this deck (see the format1 skill). Title: Paver: Tidy Up Together
window.GAME = {
  id: 5120650,
  name: "Paver: Tidy Up Together", // short name: what the voiceover says and the outro types into search
  titleLines: ["PAVER:", "TIDY UP TOGETHER"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Paver: Tidy Up Together"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 8.5,         // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [],           // under the trailer: [[voiceover second, "LINE 1|LINE 2"], ...], ~21 chars/line, bold sans like titleLines
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: null,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: null,        // cut to the trailer: the pause after "...just dropped"
    outro: null,          // cut to the desktop: the pause before "Go to Steam"
    steam: null,          // double-click lands .14s later -- "Steam"
    search: null,         // search-bar click .11s later -- "Search"
    wishlist: null,       // button press .15s later -- "Wishlist"
    cart: null,           // "cart"
    buy: null,            // "buy"
  },
};
