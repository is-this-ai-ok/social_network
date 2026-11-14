// Per-game values for this video's deck (see the games-under-five skill). Title: Boltz
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 4852840,
  name: "Boltz",          // what the outro types into Steam's search
  storeLines: ["Boltz"],
  price: "$1.99",
  fullPrice: "$1.99",
  rating: { desc: "Positive", count: 14 },  // not shown
  playtime: "About 30 minutes",              // not shown; reviewers finished in "just over 30 minutes"
  clipStart: 8.1,         // so the clip ends on the trailer's BOLTZ logo (35–36.8s): clipStart = 36.6 - (outro - trailer)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 9.67,      // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 8.62s: speech only, ends at 9.52)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition)
      [0.9, "MINDLABOR IS A SOLO|DEVELOPER FROM ISTANBUL"],
      [3.76, "FOUR PUZZLE GAMES|ON STEAM"],
      [5.38, "AND EVERY SINGLE ONE IS|RATED VERY POSITIVE"],
      [7.96, "THIS IS NUMBER FIVE"],
    ],
  },
  // the trailer's audio was -22.9 LUFS: trailer.mp4 is trailer_orig.mp4 loudness-normalized to -14 (a page
  // can't play a video above 100%, so v2.gain only turns down), close to 500 FINGER FILLET's at gain .56
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 18.8s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5 (the puzzles sit in the middle of the frame)
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // Mindlabor's four earlier games (all Very Positive), a 2×2 grid under the captions while they're mentioned
  cards: [
    [3.76, 9.67, "covered/2066950.jpg", 15, 84, 50],   // Quadrata (2022)
    [3.96, 9.67, "covered/2244630.jpg", 67, 84, 50],   // Lovux (2023)
    [4.16, 9.67, "covered/4017520.jpg", 15, 111, 50],  // Netoo (2026)
    [4.36, 9.67, "covered/2682270.jpg", 67, 111, 50],  // Pight (2026)
  ],
};
