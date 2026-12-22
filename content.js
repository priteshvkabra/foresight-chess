import {LINES} from './openings.js';
// Lessons. Every move list here is legal and engine-checked.
export const OPENINGS=LINES;
export const MASTERS=[
 {
  "id": "m:morphy",
  "name": "Speed beats material",
  "where": "Morphy against two amateurs, Paris 1858",
  "side": "w",
  "moves": "e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#",
  "ply": 18,
  "ask": "Black is behind in development and has just pushed a pawn at your bishop. Retreat, or something else?",
  "why": "Morphy takes the pawn with the knight and gives the piece away. Black’s king is in the centre, and only the queen and one knight are out, so every open line belongs to White. Count developed pieces before you count material."
 },
 {
  "id": "m:fischer",
  "name": "Trade the right piece",
  "where": "Fischer against Petrosian, Buenos Aires 1971",
  "side": "w",
  "moves": "e4 c5 Nf3 e6 d4 cxd4 Nxd4 a6 Bd3 Nc6 Nxc6 bxc6 O-O d5 c4 Nf6 cxd5 cxd5 exd5 exd5 Nc3 Be7 Qa4+ Qd7 Re1 Qxa4 Nxa4 Be6 Be3 O-O Bc5 Rfe8 Bxe7 Rxe7 b4 Kf8 Nc5 Bc8 f3 Rea7 Re5 Bd7 Nxd7+ Rxd7 Rc1 Rd6 Rc7 Nd7 Re2 g6 Kf2 h5 f4 h4 Kf3 f5 Ke3 d4+ Kd2 Nb6 Ree7 Nd5 Rf7+ Ke8 Rb7 Nxb4 Bc4",
  "ply": 42,
  "ask": "Your knight on c5 is beautiful, and the bishop on d7 looks bad. What do you do?",
  "why": "Fischer trades the great knight for the bad bishop. It surprised people. But that bishop was holding a6 and the entry squares together. Judge a trade by what stays on the board, not by what leaves it."
 },
 {
  "id": "m:nimzo",
  "name": "Take away every move",
  "where": "Sämisch against Nimzowitsch, Copenhagen 1923",
  "side": "b",
  "moves": "d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 Nc3 O-O O-O d5 Ne5 c6 cxd5 cxd5 Bf4 a6 Rc1 b5 Qb3 Nc6 Nxc6 Bxc6 h3 Qd7 Kh2 Nh5 Bd2 f5 Qd1 b4 Nb1 Bb5 Rg1 Bd6 e4 fxe4 Qxh5 Rxf2 Qg5 Raf8 Kh1 R8f5 Qe3 Bd3 Rce1 h6",
  "ply": 49,
  "ask": "White is tied up everywhere. What does a patient player do now?",
  "why": "A quiet pawn move, and White resigned. Every move loses something: that’s zugzwang. When the other side can’t improve, you don’t need to attack."
 },
 {
  "id": "m:karpov",
  "name": "Own the only open file",
  "where": "Karpov against Unzicker, Nice 1974",
  "side": "w",
  "moves": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7 Nbd2 Nc6 d5 Nd8 a4 Rb8 axb5 axb5 b4 Nb7 Nf1 Bd7 Be3 Ra8 Qd2 Rfc8 Bd3 g6 Ng3 Bf8 Ra2 c4 Bb1 Qd8 Ba7",
  "ply": 46,
  "ask": "Rooks face each other on the a-file. How do you win control without trading them all?",
  "why": "The bishop goes to a7 and blocks the file. Behind it White doubles rooks in peace, and Black can’t contest. When it moves away, the file is White’s. Block first, prepare, then open."
 },
 {
  "id": "m:capa",
  "name": "The king is a fighting piece",
  "where": "Capablanca against Tartakower, New York 1924",
  "side": "w",
  "moves": "d4 e6 Nf3 f5 c4 Nf6 Bg5 Be7 Nc3 O-O e3 b6 Bd3 Bb7 O-O Qe8 Qe2 Ne4 Bxe7 Nxc3 bxc3 Qxe7 a4 Bxf3 Qxf3 Nc6 Rfb1 Rae8 Qh3 Rf6 f4 Na5 Qf3 d6 Re1 Qd7 e4 fxe4 Qxe4 g6 g3 Kf8 Kg2 Rf7 h4 d5 cxd5 exd5 Qxe8+ Qxe8 Rxe8+ Kxe8 h5 Rf6 hxg6 hxg6 Rh1 Kf8 Rh7 Rc6 g4 Nc4 g5 Ne3+ Kf3 Nf5 Bxf5 gxf5 Kg3 Rxc3+ Kh4 Rf3 g6 Rxf4+ Kg5 Re4 Kf6 Kg8 Rg7+ Kh8 Rxc7",
  "ply": 68,
  "ask": "Rook ending. Black is about to eat pawns with check. Defend, or go forward?",
  "why": "Capablanca lets the pawns go and walks his king to f6. King, rook and one passed pawn working together are worth more than two or three stray pawns. In rook endings, activity comes first."
 },
 {
  "id": "m:botvinnik",
  "name": "Lure away the defender",
  "where": "Botvinnik against Capablanca, AVRO 1938",
  "side": "w",
  "moves": "d4 Nf6 c4 e6 Nc3 Bb4 e3 d5 a3 Bxc3+ bxc3 c5 cxd5 exd5 Bd3 O-O Ne2 b6 O-O Ba6 Bxa6 Nxa6 Bb2 Qd7 a4 Rfe8 Qd3 c4 Qc2 Nb8 Rae1 Nc6 Ng3 Na5 f3 Nb3 e4 Qxa4 e5 Nd7 Qf2 g6 f4 f5 exf6 Nxf6 f5 Rxe1 Rxe1 Re8 Re6 Rxe6 fxe6 Kg7 Qf4 Qe8 Qe5 Qe7 Ba3 Qxa3 Nh5+ gxh5 Qg5+ Kf8 Qxf6+ Kg8 e7",
  "ply": 58,
  "ask": "Your e6 pawn is one step from winning, but the queen on e7 blocks it. How do you move her?",
  "why": "Offer the bishop. If the queen takes, she leaves the blockade, a knight check opens the king and the pawn runs. Find the piece that holds everything together, then make it an offer it can’t refuse."
 },
 {
  "id": "m:petrosian",
  "name": "Give the exchange for a square",
  "where": "Reshevsky against Petrosian, Zurich 1953",
  "side": "b",
  "moves": "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 b6 cxd5 exd5 Bb2 c4 Bc2 Bg4 Qe1 Ne4 Nd2 Nxd2 Qxd2 Bh5 f3 Bg6 e4 Qd7 Rae1 dxe4 fxe4 Rfe8 Qf4 b5 Bd1 Re7 Bg4 Qe8 e5 a5 Re3 Rd8 Rfe1 Re6 a4 Ne7 Bxe6 fxe6 Qf1 Nd5",
  "ply": 49,
  "ask": "White’s pawns are ready to roll with e6. How do you stop them for good?",
  "why": "The rook steps in front of the pawn and waits to be taken. Petrosian loses a rook for a bishop, but gets d5 for his knight and a total blockade. A rook with no open files is worth less than a perfect knight."
 },
 {
  "id": "m:kasparov",
  "name": "Calculate past the sacrifice",
  "where": "Kasparov against Topalov, Wijk aan Zee 1999",
  "side": "w",
  "moves": "e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5 Nge2 Nbd7 Bh6 Bxh6 Qxh6 Bb7 a3 e5 O-O-O Qe7 Kb1 a6 Nc1 O-O-O Nb3 exd4 Rxd4 c5 Rd1 Nb6 g3 Kb8 Na5 Ba8 Bh3 d5 Qf4+ Ka7 Rhe1 d4 Nd5 Nbxd5 exd5 Qd6 Rxd4 cxd4 Re7+",
  "ply": 46,
  "ask": "Both sides have loose pieces and Black’s king is on a7. Do you dare?",
  "why": "Kasparov takes on d4 and hunts the king across the whole board. Black could have held by not taking back. But in a real game, the side asking the hard questions often wins."
 }
];
export const ENDINGS=[
 {
  "id": "e:queen",
  "name": "Queen mate",
  "fen": "8/8/8/4k3/8/8/8/K6Q w - - 0 1",
  "goal": "mate",
  "par": 9,
  "steps": [
   "Put the queen a knight’s move away from the black king. Copy its steps, and its box gets smaller.",
   "Stop when it reaches the edge. Leave it one square to move, or it’s stalemate.",
   "Bring your king up, then mate right in front of it."
  ]
 },
 {
  "id": "e:rook",
  "name": "Rook mate",
  "fen": "8/8/8/4k3/8/8/8/K6R w - - 0 1",
  "goal": "mate",
  "par": 15,
  "steps": [
   "The rook draws a wall the black king can’t cross.",
   "Bring your king up until the kings stand face to face, one square apart.",
   "Then check, and the king steps back a row. Not face to face? Make a waiting move with the rook.",
   "Repeat until the edge."
  ]
 },
 {
  "id": "e:opposition",
  "name": "King and pawn: opposition",
  "fen": "8/8/4k3/8/4K3/8/4P3/8 w - - 0 1",
  "goal": "promote",
  "par": 0,
  "steps": [
   "Kings facing each other with one square between: whoever has to move gives way.",
   "You have a spare pawn move here. Use it to make the black king give way.",
   "Keep your king in front of the pawn. The pawn follows, it doesn’t lead."
  ]
 },
 {
  "id": "e:lucena",
  "name": "Rook ending: Lucena",
  "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1",
  "goal": "promote",
  "par": 0,
  "steps": [
   "Your king is stuck in front of its own pawn. You need a shelter from the checks.",
   "Check the king one file further away, then put your rook on the fourth row. That’s the bridge.",
   "Now walk the king out. When the checks come, the rook steps in between."
  ]
 },
 {
  "id": "e:philidor",
  "name": "Rook ending: Philidor defence",
  "fen": "4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1",
  "goal": "hold",
  "par": 0,
  "steps": [
   "You’re a pawn down, and it’s still a draw.",
   "Keep your rook on your third row, a6 to h6, so the king can’t come forward.",
   "When the pawn steps onto that row, run your rook to the far end and check from behind."
  ]
 },
 {
  "id": "e:bishops",
  "name": "Two bishops mate",
  "fen": "8/8/8/4k3/8/8/8/K1B2B2 w - - 0 1",
  "goal": "mate",
  "par": 18,
  "steps": [
   "Side by side, the bishops make a wall of two diagonals.",
   "Move the wall forward one step at a time with your king beside it.",
   "Drive the king to any corner. Leave it a square until the final check."
  ]
 },
 {
  "id": "e:bn",
  "name": "Bishop and knight mate",
  "fen": "6k1/5N2/5K2/5B2/8/8/8/8 w - - 0 1",
  "goal": "mate",
  "par": 19,
  "steps": [
   "Mate only works in a corner the bishop can reach. Here that’s a8, so walk the king across the back row.",
   "Bishop to h7 takes the corner away. Then the knight travels in a W: f7, e5, d7, c5, b7.",
   "The king tries to run through d8 and c7. Your king and bishop close the net."
  ]
 },
 {
  "id": "e:nn",
  "name": "Two knights: know the truth",
  "fen": "k7/3N4/1K6/3N4/8/8/8/8 b - - 0 1",
  "goal": "read",
  "par": 0,
  "steps": [
   "Two knights can’t force mate against a lone king. It only happens if the other side helps.",
   "Look at the board. One more knight jump to c7 would be mate, but it’s Black’s turn and there’s no legal move. Stalemate.",
   "So, if you’re the lone king, relax and avoid corners. If you own the knights, keep one of your own pawns alive."
  ]
 },
 {
  "id": "e:lucena2",
  "name": "Rook ending: Lucena, no hints",
  "fen": "3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1",
  "goal": "promote",
  "par": 0,
  "steps": [
   "Your king is stuck in front of its own pawn. You need a shelter from the checks.",
   "Check the king one file further away, then put your rook on the fourth row. That’s the bridge.",
   "Now walk the king out. When the checks come, the rook steps in between."
  ],
  "nohint": true
 },
 {
  "id": "e:philidor2",
  "name": "Rook ending: Philidor defence, no hints",
  "fen": "4k3/7R/r7/3KP3/8/8/8/8 b - - 0 1",
  "goal": "hold",
  "par": 0,
  "steps": [
   "You’re a pawn down, and it’s still a draw.",
   "Keep your rook on your third row, a6 to h6, so the king can’t come forward.",
   "When the pawn steps onto that row, run your rook to the far end and check from behind."
  ],
  "nohint": true
 },
 {
  "id": "e:bn2",
  "name": "Bishop and knight mate, no hints",
  "fen": "6k1/5N2/5K2/5B2/8/8/8/8 w - - 0 1",
  "goal": "mate",
  "par": 19,
  "steps": [
   "Mate only works in a corner the bishop can reach. Here that’s a8, so walk the king across the back row.",
   "Bishop to h7 takes the corner away. Then the knight travels in a W: f7, e5, d7, c5, b7.",
   "The king tries to run through d8 and c7. Your king and bishop close the net."
  ],
  "nohint": true
 }
];
export const PATH=[
 {
  "name": "Know the squares",
  "aim": "Learn the colour and place of every square.",
  "items": [
   "v:colour",
   "v:find",
   "p:mateIn2:1"
  ],
  "rule": "Before you move a bishop, notice its colour. It can never attack the other colour."
 },
 {
  "name": "Your first defence",
  "aim": "Your answer to 1.e4, and the easiest checkmate.",
  "items": [
   "@e0",
   "e:queen",
   "p:hangingPiece:1"
  ],
  "rule": "Against 1.e4, play c6 and then d5. Castle before move 10."
 },
 {
  "name": "Picture 4 moves",
  "aim": "Follow a few moves without seeing the pieces.",
  "items": [
   "v:follow:4",
   "m:morphy",
   "p:fork:1"
  ],
  "rule": "Before each move, picture his reply on the board for two seconds."
 },
 {
  "name": "More answers to 1.e4",
  "aim": "The next line of your defence.",
  "items": [
   "@e1",
   "e:rook",
   "p:mateIn2:2"
  ],
  "rule": "When White pushes to e5, bring your light bishop out, then play c5."
 },
 {
  "name": "One more reply to 1.e4",
  "aim": "Keep building your defence.",
  "items": [
   "@e2",
   "p:pin:1"
  ],
  "rule": "After every loss, write down the one move you regret most."
 },
 {
  "name": "Good and bad trades",
  "aim": "Learn which pieces to swap.",
  "items": [
   "m:fischer",
   "v:follow:6",
   "c:1"
  ],
  "rule": "Before a trade, ask: whose piece is better?"
 },
 {
  "name": "King and pawn endings",
  "aim": "One simple idea wins most of them.",
  "items": [
   "e:opposition",
   "@e3",
   "p:discoveredAttack:1"
  ],
  "rule": "When the queens are gone, move your king towards the centre."
 },
 {
  "name": "Open lines",
  "aim": "What to do when the centre opens up.",
  "items": [
   "@e4",
   "w:1"
  ],
  "rule": "Before each move, finish this sentence in your head: I play this because…"
 },
 {
  "name": "Two key rook endings",
  "aim": "One to win and one to save.",
  "items": [
   "e:lucena",
   "e:philidor",
   "p:fork:2"
  ],
  "rule": "In a rook ending, put your rook where it can give checks from far away."
 },
 {
  "name": "Know your defence",
  "aim": "More lines against 1.e4.",
  "items": [
   "@e5",
   "@e6",
   "@e7",
   "c:2"
  ],
  "rule": "When you play the Caro-Kann, get your light bishop out before you play e6."
 },
 {
  "name": "Start as White",
  "aim": "Your opening as White.",
  "items": [
   "@w0",
   "@w1",
   "p:deflection:1"
  ],
  "rule": "Play d4, Nf3, e3 and then c4. Castle by move 8."
 },
 {
  "name": "Win by waiting",
  "aim": "Leave the other side with no good moves.",
  "items": [
   "m:nimzo",
   "e:nn",
   "v:follow:8",
   "p:mix:1"
  ],
  "rule": "When you’re better, first ask what he wants to do. Stop that."
 },
 {
  "name": "More of your White opening",
  "aim": "Two more replies you’ll meet.",
  "items": [
   "@w2",
   "@w3",
   "w:2"
  ],
  "rule": "When his bishop leaves c8 early, play c4 and look at Qb3."
 },
 {
  "name": "Two champion plans",
  "aim": "See how two champions won.",
  "items": [
   "m:karpov",
   "m:botvinnik",
   "p:attraction:1"
  ],
  "rule": "Put a rook on the first open file before he does."
 },
 {
  "name": "Meet every reply",
  "aim": "Two more lines for White.",
  "items": [
   "@w4",
   "@w5",
   "e:bishops",
   "c:3"
  ],
  "rule": "When his d5 pawn stands alone, put a knight in front of it."
 },
 {
  "name": "Answer 1.d4",
  "aim": "Your defence against the queen’s pawn.",
  "items": [
   "@d0",
   "@d1",
   "p:sacrifice:1"
  ],
  "rule": "Against 1.d4, play d5 and e6. Castle before you attack."
 },
 {
  "name": "Use your king",
  "aim": "A strong king wins endings.",
  "items": [
   "m:capa",
   "v:follow:10",
   "@w6",
   "@w7",
   "p:rookEndgame:1"
  ],
  "rule": "In the ending, move your king before you push pawns."
 },
 {
  "name": "Give a little, win a lot",
  "aim": "Give up material for a better position.",
  "items": [
   "m:petrosian",
   "@d2",
   "@d3",
   "w:3"
  ],
  "rule": "If he has a strong piece, think about giving up a rook for it."
 },
 {
  "name": "Finish your openings",
  "aim": "The last lines you need.",
  "items": [
   "@d4",
   "@d5",
   "@w8",
   "@w9",
   "p:mateIn3:1"
  ],
  "rule": "Know your first 6 moves in every opening, so you save time."
 },
 {
  "name": "Play without seeing",
  "aim": "A full game in your head.",
  "items": [
   "m:kasparov",
   "e:bn",
   "v:blind",
   "p:mix:2"
  ],
  "rule": "Once in each game, close your eyes and name where every piece stands."
 },
 {
  "name": "Forks",
  "aim": "",
  "items": [
   "p:fork:3",
   "g:1",
   "v:follow:6"
  ],
  "rule": "After each of his moves, look for two of his pieces your knight could attack at once."
 },
 {
  "name": "Pins",
  "aim": "",
  "items": [
   "p:pin:2",
   "w:4"
  ],
  "rule": "If one of his pieces is pinned, attack it again before you do anything else."
 },
 {
  "name": "Discovered attacks",
  "aim": "",
  "items": [
   "p:discoveredAttack:2",
   "c:4"
  ],
  "rule": "Check if one of your pieces is blocking another. Moving it may win something."
 },
 {
  "name": "Double checks",
  "aim": "",
  "items": [
   "p:doubleCheck:1",
   "g:2"
  ],
  "rule": "When you have a check, see if moving another piece makes it a double check."
 },
 {
  "name": "Overloaded defenders",
  "aim": "",
  "items": [
   "p:deflection:2",
   "w:5",
   "v:follow:8"
  ],
  "rule": "Find the piece that protects two things. Attack it."
 },
 {
  "name": "Decoys",
  "aim": "",
  "items": [
   "p:attraction:2",
   "c:5"
  ],
  "rule": "Before a normal move, look for a check that drags his king to a bad square."
 },
 {
  "name": "Loose pieces",
  "aim": "",
  "items": [
   "p:hangingPiece:2",
   "g:3"
  ],
  "rule": "Before every move, count the pieces nobody protects, yours first."
 },
 {
  "name": "Skewers",
  "aim": "",
  "items": [
   "p:skewer:1",
   "w:6"
  ],
  "rule": "When his king and queen are on one line, look for a rook or bishop check."
 },
 {
  "name": "Clear the way",
  "aim": "",
  "items": [
   "p:clearance:1",
   "c:6"
  ],
  "rule": "If your own pawn or piece is in the way, look for a way to move it with a threat."
 },
 {
  "name": "Test: mixed puzzles 1",
  "aim": "",
  "items": [
   "p:mix:3",
   "p:mix:4",
   "g:4"
  ],
  "rule": "Before every move, look at all your checks. It takes five seconds."
 },
 {
  "name": "Attack an open king",
  "aim": "",
  "items": [
   "p:exposedKing:1",
   "w:7"
  ],
  "rule": "If his king has no pawns in front, keep your queen on the board."
 },
 {
  "name": "Kingside attacks",
  "aim": "",
  "items": [
   "p:kingsideAttack:1",
   "c:7"
  ],
  "rule": "Attack only when you have more pieces near the king than there are defenders."
 },
 {
  "name": "Sacrifices",
  "aim": "",
  "items": [
   "p:sacrifice:2",
   "g:5",
   "v:follow:10"
  ],
  "rule": "Before a sacrifice, find at least two follow-up moves you like."
 },
 {
  "name": "In-between moves",
  "aim": "",
  "items": [
   "p:intermezzo:1",
   "w:8"
  ],
  "rule": "Don’t take back at once. Look for a check first."
 },
 {
  "name": "Trapped pieces",
  "aim": "",
  "items": [
   "p:trappedPiece:1",
   "c:8"
  ],
  "rule": "If one of his pieces has few squares, try to take the last ones away."
 },
 {
  "name": "Remove the defender",
  "aim": "",
  "items": [
   "p:capturingDefender:1",
   "g:6"
  ],
  "rule": "Ask which piece protects his weak point. Then trade that piece."
 },
 {
  "name": "Passed pawns",
  "aim": "",
  "items": [
   "p:advancedPawn:1",
   "w:9"
  ],
  "rule": "When you have a passed pawn, push it when he’s busy elsewhere."
 },
 {
  "name": "Checkmate in three",
  "aim": "",
  "items": [
   "p:mateIn3:2",
   "c:9"
  ],
  "rule": "When his king is stuck, look for a quiet move that takes the last square."
 },
 {
  "name": "Quiet moves",
  "aim": "",
  "items": [
   "p:quietMove:1",
   "g:7"
  ],
  "rule": "If no check or capture works, look for the strongest threat."
 },
 {
  "name": "Test: mixed puzzles 2",
  "aim": "",
  "items": [
   "p:mix:5",
   "p:mix:6",
   "w:10"
  ],
  "rule": "In your next game, stop at move 15 and look for tactics for one full minute."
 },
 {
  "name": "Consider two moves",
  "aim": "",
  "items": [
   "c:10",
   "c:11",
   "g:8"
  ],
  "rule": "At three important moments in the game, think of two moves before you choose."
 },
 {
  "name": "Checks and captures first",
  "aim": "",
  "items": [
   "c:12",
   "p:mix:7",
   "w:11"
  ],
  "rule": "Think in this order: checks, captures, threats. Every move."
 },
 {
  "name": "See one move further",
  "aim": "",
  "items": [
   "c:13",
   "v:follow:12",
   "g:9"
  ],
  "rule": "When you think the line is over, look one move further."
 },
 {
  "name": "Find the best reply",
  "aim": "",
  "items": [
   "c:14",
   "p:defensiveMove:1",
   "w:12"
  ],
  "rule": "Before you play, find the best answer to your own move."
 },
 {
  "name": "Know when to stop",
  "aim": "",
  "items": [
   "c:15",
   "g:10"
  ],
  "rule": "Don’t stop thinking while pieces are still being captured."
 },
 {
  "name": "Think each line once",
  "aim": "",
  "items": [
   "c:16",
   "p:sacrifice:3",
   "w:13"
  ],
  "rule": "Look at each idea once. Then decide. Don’t go back and forth."
 },
 {
  "name": "Choose the simpler win",
  "aim": "",
  "items": [
   "c:17",
   "g:11"
  ],
  "rule": "When two moves win, play the one that gives him no chances."
 },
 {
  "name": "Spot the threat",
  "aim": "",
  "items": [
   "p:defensiveMove:2",
   "c:18",
   "w:14"
  ],
  "rule": "After every move, ask: what does it threaten?"
 },
 {
  "name": "Quiet winning moves",
  "aim": "",
  "items": [
   "p:quietMove:2",
   "c:19",
   "g:12"
  ],
  "rule": "When you’re winning, look for the calm move that ends the game."
 },
 {
  "name": "Test: think deep 1",
  "aim": "",
  "items": [
   "c:20",
   "w:15"
  ],
  "rule": "Use at least one minute on your first big decision."
 },
 {
  "name": "Follow every check",
  "aim": "",
  "items": [
   "c:21",
   "p:exposedKing:2",
   "g:13"
  ],
  "rule": "If you can give three checks in a row, look where his king ends up."
 },
 {
  "name": "Try another move order",
  "aim": "",
  "items": [
   "c:22",
   "p:clearance:2",
   "w:16"
  ],
  "rule": "If your idea fails, try the same moves in another order."
 },
 {
  "name": "Defend bad positions",
  "aim": "",
  "items": [
   "p:defensiveMove:3",
   "c:23",
   "g:14"
  ],
  "rule": "In a bad position, look for the move that makes winning hardest for him."
 },
 {
  "name": "Count to the end",
  "aim": "",
  "items": [
   "p:pawnEndgame:1",
   "c:24",
   "w:17"
  ],
  "rule": "In a pawn race, count the moves for both sides out loud."
 },
 {
  "name": "Keep the board in your head",
  "aim": "",
  "items": [
   "v:follow:14",
   "c:25",
   "g:15"
  ],
  "rule": "Before each long think, look again at where the pieces are now."
 },
 {
  "name": "Prove your sacrifice",
  "aim": "",
  "items": [
   "p:sacrifice:4",
   "c:26",
   "w:18"
  ],
  "rule": "Only sacrifice when you can see how you get it back."
 },
 {
  "name": "Finish the attack",
  "aim": "",
  "items": [
   "p:kingsideAttack:2",
   "c:27",
   "g:16"
  ],
  "rule": "When you attack, bring the piece that isn’t helping yet."
 },
 {
  "name": "Use your time well",
  "aim": "",
  "items": [
   "p:mix:8",
   "c:28",
   "w:19"
  ],
  "rule": "Spend your time on the hard moves. Play the easy ones fast."
 },
 {
  "name": "Five moves ahead",
  "aim": "",
  "items": [
   "c:29",
   "g:17"
  ],
  "rule": "Once per game, try to look five moves ahead."
 },
 {
  "name": "Test: think deep 2",
  "aim": "",
  "items": [
   "c:30",
   "c:31",
   "w:20"
  ],
  "rule": "After the game, check one long line you thought about. Was it right?"
 },
 {
  "name": "Active rooks",
  "aim": "",
  "items": [
   "p:rookEndgame:2",
   "g:18"
  ],
  "rule": "In a rook ending, attack his pawns instead of protecting yours."
 },
 {
  "name": "Active king",
  "aim": "",
  "items": [
   "p:pawnEndgame:2",
   "w:21",
   "e:lucena2"
  ],
  "rule": "When queens come off, ask first: where should my king go?"
 },
 {
  "name": "Make them move",
  "aim": "",
  "items": [
   "p:zugzwang:1",
   "c:32"
  ],
  "rule": "If he has only one good move left, find a waiting move."
 },
 {
  "name": "Bishop endings",
  "aim": "",
  "items": [
   "p:bishopEndgame:1",
   "g:19"
  ],
  "rule": "Put your pawns on the other colour from your bishop."
 },
 {
  "name": "Knight endings",
  "aim": "",
  "items": [
   "p:knightEndgame:1",
   "w:22"
  ],
  "rule": "Against a knight, make a passed pawn far away from it."
 },
 {
  "name": "Hold a rook ending",
  "aim": "",
  "items": [
   "p:rookEndgame:3",
   "e:philidor2"
  ],
  "rule": "When you’re a pawn down, trade pawns, not rooks."
 },
 {
  "name": "Queen endings",
  "aim": "",
  "items": [
   "p:queenEndgame:1",
   "g:20"
  ],
  "rule": "In a queen ending, push your most advanced pawn."
 },
 {
  "name": "Get a new queen",
  "aim": "",
  "items": [
   "p:promotion:1",
   "c:33",
   "w:23"
  ],
  "rule": "Before pushing to the last row, check that the new queen is safe."
 },
 {
  "name": "Pawn breaks",
  "aim": "",
  "items": [
   "p:pawnEndgame:3",
   "g:21"
  ],
  "rule": "With three pawns against three, look for a break that frees one."
 },
 {
  "name": "Test: mixed endings 1",
  "aim": "",
  "items": [
   "p:rookEndgame:4",
   "p:pawnEndgame:4",
   "w:24"
  ],
  "rule": "Before you trade into an ending, decide if it’s won, drawn or lost."
 },
 {
  "name": "Win with a rook",
  "aim": "",
  "items": [
   "p:rookEndgame:5",
   "g:22"
  ],
  "rule": "Use your rook to keep his king away from your pawn."
 },
 {
  "name": "Good and bad bishops",
  "aim": "",
  "items": [
   "p:bishopEndgame:2",
   "c:34"
  ],
  "rule": "Trade your bad bishop. Keep the good one."
 },
 {
  "name": "Zugzwang",
  "aim": "",
  "items": [
   "p:zugzwang:2",
   "w:25"
  ],
  "rule": "In a blocked ending, save a spare pawn move for later."
 },
 {
  "name": "Knight against pawns",
  "aim": "",
  "items": [
   "p:knightEndgame:2",
   "g:23"
  ],
  "rule": "Keep a knight when pawns are on one side only."
 },
 {
  "name": "Save a lost ending",
  "aim": "",
  "items": [
   "p:rookEndgame:6",
   "w:26"
  ],
  "rule": "When you’re losing, look for the rook ending. It’s often a draw."
 },
 {
  "name": "Hard queen endings",
  "aim": "",
  "items": [
   "p:queenEndgame:2",
   "v:follow:16"
  ],
  "rule": "Hide your king from checks before you push the pawn."
 },
 {
  "name": "Push the passed pawn",
  "aim": "",
  "items": [
   "p:advancedPawn:2",
   "g:24"
  ],
  "rule": "Put your rook behind your passed pawn."
 },
 {
  "name": "Pawn races",
  "aim": "",
  "items": [
   "p:promotion:2",
   "c:35",
   "w:27"
  ],
  "rule": "In a race, see who queens with check."
 },
 {
  "name": "Bishop and knight mate",
  "aim": "",
  "items": [
   "p:rookEndgame:7",
   "g:25",
   "e:bn2"
  ],
  "rule": "Don’t resign early. Make him prove he can win."
 },
 {
  "name": "Test: mixed endings 2",
  "aim": "",
  "items": [
   "p:pawnEndgame:5",
   "p:rookEndgame:8",
   "w:28"
  ],
  "rule": "In your next ending, use twice as much time as usual."
 },
 {
  "name": "Think like a champion",
  "aim": "",
  "items": [
   "g:26",
   "c:36"
  ],
  "rule": "At move 15, write or say your plan in one sentence."
 },
 {
  "name": "Stop their plan",
  "aim": "",
  "items": [
   "p:defensiveMove:4",
   "w:29"
  ],
  "rule": "Once every five moves, ask what he would play if it was his turn again."
 },
 {
  "name": "Improve your pieces",
  "aim": "",
  "items": [
   "p:quietMove:3",
   "g:27"
  ],
  "rule": "If you don’t know what to do, improve your worst piece."
 },
 {
  "name": "Attack and defend",
  "aim": "",
  "items": [
   "p:kingsideAttack:3",
   "c:37",
   "w:30"
  ],
  "rule": "When both sides attack, count who is faster before you defend."
 },
 {
  "name": "Keep the pressure",
  "aim": "",
  "items": [
   "p:discoveredAttack:3",
   "g:28"
  ],
  "rule": "Make threats that also improve your position."
 },
 {
  "name": "Picture 18 moves",
  "aim": "",
  "items": [
   "v:follow:18",
   "w:31",
   "p:mix:9"
  ],
  "rule": "Play one friendly game without looking at the board."
 },
 {
  "name": "Sacrifice for position",
  "aim": "",
  "items": [
   "p:sacrifice:5",
   "g:29"
  ],
  "rule": "Give a pawn if it gives your pieces open lines."
 },
 {
  "name": "Find the only move",
  "aim": "",
  "items": [
   "p:defensiveMove:5",
   "w:32"
  ],
  "rule": "When there’s only one safe move, find it before you panic."
 },
 {
  "name": "Win a won game",
  "aim": "",
  "items": [
   "p:advancedPawn:3",
   "g:30"
  ],
  "rule": "When you’re winning, trade pieces and keep your pawns."
 },
 {
  "name": "Test: strong opponents",
  "aim": "",
  "items": [
   "c:38",
   "p:mix:10",
   "w:33"
  ],
  "rule": "Play someone 100 points stronger than you this week."
 },
 {
  "name": "Open the position",
  "aim": "",
  "items": [
   "p:clearance:3",
   "g:31"
  ],
  "rule": "If your pieces are better placed, open the position."
 },
 {
  "name": "Harder defenders",
  "aim": "",
  "items": [
   "p:deflection:3",
   "c:39",
   "w:34"
  ],
  "rule": "Before you take something, check for his in-between moves."
 },
 {
  "name": "Win slowly",
  "aim": "",
  "items": [
   "p:rookEndgame:9",
   "g:32"
  ],
  "rule": "Attack one side, then switch to the other."
 },
 {
  "name": "Big decisions",
  "aim": "",
  "items": [
   "c:40",
   "w:35"
  ],
  "rule": "Find the one moment where the game can change. Spend your time there."
 },
 {
  "name": "Trust your instinct",
  "aim": "",
  "items": [
   "p:mix:11",
   "g:33"
  ],
  "rule": "Notice your first idea. Check it. See how often it was right."
 },
 {
  "name": "Decoys, harder",
  "aim": "",
  "items": [
   "p:attraction:3",
   "w:36"
  ],
  "rule": "Look at your most common mistake in Progress. Say it before you start."
 },
 {
  "name": "Hard quiet moves",
  "aim": "",
  "items": [
   "p:quietMove:4",
   "c:41",
   "g:34"
  ],
  "rule": "When a position is calm, don’t rush. Make it a little better."
 },
 {
  "name": "Play without looking",
  "aim": "",
  "items": [
   "v:blind:2",
   "v:follow:20",
   "w:37"
  ],
  "rule": "Play a full game against the computer with hidden pieces."
 },
 {
  "name": "The hardest puzzles",
  "aim": "",
  "items": [
   "c:42",
   "p:mix:12",
   "g:35"
  ],
  "rule": "After a hard game, find one thing you did well."
 },
 {
  "name": "Final test",
  "aim": "",
  "items": [
   "p:mix:13",
   "c:43",
   "g:36"
  ],
  "rule": "Before every move: what do they want, what can I do, is it safe?"
 }
];
export const CHAPTERS=[
 [
  "1 to 20: the basics",
  "Openings, simple endings and easy puzzles."
 ],
 [
  "21 to 40: win material",
  "Learn to spot forks, pins and other tricks right away."
 ],
 [
  "41 to 60: think further ahead",
  "See three to five moves deep."
 ],
 [
  "61 to 80: endings",
  "Win won games and save lost ones."
 ],
 [
  "81 to 100: champion level",
  "Hard puzzles and great games."
 ]
];
export const THEMES={
 "fork": [
  "Fork",
  "One piece hits two targets. Look for loose pieces and a king that share a colour or a line."
 ],
 "pin": [
  "Pin",
  "A piece can’t move because of what’s behind it. Once you see a pin, attack that piece again."
 ],
 "skewer": [
  "Skewer",
  "The bigger piece stands in front. Look for king and queen on one line."
 ],
 "discoveredAttack": [
  "Discovered attack",
  "One piece moves, the one behind it strikes. Look for your own pieces standing in each other’s way."
 ],
 "doubleCheck": [
  "Double check",
  "Two checks at once, so the king must move. Nothing can be captured or blocked."
 ],
 "deflection": [
  "Deflection",
  "A defender has one job. Force it to leave and the job is undone."
 ],
 "attraction": [
  "Decoy",
  "Force the king or queen onto a bad square, even if you give something up."
 ],
 "clearance": [
  "Clear the way",
  "Your own piece is blocking the winning move. Move it away with a threat."
 ],
 "hangingPiece": [
  "Loose pieces",
  "Look for pieces that nobody protects."
 ],
 "mateIn2": [
  "Mate in two",
  "Look at checks first. Then see which squares the king can still use."
 ],
 "mateIn3": [
  "Mate in three",
  "Take away the king’s escape squares one by one."
 ],
 "exposedKing": [
  "Open king",
  "No pawns in front means every check matters. Bring one more piece than there are defenders."
 ],
 "kingsideAttack": [
  "Kingside attack",
  "Count attackers against defenders. If you have more, look for the break."
 ],
 "sacrifice": [
  "Sacrifice",
  "Give something up to get more back. Look at the position after it’s taken."
 ],
 "quietMove": [
  "Quiet move",
  "The best move isn’t always a check or a capture. Look for a calm move with a strong threat."
 ],
 "defensiveMove": [
  "Defence",
  "Find the threat first. The best defence often attacks something too."
 ],
 "intermezzo": [
  "In-between move",
  "You don’t have to recapture at once. Look for a stronger threat first."
 ],
 "trappedPiece": [
  "Trapped piece",
  "Look for a piece with no safe squares. Then attack it with something cheaper."
 ],
 "advancedPawn": [
  "Passed pawn",
  "A pawn close to the last row is very strong. Look for ways to clear its path."
 ],
 "capturingDefender": [
  "Remove the guard",
  "Take the piece that holds everything together, even if it looks protected."
 ],
 "rookEndgame": [
  "Rook endings",
  "Keep your rook active, even if it costs a pawn. Then bring your king."
 ],
 "pawnEndgame": [
  "Pawn endings",
  "Count moves. One tempo decides, so calculate to the very end."
 ],
 "bishopEndgame": [
  "Bishop endings",
  "Which colour can the bishop control? Put your pawns and king on the other."
 ],
 "knightEndgame": [
  "Knight endings",
  "Knights are slow. A far passed pawn is the hardest thing for them to stop."
 ],
 "queenEndgame": [
  "Queen endings",
  "The most advanced pawn matters more than the number of pawns. Then hide from checks."
 ],
 "zugzwang": [
  "Zugzwang",
  "Everything is fine for them until they have to move. Make them move."
 ],
 "promotion": [
  "Promotion",
  "The new queen is a threat even before it appears. Count the squares and the checks."
 ]
};
export const CHAMPS=[
 {
  "w": "Karpov",
  "b": "Kasparov",
  "y": "1984",
  "side": "w"
 },
 {
  "w": "Steinitz",
  "b": "Zukertort",
  "y": "1886",
  "side": "b"
 },
 {
  "w": "Karpov",
  "b": "Kasparov",
  "y": "1985",
  "side": "w"
 },
 {
  "w": "Steinitz",
  "b": "Chigorin",
  "y": "1889",
  "side": "w"
 },
 {
  "w": "Kasparov",
  "b": "Karpov",
  "y": "1986",
  "side": "w"
 },
 {
  "w": "Gunsberg",
  "b": "Steinitz",
  "y": "1890",
  "side": "b"
 },
 {
  "w": "Kasparov",
  "b": "Karpov",
  "y": "1987",
  "side": "w"
 },
 {
  "w": "Steinitz",
  "b": "Chigorin",
  "y": "1892",
  "side": "b"
 },
 {
  "w": "Karpov",
  "b": "Timman",
  "y": "1993",
  "side": "b"
 },
 {
  "w": "Tarrasch",
  "b": "Lasker",
  "y": "1908",
  "side": "w"
 },
 {
  "w": "Kasparov",
  "b": "Short",
  "y": "1993",
  "side": "w"
 },
 {
  "w": "Janowski",
  "b": "Lasker",
  "y": "1910",
  "side": "b"
 },
 {
  "w": "Anand",
  "b": "Kasparov",
  "y": "1995",
  "side": "b"
 },
 {
  "w": "Alekhine",
  "b": "Bogoljubov",
  "y": "1934",
  "side": "b"
 },
 {
  "w": "Kamsky",
  "b": "Karpov",
  "y": "1996",
  "side": "w"
 },
 {
  "w": "Alekhine",
  "b": "Euwe",
  "y": "1935",
  "side": "w"
 },
 {
  "w": "Kramnik",
  "b": "Kasparov",
  "y": "2000",
  "side": "w"
 },
 {
  "w": "Alekhine",
  "b": "Euwe",
  "y": "1937",
  "side": "w"
 },
 {
  "w": "Kramnik",
  "b": "Leko",
  "y": "2004",
  "side": "b"
 },
 {
  "w": "Euwe",
  "b": "Smyslov",
  "y": "1948",
  "side": "b"
 },
 {
  "w": "Svidler",
  "b": "Topalov",
  "y": "2005",
  "side": "b"
 },
 {
  "w": "Smyslov",
  "b": "Botvinnik",
  "y": "1954",
  "side": "b"
 },
 {
  "w": "Kramnik",
  "b": "Topalov",
  "y": "2006",
  "side": "w"
 },
 {
  "w": "Smyslov",
  "b": "Botvinnik",
  "y": "1958",
  "side": "w"
 },
 {
  "w": "Leko",
  "b": "Morozevich",
  "y": "2007",
  "side": "w"
 },
 {
  "w": "Tal",
  "b": "Botvinnik",
  "y": "1961",
  "side": "w"
 },
 {
  "w": "Kramnik",
  "b": "Anand",
  "y": "2008",
  "side": "b"
 },
 {
  "w": "Petrosian",
  "b": "Botvinnik",
  "y": "1963",
  "side": "w"
 },
 {
  "w": "Anand",
  "b": "Topalov",
  "y": "2010",
  "side": "w"
 },
 {
  "w": "Petrosian",
  "b": "Spassky",
  "y": "1966",
  "side": "w"
 },
 {
  "w": "Nepomniachtchi",
  "b": "Carlsen",
  "y": "2021",
  "side": "b"
 },
 {
  "w": "Petrosian",
  "b": "Spassky",
  "y": "1969",
  "side": "w"
 },
 {
  "w": "Ding",
  "b": "Nepomniachtchi",
  "y": "2023",
  "side": "w"
 },
 {
  "w": "Spassky",
  "b": "Fischer",
  "y": "1972",
  "side": "b"
 },
 {
  "w": "Gukesh",
  "b": "Ding",
  "y": "2024",
  "side": "b"
 },
 {
  "w": "Korchnoi",
  "b": "Karpov",
  "y": "1981",
  "side": "b"
 }
];
export const FOCUS=[
 "After every move, ask: what does it threaten?",
 "Before every move, look at all your checks. It takes five seconds.",
 "Before every move, count the pieces nobody protects, yours first.",
 "Before you play, find the best answer to your own move.",
 "Don’t take back at once. Look for a check first.",
 "If you don’t know what to do, improve your worst piece.",
 "In your next game, stop at move 15 and look for tactics for one full minute.",
 "When you’re winning, trade pieces and keep your pawns.",
 "Attack only when you have more pieces near the king than there are defenders.",
 "Before a trade, ask: whose piece is better?",
 "Spend your time on the hard moves. Play the easy ones fast.",
 "Before every move: what do they want, what can I do, is it safe?"
];

