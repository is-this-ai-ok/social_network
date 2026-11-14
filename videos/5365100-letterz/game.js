// Per-game values for this video's deck (see the games-under-five skill). Title: LetterZ: The Paths of Letters
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 5365100,
  name: "LetterZ",        // what the outro types into Steam's search
  storeLines: ["LetterZ: The Paths of Letters"],  // one line: the header-click outro window only fits one
  price: "$2.99",
  fullPrice: "$2.99",
  rating: { desc: "Positive", count: 11 },  // store page "All Reviews" row, Nov 13 2026: 90% of 11 (not shown)
  playtime: "2–6 hours",  // not shown; reviewers logged 0.6 to 17.9 hours, most 1 to 6
  clipStart: 0,           // the creator's pick: the trailer restarts from 0:00 as the blur lifts. trailer.mp4 = trailer_full.mp4
                          // 19.0–30.53s (blurred under the dev intro) then trailer_full.mp4 from 0:00 ("AN IDLE FACTORY GAME WITH
                          // LETTERS AND WORDS"), a hard cut at 11.53s = the unblur (video 12.23s); the clip ends 16.97s into the
                          // trailer, in "MAKE IT FASTER". trailer_full.mp4 is the -14 LUFS normalized trailer (trailer_orig.mp4 raw)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 12.23,     // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 11.18s: speech only, ends at 12.08)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names as on Steam)
      [0.9, "HINA FOUNDED DREAMIRL|IN TOULOUSE, FRANCE"],
      [3.62, "IN 2018"],
      [4.7, "GREW TO ABOUT|A DOZEN PEOPLE"],
      [6.62, "THEN WENT BACK|TO WORKING SOLO"],
      [8.12, "IF SCRABBLE AND|FACTORIO HAD A KID"],
      [10.22, "IT WOULD LOOK LIKE|HINA'S NEW GAME"],
    ],
  },
  // the trailer's audio was -17.6 LUFS over the clip: trailer.mp4 is trailer_orig.mp4 loudness-normalized to -14
  // (the clip now measures -14.9), so no v2.gain
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 16.3s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5 (the trailer's captions and logo are cut at the sides)
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // Dreamirl's two bigger games while the intro is about the studio ("Dreamirl" until "If Scrabble and Factorio")
  cards: [
    [1.76, 8.12, "exoblast.jpg", 15, 84, 50],          // Exoblast (Dreamirl, 2022, free, Mostly Positive)
    [1.96, 8.12, "covered/1760330.jpg", 67, 84, 50],   // Noreya: The Gold Project (Dreamirl, 2024, Mostly Positive)
  ],
};
