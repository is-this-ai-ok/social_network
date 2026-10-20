// Per-game values for this deck (see the format1 skill). Title: Tinker Shot
window.GAME = {
  id: 3351280,
  name: "Tinker Shot",    // short name: what the voiceover says and the outro types into search
  titleLines: ["TINKER SHOT"],   // trailer top bar, 1-2 uppercase lines of ~21 chars (bold sans; longer lines shrink to fit)
  storeLines: ["Tinker Shot"],   // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.99",
  fullPrice: "$4.99",
  discount: 0,            // always 0: the deck shows the full price (discounts come and go)
  clipStart: 8,           // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds (to 32.5: shots 8-10, cards 13-19, shots 20-25, victory/relic/map/shop 26-33)
  captions: [            // under the trailer: [voiceover second, "LINE 1|LINE 2"], each up until the next
    [5.38, "TINKER SHOT."],
    [6.35, "PULL BACK AND FLING|EVERY SHOT|ALONG AN ARC,"],
    [8.75, "JUST LIKE|ANGRY BIRDS,"],
    [9.83, "AND USE THE LEVEL'S|PHYSICS TO REACH|THE ENEMIES."],
    [12.25, "BUT EVERY SHOT IS|BUILT FROM CARDS."],
    [14.26, "STACK MODIFIERS,|LIKE SHOTS THAT|STICK TO WALLS,"],
    [16.76, "AND THE RIGHT COMBO|CLEARS THE|WHOLE SCREEN."],
    [19.23, "BETWEEN FIGHTS,|YOU CLIMB A|SLAY THE SPIRE MAP"],
    [21.77, "OF BATTLES, SHOPS,|CAMPS AND BOSSES."],
    [24.81, "IT'S ROUGH AROUND|THE EDGES,"],
    [25.96, "AND ENEMIES SOAK UP|A LOT OF DAMAGE."],
    [27.98, "BUT THAT ITCH?|SCRATCHED."],
  ],
  rating: { desc: "Very Positive", count: 51 },  // Steam purchases, 2026-10-16
  itch: { name: "Angry Birds + Slay the Spire", logo: "itch_logo.png" },  // two big games, one composite logo in this folder (ANGRY BIRDS wordmark from Angry Birds VR's Steam logo + Slay the Spire's Steam logo)
  cues: {                 // seconds into voiceover.m4a (the trimmed file, sped up 1.05x)
    itch: 1.45,           // the money bag starts itching (wiggle, itch rays) -- just before "Scratch" (1.78)
    scratch: 1.70,        // the back scratcher rakes; the dialog opens .75s later -- on "Angry Birds" (2.44)
    rating: 5.45,         // the rating row appears -- with the title, "Tinker Shot"
    trailer: 5.15,        // cut to the trailer: the pause after "...for a fiver" (5.00-5.33)
    outro: 29.69,         // cut to the desktop: the pause before "Go to Steam" (29.56-29.82)
    steam: 30.14,         // double-click lands .14s later -- "Steam" (30.29)
    search: 31.07,        // search-bar click .11s later -- "Search" (31.17)
    wishlist: 32.12,      // button press .15s later -- "Wishlist" (32.27)
    cart: 32.89,          // "cart" (33.04)
    buy: 34.60,           // "buy" (34.75)
  },
};
