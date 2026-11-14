// Per-game values for this video's deck (see the games-under-five skill). Title: Wizzy the Wood
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 3837450,
  name: "Wizzy the Wood",  // what the outro types into Steam's search
  storeLines: ["Wizzy the Wood"],
  price: "$4.99",
  fullPrice: "$4.99",
  rating: { desc: "1 user review", count: null },  // store page All Reviews row, Nov 13 2026 (not shown)
  playtime: "3–5 hours?",  // not shown; the two reviewers had 3.7 and 4.5 hrs on record, no store claim
  clipStart: 1.09,        // the creator's pick: the blur lifts (11.61s) at trailer 12s ("AND FULFILL THE OLD LEGEND?",
                          // then "LET'S BEGIN NOW!"); the clip ends at 29.6s, after "REVEAL THE WELL KEPT SECRETS"
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 11.61,     // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 10.56s: speech only, ends at 11.46)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names spelled as on Steam)
      [0.9, "LUKASZ CNOTA WRITES|SOFTWARE AT ERICSSON"],
      [3.96, "SINCE 2023, LUKASZ HAS|BEEN LEARNING"],
      [6.42, "EVERY PART OF|MAKING GAMES"],
      [7.62, "CODE, ANIMATION,|LEVELS AND STORY"],
      [10.14, "HERE'S THE FIRST"],
    ],
  },
  // trailer audio -15.9 LUFS over the clip: level with Boltz and Hammer these nails!, no gain needed
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 17s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5 (Wizzy and the trailer's captions sit centred)
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  cards: [],          // Wizzy the Wood is the developer's first game: no earlier games to show
};
