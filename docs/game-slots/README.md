# Game Night Jackpot

A slot machine that picks the group's next Steam game. Drag a token from the cup into the slot;
three in a row wins, and the cartridge's hologram links to the game's Steam page.

- **Games:** `games.js`. Posters are `img/<appid>.jpg` at 400x600 (Steam's `library_600x900`, or a
  tall version built from the wide capsule for games that don't have one).
- **Odds:** `MATCH_ODDS` at the top of `app.js`. Wheel 1 is always fair; from try 3 wheels 2 and 3
  lean toward it, and try 5 always wins.
- **Art and sound** are all CSS, SVG, canvas and Web Audio. No asset files besides the posters and the Steam logo.

Run it by opening `index.html`. It is published by the repo's GitHub Pages site, which serves `docs/` from `main`.
