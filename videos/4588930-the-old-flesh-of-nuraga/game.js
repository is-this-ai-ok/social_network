// Per-game values for this deck (see the format1 skill). Title: The Old Flesh of Nuraga
window.GAME = {
  id: 4588930,
  name: "Old Flesh of Nuraga",           // short name: what the voiceover says and the outro types into search
  titleLines: ["THE OLD FLESH", "OF NURAGA"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["The Old Flesh of Nuraga"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$3.99",
  fullPrice: "$3.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 12,          // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  rating: { desc: "Very Positive", count: 151 },  // Steam purchases, 2026-10-16 (144 positive, 7 negative)
  playtime: "1–2 hours",  // store page claim; reviewer median 2.2h
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [3.89, "THE OLD FLESH|OF NURAGA."],
    [5.86, "YOU'RE STRANDED|IN THE DESERT|WITH YOUR GRANDPA."],
    [8.0, "RING A BELL TO FIND|WHAT'S BURIED|IN THE SAND,"],
    [10.35, "THEN CLEAN IT OFF."],
    [11.82, "SOME OF IT IS FOOD."],
    [13.02, "SOME OF IT IS CURSED."],
    [14.42, "AND GRANDPA KEEPS|TELLING YOU|TO DIG DEEPER."],
    [16.53, "IT'S ABOUT TWO HOURS|WITH MULTIPLE|ENDINGS,"],
    [19.06, "AND IT'S MORE|STORY THAN GAME,"],
    [20.44, "SO GO IN BLIND."],
  ],
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 2.17,          // the bill lands .33s later, on "fiver" (~2.50)
    trailer: 3.6,         // the pause 3.29-3.89 after "just dropped"
    rating: 3.89,         // the rating row appears -- with the title
    playtime: 16.9,       // the LENGTH row appears -- "about two hours"
    outro: 21.5,          // the pause 21.30-21.79 before "So go to Steam"
    steam: 22.13,         // double-click lands .14s later -- "Steam" (~22.28)
    search: 22.57,        // click .11s later -- "Search" (~22.67); typing done 23.03
    wishlist: 24.5,       // press lands .15s later -- "Wishlist" (~24.65)
    cart: 25.46,          // "cart" (~25.61)
    buy: 27.2,            // "buy" (~27.35)
  },
};
