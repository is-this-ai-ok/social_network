// Per-game values for this video's deck (see the games-under-five skill). Title: Old Man's Sushi
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 5117340,
  name: "Old Man's Sushi",  // what the outro types into Steam's search
  storeLines: ["Old Man's Sushi"],
  price: "$2.00",
  fullPrice: "$2.00",     // full price (it's 10% off, $1.80, as of Nov 13 2026)
  rating: { desc: "5 user reviews", count: null },  // store page "All Reviews" row, Nov 13 2026: all positive (not shown)
  playtime: "About 2 hours",  // not shown; reviewers logged 1.3 to 2.7 hours, "cozy and short", "super small"
  clipStart: 0,           // the creator's pick: the trailer is at 6s as the blur lifts. trailer.mp4 = trailer_full.mp4 26.6–36.15s
                          // (to-do list + title card, blurred under the dev intro) then trailer_full.mp4 from 6s, a hard cut at
                          // 9.55s = the unblur (video 10.25s); the clip ends at trailer 24.95s, in "Find Antiques".
                          // trailer_full.mp4 is the boosted trailer (trailer_orig.mp4 raw)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 10.25,     // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 9.2s: speech only, ends at 10.1)
                      // ends at 9.24, the rest was near-silence; ends at 10.35)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names as on Steam)
      [0.9, "KEKIK IN THE BAG MAKES|TINY COZY GAMES"],
      [3.44, "THREE ON STEAM"],
      [4.28, "ALL RATED POSITIVE|OR BETTER"],
      [5.96, "AND RACCOON COCOON|HIT VERY POSITIVE"],
      [8.6, "THIS IS NUMBER FOUR"],
    ],
  },
  // the trailer's audio was nearly silent (-42 LUFS, peaks -19.7 dBFS): trailer.mp4 is trailer_orig.mp4 through
  // loudnorm (I=-11, TP=-1.5), so the clip measures -15.0 LUFS; no v2.gain
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 18.8s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5 (the logo card's title is cut at the left)
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // draft B: all three earlier games pop in on "Three on Steam" and stay through "This is number four"
  cards: [
    [3.44, 10.25, "covered/3666490.jpg", 15, 84, 50],    // Raccoon Cocoon (Nov 2025, Very Positive)
    [3.64, 10.25, "covered/4241300.jpg", 67, 84, 50],    // Scrub Dudes (Mar 2026, Positive)
    [3.84, 10.25, "covered/4590400.jpg", 41, 111, 50],   // Raccoon Packer (Jun 2026, Positive)
  ],
};