ENDINGS.push(...[{"id": "e:square", "name": "The square of the pawn", "fen": "6k1/8/8/8/P7/8/8/7K w - - 0 1", "goal": "promote", "par": 0, "steps": ["Draw a square from the pawn to the last row. If the black king can’t step into it, the pawn queens alone.", "Here the king is one step too far. Push now.", "Count this way in every race. It’s faster than counting moves."]}, {"id": "e:straight", "name": "Hold a lost pawn", "fen": "8/4k3/8/4PK2/8/8/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["One pawn down, and it’s still a draw if your king stays in front of the pawn.", "When you have to step back, go straight back, never sideways.", "Then face the white king with one square between you."]}, {"id": "e:rookpawn", "name": "The edge pawn", "fen": "1k6/8/8/8/PK6/8/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["A pawn on the edge doesn’t win if your king reaches the corner.", "Go to a8 or b8 and stay there.", "White can only trap your king by stalemate, and that’s a draw."]}, {"id": "e:wrongbishop", "name": "The wrong bishop", "fen": "8/1k6/8/PK6/3B4/8/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["A bishop and an edge pawn sound winning. They aren’t if the bishop can’t control the corner.", "a8 is a light square. This bishop only sees dark ones.", "Take your king to the corner and shuffle."]}, {"id": "e:triangle", "name": "Lose a move", "fen": "2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["You’d win if it were Black’s turn. So give Black the turn.", "Walk your king in a triangle: three moves for you, two for Black.", "Use c4, d4 and d5. Black can’t copy you."]}, {"id": "e:breakthrough", "name": "Break through", "fen": "6k1/ppp5/8/PPP5/8/8/6K1/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["Three pawns against three, with the kings far away. Give two and queen the third.", "Start with the middle pawn.", "Whichever way Black takes, push the pawn on the other side."]}, {"id": "e:outside", "name": "The far pawn", "fen": "8/8/4k1p1/6P1/P3K3/8/8/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["A pawn far from the kings pulls the black king away.", "While it goes there, your king takes what’s left behind.", "Trade pieces when you have a far pawn. Pawn endings love it."]}, {"id": "e:vancura", "name": "Hold with the rook from the side", "fen": "R7/6k1/P4r2/8/3K4/8/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["White’s rook is stuck in front of its pawn. Keep yours on the sixth row and look at the pawn from the side.", "Keep your king on g7 or h7, away from checks.", "If the white king comes to guard the pawn, check it from the side."]}, {"id": "e:ladder", "name": "Two rooks", "fen": "4k3/8/8/8/8/8/8/RR2K3 w - - 0 1", "goal": "mate", "par": 3, "steps": ["One rook takes a row away. The other takes the next one.", "Climb like a ladder, one row at a time.", "If the king comes close, slide the rook to the far side."]}, {"id": "e:oppbishops", "name": "Bishops of opposite colours", "fen": "8/8/3Pk3/1b2P3/3K4/4B3/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["Two pawns down can still be a draw when the bishops never meet.", "Block the pawns on squares of your bishop’s colour. White’s bishop can never touch them.", "Then wait with your bishop. Don’t chase anything."]}, {"id": "e:majority", "name": "Make a passed pawn", "fen": "8/pp3k2/8/8/8/8/PPP2K2/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["Three pawns against two. One of them must get through.", "Push the pawn with nobody in front of it first.", "Bring your king along before you trade."]}, {"id": "e:kpkey", "name": "Get in front of the pawn", "fen": "8/8/3k4/8/3K4/8/3P4/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["The king goes first. The pawn waits.", "Reach the row two ahead of your pawn and you win from anywhere.", "Use the spare pawn move when the kings face each other."]}]);
Object.assign(THEMES,{"mateIn1": ["Mate in one", "Look at every check. One of them ends the game."], "backRankMate": ["Back-rank mate", "The king is shut in by its own pawns. A rook or queen on the last row finishes it."], "smotheredMate": ["Smothered mate", "The king’s own pieces take every square. Only a knight can jump in."], "patternMate": ["Famous checkmates", "Rook, bishop and knight patterns that masters know by sight. Learn the shape, not the moves."], "discoveredCheck": ["Discovered check", "One piece moves away and the one behind it gives check. The first piece can take almost anything."], "interference": ["Get in the way", "Put a piece between their defender and what it guards."], "earlyMistake": ["Punish early mistakes", "When someone breaks the opening rules, there’s often a quick answer. Look at f7 and f2 first."]});
