# Foresight Chess

Get better at chess, a few puzzles a day. Each one is picked for your level, and each answer is explained. Free, no ads.

For people who already know the moves but never trained.

By Pritesh Vijay Kabra.

## What it does

- **Opens on a puzzle.** Next brings the next one in the same place. No sign-up, nothing to finish first
- **One number.** Your puzzle rating moves as you play, up to 3000. It is not a game rating
- **A mix that fits you.** Mostly puzzles at your strength, with today's position, moves from big matches, endings against the engine, and the ones you missed
- **Progress.** Your rating, six skills from strongest to weakest, and one button to practise the weakest
- **Your mistakes.** One page for everything you missed: puzzles, lessons and your own games
- **The reason, every time.** After each puzzle: what the move does in that exact position
- **Your progress is yours.** Saved on your device. A private link brings it back on any phone or computer
- **32,031 puzzles.** Picked a little above your level. Only the ones near you are downloaded, and they work offline
- **Games.** Warm up, play the computer, or fix a game you lost, with your Chess.com username or a pasted game
- **Picture the move.** Now and then a move is written and the pieces stay still. See the board in your head, then answer
- **Practice by topic.** Six skills, 20 openings in depth and 47 short ones, strategy, endings, and 23 championship games from 1892 to 2026

Pieces land with the sound of wood on wood. Championship games can be heard move by move, from start to finish. Works offline once opened.

## How it is built

Plain HTML, CSS and JavaScript. No framework, no build step, no server, no keys. The chess engine runs in the visitor's browser, so hosting stays free. Progress is saved in the browser.

## Run it on Vercel

Import this repository, choose the framework "Other", leave the build command empty, and deploy.

## Tests

`npm install`, `npx playwright install chromium webkit`, then `npm test`. Every puzzle and game is replayed, and the app is played in the engines of Chrome and Safari. GitHub runs the same on every push.

## Licence

The code is free under the [GNU GPL, version 3](LICENSE), like the engine it uses. What is borrowed keeps its own licence, listed below.

## Credits

- Engine: Stockfish 19 lite, packaged as [Stockfish.js](https://github.com/nmrugg/stockfish.js), GPLv3. Licence text is in `engine/`.
- Rules: [chess.js](https://github.com/jhlywa/chess.js), BSD 2-Clause.
- Champions’ positions: from World Championship and other master games, checked with Stockfish 18.
- Wooden sounds: [Kenney, Impact Sounds](https://kenney.nl/assets/impact-sounds), CC0.
- Voice: recorded with [Kokoro](https://github.com/hexgrad/kokoro), Apache 2.0.
- Puzzles: [Lichess open database](https://database.lichess.org), CC0.
- Pieces: Colin M.L. Burnett, CC BY-SA 3.0.
- Lost games: [Chess.com public data](https://www.chess.com/announcements/view/published-data-api), asked for by the visitor's own browser. Foresight Chess is not affiliated with Chess.com.
