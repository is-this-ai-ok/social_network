// Per-game values for this deck (see the format1 skill). Title: Paver: Tidy Up Together
window.GAME = {
  id: 5120650,
  name: "Paver: Tidy Up Together", // short name: what the voiceover says and the outro types into search
  titleLines: ["PAVER:", "TIDY UP TOGETHER"], // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Paver: Tidy Up Together"], // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  rating: { desc: "Very Positive", count: 396 }, // Steam store page "All Reviews" row, shown under the title (checked 2026-10-07)
  clipStart: 8.5,         // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [2.6, "IT'S CALLED PAVER:|TIDY UP TOGETHER."],
    [4.22, "VERY POSITIVE|ON STEAM, WITH|396 REVIEWS."],
    [6.62, "FOUR THOUSAND|PAVING STONES,"],
    [7.67, "AND YOU PUT|EVERY ONE BACK."],
    [8.7, "SOUNDS LIKE A CHORE."],
    [9.5, "BUT A REAL-LIFE TILER|PLAYS IT TO UNWIND|AFTER WORK."],
    [11.85, "PLAYERS SAY THEY|FALL INTO A FLOW,"],
    [13.11, "AND THEN, POOF,|IT'S DONE."],
    [14.32, "ONE ONLY STOPPED|TO EAT AND GO|TO THE BATHROOM."],
    [16.1, "BRING A FRIEND,|THOUGH, AND IT|GETS HEATED:"],
    [18.02, "ONE COUPLE SPENT|TWO HOURS ARGUING"],
    [19.35, "OVER WHICH WAY A|TILE LOOKS PRETTIER."],
    [20.82, "AND WHEN THAT LAST|STONE DROPS IN,"],
    [22.01, "ONE PLAYER GOT|GOOSEBUMPS"],
    [22.93, "JUST LOOKING AT|WHAT THEY'D BUILT."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 1.56,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 2.78,        // cut to the trailer: the pause after "...just dropped"
    rating: 4.22,         // the rating row pops in under the title -- "Very Positive"
    outro: 24.18,         // cut to the desktop: the pause before "Go to Steam"
    steam: 24.5,          // double-click lands .14s later -- "Steam"
    search: 24.91,        // search-bar click .11s later -- "Search"
    wishlist: 26.36,      // button press .15s later -- "Wishlist"
    cart: 27.02,          // "cart"
    buy: 28.48,           // "buy"
  },
};
