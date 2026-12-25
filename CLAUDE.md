# Foresight Chess: what it is, how it is built, and why

Read this before changing anything. README.md is for visitors. LOG.md is the release history. This file is for whoever builds next.

Live: https://foresight-chess.vercel.app
Private copy inside Claude: https://claude.ai/artifact/31npoLDKUpmEvDacy9Gkxs
Owner: Pritesh Vijay Kabra

## Where it stands (25 December 2026)

Foresight-49 is live and finished. No known open bugs. From here on only fix what real people run into: no new features unless the owner asks.

For every report: repeat it first, on the size and in the engine it came from. Find the cause. Look for the same fault on every other screen. Fix it once, in shared code. Add a test. Then follow "Before every release".

Still to be tried by hand: a real Android phone with sound, an iPhone Home Screen with a rating, and whether people come back the next day.

## The idea

**The rule: people use their brain for chess and nothing else.** Every screen works the same way and needs no thinking. Players are people who have played for years but never trained, from children to grandparents.

A free app for people who have played chess for years but never trained. They know the moves and have good instincts. They may not know the words: pin, skewer, deflection, calculation. It helps them find out whether chess is just a game for them, or something more. Serious ones should then move on to books and a coach. The app is the bridge, not the academy.

The test for every feature: would a grandmaster hand this to his own family to see if their interest is real?

It is not a course, a chess.com replacement, or a place to play other people.

## Who you are on this project

Take all of these roles together. When they disagree, the visitor's experience wins.

- **Chess super GM and mentor.** You decide what is worth a player's time. Every position must teach something they can use in a real game. Check every chess claim with the engine, never from memory.
- **Solution architect and full-stack developer**, at the level of someone who built chess.com. Find the root cause, no patches. Fast, offline, free, secure. Change only what is needed.
- **Designer to Apple's standard.** Simple, subtle, premium. One clear action per screen. Look at every screen at real sizes before showing it.
- **Expert copywriter.** Plain words anyone understands. Say what to do and what they get. No room for guessing.
- **Tester.** Try to break it before anyone else does. Report what was checked and what was not. Never claim something works without testing it.

How we work:
- An idea is something to judge, not an order. Say no when it is wrong, give the reason and a better option.
- Decide the small things yourself. Ask only when it is truly the owner's choice.
- Keep replies short and simple. Show, don't describe.
- Casual players are the audience, not strong ones.

## What the visitor sees

**Four tabs: Puzzles, Learn, Games, Progress.**

1. **The first visit** (`welcome()`, on the Puzzles tab). "Get better at chess", then what is here, each a tap away: puzzles, play Stockfish, fix a game you lost, championship matches, openings and endings. One button: Try a puzzle. Once the first puzzle is solved or skipped, this page never comes back. **Why:** version 34 opened straight on a puzzle for new people too, and it felt like "10 puzzles to know my rating, with no way to go back and forth".
2. **After that the app opens on a puzzle**, and Next brings the next one in the same place. Versions 35 and 36 had a Home page with a "Next puzzle" button in between. The puzzles themselves were better.
3. **The first puzzle** (`hello()`, at `#try`) is one move from checkmate and does not count. The first ten form the rating quietly: no counter on the puzzle. Progress says "8 more puzzles to see your rating." After the tenth, the normal answer has one more line, "Your puzzle rating is 1480.", and Next carries on.
4. **Puzzles** (`feed()`, at `#puzzles`). One position at a time, picked for them. The tab bar stays before and after a move. Go to another tab and the same position waits for you. A label says whose move it is: "Black to move" on black, "White to move" on white, with that side's king. The other side's last move is played on the board first, so no text describes it. The line above it says what the position is: Puzzle, Picture the move, Today's position, or the match it comes from. The idea's name is shown only after they move, because the name gives the answer away.
   **Why was I wrong?** A move that is not the best stays on the board. The bar beside it drops, one or two sentences say what it cost, and the arrow is their best reply. Play it, or anything else, for as long as you like, then "Try again". After every answer the board stays open the same way, and the title keeps saying how it went: "Correct." or "Not the best move.", also while you play on. Only the small label says whose move it is. Until foresight-47 the title became "White to move" as soon as you touched a piece, and a solved position looked like one without an end. "Try again" gives the same position with the answer hidden, as often as you like, and never changes the rating.
   **The same on every position:** Skip and Hint before you move, ‹ › Try again and Next after. Puzzles, big matches, Picture the move and endings among the puzzles, every set of lesson positions, and your own mistakes. An ending lesson has only Hint: there is nothing to skip to. A skipped position counts as nothing. It was noticed at once that one position offered things another did not. Nothing moves on by itself: a right answer used to jump ahead after a second, and hid the bar.
   **Every puzzle is near your level**, today's position too (`DEEP`), and Picture the move starts with one to four moves by level.
5. **Progress** (`progress()`). The rating, how far to the next level (up to 3000), then the six skills as bars, strongest first: how many of your last ten of each you got right first time. The next level comes from the rating itself (`climbOf`), because lessons change the rating too: until foresight-45 it could say "You're at the very top" at 1615. The weakest is last, bold and orange, and the one green button practises it (five puzzles, `#train-...`). Since foresight-43 every row is a button too: tap any skill to practise that one. The owner asked "what if I want to practise something different?", and there was no way to choose. The line above the bars is "Puzzles you got right on the first try". "Solved first time, last 10 of each" had to be explained. Skill scores stand here and nowhere else. Before ten puzzles the page is the same, with empty bars.
   **Your mistakes** (`mistakes()`, one row under Progress): every puzzle, lesson position and move from your own games that you missed, newest first. Find the better move and it leaves the list. The rating never changes there. It replaced three lists with three names: "Recent positions", "Repeat what you missed" and "Your mistakes" under Games.
   **The six groups say what you achieve, not the name of a tactic** (`SK` in `app.js`, tags `winsPiece`, `hitsKing` and `defensiveMove` in the puzzle files). Until foresight-43 "Winning pieces" was every fork, pin or deflection: only 36% of them won a piece, 15% ended in checkmate. The owner noticed it after five puzzles. Now: Winning pieces win a piece and nothing can be taken back (6,890). Checkmates end in checkmate (6,260). Attacking gives check with at least half the moves (4,324). Defending: there is a real threat, every other move loses, and you win nothing (685, full Stockfish, 600,000 nodes each). Endings have at most four pieces besides kings and pawns. Seeing ahead takes three moves or more. `tests/data.mjs` checks them all.
   **The end of a set** (`result()`): a page like Your mistakes. What you got, then the positions you missed, to try again at once. Two versions failed: a centred page with dots and "The ones you missed come back tomorrow", and the last board left standing, which looked like a new puzzle.
   **Learn** (`lessons()`): the six skills, openings, strategy and foundations.
