// Per-game values for this video's deck (see the games-under-five skill). Title: The Perfect Part
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 5483650,
  name: "The Perfect Part",  // what the outro types into Steam's search
  storeLines: ["The Perfect Part"],
  price: "$4.99",
  fullPrice: "$4.99",
  rating: { desc: "1 user reviews", count: null },  // not shown; store page "All Reviews" row, Nov 13 2026
  playtime: "About 3 hours",  // not shown; the one reviewer: "around 3 hours of gameplay from the current list of jobs"
  clipStart: 0,           // trailer.mp4 = trailer_orig.mp4's first 5.4s + all of it (0.4s crossfade at 5.0s): the store's only
                          // trailer is 23.6s and the clip needs 28.5s. The repeat falls under the blur; the unblurred part starts
                          // at the lathe sparks (original 6.3s) and ends on the logo card (original 23.5s)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 11.11,     // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 10.06s: speech only, ends at 10.96)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; as said: "Now, a CNC mill game")
      [0.9, "UX PRODUCTIONS IS|A TINY STUDIO"],
      [2.56, "IN ESKILSTUNA, SWEDEN"],
      [4.36, "RUN BY CHRISTIAN"],
      [5.32, "GAMES AND LEARNING APPS|FOR SWEDISH SCHOOLS"],
      [7.24, "SINCE 2013"],
      [8.92, "NOW, A CNC MILL GAME"],
    ],
  },
  // trailer audio -14.2 LUFS: already about -14, no gain needed
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 17.2s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // The Perfect Robot's Steam header (the studio's last Steam game) while the intro is about what they make
  cards: [[5.32, 8.92, "perfect_robot.jpg", 18, 84, 99]],
};
