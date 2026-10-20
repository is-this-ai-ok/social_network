// Per-game values for this deck (see the format1 skill). Title: Click the Button
window.GAME = {
  id: 3946950,
  name: "Click the Button",           // short name: what the voiceover says and the outro types into search
  titleLines: ["CLICK THE BUTTON"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Click the Button"],   // Steam store / suggestion / cart title, 1-2 lines
  rating: { desc: "Very Positive", count: 4738 },
  playtime: "About 2 hours",
  price: "$3.99",
  fullPrice: "$3.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 20,          // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [
    [3.7, "CLICK THE BUTTON."],
    [4.9, "YOU SMASH A BIG|RED BUTTON, IT|SPITS OUT CHESTS,"],
    [7.2, "AND THE LOOT PAYS|FOR UPGRADES AND A|WHOLE SKILL TREE."],
    [10.3, "THEN IT SNOWBALLS|INTO TOTAL SCREEN|MELTING CHAOS."],
    [12.86, "IT'S SHORT. MOST|PEOPLE FINISH IN|ABOUT 2 HOURS,"],
    [16.26, "BUT IT'S CUTE AND|IT'S POLISHED."],
  ],                     // under the trailer: [[voiceover second, "LINE 1|LINE 2"], ...], ~21 chars/line, bold sans like titleLines
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 2.0,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.35,        // cut to the trailer: the pause after "...just dropped"
    rating: 3.7,           // rating row pops in with the title -- "Click the Button"
    playtime: 13.0,        // LENGTH row -- "It's short"
    outro: 18.3,          // cut to the desktop: the pause before "Go to Steam"
    steam: 18.89,          // double-click lands .14s later -- "Steam"
    search: 19.4,         // search-bar click .11s later -- "Search"
    wishlist: 20.73,       // button press .15s later -- "Wishlist"
    cart: 21.6,           // "cart"
    buy: 23.33,            // "buy"
  },
};
