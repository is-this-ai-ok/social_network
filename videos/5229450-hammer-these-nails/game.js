// Per-game values for this video's deck (see the games-under-five skill). Title: Hammer these nails!
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 5229450,
  name: "Hammer these nails!",  // what the outro types into Steam's search
  storeLines: ["Hammer these nails!"],
  price: "$3.99",
  fullPrice: "$3.99",
  rating: { desc: "Positive", count: 44 },  // not shown
  playtime: "About 1.5 hours",              // not shown; reviewers: "Done in 100mins", "Fun little 1,5h game"
  clipStart: 24,          // so the clip ends at 52.5s, on the nail storm as the logo fades in (before "Available November 5"): 52.5 - (outro - trailer)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 11.75,     // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 10.7s: speech only, ends at 11.6)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names spelled as on Steam)
      [0.9, "PIPAPOU IS A|SOLO DEVELOPER"],
      [2.42, "WHO LOVES|GAME JAMS"],
      [3.62, "ARROGUE WAS THE FIRST"],
      [4.82, "A ROGUELIKE ABOUT|SHOOTING ARROWS"],
      [6.5, "SIMULTREE STARTED|AS A GAME JAM"],
      [8.12, "AND WENT|VERY POSITIVE"],
      [9.56, "NOW, TEN THOUSAND NAILS"],
    ],
  },
  gain: .8,           // trailer audio -2 dB: the rendered gameplay (the loud nail-storm finale) measured -12.2 LUFS, the others -13.7 to -15.9
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 16.9s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // PIPAPOU's two earlier games side by side under the captions, each popping in as it's named
  // until "Now, ten thousand nails"
  cards: [
    [3.62, 9.56, "arrogue.jpg", 15, 84, 50],    // Arrogue (2025, Mostly Positive, Early Access)
    [6.5, 9.56, "simultree.jpg", 67, 84, 50],    // Simultree (2026, Very Positive)
  ],
};
