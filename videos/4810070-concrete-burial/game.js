// Per-game values for this deck (see the format1 skill). Title: CONCRETE BURIAL
window.GAME = {
  id: 4810070,
  name: "Concrete Burial", // short name: what the voiceover says and the outro types into search
  titleLines: ["CONCRETE BURIAL"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["CONCRETE BURIAL"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$3.99",
  fullPrice: "$3.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  rating: { desc: "Very Positive", count: 163 }, // Steam "All Reviews" row (Steam purchases), shown under the title (checked 2026-10-07)
  playtime: "1–2 hours",  // under the rating: the store page's "single sitting of 1-2 hours" (reviewer median 1.2h)
  clipStart: 25.5,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [4.09, "IT'S CALLED|CONCRETE BURIAL."],
    [5.72, "VERY POSITIVE|ON STEAM."],
    [7.14, "YOUR GUN FIRES|YOUR OWN BLOOD,"],
    [8.77, "SO EVERY SHOT|COSTS YOU HEALTH."],
    [10.44, "AND SOMETHING IS|ALWAYS WATCHING:"],
    [12.32, "LOCK EYES, AND IT|DRAGS YOU INTO|ITS NIGHTMARE."],
    [15.45, "ONE PLAYER GOT|SCARED, SWEATED,|RAGED,"],
    [17.61, "AND HAD AN|EXISTENTIAL CRISIS|AT THE ENDING."],
    [20.15, "ALL IN TWO HOURS."],
    [21.35, "THERE'S NO SAVE,"],
    [22.56, "SO PLAY IT IN|ONE SITTING."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 2.35,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.76,        // cut to the trailer: the pause after "...just dropped"
    rating: 5.72,         // the rating row pops in under the title -- "Very Positive"
    playtime: 20.15,      // the length row pops in under the rating -- "All in two hours"
    outro: 23.81,         // cut to the desktop: the pause before "Go to Steam"
    steam: 24.4,          // double-click lands .14s later -- "Steam"
    search: 24.91,        // search-bar click .11s later -- "Search"
    wishlist: 26.37,      // button press .15s later -- "Wishlist"
    cart: 27.15,          // "cart"
    buy: 28.82,           // "buy"
  },
};
