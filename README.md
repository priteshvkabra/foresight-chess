# Foresight

A free chess trainer. One short lesson a day, and one rule to use in your next real game.

By Pritesh Vijay Kabra.

## What it does

- 100 short stages: puzzles by topic, think-ahead training, openings, endings and playing without seeing the pieces
- Puzzles from World Championship matches, 1886 to 2024
- Guess the champion's moves through a full title match game
- Finds the mistakes in your own games and helps you fix them
- Brings back what you got wrong, so it sticks

## How it is built

Plain HTML, CSS and JavaScript. No build step, no server, no keys. The chess engine runs in the visitor's browser, so hosting stays free. Progress is saved in the browser.

## Run it on Vercel

Import this repository, choose the framework "Other", leave the build command empty, and deploy.

## Credits

- Engine: Stockfish 19 lite, packaged as [Stockfish.js](https://github.com/nmrugg/stockfish.js), GPLv3. Licence text is in `engine/`.
- Rules: [chess.js](https://github.com/jhlywa/chess.js), BSD 2-Clause.
- Puzzles: [Lichess open database](https://database.lichess.org), CC0.
- Pieces: Colin M.L. Burnett, CC BY-SA 3.0.