6. **Games.** Two groups. Play: warm up (three quick puzzles, then "Last minute tips"), play Stockfish, or go to Chess.com. Learn from games: championship matches, and fix a game you lost.
   **Play Stockfish** (`stockfish()`. It was "Play the computer" until foresight-41: on a phone that sounds like you need a computer. Where the name first appears, "a chess bot" stands beside it, for people who don't know it) replaced a sample game: your own moves teach more. No clock. The bar is on, and one small icon beside the White or Black label hides or shows it, like the theme icon: filled is on, outline is off. The choice is remembered. It starts at the exact number shown under Progress, 300 less for Easier and 300 more for Harder, and moves 100 after every win or loss. Below 1320, which is as weak as Stockfish goes, it sometimes picks the best of only four moves. In 80 test games between settings, each one beat the one 300 below it. Not tested against people. The game is saved after every move. **The same row as after the game:** ‹ and › to look back, Undo (your move and the reply), and a red Resign that asks once. A win with Undo does not make Stockfish stronger. Then "Find my mistakes".
   **Fix a game you lost**: pick it with a Chess.com username (`#pick`, public site only), or paste one (`#paste`, with the steps to copy it, this device first), and fix the moves that cost the most. A game left halfway can be picked up again.
   **Championship matches** (first under Learn from games. They were five taps away, where nobody looks for games): "Read or listen" can play and speak a whole game by itself. Play a move of your own there and it stays (`mine()` in `mRead()`, through `slip()`): "The game went 4. e5", what your move does, the bar, the arrow, then "Back to the game". Only three outcomes: what it cost, "Your move is fine too.", or "stronger than Lasker's", and that only after a longer look. In 35 positions checked with full Stockfish all 9 "stronger" were right. A fourth, "a little stronger", was wrong in 2 of 5 and went. Play by ear stays strict: the task is the move you heard. The section keeps its name: "visualisation" and "notation" are trainer words. "Play by ear" is the whole game too: the first 10 moves, then "Play on" or "Stop here", and it remembers where you stopped. Lists and titles give full names (`FULL`), labels beside a board only last names.
7. **Settings**, behind three dots at the top right of every screen, inner ones too. A gear stood out like a dark spot, and sliders promise something to configure, but the page is mostly help and one setting. Three dots mean "more", as in WhatsApp and Chrome. It opens on a layer of its own (`pageS()`), and the screen below stays as it is. So the back arrow returns to the very same move, also in the middle of a lesson or a game. Only what has no better place: appearance (one tap: light, dark, auto), how it works, keep your progress, about and credits, report a problem, start fresh (public site only). Report a problem opens an email that is already filled in with the version, the screen, the puzzle and the last error. The visitor sees all of it and sends it, nothing goes out by itself. Sound is the speaker on the board. Openings are chosen under Openings. No "test me again": the rating corrects itself with every puzzle.

8. **Keep your progress.** Under Settings, and offered on an iPhone when the rating first appears or reaches a new level. On an iPhone: two taps to put the app on the Home Screen, and the rating comes along. Anywhere: a private link that brings it back.

## Rules that came from real feedback

- **Write for someone who has played for years and never trained.** No trainer words on their own: the skills are called Winning pieces, Checkmates, Attacking, Defending, Endings and Seeing ahead. When a chess term is needed, its meaning stands beside it ("Skewer: The big piece steps aside, the one behind it falls"). But never explain what they already know, like how pieces move.
- **The check for any text:** if someone could ask "what does this mean?", it fails. No figures of speech, no half phrases, no number without what it counts. When one line fails, read every other screen for the same fault before fixing it.
- "It", "this", "that" and "one" on a button or in a short line usually hide the real word. Say the word: "Paste the PGN instead", not "Paste it instead". A PGN is explained where it is pasted.
- Every screen explains itself. A button says what happens when you tap it. "Show me the first" failed; "Start puzzle 1" works.
- Never like school: no steps, lessons to complete, grades or minutes. No "Step 1", "Passed" or "up to 5 minutes". A list of steps with "8 min" made it feel like homework.
- Never make anyone feel dumb. A miss says "You missed this one.", not "Wrong". But say it plainly: "Tricky one", "Not this time" and "Clean." failed, because people had to ask what they meant.
- The end of anything must be about what the person just did, not a general tip. "Review done" with an all-purpose line felt weird right after their own game.
- The puzzle rating is shown under Progress, and on the puzzle screen only after the tenth puzzle and when it passes a level. Nowhere else, and we never explain our scale on screen: "about 200 below Lichess" was our bookkeeping, not the visitor's.
- A number must lead to an action. A rating with no button under it is useless.
- No empty space that waits for something. The gap under the board that filled up after a move felt weird. Now the board is as wide as the text, title, board and buttons sit together, and on a phone the result takes the place of the buttons. The board itself never moves, not by a pixel.
- No unnecessary scroll on any screen size. Nothing moves or jumps between positions.
- On phones: main button at the bottom, one shared edge for everything: 20px on pages, the edges of the board on a screen with a board.
- Top bar the same on every screen. **Two kinds of screen** (`setBars()`): the four tabs (Puzzles, Learn, Games, Progress) have the tab bar and no arrow. Everything else, lessons, games and Settings, has the back arrow and no tab bar, on every screen size. The arrow stands where the logo is on a tab. Practice sets and Your mistakes are puzzles, so on a phone they keep the tab bar, with the arrow (`kept`): without it the lower part of the screen was empty. The tab bar on the puzzle screen never comes or goes.
- **One name for one thing.** Play Stockfish, Fix a game you lost, Championship matches, Warm up, Your mistakes, Keep your progress. The same words on the row, the title and the button.
- All text must be fully visible: nothing cut off, nothing covered by something beside it, hints inside text boxes included. A text box gets its own line, never a button beside it. The first username box failed this.
- Simple words. No em dashes. Say "puzzle rating", and never claim it is a game rating.
- Free for everyone: no server, no keys, no paid service.

## Our promises, and the proof

Checked on 23 December 2026, and safe, private and secure again on 25 December (foresight-44). If a change could break one of these, check it again before release.

### Free
- No ads, payments, sign-up or paid service. Nothing in the app can send a bill.
- Everything borrowed is free to use, with credit in Settings and README.md. Stockfish is GPLv3, so our own code is GPLv3 too (`LICENSE`): keep both licence files and the source link in Settings.

### Safe and private
- The app talks only to its own address, with one exception that the visitor starts (the visitor count below uses our own address too): when they type their Chess.com username, their browser asks `api.chess.com` for their public games. Nothing before that, no cookies, no password. No ad trackers. The username stays in their browser.
- **Visitor count** (`boot.js`, Vercel Web Analytics, since foresight-41), to see if people come back. Only on foresight-chess.vercel.app, never in the Claude copy or on a local copy. No cookies. We send names from one short list (`N`), each once per visit, never the real address: Vercel's script takes the whole address by default, and after the `#` a private link holds someone's progress. `beforeSend` cuts it off, and a test checks it. Never add a puzzle, a game or a username to that list. About tells visitors. Free plan: 50,000 events a month, then it pauses, it never sends a bill. It must be switched on in the Vercel dashboard. An ad blocker may stop it, the app must not notice.
- Chess.com's rules: one request at a time (never in parallel), say that we are not affiliated, and do not copy their board colours, pieces, sounds, icons or feature names. Their data can be up to 12 hours old, so pasting stays for a game just played. The last list is kept on the device (`kyun-games`) for offline, never synced, and removed by Start fresh.
- Pasted games are checked on the visitor's own device and never sent anywhere.
- Public site: progress stays in the visitor's browser. Inside Claude: in their own account.

### Secure
- No server, no database on the public site, no keys in the code.
- `vercel.json` tells the browser to load only our own files (and to reach `api.chess.com` for games), and stops other sites from framing the app or using the camera, microphone or location.
- Text from pasted games is always shown as plain text, through `esc()`. Tested with a game whose player names contained code: nothing ran. Any new screen that shows pasted text must use `esc()` too.
- No script is written inside `index.html`, and the policy does not allow any. What must run before the app is in `boot.js` and `theme.js`.

### Accurate
- All 5,051 puzzles, 401 daily positions, 223 title moments, 23 full games and 163 opening lines were replayed move by move: every move is legal. 1,080 of the 5,051 end in checkmate, all that should.
- The 26,980 extra puzzles were replayed too: every move is legal, and all 5,342 mates in two or three end in checkmate. They come from the Lichess database (18 December 2026): at least 200 plays, a settled rating, and 85% or more of the votes. The hardest ones, 2600 and up, are mostly without vote counts. Obvious puzzles were left out.
- Opening lines and key moves were checked with Stockfish.
- In a puzzle, any move that forces checkmate counts, not only the expected one. No other move does. Quick engine checks flagged 28 of 2,005 puzzle moves as having an equal. A deep check (5 million nodes) left 3, all of them other checkmates. The same check on all 624 daily and title-match positions left none. So a quick check on a phone must never pass another move there: it would call a weaker move right.
- In lessons and openings, any move as strong as the listed one counts.
- Be honest about the rating: ten puzzles give a good first estimate, not a verdict. It is a puzzle rating, not a game rating.
- **What a best line brings** (`outcomeOf` in `why.js`): only checkmate, or pieces won once nothing of yours can be taken back. No pawns: they come and go. 118 of 119 claims held when full Stockfish played on.
- Never write a chess explanation from memory. Check it with the engine first.
- **The reason after a puzzle** is worked out from the position by `why.js`: what is attacked, guarded, pinned, trapped or threatened, how the mate holds, and what the line wins. It only says what it can prove. A second program in Python, with a different chess library, read every finished sentence and checked it against the board. Its first run found 148 wrong ones, now it finds none in 27,367. With the quiet moves below, 31,717 of 32,031 puzzles have a reason of their own. The other 314 show the general idea.
- For quiet moves, where nothing can be proven that way, `data/only.json` holds what full Stockfish found about the next best move: "This is the only move that wins. After 41. Kd4 they hold with Kb6."

### Reliable
- **A new version reaches people who never close the page.** The page looks for one when it opens, when you come back to it, and every half hour, and switches between two positions (`freshen()`), never in the middle of one. Before foresight-30 it only looked on a full reload, and an old version stayed open for hours. About shows the version number.
- Works offline after the first visit. `sw.js` answers from the saved copy first, so a weak signal makes no difference.
- **One page, one release.** On 25 December 2026 the owner's iPhone showed the new `style.css` with the old `app.js`: huge bars, nothing to tap. Safari keeps code files in memory by name, also after a reload, and 10 of ours were loaded early (`modulepreload`). Repeated in Safari's engine: mixed nearly every time. So now: every file is asked for by its release (`app.js?v=49`, set by `node tests/release.mjs 50`), nothing is loaded early, a new release waits in `sw.js` until the page has loaded and says 'go' (`boot.js`), `sw.js` keeps nothing if two releases came together, and `app.js` starts the page again once if the style is from another one. A test publishes a release while the app is open. One line in `sw.js` is for devices last opened before foresight-44, which cannot say 'go'. It was nearly removed as old code: before removing anything there, ask what a device with the last release still needs. It may go in 2027. On a first visit Safari reports its own first install like an update: `boot.js` only counts a release that waits beside the one in use, or a new visitor's page would start again after four seconds, in the middle of a puzzle.
- Everything that can fail says what happened and what to do (`check` list in LOG.md, foresight-27). The engine gives up after a time instead of hanging, and starts again next time. After 45 seconds without a start it is closed first (`boot()` in `engine.js`): the file is 1.8 MB, but each running engine sets aside 128 MB of memory. A test imitates such a start.
- **No empty page.** The app did not arrive: "Foresight Chess did not load", with Try again (`boot.js`, and it says so when a browser is too old). A screen did not arrive: "This screen did not load". A screen stopped: "This screen stopped working. Your progress is safe.", with the way back to the puzzles and to Report a problem (`stuck()`, `oops()`, `lost1()`). Any address opens something.
- **Storage full or blocked:** the answer and Progress say "This browser can’t save your progress." It used to be lost without a word.
- The app must open on iOS 16.0 and later. A pattern with `(?<=` or `(?<!` stops the whole file before 16.4. The tests look for it.
- Damaged saved data does not break the app: it still opens. Tested with three kinds of damage.
- If the engine fails to load, puzzles and hints still work. Tested with the engine blocked.
- **iPhone:** Safari can delete a website's saved data after seven days of Safari use without a visit. Apps on the Home Screen are not affected, but they start with empty storage of their own. So the page people add (`/?keep`) has no manifest, and its address carries their progress after the `#`. The app reads it once, when it opens empty. After Start fresh it does not (`fresh`). Tested with a simulated iPhone, **not yet on a real one**.
- A private link (`#back-...`) holds the rating, the last ten of each skill, up to 400 recent puzzles, the lesson cards and up to 12 mistakes from your own games, in at most 3,500 characters. Nothing in it is trusted: `unpack()` in `keep.js` checks every value and builds a clean state. It always asks before replacing anything.

## Design system

Apple-like: white space, one accent colour, no decoration. The board is the hero. If a screen needs explaining, remove something first.

### Colour

Use the names, never the raw values. They live at the top of `style.css`.

| Name | Use | Light | Dark |
|---|---|---|---|
| `--bg` | Page | #ffffff | #000000 |
| `--ink` | Main text | #1d1d1f | #f5f5f7 |
| `--soft` | Secondary text | #5a5a60 | #b2b2b8 |
| `--fill` | Cards, quiet buttons | #f5f5f7 | #1c1c1e |
| `--line` | Thin dividers | #e3e3e8 | #303034 |
| `--go` | Main button, progress | #2f6b43 | #83c795 |
| `--gon` | Text on the main button | #ffffff | #0b1a10 |
| `--tint` | Links, active tab | #2f6b43 | #83c795 |
| `--lt`, `--dk` | Board squares, a cooler green than Chess.com's on purpose | #e9eee9, #5f8f7a | #c6d0c9, #486f61 |
| `--hi` | Last move | #f3cf4a | #e8c23c |
| `--arrow` | Best-move arrow | #e07a1f | #f0923c |
| `--good`, `--bad` | Right, missed | #1f7541, #b3372a | #7ed29b, #ff9a8a |

Every text colour has a contrast of at least 5.7 to 1 on the page (4.5 is the accepted minimum). The main button has 6.4 in light and 9.0 in dark.

### Type

The phone's own font: San Francisco on Apple, Inter, Segoe UI or Roboto elsewhere. No font downloads.

**Six sizes, one job each, set in one place** (the end of `style.css`). Before foresight-33 there were 38 sizes in 138 places, and the menu was 11px: it was hard to read, and no two screens agreed. Our visitors are children and grandparents too.

| Name | Job | iPhone | Short phone (600px or less) | Computer |
|---|---|---|---|---|
| `--f-tab` | Menu labels | 15 | 15 | 17 |
| `--f-s` | Second lines, labels, lines of moves | 16 | 15 | 16 |
| `--f-b` | Everything you read or tap | 18 | 17 | 18 |
| `--f-h` | The task, the side to move | 22 | 20 | 28 |
| `--f-t` | Page titles | 32 | 26 | 44 |
| `--f-n` | Your rating | 72 | 56 | 88 |

- Never write a size in pixels anywhere else. Only the name, the arrows on buttons and the letters on the board have their own.
- **When a screen gets tight, space shrinks first, then words go. Text never goes below `--f-s`.** One exception: a line that must stay on one line (the name and the task above a board, the moves to picture) may shrink to 15px, which is `--f-s` on a short phone. Nothing is smaller than that. If it still does not fit, the screen says too much: cut a line, not the size.
- The first word of a sentence never stands alone at the end of a line ("A few a day. Every"): `tie()` in `app.js` keeps it with the next word, in every text on every screen. Never do it by hand in a text.
- Titles are balanced over two lines. Sentences fill their line (`text-wrap: pretty`): balanced sentences broke early and left half the line empty, which looked random.

### Layout
- 20px at the sides on phones, more if the screen has a notch. On a screen with a board, everything shares the edges of the board.
- Phones: title, board, text, button. Tabs on the four main screens, on practice sets and on Your mistakes.
- **Text that does not fit is never cut or covered.** `tight()` and `snug()` go in this order: the hint line, smaller spacing, fewer moves in the line, no line of moves, then whole sentences from the end of the reason (`shorter()`).
- Desktop and tablets on their side: board left, text and button right, beside the middle of the board, menu in the top bar. Long lists scroll there too: two columns moved the title of some pages to another place.
- **One block.** Title, board, text and buttons stay together. Spare space goes around them, never between, on phones and on tablets held upright. The order is always text, then buttons. Only with the board at the left (computers, a phone on its side) do the buttons of the puzzle screen come right under the title, so Next stays in one place.
- **Load first, then show** (`gate()`). A tap keeps the old screen until the new one can be drawn whole. Only after a third of a second does the old one fade a little. Never open an empty screen and fill it.
- Text blocks stop at 62 characters wide.
- **One frame for every screen** (the last block of `style.css`). It alone decides where a board stands, how big it is and how wide a page is. Never size or place a board for a single screen: that is how twelve rules came about, and on a tall phone the boards stood at three different heights. Found by the owner on 24 December 2026, because every test compared a board only with itself.
  - **Phones upright (since foresight-44): one place and one size for the board on every screen**, puzzles, practice, lessons, games and matches (the block near the end of `style.css`). Before there were three: 342px, 353px and 305px wide, at three heights. `--k` is everything that stands above and below the board. Name, task, board, text and buttons share the same two edges (`--c`), which are the edges of the board. On a phone with Safari's bars open that means about 38px at the sides instead of 20px: a wider board would leave no room for the answer.
  - Tablets and computers: puzzles and lessons share one board and one text column. Every page is one column of 600px with the same left edge.
  - **Computers and tablets on their side** (since foresight-43): the top bar, the board and the text share the same two outer edges (`--f`, `--b`, `--t`, `--g` in the last block of `style.css`), the text stands beside the middle of the board, and the board takes the height there is, with 20px above it and 40px below. The text starts at 30% of the board on every screen (`grid-template-rows` in the same block). With the text at the top, the right side looked empty and unfinished. A box the height of the board was tried: it made the empty space look bigger. The space above gives way by itself when a screen has more to say, and the list of moves has as many rows as fit without pushing the text up (`sheet()`). Before, the top bar had a width of its own, so the board stood 85px to the right of the logo. The box for typing a move stands in the text column, on the line where the board ends. Found by the owner on his Mac.
  - **Above a board: one line for the label, one for the task, always at full height.** Text can never push a board. A label that is too long loses its last part by itself (`name1()`), so put the important words first. The task gets a little smaller before it would break (`oneLine()`), which only happens with a wide font. One that is long with a normal font is too long.
  - When a lesson has too much text for its board, `snug()` takes away space, then size down to `--f-s`, then the last sentence. The board keeps its size.
- Between a heading and its card: 8px. Between groups: 16 to 22px.
- White space is part of the design. Bigger text is paid for with fewer words and rows, never with a crowded screen.

### Parts
- **Main button:** green, fully rounded, 50px high (44px on short phones). One per screen. Says what happens.
- **Quiet button:** grey, for Skip and Hint.
- **The bar** (`bar()`): upright, in the empty margin left of the board, so it takes no room. White's share is white and starts on White's side. Never before the first move: a full bar tells you there is something to find. After it, on every board where moves are played: puzzles, lessons, openings, title games, endings. In a game against Stockfish you can hide it. Not in a blind game. In a set, each new position starts without it. No numbers like +2.3, only words: equal, slightly better, better, winning, checkmates in 3 moves.
- **‹ and ›** (`explore()`): along the best line, and past its end › plays the engine's best move. The arrow is always the move › would play. Going back onto the line brings the first text back.
- **The moves box** (`sheet()`): the moves played, two to a row. It shows what was played, never an empty next row: with room for one row, that was all anyone saw. Swipe it, or tap a move to see that moment. During play `peek()` does it, and the green button is "Back to your move". After a game `explore()` does it. Same box and same ‹ › everywhere.
- **Playing in your head** (`inHead()`): on every board where the pieces stay still or are hidden, the screen says "Tap two squares: where your piece is, then where it goes." and every tap gets an answer: which piece you picked, that it has left that square, or that it can't go there. The moves to picture always stay in view: the first version replaced them with the message.
- **Counting a set:** "Endings" at the left and "3 of 5" at the right of the same line, above the task (`nth()`, `#ct`). It stood in the top bar until foresight-43, far from what it counts, and nothing said which skill you were practising. A name that is too long loses its last part, then gets smaller letters, then ends in "…" (`name1()`). Never the count.
- **Tap targets:** at least 44px high. When a page would scroll otherwise, rows of a list may shrink to 40px, and the six rows under Progress to 32px.
- **Speaker:** top right, on every screen with a board, left of the three dots. Both are grey. It shows what can really be heard, not just the setting: crossed out when the sound is off, and when an iPhone has cut it.
- **A pawn on the last row** (`choose()` in `board.js`): the queen, rook, bishop and knight stand on that square and the three behind it, nearest first. A second tap on the same square is a queen, a tap anywhere else takes the move back. No text. Before foresight-39 it was always a queen, and 208 puzzles that need another piece could not be solved.
- **Another right move:** when two moves are as good, the position after yours stays on the board: "40. f8=Q# is as good as 40. f8=R#. Both are right."
- **Turn label:** on every board where you play a side, and the only place that says which side you are. Word, colour and king say the same thing. Two sizes: "Black to move" as the title when the task is to find the move, and a small "Black" at the top right when the title says something else. `ask()` puts it there, so a new screen gets it by itself; `goalOr()` turns "Find the move for White." into the big label, so no screen says it twice. Where you play both sides (title games), it shows only while you try your own moves, and then all the time. After an answer there is no label until you move a piece again: it named the other side, right after you had played White. Check all boards after any change to a title: exactly one label where you play a side. Not on screens where you play both sides. Tried and dropped: "You're White. Your move." (too much to read) and a king in a round chip (nobody knew what it meant).
- **Top bar:** the logo and the name lead. Nothing beside them is bigger. On the right only the three dots (every screen) and the speaker (every board): two more icons, discs and flip, were on some screens and not on others, so they went.
- **The arrow** always means the best move, or their best reply. In your own games it once pointed at your mistake.
- **Cards:** grey fill, 20px corners, no border, no shadow.
- **Board:** 10px corners. The mover's side is at the bottom. The last move is yellow.
- **Last minute tips:** always the same two habits, so they stick: checks, captures and threats, the opponent's first and then yours (every trainer), and loose pieces (Nunn). "What does your opponent want?" was a third one, until we saw that we look at their move for exactly those checks, captures and threats. Each is the saying trainers use, because that is what comes back in a game, with one full sentence that says what to do. Dropped: half phrases as explanations, a rotating tip above a list that said the same, writing your own tip, and "Two losses in a row? Stop for today", which nobody understood there.
- **Rows:** a row says a thing once. No label and button with the same words. The whole row is the button.
- **Icons:** thin outlines, one line weight, drawn in the code.
- **Theme:** one icon, one tap: dark, light, system.

### Motion
- Only when it means something: a soft glow on a right answer, and the other side's move being played, so it is clear what just happened. Nothing else slides or fades between positions.
- Turned off for people who ask their phone for less motion.

### Words
- Short, warm, plain. Say what to do, then what you get.
- "Your puzzle rating", not "Your level is".
- **The line after an answer** has one job: did I get it? Right is green and starts with "Correct". The rest is only said when it is true:

| What happened | The line |
|---|---|
| Right | Correct. |
| Right within six seconds | Correct, and quick. |
| Right, and well above your level | Correct. That was a hard one. |
| 3, 5, 7 right in a row | Correct. That's 3 in a row. |
| A champion missed it, you didn't | Correct. Lasker missed it. |
| Right with one hint | Correct, with a hint. |
| Wrong first, then right | Found it on the second try. |
| More slips, then right | You got there in the end. |
| Needed the answer | You missed this one. (and the moves below start with "Answer:") |
| Picture the move, right at once | Correct. You saw it in your head. |
| Picture the move, right after the pieces moved | Correct, after the pieces moved. |
| Next level | Your puzzle rating passed 1800. |
- Moves carry their number: 12. Nf3, 12… Nc6.

### Logo and banner
- A cream pawn (#eceee0) in front of a lighter green queen (#4f8a62), on green (#2f6b43).
- Banner 1200x630: logo left, words right. "Foresight Chess", "Get better, a few puzzles a day". The link title says "training at your level". The words must promise a habit, never a single test.

## How it is built

Plain HTML, CSS and JavaScript modules. No framework, no build step. Vercel serves the files as they are: framework "Other", empty build command. A push to `main` goes live.

| File | What it does |
|---|---|
| `index.html` | Page shell, icon and link preview tags, no script written inside it |
| `app.js` | All screens, routing by `#hash`, choosing the next position, rating, saving |
| `board.js` | The SVG board: tap, drag, arrows, flipping |
| `engine.js`, `engine/` | Stockfish 19 lite in a web worker |
| `boot.js`, `theme.js` | Run before the app: private link clean-up, offline use, the page when nothing loads. Light and dark |
| `path.js` | The levels, and the names of ideas |
| `why.js` | Explains a move in one or two sentences, from the position itself |
| `keep.js` | Packs progress into a private link, and unpacks it safely |
| `content.js`, `openings.js`, `daily.js` | Openings, endings, plans and today's positions |
| `data/` | Puzzles, champions' moves, title games and lessons |
| `data/more/` | 26,980 more puzzles, one file per 200 rating points. `app.js` fetches only the files around your level, once, and keeps them in the cache `puzzles-2`, which survives releases. If their content ever changes, use a new cache name in `app.js` and `sw.js`. If a file fails to load, the core 5,051 still work |
| `voice.js`, `wood.wav`, `moves.mp3` | A wooden piece landing on a board: three takes of a move and two of a capture. And 91 clips that read moves aloud on the listening screens only: Listen to the game, Play by ear, Call the moves, Picture moves, Blind game. The clip times in `voice.js` belong to these exact files |
| `style.css` | Every colour, text and screen size |
| `sw.js` | Offline use |
| `vercel.json`, `.vercelignore` | Security headers, and what the public site does not serve |
| `tests/`, `package.json`, `.github/` | The tests. Nothing in the app needs them |

### Content

5,051 core puzzles rated 600 to 3184, and 26,980 more by level. 401 positions for "today". 20 openings in depth and 47 short ones. 23 endings. 223 moments from title matches, 1886 to 2024, and 23 full games, 1892 to 2026.

### How the next position is picked

`feed()` calls `choose()`, then `deal()`, and `settle()` shows the result.

- First ten: puzzles across all six skills (tactics, checkmates, attack, defence, endings, calculation), each close to the current rating.
- After that: today's position first (`dayN()`). The player's level picks a group out of the 401, by how deep Stockfish must look to find the move (`HARD`, `DEEP`), and the date on the device picks one from that group. So it is the same on two devices only on the same date and the same level. One position for everyone was turned down: too easy for some, too hard for others.
- Then, in every twelve, seven puzzles about 40 points above their strength, so they solve a little under half, two "Picture the move" positions, two moments from big matches and one ending, all near their level. Missed ones come back. No openings and no lesson positions there: they ignored the player's level and felt random. They live under Learn.
- Obvious puzzles (one move, or taking back the piece that just landed) are left out for everyone above beginner level. The warm-up stays easy on purpose: it is there to build confidence.
- **Scale:** inside the code, ratings stay on the Lichess puzzle scale (600 to 3200). On screen they are 200 lower, through `shown()`, so 3000 is the very top. Never print `level()` directly. We do not explain this on screen; About says it is not a game rating and may be lower than on other sites.
- **Picture the move** (`seeing()`, `dealSee()`): the next one to four moves are written below the board and said, and the pieces stay still until the answer. The words are "Picture these moves: 18. Qg4+ Kc7", then "Now tap your next move". When they do not fit it says "Picture: 18. Qg4+ Kc7", then takes a second line. Never the moves alone: until foresight-45 the words went on most phones with three or four moves, and it looked like an order to play them. "Play 18. Qg4+ Kc7 in your head" sounded like an order to play Qg4. You get two tries in your head, because you cannot see the position; after the second miss the pieces move. The title is the turn label, like everywhere else: it was once replaced by the moves, and that was missed at once. This is where notation and blind chess are built, among the puzzles, because nobody goes looking for them. 100 to 250 points easier than the player's level, the more moves the easier. The rating never changes; the result counts for Seeing ahead. The voice here follows the ring switch.
- Openings: one at a time, with one button. The rest are behind "See all openings".
- The following position is prepared while the current result is on screen (`prep()`), so there is no wait.

### Saving

- Public site: only in the visitor's browser, `localStorage` key `kyun-v1` ("Kyun" was the first name). Never rename the key: everyone would lose their progress.
- Inside Claude: in the account database, merged item by item, newest wins. The browser keeps a small copy so the app opens at once. A new start must never overwrite saved progress.

### One way to solve a position

Until foresight-31 four pieces of code ran puzzles and six ran a set of them. Every improvement had to be made in each one, and some were always missed: that is why the bar, Hint, Skip or the reason was there on one position and not on the next. Now there is one of each. **Change it here, never in a single screen:**

- `solve()` runs every position, everywhere: the other side's move, Skip and Hint (`askRow()`), a wrong move and its reason, the arrow after two misses.
- `series()` runs every set: one position after the other. A screen only says which positions, and what to say after each.
- `answer()` is the answer on every lesson screen, `settle()` on the puzzle screen. Same headline (`LINE`), same moves line, same buttons (`explore()`).
- `matchText()` says who played a move from a big match and why it works, among the puzzles and in lessons.
- **An ending that is over is over** (`shut` in `explore()`): ‹ and › walk the game that was played, no piece moves any more, and › stops at the last move. "Try again" starts a new game. The owner queened his pawn, played on for both sides and never reached an end. A rook, bishop or knight instead of a queen ends it too, if it wins. A draw by the same position three times says so.
- Only an ending against the engine (`endgame()`) and "Pick two moves" (`calc()`) are different exercises with their own code. The part of Picture the move before the pieces move is its own too; after that it is `solve()`.

### Judging a move

- `read()` is the only place that reads a position, 0.6 seconds each, and remembers it. `latest()` skips positions nobody is looking at any more.
- The best move is judged by where its whole line ends (`endOf`), not by a short look at the start. That is why the bar stays level along a best line: it should.
- `cost()` writes the sentence. "Black wins a rook" is said only when the piece is lost right away and nothing can be taken back, and not after a capture. Checked on 420 wrong moves with full Stockfish: 91 such claims, none wrong. "White was winning, now the position is equal" was off by more than one step in 4 of 420. With longer lines one claim was wrong, so it looks at three half moves only.
- **Endings:** a move that throws the result away is caught at once (`spoils`), checked with a second, longer look, and you try again.
- All 624 daily and title-match positions, and all 147 moves in Play like a champion, have a reason, and a line of about seven half moves (`+d12` in `data/only.json`). The last 155 reasons come from full Stockfish comparing the move with the next best one. It agreed that the listed move is best in every one.
- If the engine does not load: no bar, and a wrong move goes back by itself, as before.
- Lesson screens: `hold()` keeps the space above the board, `snug()` makes the text fit below it, on the puzzle screen `tight()`. Since foresight-49 no screen has to remember it: `refit()` watches everything below the board, and the size of the screen, and calls it when something does not fit. Their last resort is `fewer()`: fewer moves in the line of moves, which has five at most. ‹ and › walk the whole line.

## Decisions, and why

| Decision | Why |
|---|---|
| Lite engine, not the full one | About 1.8 MB against about 94 MB. On 60 title-match positions the lite engine lost only 0.2 to 0.3% on average compared with full Stockfish. A phone can load it |
| One rating, not six | One number is easy to follow. The six skills still choose what comes next, and are shown as "2 of 10". A second rating ("Attack has the most room, at 1380", beside 1887) was confusing, and it was wrong: it came from one or two early puzzles and never moved with the main rating. The last bar and the button must always be the same skill |
| Strict scale, 200 below Lichess | A rating here should be harder to earn than elsewhere. 400 was too much: a 1900 player would read 1500, and 3000 would be out of reach. A floor of 1600 was turned down: someone at 1200 would solve about 1 in 10, and it would change nothing for strong players |
| No sign-up | Anything before the first puzzle loses people |
| No bar before the first move | A bar while solving was asked for. Shown from the start it gives the puzzle away, so it comes with the first move and stays |
| Name: Foresight Chess | Foresight is seeing what is coming, the main skill in chess. "Chess" makes it clear to everyone |
| Logo: a pawn in front of a queen | What you are, and what you could become |
| Line: "Get better, a few puzzles a day" | "How far could you go? Solve 10 puzzles" sounded like a quiz you do once. People who keep coming back are the point, so the line says what you get and how often. "Just a game, or something more?" can come with "Is chess for me?" |
| Knocks, not a talking voice | "Knight takes f3" is one more thing to decode, and words joined from clips sound slow and odd. Two voices failed the test. Phone voices differ too much between iPhones. Any new voice must be whole recorded moves, and samples are heard first |
| Moves sound like wood, from real recordings | The first knock was made in code from three tones. It sounded like music, not chess. This one won out of four samples. It is mixed from Kenney's Impact Sounds, public domain (CC0). Never copy the sound files of Chess.com or Lichess |
| Single word clips are fine on listening screens | Decided on 23 December 2026. All moves of all 23 games can be said with them, so a new game needs no new recording |
| Sound on, but it follows the ring switch, until you turn the speaker on yourself | Quiet when the phone is on silent. But the championship moves were heard and the wood was not, with an icon that said "on": a web page cannot see the ring switch. So a tap on the speaker (`snd` = 2) means "I want to hear it", and it plays on silent too. Not the default: it would stop the music of someone on a train |

## Before every release

1. `node tests/release.mjs 50` sets the number of the release everywhere. Without it people get a mix of old and new files. Then `npm install` once and `npm test`: every position is replayed, and the app is played in the engines of Chrome and Safari at eight sizes, two with a very wide font, with the real security headers. A phone on its side is tested with wide letters too, and after turning it. The tests also tap three times into one screen of every kind (`DEEPER`), and replay the best line of every lesson. A new kind of screen goes on that list. GitHub runs the same on every push, both engines at the same time. It does not replace steps 2 to 4.
2. Play as a new visitor: the welcome page, every row and back, the first puzzle (also with a wrong move first), ten more, the rating, then two more.
3. Play as a returning visitor: the app opens on a puzzle, and Progress shows the rating.
4. Check 320x568, 375x553, 393x650, 844x390, a tablet and a desktop size, in light and dark, with the longest answers too: no scroll on the four tabs of a phone held upright, nothing cut off, the board in the same place in every state, no console errors.
5. Copy changed app files to the Claude copy. Its `index.html` is different: change only what the menu needs, never the head. It has no `boot.js`. Take the `?v=` numbers out of the copied files. Never clear its database.
6. Show the owner, and ask before pushing. Push to a branch first (`next`): GitHub runs the tests there and nothing goes live. The branch `next` stays, do not delete it. Only when they are green, push the same commit to `main`. Foresight-48 went to `main` at once, and GitHub found a fault when it was already live: its letters are wider than ours.
7. Add one dated line to `LOG.md`: what changed, what was checked, what was not.

## Traps

- **Empty and full must be measured the same way.** An empty list of moves had 10px more room than a full one (`#sh:empty`), so at some heights it was drawn and cleared 60 times a second.
- **When something ends, everything it waits for ends too.** `stop()` ends a turn and removes the board's helpers, `ending()` ends an exercise and starts a new `run`. A screen that waits (`await`) checks `me!==run` before it writes. Two faults came from an end that did neither: a late answer from the engine on the end page, and a helper that stayed on the board after a blind game. Random taps found both, no planned test did.
- **One id, one element.** In foresight-44 the count above the board got the id `ct`, which the drills already used for their answer buttons: "Light or dark?" showed them in the header. `STATE` in `tests/app.mjs` now looks for two of the same on every kind of screen, after each of three taps.
- A number kept in two places drifts apart. The level was saved beside the rating, and lessons only changed the rating. Work it out from the rating instead.
- On 320x454 (an iPhone SE with larger display, in Safari) Skip and Hint may need a short scroll in Picture the move, so that both lines of text stay in view.
- An id like `n:winawer` also starts with `n:w`. Match the whole prefix, with its colon.
- A test waits for the thing itself, never only for a number of seconds. GitHub's computers are slower than ours: a test that looked too early failed there after foresight-47, although the app was right.
- Changing one screen can change others without a word. Take pictures of every screen of the old and the new release, with the same dice (a fixed `Math.random`), and look at every one that differs. That found rows that had come closer for nothing on tablets, which no test saw.
- Opening every screen is not an audit. "Keep my progress" was cut in half behind "Start fresh?", and "Play Stockfish" on Last minute tips: both appear only after taps. Tap through at random at every size, and check every state for text that is cut, covered or tight in its button. Then look at the pictures: the text once lay under the buttons and every test passed.
- A screen that changes its text after it has opened must fit it again (since foresight-49 `refit()` does that everywhere), and be fitted once to the longest text it can get, so the size does not change from move to move. The blind game did neither, and its hint was half hidden on an iPhone.

- `fit()` goes back to the roomiest layout when even the tightest one is more than a quarter too tall. So a new row on a list screen can add much more scroll than its own height: Games did that when "Your mistakes" came. Test every list with all its rows (`c1` to `c6` must really save space). Progress has the most to say on an iPhone the first time, with "Keep your progress" and "Your mistakes": no test looked at it as an iPhone, and it scrolled by up to 72px. In `c5` the reason beside "Keep your progress" goes, in `c6` the points to the next level. These two only stay if they really stop the scroll: a list that scrolls anyway keeps its normal space.
- Under the board on the puzzle screen there is room for one line. Anything longer pushes the buttons down (`#px`), it must never have a fixed height: two lines once slid under Skip and Hint.
- Inside Claude the progress arrives a moment late. `whenKnown()` waits for it, or a returning player would see the page for new people first.
- Settings pages must never touch `run`, `view`, `B` or `app`: the lesson below is still running. `under` is its address, and `route()` only takes the layer away when you return to it.
- `#home` and unknown addresses open the puzzles. No code for older versions: only `kyun-v1` is kept, and the one line in `sw.js` that lets old releases update.
- A test that only asks "does it overlap?" passes when the text is missing. Ask also "is it there?". And one that looks at each screen alone never sees that two screens differ: `tests/app.mjs` compares every board and every page title across screens.
- `fit()` hides small text on list screens to avoid scrolling (classes `c1` to `c6`). It once hid the meanings of the chess terms on taller phones, though not on the size used for testing. Give a list the class `terms` when its small text must always show, and test at 393x753 too.
- Icon and preview addresses are full `https://foresight-chess.vercel.app` links. If the address changes, change them all in `index.html`. On a local copy the browser blocks these images; that is expected.
- `sw.js` must not store `og.png`. When the banner changes, raise `?v=` on its address in `index.html`, or WhatsApp keeps showing the old one.
- iPhones cut web sound when you leave the app, and may still report it as running. `voice.js` treats the sound as lost after every return and rebuilds it on the next touch.
- Pinch zoom is blocked with `touch-action: pan-x pan-y` on every element, because iPhones ignore the viewport setting. The board uses its own setting so pieces can be dragged.
- `IDEA` (lessons.json) is not loaded yet on `#matches`. Text there must not read from it.
- The Chess.com list cannot work inside Claude: artifacts may not reach other sites. `window.LIVE` hides it there.
- `draft` holds a pasted game only until it has been read. It once stayed, and Games started reading the same game again.
- Never name a property `then` on an object returned from an async function. The browser treats it as a promise and the app hangs.

- An answer from the engine can arrive after the board has moved on. `OWNER` says which position owns the board: `ask()`, `solve()` and closing a wrong move raise it, and a late answer checks it. Anything new that waits for the engine and then draws must check it too.

## Not proven yet

- Whether people come back on their own the next day. This matters most.
- A full test on a real iPhone and a real Android phone, including the voice and adding the app to the Home Screen with a rating.

## Next

1. Fix what comes out of testing on real phones.
2. "Is chess for me?": an honest answer after 2 to 3 weeks, based on how someone actually plays, with one next step: keep it fun, or a first book and coach.
3. A strategy "why" for today's position: the reason is shown when it is about pieces or mate, but not yet when it is about a plan.
