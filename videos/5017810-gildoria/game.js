// Per-game values for this deck (see the format1 skill). Title: Gildoria - Organize a Dragon's Hoard
window.GAME = {
  id: 5017810,
  name: "Gildoria",         // short name: what the voiceover says and the outro types into search
  titleLines: ["GILDORIA"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Gildoria - Organize a", "Dragon's Hoard"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  rating: { desc: "Very Positive", count: 102 }, // store page "All Reviews" row (Steam purchases), 2026-11-06
  playtime: "About 2 hours",  // nearly every reviewer finished in ~2h
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 9,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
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
  outro: 45.48,       // just after the reaction ends (20.7 + 24.63s voiceover.m4a, + a beat)
  end: 46.28,         // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .15,          // trailer volume once the info is up (15%, about -16.5 dB)
  reaction: [         // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word
    [20.71, "GILDORIA."],  // word times: whisper-cli small.en on voiceover.m4a, + voice
    [21.86, "I'M SEEING A LOT OF|ORGANIZING GAMES"],
    [23.55, "UNDER THE $5|PRICE POINT."],
    [25.1, "I COVERED PAVER,|DELETED WIKI,"],
    [27.03, "AND ALSO LOOKED AT|WAND & ORDER,"],
    [28.85, "BUNKER TIDY UP,|QUARANTINE LAB SORT."],
    [31.26, "I SEE WHY."],
    [32.05, "IF YOU LIKE LISTENING|TO PODCASTS"],
    [34.32, "AND DO THE DISHES|LIKE ME,"],
    [35.98, "THERE IS A SATISFYING|COMFORT AT THE END."],
    [38.01, "CHASING FOR THAT FEELING"],
    [39.25, "IN A DRAGON'S DEN, BUNKER,|LAB, MAGIC SHOP"],
    [41.92, "FEELS NATURAL AND KEEPS|THE PLAYERS COMING BACK."],
  ],
  cards: [           // the games named in the reaction: Steam header images (covered/), each from its name until "I see why"
    [25.74, 31.26, "covered/5120650.jpg", 4, 85, 55],  // Paver
    [26.19, 31.26, "covered/5204830.jpg", 62, 85, 55],  // Deleted Wiki
    [28.0, 31.26, "covered/4981570.jpg", 4, 114, 55],  // Wand & Order
    [28.85, 31.26, "covered/5212940.jpg", 62, 114, 55],  // Bunker Tidy Up
    [29.76, 31.26, "covered/5345490.jpg", 33, 143, 55],  // Quarantine Lab Sort
  ],
};
// clip: trailer.mp4 9s: just past the logo (~6–9s); gameplay runs to ~64s
