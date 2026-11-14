// Per-game values for this deck (see the format1 skill). Title: Mycelarium
window.GAME = {
  id: 5181520,
  name: "Mycelarium",       // short name: what the voiceover says and the outro types into search
  titleLines: ["MYCELARIUM"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Mycelarium"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  rating: { desc: "Very Positive", count: 461 }, // store page "All Reviews" row (Steam purchases), 2026-11-06
  playtime: "2–5 hours",  // reviewer hours cluster 1.3–7.4; "a little over 2.5h to finish"
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 2,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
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
  info: 15.7,         // 15s of gameplay, then the info panel; the trailer ducks
  voice: 17.7,        // the reaction voiceover starts (2s of info first)
  outro: 23.72,       // just after the reaction ends (17.7 + 5.87s voiceover.m4a, + a beat)
  end: 24.52,         // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .15,          // trailer volume once the info is up (15%, about -16.5 dB)
  reaction: [         // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word
    [17.72, "MYCELARIUM."],  // word times: whisper-cli small.en on voiceover.m4a (the 14:44 retake), + voice
    [19.7, "MUSHROOMS ARE COOL,"],
    [20.77, "AND I WANT THEM TO THRIVE"],
    [21.91, "AND TAKE OVER|MY SCREEN."],
  ],
};
// clip: trailer.mp4 2s: the logo over gameplay until ~5s, gameplay (with the trailer's own captions) to ~29s, then the PLAY THE DEMO card
