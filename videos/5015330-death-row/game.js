// Per-game values for this video's deck (see the games-under-five skill). Title: Death Row
// 500 FINGER FILLET's format: dev intro over the blurred trailer → the trailer runs to the outro, which
// clicks the header image. No info card or reaction (no v2.info), so rating / playtime aren't shown.
window.GAME = {
  id: 5015330,
  name: "Death Row",      // what the outro types into Steam's search
  storeLines: ["Death Row"],
  price: "$2.99",
  fullPrice: "$2.99",
  rating: { desc: "No user reviews", count: null },  // not shown; released Nov 13 2026, no reviews yet
  playtime: "Unknown",    // not shown; Early Access, co-op only, no reviewer hours yet
  clipStart: 0,           // the creator's pick: the trailer starts from 0:00 as the blur lifts. trailer.mp4 = trailer_full.mp4
                          // 13–22.53s (blurred under the dev intro) then trailer_full.mp4 from 0:00, a hard cut at 9.53s = the
                          // unblur (video 10.23s); the clip ends at trailer 19s, on the prisoners at the table (no logo now).
                          // trailer_full.mp4 is the store's trailer as downloaded (v2.gain .65 turns it down)
};

window.GAME.v2 = {
  trailer: .7,        // intro → the trailer, blurred under the dev intro
  dev: {
    voice: .9,        // devintro.m4a starts
    end: 10.23,     // the blur clears and the trailer comes up to full (devintro.m4a trimmed to 9.18s: speech only, ends at 10.08)
    duck: .15,        // trailer volume under the dev intro
    captions: [       // voice + each chunk's first word (macOS speech recognition; names as on Steam)
      [0.9, "DYNAMIC DICE MAKES|RELAXING SIMULATORS"],
      [3.1, "LIKE THE RESTAURANT|TYCOON SERVICE PLEASE"],
      [5.44, "AND THE MALL ORGANIZER|MEGASTORE CHAOS"],
      [7.66, "THEIR NEW ONE IS|A LITTLE DIFFERENT"],  // draft C's "Their" (the recognizer heard "The")
    ],
  },
  outroClick: "header",  // outro: no price or Add to Cart; the pointer clicks the header image
  gain: .65,          // trailer audio -3.7 dB: the clip measured -10.3 LUFS (peak +0.1 dBFS), target about -14
  outro: 29.2,        // 30s in all: 17.3s of gameplay after the blur
  end: 30,
  fill: 169,          // gameplay band height in screen px: 169 = 4:5 (the logo is a little wider than the crop)
  top: 44,
  focus: 50,
  reaction: [],       // no reaction in this format
  // Dynamic Dice's two earlier paid games side by side under the captions, each popping in as it's named
  // until "Their new one is a little different"
  cards: [
    [4.6, 7.66, "covered/3669600.jpg", 15, 84, 50],   // Service Please (Mar 2026, Mostly Positive)
    [6.46, 7.66, "covered/5113530.jpg", 67, 84, 50],   // Megastore Chaos (Sep 2026, Mixed)
  ],
};
