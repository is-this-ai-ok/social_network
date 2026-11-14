// Per-game values for this video's deck (see the games-under-five skill). Title: Find The Box
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 5208780,
  name: "Find The Box",   // what the outro types into Steam's search
  storeLines: ["Find The Box"],
  price: "$2.99",
  fullPrice: "$2.99",
  rating: { desc: "7 user reviews", count: null },  // store page "All Reviews" row, Nov 13 2026: 6 of 7 positive (not shown)
  playtime: "1–10 hours",  // not shown; reviewers logged 0.3 to 9.8 hours, it's replayable (builds, leaderboards)
  clipStart: 2.5,          // so the clip ends at 31.0s on the last digging shot, just before the logo card ("Coming November 4th"): 31.0 - (outro - trailer)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 7.83,      // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 6.78s: speech only, ends at 7.68)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition)
      [0.9, "TACO GAMES MAKES|MOBILE GAMES"],
      [2.7, "THIS IS THEIR|FIRST ON STEAM"],
      [4.14, "THEIR NEW GAME|REMINDED ME OF"],
      [5.7, "THE CUBE MOVIES|BACK IN THE 90S"],
    ],
  },
  // the trailer's audio was -17.5 LUFS over the clip: trailer.mp4 is trailer_orig.mp4 loudness-normalized to -14
  // (the clip now measures -12.5, the whole file -14), so no v2.gain
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 20.5s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5 (first-person, the hands and the dig sit mid-frame)
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // the creator's Cube posters (poster/, cropped to 2:3 into covered/), popping in left to right in release order
  // on "the Cube movies" and held until the blur clears
  cards: [
    [5.7, 7.83, "covered/cube_1997.jpg", 5, 84, 34],       // Cube (1997)
    [5.9, 7.83, "covered/cube2_2002.jpg", 42, 84, 34],     // Cube 2: Hypercube (2002)
    [6.1, 7.83, "covered/cube_zero_2004.jpg", 79, 84, 34], // Cube Zero (2004)
  ],
};
