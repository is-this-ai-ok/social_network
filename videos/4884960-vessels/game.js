// Per-game values for this deck (see the format1 skill). Title: VESSELS: Noiret Mansion
window.GAME = {
  id: 4884960,
  name: "Vessels Noiret Mansion",           // short name: what the voiceover says and the outro types into search
  titleLines: ["VESSELS:", "NOIRET MANSION"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["VESSELS: Noiret Mansion"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 22.7,        // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds (to 41.9; text cards at 30.0-33.0 and 36.0-39.1)
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [4.91, "VESSELS:|NOIRET MANSION."],
    [6.17, "A CURSED MANSION,|LOCKED DOORS,"],
    [7.57, "AND KEYS, NOTES|AND PUZZLES|TO OPEN THEM."],
    [9.45, "YOU START|WITH A KNIFE,"],
    [10.59, "THEN FIND A HANDGUN|AND A SHOTGUN,"],
    [12.48, "AND THE AMMO NEVER|FEELS LIKE ENOUGH."],
    [14.74, "SOMETHING STALKS|THE HALLS,"],
    [15.81, "BOSSES WAIT|AT THE END,"],
    [16.86, "AND THE CUTSCENES|LOOK STRAIGHT OFF|A PS1 DISC."],
    [20.29, "IT'S FIRST PERSON,"],
    [21.29, "AND IT'S ABOUT|THREE HOURS,"],
    [22.29, "BUT THAT MANSION|FEELING?|IT'S HERE."],
  ],
  rating: { desc: "Very Positive", count: 91 },  // Steam purchases, 2026-10-08
  playtime: "2–3 hours",  // reviewer median 2.8h; several say ~2–3h
  itch: { name: "Resident Evil", logo: "itch_logo.png" },  // the big game: name, and its official logo (in this folder)
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    itch: 1.65,           // the money bag starts itching (wiggle, itch rays) -- just before "Scratch"
    scratch: 2.05,        // the back scratcher rakes; the dialog opens .75s later -- "PS1" (dialog lands on "Resident Evil itch")
    rating: 4.95,         // the rating row appears -- when the voiceover mentions reviews (or with the title)
    playtime: 21.7,       // the LENGTH row -- "about three hours"
    trailer: 4.65,        // cut to the trailer: the pause after "...for a fiver"
    outro: 23.82,         // cut to the desktop: the pause before "Go to Steam"
    steam: 24.45,         // double-click lands .14s later -- "Steam"
    search: 24.95,        // search-bar click .11s later -- "Search"
    wishlist: 26.42,       // button press .15s later -- "Wishlist"
    cart: 26.89,          // "cart"
    buy: 28.69,           // "buy"
  },
};
