// Per-game values for this video's deck (see the games-under-five skill). Title: Toys, Please!
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 5401670,
  name: "Toys, Please!",  // what the outro types into Steam's search
  storeLines: ["Toys, Please!"],
  price: "$3.99",
  fullPrice: "$3.99",
  rating: { desc: "No user reviews", count: null },  // not shown; Nov 13 2026: no Steam-purchase reviews counted yet,
                                                       // one positive review visible on the store (1.4 hrs)
  playtime: "1–2 hours?",  // not shown; no store claim (no timer, no fail state), the one reviewer had 1.4 hrs
  clipStart: 28.2,        // so the clip ends at 56.7s as the last packed gifts ride the conveyor out, just before
                          // the logo and "WISHLIST NOW" card: clipStart = 56.7 - (outro - trailer)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 8.83,      // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 7.78s: speech only, ends at 8.68)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names spelled as on Steam)
      [0.9, "KICKFLIP GAMES IS|A SOLO DEVELOPER"],
      [2.8, "FIRST GAME ON STEAM WAS|DRIFT SURVIVORS"],
      [4.78, "CAR COMBAT IN|NEON ARENAS"],
      [6.58, "NOW IT'S CHRISTMAS IN|THE TOY WAREHOUSE"],
    ],
  },
  // trailer audio -15.1 LUFS over the clip: level with Boltz and Hammer these nails!, no gain needed
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 20s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // Kickflip Games' earlier game under the captions from "Drift Survivors" until "Now it's Christmas"
  cards: [[3.82, 6.58, "drift_survivors.jpg", 18, 84, 99]],   // Drift Survivors (Mar 2026, $2.99, under 10 reviews)
};
