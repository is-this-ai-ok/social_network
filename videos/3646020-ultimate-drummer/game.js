// Per-game values for this deck (see the format1 skill). Title: Ultimate Drummer
window.GAME = {
  id: 3646020,
  name: "Ultimate Drummer", // short name: what the voiceover says and the outro types into search
  titleLines: ["ULTIMATE DRUMMER"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Ultimate Drummer"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$5.99",
  fullPrice: "$5.99",
  rating: { desc: "Very Positive", count: 180 }, // store page "All Reviews" row (Steam purchases), 2026-11-06
  playtime: "2–3 hours",  // store page: "2-3 hours of gameplay"; reviewers logged 0.5–6.2h
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 4,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [],           // under the trailer: [[voiceover second, "LINE 1|LINE 2"], ...], ~21 chars/line, bold sans like titleLines
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: null,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: null,        // cut to the trailer: the pause after "...just dropped"
    outro: null,          // cut to the desktop: the pause before "Go to Steam"
    steam: null,          // double-click lands .14s later -- "Steam"
    search: null,         // search-bar click .11s later -- "Search"
    wishlist: null,       // button press .15s later -- "Wishlist"
    cart: null,           // "cart"
    buy: null,            // "buy"
  },
};

// v2 layout (index_v2.html, rendered by src/render_video_v2.js): the timeline in seconds from the start
// of the video (the preview runs on the wall clock), the gameplay crop, and the reaction's captions.
window.GAME.v2 = {
  trailer: .7,        // intro → gameplay
  info: 18.7,         // 18s of gameplay, then the info panel; the trailer ducks
  voice: 20.7,        // the reaction voiceover starts (2s of info first)
  outro: 33.14,       // just after the reaction ends (20.7 + 12.29s voiceover.m4a, + a beat)
  end: 33.94,         // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .15,          // trailer volume once the info is up (15%, about -16.5 dB)
  reaction: [         // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word
    [21.1, "ULTIMATE DRUMMER."],  // word times: whisper-cli small.en on voiceover.m4a, + voice
    [22.27, "I'M MORE CURIOUS|HOW THIS WORKS,"],
    [24.16, "ESPECIALLY THE|SEQUENCER."],
    [25.7, "READING THE REVIEWS,"],
    [27.04, "THE SEQUENCER IS|FOR 8 PUZZLES"],
    [29.07, "AND THE REST|IS PLATFORMING."],
    [30.7, "BUT HOW DO YOU PLATFORM|AS A SITTING DRUMMER?"],
  ],
};
// clip: trailer.mp4 4s: gameplay to ~44s (a white flash ~29–31s), then the title card
