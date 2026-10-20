// Per-game values for this deck (see the format1 skill). Title: Deadzoned
window.GAME = {
  id: 1602620,
  name: "Deadzoned",         // short name: what the voiceover says and the outro types into search
  titleLines: ["DEADZONED"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Deadzoned"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 0,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds (to 21.05 of 22.8; the bonus card game is 13-20)
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [5.16, "DEADZONED."],
    [5.99, "A TURN BASED|ROGUELIKE"],
    [7.30, "IN A RUINED|FAR FUTURE,"],
    [8.93, "WHERE NOTHING MOVES|UNTIL YOU DO."],
    [10.79, "SCAVENGE LOST TECH,|HACK TERMINALS,"],
    [12.47, "AND BLAST MUTANTS,|BANDITS|AND CULTISTS."],
    [15.65, "LEVEL UP,|PICK YOUR TALENTS,"],
    [17.90, "AND LOOT|A PILE OF GUNS,"],
    [19.26, "BECAUSE THEY|ALL BREAK."],
    [21.07, "THERE'S NO|OPEN WORLD|AND NO STORY."],
    [22.85, "BUT A RUN FITS|IN AN EVENING,"],
    [24.78, "NOT A|WHOLE MONTH."],
  ],
  rating: { desc: "Very Positive", count: 99 },  // Steam purchases, 2026-10-13
  itch: { name: "Caves of Qud", logo: "itch_logo.png" },  // the big game: name, and its official logo (in this folder)
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    itch: 1.75,           // the money bag starts itching (wiggle, itch rays) -- just before "Scratch"
    scratch: 2.08,        // the back scratcher rakes; the dialog opens .75s later -- aim it at the big game's name
    rating: 5.16,         // the rating row appears -- with the title
    trailer: 4.85,        // cut to the trailer: the pause after "...for a fiver"
    outro: 25.9,          // cut to the desktop: the pause before "Go to Steam"
    steam: 26.5,          // double-click lands .14s later -- "Steam"
    search: 26.95,         // search-bar click .11s later -- "Search"
    wishlist: 28.09,       // button press .15s later -- "Wishlist"
    cart: 28.97,           // "cart"
    buy: 30.62,            // "buy"
  },
};
