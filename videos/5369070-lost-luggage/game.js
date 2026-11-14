// Per-game values for this video's deck (see the games-under-five skill). Title: Lost Luggage
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 5369070,
  name: "Lost Luggage",   // what the outro types into Steam's search
  storeLines: ["Lost Luggage"],
  price: "$3.99",
  fullPrice: "$3.99",
  rating: { desc: "1 user reviews", count: null },  // not shown; store page "All Reviews" row, Nov 13 2026
  playtime: "Unknown",    // not shown; no reviewer hours worth quoting yet (0.1 and 1.5 hrs on record)
  clipStart: 60.3,        // so the clip ends at 88.8s, on the LOST LUGGAGE logo before "Wishlist now on Steam" appears (89.0s): 88.8 - (outro - trailer)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 11.75,       // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 10.70s: speech only, ends at 11.6)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names as on Steam)
      [.9, "TWO STUDIOS MADE THIS"],
      [2.3, "MASSIVE REX MADE|BOAT TOGETHER"],
      [4.52, "MOSTLY POSITIVE FROM|ABOUT 400 REVIEWS"],
      [6.8, "CUVAN MADE|POGO WITH FRIENDS"],
      [8.54, "RATED POSITIVE"],
      [9.56, "HERE'S THEIR|SUITCASE GAME"],
    ],
  },
  // trailer audio -13.8 LUFS over the clip: already about -14, no gain needed
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 17.45s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // the two developers' earlier games side by side under the captions, each popping in as it's named
  // until "Here's their suitcase game"
  cards: [
    [3.56, 9.56, "covered/3543890.jpg", 15, 84, 50],    // Boat Together (Massive Rex, Nov 2025, Mostly Positive)
    [7.76, 9.56, "covered/3434550.jpg", 67, 84, 50],   // Pogo With Friends (Cuvan, May 2026, Positive)
  ],
};
