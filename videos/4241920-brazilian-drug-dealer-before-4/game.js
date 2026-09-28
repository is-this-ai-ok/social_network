// Per-game values for this deck (see the format1 skill). Title: BRAZILIAN DRUG DEALER BEFORE 4: DEMONS FROM THE PORTAL TO HELL I OPENED ARE STILL IN THE FAVELA AND NOW I HAVE TO SAVE MAMADAS FROM RONALDO
window.GAME = {
  id: 4241920,
  name: "Brazilian Drug Dealer Before 4",           // short name: what the voiceover says and the outro types into search
  titleLines: ["BRAZILIAN DRUG", "DEALER BEFORE 4"],  // trailer top bar, 1-2 lines of <=21 chars, 5x7 bitmap font (A-Z 0-9 space $.,'":/-!?>)
  storeLines: ["Brazilian Drug Dealer", "Before 4"],  // Steam store / suggestion / cart title, 1-2 lines
  price: "$4.49",
  fullPrice: "$4.99",
  discount: 10,           // percent; 0 = no badge or strike-through
  clipStart: 18,          // trailer.mp4 second the clip starts at; it runs for (outro - trailer) seconds
  cues: {                 // seconds into voiceover.m4a (the trimmed file)
    fiver: 2.02,          // the bill drops (lands .33s later) -- aim the landing at "fiver"
    trailer: 3.3,         // cut to the trailer: the pause after "...just dropped"
    outro: 19.55,         // cut to the desktop: the pause before "Go to Steam"
    steam: 20.1,          // double-click lands .14s later -- "Steam"
    search: 20.55,        // search-bar click .11s later -- "Search"
    wishlist: 23.2,       // button press .15s later -- "Wishlist"
    cart: 24.1,           // "cart"
    buy: 25.45,           // "buy"
  },
};
