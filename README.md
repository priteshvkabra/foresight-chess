# Foresight

Free chess training for people who have played for years and want to know how good they can get.

By Pritesh Vijay Kabra.

## What it does

- **Seven short sessions.** One clear next step each time, from reading a title game to reviewing your own
- **Lesson library.** Foundations, openings, tactics, checkmates, attack, strategy, endings, thinking and master games
- **67 opening courses.** 20 in depth and 47 short lessons, each with challenges
- **Championship matches.** 23 title games from 1892 to 2026 to read, play by ear and call from memory
- **Play like a champion.** Find the moves the world champions found
- **A level for every puzzle topic.** Practise one and watch it move. What you miss comes back
- **Warm-up and review.** Five minutes before you play, and your mistakes after

Every move is numbered and spoken aloud, for both sides. Works offline once opened.

## How it is built

Plain HTML, CSS and JavaScript. No build step, no server, no keys. The chess engine runs in the visitor's browser, so hosting stays free. Progress is saved in the browser.

## Run it on Vercel

Import this repository, choose the framework "Other", leave the build command empty, and deploy.

## Credits

- Engine: Stockfish 19 lite, packaged as [Stockfish.js](https://github.com/nmrugg/stockfish.js), GPLv3. Licence text is in `engine/`.
- Rules: [chess.js](https://github.com/jhlywa/chess.js), BSD 2-Clause.
- Lesson positions: moves from World Championship and champions’ games, checked with Stockfish 18.
- Voice: recorded with [Kokoro](https://github.com/hexgrad/kokoro), Apache 2.0.
- Puzzles: [Lichess open database](https://database.lichess.org), CC0.
- Pieces: Colin M.L. Burnett, CC BY-SA 3.0.
