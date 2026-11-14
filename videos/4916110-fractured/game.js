// Per-game values for this deck (see the format1 skill). Title: Fractured
window.GAME = {
  id: 4916110,
  name: "Fractured",        // short name: what the voiceover says and the outro types into search
  titleLines: ["FRACTURED"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Fractured"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$1.99",
  fullPrice: "$1.99",
  rating: { desc: "3 user reviews", count: null }, // store page "All Reviews" row (Steam purchases), 2026-11-06 -- too few for a score yet
  playtime: "About 1 hour",  // 2 of the 3 reviews: ~1 hour; reviewer hours 0.7–2.8
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 12,          // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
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
  outro: 27.32,       // just after the reaction ends (17.7 + 9.47s voiceover.m4a, + a beat)
  end: 28.12,         // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .15,          // trailer volume once the info is up (15%, about -16.5 dB)
  reaction: [         // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word
    [17.78, "FRACTURED."],  // word times: whisper-cli small.en on voiceover.m4a, + voice
    [19.1, "THE MAJOR THEME|OF THIS GAME"],
    [20.26, "IS FRACTURED SIBLINGS."],
    [21.9, "THAT'S A TOPIC|I WANT TO THINK ABOUT."],
    [23.7, "WRAP IT UP WITH PUZZLES"],
    [25.13, "AND YOU GOT|MY ATTENTION."],
  ],
};
// clip: trailer.mp4 12s: past both studio logos (0–2s, 10–12s); gameplay to ~36s, then the FRACTURED title card
