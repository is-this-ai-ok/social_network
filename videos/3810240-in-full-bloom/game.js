// Per-game values for this deck (see the format1 skill). Title: In Full Bloom
window.GAME = {
  id: 3810240,
  name: "In Full Bloom",    // short name: what the voiceover says and the outro types into search
  titleLines: ["IN FULL BLOOM"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["In Full Bloom"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$3.50",
  fullPrice: "$3.50",
  rating: { desc: "Positive", count: 29 }, // store page "All Reviews" row (Steam purchases), 2026-11-06
  playtime: "20–30 minutes",  // reviewer hours mostly 0.4–0.7; a reviewer cleared it in ~20 min
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 0,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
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
  outro: 32.68,       // just after the reaction ends (17.7 + 14.83s voiceover.m4a, + a beat)
  end: 33.48,         // outro holds .8s
  fill: 169,          // gameplay band height in screen px (frame is 135 wide): 135 = 1:1, 169 = 4:5, 240 = full 9:16
  top: 44,            // band top in screen px: leaves room above for the info panel, a little below
  focus: 50,          // horizontal crop position, % (0 = left edge of the trailer, 100 = right)
  duck: .15,          // trailer volume once the info is up (15%, about -16.5 dB)
  reaction: [         // [second, "LINE 1|LINE 2"]: the reaction's captions, each at its first word
    [17.79, "IN FULL BLOOM."],  // word times: whisper-cli small.en on voiceover.m4a, + voice
    [18.9, "I LOVE THIS ART STYLE."],
    [20.3, "PEN DRAWING LIKE SHADES"],
    [21.6, "AND DISTURBING FEELING"],
    [22.58, "YOU GET JUST BY|LOOKING AT IT."],
    [24.41, "TOTAL EYE PLEASER|FOR ME."],
    [26.38, "I HOPE THERE'S|MORE MECHANICS"],
    [27.88, "THAN DRAGGING FOOD INTO|THE BABY'S MOUTH."],
    [30.1, "HOWEVER, I WON'T MIND|JUST DOING THAT."],
  ],
};
// clip: trailer.mp4 is built from both Steam trailers (45s): trailer_announce.mp4 20–46s (sandbox, the "There is only one way." card ~6–8s, the town)
// then trailer_launch.mp4 18–37.5s (the room, the town; "It is on you." card ~36s), 0.4s crossfade at ~26s
