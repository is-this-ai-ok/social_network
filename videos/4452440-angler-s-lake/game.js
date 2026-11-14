// Per-game values for this video's deck (see the games-under-five skill). Title: Angler's Lake
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 4452440,
  name: "Angler's Lake",  // what the outro types into Steam's search
  storeLines: ["Angler's Lake"],
  price: "$4.99",
  fullPrice: "$4.99",
  rating: { desc: "1 user reviews", count: null },  // not shown; store page "All Reviews" row, Nov 13 2026
  playtime: "Short sessions",  // not shown; the store page sells "short, relaxing sessions", no reviewer hours yet
  clipStart: 4.5,         // so the clip ends at 33s, on a "WHAT A CATCH!" whitefish card, before the shop menu (33.5s): 33 - (outro - trailer).
                          // The trailer's own logo (53.5s) sits in the left of the frame and would be cut by the 4:5 crop
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 9.81,      // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 8.76s: speech only, ends at 9.66)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition)
      [0.9, "GREAT OAK GAMES IS|A STUDIO FROM"],
      [2.34, "MONTEVIDEO, URUGUAY"],
      [3.9, "THEY MADE KARTOGRAPH,|A UNITY TOOL"],
      [5.58, "THAT GENERATES LEVELS"],
      [6.72, "FOR OTHER|DEVELOPERS' GAMES"],
      [8.52, "THIS IS THEIR FIRST GAME"],
    ],
  },
  // trailer audio -16.1 LUFS over the clip: within range of -14, no gain or normalizing needed
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 18.2s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  cards: [],          // no earlier Steam games: Great Oak Games' track record is a Unity tool (Kartograph)
};
