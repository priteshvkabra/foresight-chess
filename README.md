# Foresight Chess

Get better at chess, a few puzzles a day. Each one is picked for your level, and each answer is explained. Free, no ads.

For people who already know the moves but never trained.

By Pritesh Vijay Kabra.

## What it does

- **See what is here first.** Home shows it all: puzzles, a chess computer, your lost games, championship matches, openings and endings. No sign-up, nothing to finish first
- **One number.** Your puzzle rating moves as you play, up to 3000. It is not a game rating
- **A mix that fits you.** Mostly puzzles at your strength, with today's position, moves from big matches, endings against the engine, and the ones you missed
- **Look back.** Recent positions, the missed ones first. Play any of them again
- **Home.** Your rating, six skills from strongest to weakest, the next puzzle, and practice for the weakest
- **The reason, every time.** After each puzzle: what the move does in that exact position
- **Your progress is yours.** Saved on your device. A private link brings it back on any phone or computer
- **32,031 puzzles.** Picked a little above your level. Only the ones near you are downloaded, and they work offline
- **Games.** Warm up before you play. After it, pick a lost game with your Chess.com username, or paste one, and fix the moves that cost you
- **Picture the move.** Now and then a move is written and the pieces stay still. See the board in your head, then answer
- **Practice by topic.** Six skills, 20 openings in depth and 47 short ones, strategy, endings, and 23 title games from 1892 to 2026

Pieces land with the sound of wood on wood. Championship games can be heard move by move, from start to finish. Works offline once opened.

## How it is built

Plain HTML, CSS and JavaScript. No build step, no server, no keys. The chess engine runs in the visitor's browser, so hosting stays free. Progress is saved in the browser.

## Run it on Vercel

Import this repository, choose the framework "Other", leave the build command empty, and deploy.

## Credits

- Engine: Stockfish 19 lite, packaged as [Stockfish.js](https://github.com/nmrugg/stockfish.js), GPLv3. Licence text is in `engine/`.
- Rules: [chess.js](https://github.com/jhlywa/chess.js), BSD 2-Clause.
- Champions’ positions: from World Championship and other master games, checked with Stockfish 18.
- Wooden sounds: [Kenney, Impact Sounds](https://kenney.nl/assets/impact-sounds), CC0.
- Voice: recorded with [Kokoro](https://github.com/hexgrad/kokoro), Apache 2.0.
- Puzzles: [Lichess open database](https://database.lichess.org), CC0.
- Pieces: Colin M.L. Burnett, CC BY-SA 3.0.
- Lost games: [Chess.com public data](https://www.chess.com/announcements/view/published-data-api), asked for by the visitor's own browser. Foresight Chess is not affiliated with Chess.com.
