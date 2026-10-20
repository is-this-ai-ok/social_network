// Per-game values for this deck (see the format1 skill). Title: Deleted Wiki: Clean Up the Lost Files
window.GAME = {
  id: 5204830,
  name: "Deleted Wiki",           // short name: what the voiceover says and the outro types into search
  titleLines: ["DELETED WIKI:", "CLEAN UP THE LOST FILES"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Deleted Wiki: Clean Up", "the Lost Files"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$3.99",
  fullPrice: "$3.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  rating: { desc: "Very Positive", count: 199 }, // Steam store page "All Reviews" row, Steam purchases only (checked 2026-10-15)
  playtime: "4–6 hours",  // finishers report ~4h; median reviewer playtime 6.0h
  clipStart: 7.4,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [3.0, "IT'S CALLED|DELETED WIKI."],
    [4.4, "VERY POSITIVE|ON STEAM, WITH NOT|ONE NEGATIVE REVIEW."],
    [7.5, "A VANDAL DELETED|EVERY ITEM FROM A|2007 FAN WIKI,"],
    [10.9, "AND YOU'RE THE|NEW MODERATOR."],
    [12.4, "DRAG EACH ITEM|OUT OF THE TRASH"],
    [13.75, "INTO ITS FOLDER,"],
    [14.6, "THEN ITS SUB-FOLDER,"],
    [15.65, "THEN ITS EXACT ROW."],
    [17.5, "SORTING EARNS POINTS,"],
    [18.3, "AND POINTS BUY|SCRIPTS THAT DO THE|SORTING FOR YOU."],
    [20.85, "MOST FINISH IN|ABOUT FIVE HOURS,"],
    [22.4, "AND SOME SAY THE|STORY MADE THEM CRY."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 1.76,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.0,        // cut to the trailer: the pause after "...just dropped"
    rating: 4.79,         // the ALL REVIEWS row pops in -- "Very Positive"
    playtime: 21.8,       // the LENGTH row pops in -- "five hours"
    outro: 24.25,          // cut to the desktop: the pause before "Go to Steam"
    steam: 24.73,          // double-click lands .14s later -- "Steam"
    search: 25.15,         // search-bar click .11s later -- "Search"
    wishlist: 26.41,       // button press .15s later -- "Wishlist"
    cart: 27.15,           // "cart"
    buy: 28.59,            // "buy"
  },
};
