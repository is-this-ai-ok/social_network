// Per-game values for this deck (see the format1 skill). Title: The Death Game Report
// Cues are timed to the creator's recording (the_death_game_report.wav -> voiceover.m4a).
window.GAME = {
  id: 5044770,
  name: "The Death Game Report",           // short name: what the voiceover says and the outro types into search
  titleLines: ["THE DEATH GAME", "REPORT"],  // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["The Death Game Report"],     // Steam store / suggestion title, 1-2 lines
  price: "$3.99",
  fullPrice: "$3.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 4,           // trailer.mp4 second the clip starts at (after the black title card); it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [3.35, "IT'S CALLED THE|DEATH GAME REPORT."],
    [5.45, "ONE REVIEWER BOUGHT|IT ON A WHIM,"],
    [7.6, "EXPECTING NOTHING."],
    [9.0, "THEIR WORDS:|'BOY, WAS I WRONG.'"],
    [11.15, "PLAYERS SAY THEY|LOST TRACK OF TIME"],
    [12.6, "AND PLAYED STRAIGHT|THROUGH TO THE END."],
    [14.1, "WHEN THE CLUES|FINALLY CLICKED,"],
    [15.85, "ONE GOT CHILLS|DOWN THEIR SPINE."],
    [18.05, "ANOTHER TEARED UP|READING THE STUDENTS'|LAST WORDS."],
    [20.5, "AND WHEN IT'S OVER,"],
    [21.65, "IT FEELS LIKE|FINISHING A MYSTERY|NOVEL IN ONE SITTING."],
    [25.05, "HEADS UP, THOUGH:"],
    [25.85, "IT'S JAPANESE-ONLY|FOR NOW."],
  ],
  forumTitle: "English version please?",  // typed into the new-discussion title after "ask"
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 1.92,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.2,         // cut to the trailer: the pause after "...just dropped"
    outro: 27.3,          // cut to the desktop: the pause before "So go to Steam"
    steam: 28.25,         // double-click lands .14s later -- "Steam"
    search: 28.82,        // search-bar click .11s later -- "Search"
    wishlist: 30.55,      // button press .15s later -- "Wishlist"
    ask: 31.85,           // Discussions press .15s later, forum opens and the title types -- "ask"
    post: 32.75,          // Post press .15s later -- "English version"
  },
};
