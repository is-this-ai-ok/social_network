// Per-game values for this video's deck (see the games-under-five skill). Title: 500 FINGER FILLET
// This video: dev intro → 17s of unblurred trailer → outro, 30s in all. No info card or reaction
// (removed from this folder's index.html), so rating / playtime aren't shown.
window.GAME = {
  id: 4602120,
  name: "500 FINGER FILLET",  // what the outro types into Steam's search
  storeLines: ["500 FINGER FILLET"],
  price: "$4.99",
  fullPrice: "$4.99",
  rating: { desc: "Very Positive", count: 77 },  // store page "All Reviews" row, Nov 13 2026 (not shown)
  playtime: "2–4 hours",  // not shown
  clipStart: 0,           // the trailer opens on gameplay
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {              // the developer intro (devintro.m4a, 10.74s), over the blurred, ducked trailer
    voice: .9,        // devintro.m4a starts
    end: 11.19,     // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 10.14s: speech only, ends at 11.04)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition)
      [0.9, "HEATHER FLOWERS MADE|UNFAIR FLIPS"],
      [2.7, "THE COIN FLIP GAME THAT|WENT VIRAL LAST YEAR"],
      [5.1, "NOW HEATHER HAS|TEAMED UP WITH"],
      [6.66, "MICKEY, JOSIE, JACOB,|AND SURASSHU"],
      [8.64, "AS DEADBODY GAMES"],
      [9.72, "HERE'S THE FOLLOW UP"],
    ],
  },
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  gain: .56,          // trailer audio -5 dB: it measured -8.9 LUFS in the first render, the voice -16.4
  outro: 29.1,        // trailer 28.4s: the knife-choice shot ends and the trailer goes dark; keeps the video at 30s
  end: 29.9,          // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px
  focus: 50,          // horizontal crop position, %
  reaction: [],       // no reaction in this video
  // Unfair Flips' Steam header from "Unfair Flips" until the next sentence
  cards: [[1.84, 5.1, "unfair_flips.jpg", 18, 84, 99]],
};
