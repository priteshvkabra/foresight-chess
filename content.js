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
  "name": "Two knights can’t force checkmate",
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
export const STEP={"c:1":5,"w:1":7,"c:2":9,"w:2":12,"c:3":14,"w:3":17,"g:1":20,"w:4":21,"c:4":22,"g:2":23,"w:5":24,"c:5":25,"g:3":26,"w:6":27,"c:6":28,"g:4":29,"w:7":30,"c:7":31,"g:5":32,"w:8":33,"c:8":34,"g:6":35,"w:9":36,"c:9":37,"g:7":38,"w:10":39,"c:10":40,"c:11":40,"g:8":40,"c:12":41,"w:11":41,"c:13":42,"g:9":42,"c:14":43,"w:12":43,"c:15":44,"g:10":44,"c:16":45,"w:13":45,"c:17":46,"g:11":46,"c:18":47,"w:14":47,"c:19":48,"g:12":48,"c:20":49,"w:15":49,"c:21":50,"g:13":50,"c:22":51,"w:16":51,"c:23":52,"g:14":52,"c:24":53,"w:17":53,"c:25":54,"g:15":54,"c:26":55,"w:18":55,"c:27":56,"g:16":56,"c:28":57,"w:19":57,"c:29":58,"g:17":58,"c:30":59,"c:31":59,"w:20":59,"g:18":60,"w:21":61,"c:32":62,"g:19":63,"w:22":64,"g:20":66,"c:33":67,"w:23":67,"g:21":68,"w:24":69,"g:22":70,"c:34":71,"w:25":72,"g:23":73,"w:26":74,"g:24":76,"c:35":77,"w:27":77,"g:25":78,"w:28":79,"g:26":80,"c:36":80,"w:29":81,"g:27":82,"c:37":83,"w:30":83,"g:28":84,"w:31":85,"g:29":86,"w:32":87,"g:30":88,"c:38":89,"w:33":89,"g:31":90,"c:39":91,"w:34":91,"g:32":92,"c:40":93,"w:35":93,"g:33":94,"w:36":95,"c:41":96,"g:34":96,"w:37":97,"c:42":98,"g:35":98,"c:43":99,"g:36":99};
export const THEMES={
 "fork": [
  "Fork",
  "One piece attacks two things at once. Look for unprotected pieces, or a piece and the king."
 ],
 "pin": [
  "Pin",
  "A piece can’t move because of what’s behind it. Once you see a pin, attack that piece again."
 ],
 "skewer": [
  "Skewer",
  "The more valuable piece stands in front. Attack it, and take the piece behind it when it moves."
 ],
 "discoveredAttack": [
  "Discovered attack",
  "One piece moves, and the piece behind it attacks. Look for your own pieces standing in each other’s way."
 ],
 "doubleCheck": [
  "Double check",
  "Two checks at once, so the king must move. Nothing can be captured or blocked."
 ],
 "deflection": [
  "Deflection",
  "Find the piece that guards something important. Force it to leave."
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
  "Attack the king",
  "Count your attackers and their defenders. If you have more, look for a way to open their king."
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
  "Find what guards the piece you want. Take the guard first, even if it looks protected."
 ],
 "rookEndgame": [
  "Rook endings",
  "Keep your rook active, even if it costs a pawn. Then bring your king."
 ],
 "pawnEndgame": [
  "Pawn endings",
  "Count the moves. One wasted move can decide the game, so think it through to the end."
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
  "They would be fine if they could pass, but every move makes things worse. Leave them only bad moves."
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
ENDINGS.push(...[{"id": "e:square", "name": "The square of the pawn", "fen": "6k1/8/8/8/P7/8/8/7K w - - 0 1", "goal": "promote", "par": 0, "steps": ["Draw a square from the pawn to the last row. If the black king can’t step into it, the pawn queens alone.", "Here the king is one step too far. Push now.", "Count this way in every race. It’s faster than counting moves."]}, {"id": "e:straight", "name": "Hold a lost pawn", "fen": "8/4k3/8/4PK2/8/8/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["One pawn down, and it’s still a draw if your king stays in front of the pawn.", "When you have to step back, go straight back, never sideways.", "Then face the white king with one square between you."]}, {"id": "e:rookpawn", "name": "The edge pawn", "fen": "1k6/8/8/8/PK6/8/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["A pawn on the edge doesn’t win if your king reaches the corner.", "Go to a8 or b8 and stay there.", "White can only trap your king by stalemate, and that’s a draw."]}, {"id": "e:wrongbishop", "name": "The wrong bishop", "fen": "8/1k6/8/PK6/3B4/8/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["A bishop and an edge pawn sound winning. They aren’t if the bishop can’t control the corner.", "a8 is a light square. This bishop only sees dark ones.", "Take your king to the corner and shuffle."]}, {"id": "e:triangle", "name": "Lose a move", "fen": "2k5/8/p1P5/P2K4/8/8/8/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["You’d win if it were Black’s turn. So give Black the turn.", "Walk your king in a triangle: three moves for you, two for Black.", "Use c4, d4 and d5. Black can’t copy you."]}, {"id": "e:breakthrough", "name": "Break through", "fen": "6k1/ppp5/8/PPP5/8/8/6K1/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["Three pawns against three, with the kings far away. Give two and queen the third.", "Start with the middle pawn.", "Whichever way Black takes, push the pawn on the other side."]}, {"id": "e:outside", "name": "The far pawn", "fen": "8/8/4k1p1/6P1/P3K3/8/8/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["A pawn far from the kings pulls the black king away.", "While it goes there, your king takes what’s left behind.", "Trade pieces when you have a far pawn. Pawn endings love it."]}, {"id": "e:vancura", "name": "Hold with the rook from the side", "fen": "R7/6k1/P4r2/8/3K4/8/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["White’s rook is stuck in front of its pawn. Keep yours on the sixth row and look at the pawn from the side.", "Keep your king on g7 or h7, away from checks.", "If the white king comes to guard the pawn, check it from the side."]}, {"id": "e:ladder", "name": "Two rooks", "fen": "4k3/8/8/8/8/8/8/RR2K3 w - - 0 1", "goal": "mate", "par": 3, "steps": ["One rook takes a row away. The other takes the next one.", "Climb like a ladder, one row at a time.", "If the king comes close, slide the rook to the far side."]}, {"id": "e:oppbishops", "name": "Bishops of opposite colours", "fen": "8/8/3Pk3/1b2P3/3K4/4B3/8/8 b - - 0 1", "goal": "hold", "par": 0, "steps": ["Two pawns down can still be a draw when the bishops never meet.", "Block the pawns on squares of your bishop’s colour. White’s bishop can never touch them.", "Then wait with your bishop. Don’t chase anything."]}, {"id": "e:majority", "name": "Make a passed pawn", "fen": "8/pp3k2/8/8/8/8/PPP2K2/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["Three pawns against two. One of them must get through.", "Push the pawn with nobody in front of it first.", "Bring your king along before you trade."]}, {"id": "e:kpkey", "name": "Get in front of the pawn", "fen": "8/8/3k4/8/3K4/8/3P4/8 w - - 0 1", "goal": "promote", "par": 0, "steps": ["The king goes first. The pawn waits.", "Reach the row two ahead of your pawn and you win from anywhere.", "Use the spare pawn move when the kings face each other."]}]);
Object.assign(THEMES,{"mateIn1": ["Mate in one", "Look at every check. One of them ends the game."], "backRankMate": ["Back-rank mate", "The king is shut in by its own pawns. A rook or queen on the last row finishes it."], "smotheredMate": ["Smothered mate", "The king’s own pieces take every square. Only a knight can jump in."], "patternMate": ["Famous checkmates", "Rook, bishop and knight patterns that masters know by sight. Learn the shape, not the moves."], "discoveredCheck": ["Discovered check", "One piece moves away and the one behind it gives check. The first piece can take almost anything."], "interference": ["Get in the way", "Put a piece between their defender and what it guards."], "earlyMistake": ["Punish early mistakes", "When someone breaks the opening rules, there’s often a quick answer. Look at f7 and f2 first."]});
