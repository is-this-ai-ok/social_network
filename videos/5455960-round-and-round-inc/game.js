// Per-game values for this video's deck (see the games-under-five skill). Title: Round and Round Inc.
window.GAME = {
  id: 5455960,
  name: "TODO",           // short name: the info card's title and what the outro types into Steam's search
  storeLines: ["TODO"],   // the outro's store title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",    // always the full price (discounts come and go)
  rating: { desc: "TODO", count: null },  // store page "All Reviews" row (Steam purchases); count stays null when Steam shows "N user reviews"
  playtime: "TODO",       // the info card's LENGTH, e.g. "2–3 hours" (store page claim / reviewer hours)
  clipStart: null,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
};

// The timeline in seconds from the start of the video (the preview runs on the wall clock), the
// gameplay crop, and the reaction's captions. voice/outro/end assume a 10s reaction until it's recorded.
window.GAME.v2 = {
  trailer: .7,        // intro → gameplay
  info: 18.7,         // 18s of gameplay (15–20), then the info panel; the trailer ducks
  voice: 20.7,        // the reaction voiceover starts (2s of info first)
  outro: 30.7,        // just after the reaction ends: voice + voiceover.m4a's length + .15
  end: 31.5,          // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .15,          // trailer volume once the info is up
  reaction: [],       // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word (after recording)
};
