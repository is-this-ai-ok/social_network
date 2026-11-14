// Per-game values for this video's deck (see the games-under-five skill). Title: Cowboy!Duel!
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
// trailer.mp4 is the store's second trailer ("game trailer2", fetch_assets.py --trailer 1): one duel start
// to finish. The first trailer is mostly black text cards between short shots, with no logo card.
window.GAME = {
  id: 4876560,
  name: "Cowboy!Duel!",   // what the outro types into Steam's search
  storeLines: ["Cowboy!Duel!"],
  price: "$2.39",
  fullPrice: "$2.39",
  rating: { desc: "1 user review", count: null },  // store page All Reviews row, Nov 13 2026 (not shown)
  playtime: "Short sessions",  // not shown; sampled reviewers had 0.3, 1.0 and 3.0 hrs on record
  clipStart: 17.8,        // so the clip ends at 46.3s on the comic "POP!OUT" burst as the spent shell flies, just
                          // before a white flash and the letterboxed "YOU WON THE DUEL" screen (its text settles
                          // at the far left, outside the 4:5 crop): clipStart = 46.3 - (outro - trailer)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 8.17,      // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 7.12s: speech only, ends at 8.02)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names spelled as on Steam)
      [0.9, "DEVELOPER|ZEYRANINDIVIDUAL"],
      [2.5, "IS BRAND NEW ON STEAM"],
      [3.76, "DON'T KNOW MUCH|ABOUT THEM"],
      [4.78, "BUT THEIR NEW GAME|REMINDED ME"],
      [5.98, "OF THIS SCENE FROM|BACK TO THE FUTURE"],
    ],
  },
  // the trailer's audio was quiet: trailer.mp4 is trailer_orig.mp4 loudness-normalized
  // (loudnorm -14): -21.6 → -15.4 over the clip, level with the other videos (a page can't play above 100%)
  // the creator's pick: the Wild Gunman scene from Back to the Future Part II (YouTube "Back to the Future -
  // It Is Wild Gunman", Top Clips, 0:14–0:21 = all of bttf_raw.mp4), sped up 1.5x to 4.7s and normalized to
  // -16 LUFS (bttf.mp4); it plays sharp over the band after the intro, the trailer silent under it
  insert: { src: "bttf.mp4", at: 8.17, until: 12.87 },
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  outro: 29.2,        // 30s in all: 15.8s of trailer after the film clip
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5 (the crosshair and revolver sit centred)
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  cards: [],          // Cowboy!Duel! is the developer's first game: no earlier games to show
};
