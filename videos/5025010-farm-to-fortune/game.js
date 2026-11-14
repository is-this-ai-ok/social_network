// Per-game values for this deck (see the format1 skill). Title: Farm to Fortune
window.GAME = {
  id: 5025010,
  name: "Farm to Fortune",  // short name: what the voiceover says and the outro types into search
  titleLines: ["FARM TO FORTUNE"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Farm to Fortune"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$2.99",
  fullPrice: "$2.99",
  rating: { desc: "Very Positive", count: 224 }, // Steam search row 2026-11-06 (all purchases); refresh from appreviews purchase_type=steam before render
  playtime: "4–5 hours",  // full upgrade tree in ~3–4h per reviewers; 100% runs go 10h+
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 0,         // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [],           // under the trailer: [[voiceover second, "LINE 1|LINE 2"], ...], ~21 chars/line, bold sans like titleLines
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: null,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: null,        // cut to the trailer: the pause after "...just dropped"
    rating: null,         // the ALL REVIEWS row pops in -- with the title
    playtime: null,       // the LENGTH row pops in -- on the length line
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
// The reaction (voiceover.m4a, 8.44s, from prep_voice.py) starts at `voice`, 2s after the info card.
window.GAME.v2 = {
  trailer: .7,        // intro → gameplay
  info: 18.7,         // 18s of gameplay, then the info panel; the trailer ducks
  voice: 20.7,        // the reaction voiceover starts (2s of info first)
  outro: 29.4,        // just after the reaction ends (20.7 + 8.44s, + a beat)
  end: 30.2,          // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .25,          // trailer volume once the info is up (kept at 25%: the rendered 5025010.mp4 was approved at this level)
  reaction: [         // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word
    [20.74, "FARM TO FORTUNE."],          // word times: whisper-cli small.en on voiceover.m4a, + voice
    [21.99, "IT LOOKS LIKE ONE|OF THOSE GAMES"],
    [23.04, "MY WIFE PLAYS|ON HER PHONE."],
    [24.30, "I ALWAYS WANTED|TO TRY THEM,"],
    [25.74, "BUT NEVER LIKED|THE ADS"],
    [26.82, "AND MONETIZATION."],
    [27.98, "NOW I CAN."],
  ],
};
