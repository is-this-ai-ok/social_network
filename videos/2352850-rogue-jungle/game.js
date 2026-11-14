// Per-game values for this deck (see the format1 skill). Title: Rogue Jungle
window.GAME = {
  id: 2352850,
  name: "Rogue Jungle",     // short name: what the voiceover says and the outro types into search
  titleLines: ["ROGUE JUNGLE"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Rogue Jungle"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$0.99",
  fullPrice: "$0.99",
  rating: { desc: "Positive", count: 23 }, // store page "All Reviews" row (Steam purchases), 2026-11-06
  playtime: "1–2 hours",  // store page: a run is 15–20 min; reviewers unlock everything in ~1–2h (one at 25h chasing the leaderboard)
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 11,          // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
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
  outro: 29.29,       // just after the reaction ends (20.7 + 8.44s voiceover.m4a, + a beat)
  end: 30.09,         // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .15,          // trailer volume once the info is up (15%, about -16.5 dB)
  reaction: [         // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word
    [20.94, "ROGUE JUNGLE."],  // word times: whisper-cli small.en on voiceover.m4a, + voice
    [21.76, "I WONDER HOW DEEP THE|MERGE MECHANIC WILL BE."],
    [24.2, "CAN YOU MERGE TWO|ALREADY MERGED WEAPONS"],
    [26.24, "TO HAVE A MEGA|MERGED WEAPON?"],
    [27.58, "THAT WOULD BE COOL."],
  ],
};
// clip: trailer.mp4 11s: just past a green-screen flash (~10s); card merges, fights, upgrades, a boss, booster packs to ~43s, then the end card
