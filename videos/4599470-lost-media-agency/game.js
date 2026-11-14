// Per-game values for this video's deck (see the games-under-five skill). Title: Lost Media Agency
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 4599470,
  name: "Lost Media Agency",  // what the outro types into Steam's search
  storeLines: ["Lost Media Agency"],
  price: "$4.99",
  fullPrice: "$4.99",
  rating: { desc: "5 user reviews", count: null },  // store page "All Reviews" row, Nov 13 2026: 4 of 5 positive (not shown)
  playtime: "1–2.5 hours",  // not shown; reviewers logged 0.4 to 2.4 hours
  clipStart: 17.1,        // so the clip ends at 45.6s on the spider kaiju in the SEC CAM 9 clip, just before the "Coming November 6" card: 45.6 - (outro - trailer)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 10.03,     // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 8.98s: speech only, ends at 9.88)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names spelled as on Steam)
      [0.9, "ARTUR LATKOVSKY MAKES|HORROR AND COZY GAMES"],
      [3.28, "FROM LATVIA"],
      [4.24, "ODD DORABLE, BUILT FROM|THE DRAWINGS"],
      [5.8, "OF ARTUR'S DAUGHTER"],
      [6.58, "WENT VERY POSITIVE"],
      [7.9, "NOW, A LATVIAN KAIJU"],
    ],
  },
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  gain: .7,           // trailer audio -3 dB: the clip measured -10.9 LUFS (peaks +0.8 dBFS), target about -14
  outro: 29.2,        // 30s in all: 18.3s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5 (the trailer is 1360×1080, so the crop loses less)
  top: 44,
  focus: 20,         // horizontal crop, %: left of centre to keep the found-footage player (left of the desktop) in frame
  reaction: [],       // no reaction in this format
  // Odd Dorable's Steam header from "Odd Dorable" until the handoff line
  cards: [
    [4.24, 7.9, "odd_dorable.jpg", 18, 84, 99],   // Odd Dorable (Sep 2025, Very Positive)
  ],
};
