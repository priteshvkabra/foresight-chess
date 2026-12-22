// Twenty openings. Every move checked with Stockfish 18. Built by book.py.
export const BOOK=[
{
"id": "e4x",
"side": "w",
"group": "",
"name": "Shared 1.e4 replies",
"blurb": "-",
"shared": []
},
{
"id": "e5x",
"side": "w",
"group": "",
"name": "Shared 1.e4 e5 2.Nf3 replies",
"blurb": "-",
"shared": []
},
{
"id": "italian",
"side": "w",
"group": "we",
"name": "Italian Game",
"blurb": "Natural and flexible. The best first opening.",
"shared": [
"e5x",
"e4x"
]
},
{
"id": "ruy",
"side": "w",
"group": "we",
"name": "Ruy Lopez",
"blurb": "The classic. Long-term pressure and rich plans.",
"shared": [
"e5x",
"e4x"
]
},
{
"id": "scotch",
"side": "w",
"group": "we",
"name": "Scotch Game",
"blurb": "Opens the centre on move three. Direct and easy to learn.",
"shared": [
"e5x",
"e4x"
]
},
{
"id": "vienna",
"side": "w",
"group": "we",
"name": "Vienna Game",
"blurb": "Sharp and tricky. Very popular in fast games.",
"shared": [
"e4x"
]
},
{
"id": "kingsg",
"side": "w",
"group": "we",
"name": "King’s Gambit",
"blurb": "Risky and fun. You give a pawn for an attack.",
"shared": [
"e4x"
]
},
{
"id": "d4x",
"side": "w",
"group": "",
"name": "Shared 1.d4 replies",
"blurb": "-",
"shared": []
},
{
"id": "queens",
"side": "w",
"group": "wd",
"name": "Queen’s Gambit",
"blurb": "The main road of 1.d4. Space, pressure and clear plans.",
"shared": [
"d4x"
]
},
{
"id": "qg",
"side": "w",
"group": "wd",
"name": "Quiet Queen’s Gambit",
"blurb": "One calm setup against everything: d4, Nf3, e3, c4.",
"shared": []
},
{
"id": "london",
"side": "w",
"group": "wd",
"name": "London System",
"blurb": "Same solid setup every game. Little to memorise.",
"shared": [
"d4x"
]
},
{
"id": "catalan",
"side": "w",
"group": "wd",
"name": "Catalan",
"blurb": "Your g2 bishop presses all game. Loved by top players.",
"shared": [
"d4x"
]
},
{
"id": "jobava",
"side": "w",
"group": "wd",
"name": "Jobava London",
"blurb": "A fast, aggressive cousin of the London.",
"shared": [
"d4x"
]
},
{
"id": "sicilian",
"side": "b",
"group": "be",
"name": "Sicilian, Najdorf",
"blurb": "The most ambitious reply. You play to win.",
"shared": []
},
{
"id": "e5",
"side": "b",
"group": "be",
"name": "Classical, 1...e5",
"blurb": "Solid and healthy. Every world champion has played it.",
"shared": []
},
{
"id": "french",
"side": "b",
"group": "be",
"name": "French Defence",
"blurb": "A tough wall first, then a counterattack on their centre.",
"shared": []
},
{
"id": "caro",
"side": "b",
"group": "be",
"name": "Caro-Kann",
"blurb": "Solid, and your light bishop gets out. Hard to attack.",
"shared": []
},
{
"id": "scandi",
"side": "b",
"group": "be",
"name": "Scandinavian",
"blurb": "Hits e4 on move one. Quick to learn, few surprises.",
"shared": []
},
{
"id": "qgd",
"side": "b",
"group": "bd",
"name": "Queen’s Gambit Declined",
"blurb": "The classic wall. Safe, and good for life.",
"shared": []
},
{
"id": "slav",
"side": "b",
"group": "bd",
"name": "Slav Defence",
"blurb": "Holds d5 and keeps your light bishop free.",
"shared": []
},
{
"id": "kid",
"side": "b",
"group": "bd",
"name": "King’s Indian",
"blurb": "Give them the centre, then attack their king.",
"shared": []
},
{
"id": "nimzo",
"side": "b",
"group": "bd",
"name": "Nimzo-Indian",
"blurb": "Pin their knight and control e4. Very respected.",
"shared": []
},
{
"id": "grunfeld",
"side": "b",
"group": "bd",
"name": "Grünfeld",
"blurb": "Let them build a big centre, then tear it down.",
"shared": []
}
];
export const LINES=[
{
"id": "o:e4x:0",
"set": "e4x",
"name": "Sicilian, Black attacks your centre",
"side": "w",
"moves": "e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5",
"idea": "You get a strong centre with d4 and e5. If Black hits it with d6, pin or trade the knight that attacks d4.",
"why": [
"Takes space in the centre.",
"Prepares d4, so you can take back with a pawn.",
"Chases their knight and gains space.",
"Takes space in the centre.",
"No hurry to take on d4. That pawn isn’t running away.",
"Trades pawns.",
"Attacks their knight.",
"Pins the knight that attacks d4."
],
"ev": 12
},
{
"id": "o:e4x:1",
"set": "e4x",
"name": "Sicilian, Black plays d5",
"side": "w",
"moves": "e4 c5 c3 d5 exd5 Qxd5 d4 Nf6 Nf3 e6 Be2 Nc6 O-O",
"idea": "Their queen came out early, but you can’t chase it with Nc3 yet. Develop, castle, and enjoy active pieces.",
"why": [
"Takes space in the centre.",
"Prepares d4, so you can take back with a pawn.",
"Trades pawns.",
"You get your centre pawn, and their queen is already out.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre."
],
"ev": 17
},
{
"id": "o:e4x:2",
"set": "e4x",
"name": "Sicilian, Black plays e6",
"side": "w",
"moves": "e4 c5 c3 e6 d4 d5 exd5 exd5 Nf3 Nc6 Bb5 Bd6 dxc5 Bxc5 O-O Ne7 Nbd2 O-O Nb3",
"idea": "Black ends up with a lonely d5 pawn. Put a knight on d4 in front of it, then trade pieces.",
"why": [
"Takes space in the centre.",
"Prepares d4, so you can take back with a pawn.",
"Takes space in the centre.",
"Opens the centre before Black is ready.",
"Brings out a knight. It covers d4 and e5.",
"Pins their knight to the king.",
"Now their d5 pawn stands alone.",
"King safe, and your rook gets closer to the centre.",
"Brings out a knight. It covers e4.",
"Hits their bishop and heads for d4."
],
"ev": 35
},
{
"id": "o:e4x:3",
"set": "e4x",
"name": "Sicilian, Black plays d6",
"side": "w",
"moves": "e4 c5 c3 d6 d4 Nf6 Bd3 Nc6 Nf3 g6 d5 Ne5 Nxe5 dxe5 c4 Bg7 Nc3 O-O Be2",
"idea": "You have more space and a strong d5 pawn. Castle, then push f4 or h4 at their king.",
"why": [
"Takes space in the centre.",
"Prepares d4, so you can take back with a pawn.",
"Takes space in the centre.",
"Guards e4. You can’t use Nc3, because your pawn is there.",
"Brings out a knight. It covers d4 and e5.",
"Chases their knight and takes space.",
"Doubles their pawns.",
"Holds your strong d5 pawn.",
"Brings out a knight. It covers e4 and d5.",
"Out of the way, and ready to help your kingside pawns."
],
"ev": 111
},
{
"id": "o:e4x:4",
"set": "e4x",
"name": "French, Black attacks d4",
"side": "w",
"moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2",
"idea": "You have space near their king, and Black attacks d4. Hold d4 well, then play on the kingside.",
"why": [
"Takes space in the centre.",
"Takes space in the centre.",
"Takes space and locks in their light bishop.",
"Holds the base of your pawn chain.",
"Brings out a knight. It covers d4 and e5.",
"Prepares b4, so Black can’t keep attacking d4 in peace.",
"Ready to challenge their pawn chain with b3."
],
"ev": 32
},
{
"id": "o:e4x:5",
"set": "e4x",
"name": "French, Black develops slowly",
"side": "w",
"moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2 Nge7 Na3 cxd4 cxd4 Nf5 Nc2",
"idea": "Your knight on c2 guards d4 for good. After that you’re free to play g4 or castle and attack.",
"why": [
"Takes space in the centre.",
"Takes space in the centre.",
"Takes space and locks in their light bishop.",
"Holds the base of your pawn chain.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"An odd square, but the knight is going to c2 to guard d4.",
"You take back, and material is even.",
"The knight arrives. Now d4 is safe."
],
"ev": 25
},
{
"id": "o:e4x:6",
"set": "e4x",
"name": "Caro-Kann, their bishop comes out",
"side": "w",
"moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3",
"idea": "Develop quietly, then open the queenside with c4 or dxc5 while you’re ahead in development.",
"why": [
"Takes space in the centre.",
"Takes space in the centre.",
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"Holds d4 and gets ready to take on c5."
],
"ev": 59
},
{
"id": "o:e4x:7",
"set": "e4x",
"name": "Caro-Kann, Black plays c5 at once",
"side": "w",
"moves": "e4 c6 d4 d5 e5 c5 dxc5 Nc6 Nf3 e6 Be3 Nge7 c3 Nf5 Bd4",
"idea": "Take the pawn and hold it for a while. Black spends time winning it back, and you use that time to develop.",
"why": [
"Takes space in the centre.",
"Takes space in the centre.",
"Takes space in the centre.",
"Black moved this pawn twice, so take it.",
"Brings out a knight. It covers d4 and e5.",
"Keeps the extra pawn.",
"Supports your centre.",
"A strong square in the middle. It holds c5 and e5."
],
"ev": 8
},
{
"id": "o:e4x:8",
"set": "e4x",
"name": "Scandinavian, queen to a5",
"side": "w",
"moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2",
"idea": "Their queen has moved twice already. Your bishop on d2 prepares a knight jump that attacks it.",
"why": [
"Takes space in the centre.",
"Trades pawns.",
"Develops and attacks their queen at the same time.",
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"When your c3 knight moves, this bishop hits their queen."
],
"ev": 63
},
{
"id": "o:e4x:9",
"set": "e4x",
"name": "Scandinavian, knight takes back",
"side": "w",
"moves": "e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 c4 Nb6 Nc3 Bg7 h3 O-O Be3 Nc6 Qd2",
"idea": "Don’t hold on to the pawn. Take the centre and chase their knight instead.",
"why": [
"Takes space in the centre.",
"Trades pawns.",
"Better than guarding the d5 pawn. You want the centre.",
"Brings out a knight. It covers d4 and e5.",
"Chases the knight and takes more space.",
"Brings out a knight. It covers e4 and d5.",
"Stops Bg4, which would put pressure on d4.",
"Brings out a bishop.",
"Queen and bishop line up. Next is Bh6 or castling long."
],
"ev": 81
},
{
"id": "o:e4x:10",
"set": "e4x",
"name": "Pirc and Modern",
"side": "w",
"moves": "e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6 a4",
"idea": "You have the whole centre, so stay calm. Stop their b5, then prepare e5.",
"why": [
"Takes space in the centre.",
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Brings out a knight. It covers d4 and e5.",
"Quiet and solid. You don’t need to rush.",
"King safe, and your rook gets closer to the centre.",
"Stops b5, their main plan."
],
"ev": 64
},
{
"id": "o:e4x:11",
"set": "e4x",
"name": "Alekhine",
"side": "w",
"moves": "e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 Nc3 O-O Be3",
"idea": "Black wants you to push too far. Take your space, then stop and develop.",
"why": [
"Takes space in the centre.",
"Chases the knight and gains space.",
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Chases the knight again. Now it has no good square.",
"Brings out a knight. It covers e4 and d5.",
"Everything guards d4. Your centre is safe."
],
"ev": 59
},
{
"id": "o:e5x:0",
"set": "e5x",
"name": "Petrov, Black copies you",
"side": "w",
"moves": "e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4",
"idea": "Black copies you, so take on e5 and use your better development. Then c4 breaks the support of their e4 knight.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Take it. Black will win the pawn back, but you’ll be better developed.",
"Steps away from their pawn.",
"Takes space in the centre.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Hits d5, the pawn that holds their knight on e4."
],
"ev": 35
},
{
"id": "o:e5x:1",
"set": "e5x",
"name": "Philidor",
"side": "w",
"moves": "e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 Bf4 O-O Qd2",
"idea": "Black is solid but cramped. Put your queen on d2, castle long and push your kingside pawns.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Hits e5 at once. Black blocked their own bishop, so open the game.",
"You take back, and material is even.",
"Brings out a knight. It covers e4 and d5.",
"Brings out a bishop.",
"Clears the way to castle long and attack."
],
"ev": 59
},
{
"id": "o:italian:0",
"set": "italian",
"name": "The main plan",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 a4 Ba7 h3 h6 Nbd2 Re8",
"idea": "A slow squeeze. Your knight travels d2, f1, g3. Only then play d4.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Looks at f7, their weakest point.",
"Prepares d4 for later.",
"Holds e4 calmly. There’s no rush.",
"King safe, and your rook gets closer to the centre.",
"Puts your rook where the game will open.",
"Stops b5 and gives your bishop a safe home.",
"Keeps their pieces out of g4.",
"On its way to f1 and g3, near their king."
],
"ev": 25
},
{
"id": "o:italian:1",
"set": "italian",
"name": "Two Knights, Black plays Be7",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 O-O O-O Re1 d6 a4 Be6 Bxe6 fxe6 c3",
"idea": "Hold e4 with d3 and don’t hurry. Their doubled e-pawns can’t move easily, so they’re your target.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Looks at f7, their weakest point.",
"Holds e4 calmly. There’s no rush.",
"King safe, and your rook gets closer to the centre.",
"Puts your rook where the game will open.",
"Takes space on the queenside.",
"Doubles their pawns.",
"Takes d4 away from their knight."
],
"ev": 37
},
{
"id": "o:italian:2",
"set": "italian",
"name": "Two Knights, Black plays Bc5",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Bc5 O-O d6 c3 a6 a4 Ba7 h3 O-O Re1",
"idea": "The same plan as the main line. Learn one setup and use it against everything.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Looks at f7, their weakest point.",
"Holds e4 calmly. There’s no rush.",
"King safe, and your rook gets closer to the centre.",
"Prepares d4 and gives your bishop c2.",
"Stops b5 and gives your bishop a safe home.",
"Keeps their pieces out of g4.",
"Puts your rook where the game will open."
],
"ev": 22
},
{
"id": "o:italian:3",
"set": "italian",
"name": "Black plays Be7",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 dxe5 dxe5 Qxd8+ Bxd8 Nc3 Nf6 Be3",
"idea": "Black plays it safe, so you get easy, active play. In this ending your pieces are simply better.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Looks at f7, their weakest point.",
"Black didn’t fight for the centre, so take it.",
"Trades pawns.",
"No attack needed. Your pieces are more active.",
"Brings out a knight. It covers e4 and d5.",
"Brings out a bishop."
],
"ev": 57
},
{
"id": "o:italian:4",
"set": "italian",
"name": "Black plays d6",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bc4 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7 O-O O-O h3",
"idea": "Black is passive, so take the centre with d4. You have more space and freer pieces.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Looks at f7, their weakest point.",
"Black didn’t fight for the centre, so take it.",
"You take back, and material is even.",
"Brings out a knight. It covers e4 and d5.",
"King safe, and your rook gets closer to the centre.",
"Keeps their pieces out of g4."
],
"ev": 45
},
{
"id": "o:italian:5",
"set": "italian",
"name": "Black tries a trap with Nd4",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 Bxf7+ Kxf7 Qh5+ g6 Qxc5",
"idea": "Black hopes you’ll take on e5, which loses to Qg5. Trade knights instead, and look for the check on f7.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Looks at f7, their weakest point.",
"The safe answer. Taking on e5 walks into Qg5.",
"King safe, and your rook gets closer to the centre.",
"You give the bishop for a moment. Look at their c5 bishop.",
"Check, and you also attack c5.",
"You have your piece back, and a pawn more."
],
"ev": 389
},
{
"id": "o:ruy:0",
"set": "ruy",
"name": "The Closed main line",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4",
"idea": "Build the big centre with d4, then bring your knight to g3. Your bishop on c2 looks at their king.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the knight that guards e5.",
"Keeps the pressure. No need to trade.",
"King safe, and your rook gets closer to the centre.",
"Puts your rook where the game will open.",
"Steps away from their pawn.",
"Prepares d4 and gives your bishop c2.",
"Stops Bg4 before you play d4.",
"Saves the bishop. It will look at h7 later.",
"The move you’ve been preparing."
],
"ev": 59
},
{
"id": "o:ruy:1",
"set": "ruy",
"name": "Black avoids c3 with castling",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4 Bb7 d3 d6 Nbd2",
"idea": "Black wants the sharp Marshall Attack. With a4 you don’t let them, and you still press on b5.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the knight that guards e5.",
"Keeps the pressure. No need to trade.",
"King safe, and your rook gets closer to the centre.",
"Puts your rook where the game will open.",
"Steps away from their pawn.",
"Hits b5 and avoids their attack with d5.",
"Holds e4. Quiet, but you’re a little better.",
"On its way to f1 and g3."
],
"ev": 28
},
{
"id": "o:ruy:2",
"set": "ruy",
"name": "Berlin, the calm answer",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 Re1 Nd6 Nxe5 Be7 Bf1 Nxe5 Rxe5 O-O d4",
"idea": "You skip the famous queen trade. You get easy development and a rook on the open file.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the knight that guards e5.",
"King safe, and your rook gets closer to the centre.",
"You win the pawn back on the open file.",
"Takes the pawn.",
"The bishop isn’t lost. From here it will go to d3.",
"You take back, and material is even.",
"Takes the centre and opens your bishop."
],
"ev": 21
},
{
"id": "o:ruy:3",
"set": "ruy",
"name": "Open, Black takes on e4",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5 c3",
"idea": "Black is active, but their d5 pawn and c5 square need care. Trade their strong e4 knight and keep d4 for yours.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the knight that guards e5.",
"Keeps the pressure. No need to trade.",
"King safe, and your rook gets closer to the centre.",
"Better than winning the pawn back at once. Open the game.",
"Steps away from their pawn.",
"Trades pawns.",
"Asks their best piece to leave.",
"Gives your bishop c2 and takes d4 under control."
],
"ev": 29
},
{
"id": "o:ruy:4",
"set": "ruy",
"name": "Black plays d6",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 Bxc6 Bxc6 Qd3 exd4 Nxd4 Be7 Bf4 O-O O-O-O",
"idea": "Black is solid but cramped. Take the centre, castle long and attack.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the knight that guards e5.",
"Now their knight is pinned, so hit e5 again.",
"Brings out a knight. It covers e4 and d5.",
"Removes the piece that guards e5.",
"Guards e4 and prepares to castle long.",
"You take back, and material is even.",
"Brings out a bishop.",
"Your rook joins on the d-file. Next is a kingside attack."
],
"ev": 76
},
{
"id": "o:ruy:5",
"set": "ruy",
"name": "Black plays Bc5",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Nf6 d4 exd4 e5 Ne4 O-O d5 exd6 O-O dxc7",
"idea": "Black develops fast, so hit the centre with c3 and d4 before Black is ready.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the knight that guards e5.",
"Prepares d4, and their bishop will have to move.",
"Takes the centre with an attack on their bishop.",
"Chases their knight before you win the pawn back.",
"King safe, and your rook gets closer to the centre.",
"Takes in passing and opens their king.",
"Win the pawn and hit their queen."
],
"ev": 28
},
{
"id": "o:ruy:6",
"set": "ruy",
"name": "Black plays f5",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 Bb5 f5 d3 fxe4 dxe4 Nf6 O-O Bc5 Qd3",
"idea": "Black opened their own king. Stay solid, castle fast, and use the open d-file.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the knight that guards e5.",
"The calm answer. Their king is already weaker.",
"You take back, and material is even.",
"King safe, and your rook gets closer to the centre.",
"Supports e4 and leaves the back rank for your rooks."
],
"ev": 46
},
{
"id": "o:scotch:0",
"set": "scotch",
"name": "Black attacks e4 with Nf6",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Nb6 Nc3",
"idea": "You have space with e5, Black has active pieces. Hold e5, then castle and use their broken pawns.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Opens the centre at once.",
"You take back, and material is even.",
"Doubles their pawns before you chase their knight.",
"Chases the knight. Your pawn is well guarded.",
"Breaks the pin on your e-pawn.",
"Chases the knight again.",
"Brings out a knight. It covers e4 and d5."
],
"ev": 10
},
{
"id": "o:scotch:1",
"set": "scotch",
"name": "Black attacks d4 with Bc5",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 O-O O-O",
"idea": "Hold d4 with everything, then push f4. Your centre moves forward together.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Opens the centre at once.",
"You take back, and material is even.",
"Guards d4 and sets a small trap: Nxc6 would hit their bishop.",
"Your knight on d4 is now rock solid.",
"Looks at f7, their weakest point.",
"King safe, and your rook gets closer to the centre."
],
"ev": 36
},
{
"id": "o:scotch:2",
"set": "scotch",
"name": "Black goes for e4 with Qh4",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8 O-O",
"idea": "Black grabs a pawn and loses the right to castle. Give it to them and attack their king.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Opens the centre at once.",
"You take back, and material is even.",
"Let them take the pawn. You’ll be far ahead in development.",
"Ready to castle. The pawn costs them too much time.",
"Attacks c7. Their king will have to move.",
"You take back and stay in the game.",
"You’re safe and their king is stuck. Now open lines."
],
"ev": 86
},
{
"id": "o:scotch:3",
"set": "scotch",
"name": "Black gives a check first",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bb4+ c3 Bc5 Be3 Bb6 Nf5",
"idea": "The check only helps you. You get c3 for free, and your knight has jumped to f5.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Opens the centre at once.",
"You take back, and material is even.",
"Blocks with a useful move.",
"Guards d4.",
"Hits g7 and trades their good bishop."
],
"ev": 66
},
{
"id": "o:scotch:4",
"set": "scotch",
"name": "Black trades knights",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bf4 Be7 O-O-O O-O f3",
"idea": "Your queen is strong in the centre because no knight can chase it. Castle long, then push g4.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Opens the centre at once.",
"You take back, and material is even.",
"No knight can chase your queen away now.",
"Brings out a knight. It covers e4 and d5.",
"Develops and supports the push e5.",
"Your rook lands on the d-file, in front of d6.",
"Holds e4 and supports g4."
],
"ev": 127
},
{
"id": "o:scotch:5",
"set": "scotch",
"name": "Black plays d6",
"side": "w",
"moves": "e4 e5 Nf3 Nc6 d4 d6 d5 Nb8 Bd3 Nf6 c4 Be7 Nc3 O-O h3",
"idea": "Black goes back home, and you get the whole centre. Develop calmly, then push on the queenside.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Opens the centre at once.",
"Gains space and sends their knight home.",
"Guards e4.",
"Builds a wide centre.",
"Brings out a knight. It covers e4 and d5.",
"Keeps their pieces out of g4."
],
"ev": 114
},
{
"id": "o:vienna:0",
"set": "vienna",
"name": "Vienna Gambit, Black plays d5",
"side": "w",
"moves": "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5 exf6 Bxf6 O-O",
"idea": "This is their best answer. Trade their strong e4 knight, then use your open f-file.",
"why": [
"Takes space in the centre.",
"Guards e4, so your f-pawn is free to move.",
"Hits e5 at once.",
"Wins a pawn.",
"Develops, and later d3 or d4 challenges their knight.",
"Takes space in the centre.",
"Asks their e4 knight to make a decision.",
"Takes in passing and opens the f-file for you.",
"King safe, and your rook gets closer to the centre."
],
"ev": 9
},
{
"id": "o:vienna:1",
"set": "vienna",
"name": "Vienna Gambit, Black takes on f4",
"side": "w",
"moves": "e4 e5 Nc3 Nf6 f4 exf4 e5 Ng8 Nf3 d6 d4 dxe5 Qe2 Be7 Qxe5",
"idea": "Their knight goes home, so you’re far ahead. Win the pawn back and attack.",
"why": [
"Takes space in the centre.",
"Guards e4, so your f-pawn is free to move.",
"Hits e5 at once.",
"Their knight has no good square and must go home.",
"Brings out a knight. It covers d4 and e5.",
"Takes space in the centre.",
"Pins their e-pawn, so you win it back.",
"Takes the pawn."
],
"ev": 64
},
{
"id": "o:vienna:2",
"set": "vienna",
"name": "Vienna Gambit, Black plays d6",
"side": "w",
"moves": "e4 e5 Nc3 Nf6 f4 d6 Nf3 Nc6 Bb5 Bd7 d3 exf4 Bxf4 Be7 O-O",
"idea": "Black is passive. Castle, and the open f-file gives you a natural attack.",
"why": [
"Takes space in the centre.",
"Guards e4, so your f-pawn is free to move.",
"Hits e5 at once.",
"Brings out a knight. It covers d4 and e5.",
"Pins their knight to the king.",
"Supports your centre.",
"You take back, and material is even.",
"King safe, and your rook gets closer to the centre."
],
"ev": 64
},
{
"id": "o:vienna:3",
"set": "vienna",
"name": "Vienna Gambit, Black plays Nc6",
"side": "w",
"moves": "e4 e5 Nc3 Nf6 f4 Nc6 fxe5 Nxe5 d4 Nc6 e5 Ng8 Nf3 d5 Bd3",
"idea": "Your pawns chase both knights home. Then develop and enjoy the space.",
"why": [
"Takes space in the centre.",
"Guards e4, so your f-pawn is free to move.",
"Hits e5 at once.",
"Trades pawns.",
"Takes the centre and chases their knight.",
"Chases the other knight too.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle."
],
"ev": 142
},
{
"id": "o:vienna:4",
"set": "vienna",
"name": "Black develops with Nc6",
"side": "w",
"moves": "e4 e5 Nc3 Nc6 Bc4 Nf6 d3 Bc5 Nf3 d6 Nd5 h6 c3",
"idea": "Quiet but strong. Put a knight on d5 and get ready for d4.",
"why": [
"Takes space in the centre.",
"Guards e4 and keeps f4 for later.",
"Looks at f7, their weakest point.",
"Supports your centre.",
"Brings out a knight. It covers d4 and e5.",
"Jumps to the best square.",
"Prepares d4."
],
"ev": -1
},
{
"id": "o:vienna:5",
"set": "vienna",
"name": "Black develops with Bc5",
"side": "w",
"moves": "e4 e5 Nc3 Bc5 Nf3 d6 d4 exd4 Nxd4 Nf6 Be2 O-O O-O",
"idea": "Black gave you the centre, so open it with d4 while their bishop is exposed.",
"why": [
"Takes space in the centre.",
"Guards e4 and keeps f4 for later.",
"Brings out a knight. It covers d4 and e5.",
"Takes the centre with an attack on their bishop.",
"You take back, and material is even.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre."
],
"ev": 14
},
{
"id": "o:kingsg:0",
"set": "kingsg",
"name": "Black takes and plays g5",
"side": "w",
"moves": "e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4",
"idea": "The real test. Break their pawn chain with h4, then use the open f-file. Expect a wild game.",
"why": [
"Takes space in the centre.",
"You offer a pawn to pull their e-pawn away.",
"Stops Qh4+ and develops.",
"Breaks their chain before Black can support it.",
"Jumps to the best square and hits f7 and g4.",
"Brings out the bishop and gets ready to castle.",
"Trades pawns.",
"Holds your knight and opens your bishop towards f4."
],
"ev": -78
},
{
"id": "o:kingsg:1",
"set": "kingsg",
"name": "Black strikes with d5",
"side": "w",
"moves": "e4 e5 f4 d5 exd5 exf4 Nf3 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5 Bxf4",
"idea": "Black gives the pawn back to develop. Win the f4 pawn, and you’re even with open lines.",
"why": [
"Takes space in the centre.",
"You offer a pawn to pull their e-pawn away.",
"Trades pawns.",
"Stops Qh4+ and develops.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Takes the centre and attacks f4.",
"Removes the knight that guards f4.",
"You have your pawn back."
],
"ev": 18
},
{
"id": "o:kingsg:2",
"set": "kingsg",
"name": "Black takes, then plays d5",
"side": "w",
"moves": "e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be7 d4 O-O Bxd5 Qxd5 Bxf4",
"idea": "The same position as after an early d5. Take the centre and win back f4.",
"why": [
"Takes space in the centre.",
"You offer a pawn to pull their e-pawn away.",
"Stops Qh4+ and develops.",
"Trades pawns.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Takes the centre and attacks f4.",
"Removes the knight that guards f4.",
"You have your pawn back."
],
"ev": 16
},
{
"id": "o:kingsg:3",
"set": "kingsg",
"name": "Black plays d6 first",
"side": "w",
"moves": "e4 e5 f4 exf4 Nf3 d6 d4 g5 h4 g4 Ng1 Bh6 Nc3 c6 Nge2 Qf6 Qd3",
"idea": "You’re a pawn down, but you own the centre. Castle long and attack their loose kingside pawns.",
"why": [
"Takes space in the centre.",
"You offer a pawn to pull their e-pawn away.",
"Stops Qh4+ and develops.",
"Takes space in the centre.",
"Breaks their chain before Black can support it.",
"Looks strange, but their pawns are now stuck and weak.",
"Brings out a knight. It covers e4 and d5.",
"Attacks f4 again.",
"Guards everything and lets you castle long."
],
"ev": -53
},
{
"id": "o:kingsg:4",
"set": "kingsg",
"name": "Black says no with Bc5",
"side": "w",
"moves": "e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2",
"idea": "Black keeps their bishop on the open line, so you can’t castle yet. Take the centre with c3 and d4.",
"why": [
"Takes space in the centre.",
"You offer a pawn. Taking on e5 now would lose to Qh4+.",
"Brings out a knight. It covers d4 and e5.",
"Prepares d4 to block their bishop.",
"Takes the centre and shuts their bishop’s line.",
"You take back, and material is even.",
"Attacks their bishop.",
"You take back, and material is even."
],
"ev": 88
},
{
"id": "o:kingsg:5",
"set": "kingsg",
"name": "Black plays Be7 for a check",
"side": "w",
"moves": "e4 e5 f4 exf4 Nf3 Be7 Bc4 Nf6 e5 Ng4 Nc3 d6 d4 dxe5 dxe5",
"idea": "Black wants Bh4+. Develop fast and it won’t hurt you.",
"why": [
"Takes space in the centre.",
"You offer a pawn to pull their e-pawn away.",
"Brings out a knight. It covers d4 and e5.",
"Gives your king f1 and looks at f7.",
"Chases their knight away from the defence.",
"Brings out a knight. It covers e4 and d5.",
"Takes space in the centre.",
"You take back and stay in the game."
],
"ev": -31
},
{
"id": "o:d4x:0",
"set": "d4x",
"name": "Dutch, Black plays f5",
"side": "w",
"moves": "d4 f5 g3 Nf6 Bg2 e6 Nf3 Be7 O-O O-O c4 d6 Nc3 Qe8 b3",
"idea": "Black weakens their king to control e4. Put your bishop on g2, castle, and aim for the push e4.",
"why": [
"Takes space in the centre.",
"Your bishop goes to g2, because their f5 pawn left that diagonal weak.",
"Your bishop takes the long diagonal.",
"Brings out a knight. It covers d4 and e5.",
"King safe, and your rook gets closer to the centre.",
"Takes more of the centre.",
"Brings out a knight. It covers e4 and d5.",
"Quiet and useful. Next is Re1 and e4."
],
"ev": 77
},
{
"id": "o:d4x:1",
"set": "d4x",
"name": "Benoni, Black plays c5",
"side": "w",
"moves": "d4 Nf6 Nf3 c5 d5 e6 c4 exd5 cxd5 d6 Nc3 g6 e4 Bg7 h3 O-O Bd3 Re8 O-O a6 a4",
"idea": "You have more space. Stop b5 with a4, then prepare e5.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Don’t defend. Push past them and take space.",
"Holds your d5 pawn.",
"You take back, and material is even.",
"Brings out a knight. It covers e4 and d5.",
"Takes space in the centre.",
"Keeps their bishop out of g4.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Stops b5, their main plan."
],
"ev": 107
},
{
"id": "o:d4x:2",
"set": "d4x",
"name": "Englund, Black plays e5",
"side": "w",
"moves": "d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3",
"idea": "Black hopes you’ll play Bc3, which loses to Bb4. Develop with Nc3 and their queen is in trouble.",
"why": [
"Takes space in the centre.",
"It’s a real pawn, so take it.",
"Brings out a knight. It covers d4 and e5.",
"Guards your extra pawn.",
"Blocks the check.",
"The key move. Bc3 would lose to Bb4."
],
"ev": 189
},
{
"id": "o:queens:0",
"set": "queens",
"name": "Declined, the Exchange",
"side": "w",
"moves": "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 O-O Qc2 Nbd7 Nge2 Re8 O-O Nf8 f3",
"idea": "You have two plans: push e4 with f3 behind it, or push b4 and b5 on the queenside.",
"why": [
"Takes space in the centre.",
"Hits d5 from the side.",
"Brings out a knight. It covers e4 and d5.",
"Fixes the pawns, so you know exactly what to play for.",
"Your bishop gets out before you play e3.",
"Supports your centre.",
"Brings out the bishop and gets ready to castle.",
"Looks at h7 with your bishop.",
"Leaves the f-pawn free, so you can play f3 and e4.",
"King safe, and your rook gets closer to the centre.",
"Prepares e4, your big push."
],
"ev": 35
},
{
"id": "o:queens:1",
"set": "queens",
"name": "Slav, Black takes on c4",
"side": "w",
"moves": "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Nh4",
"idea": "You get the centre, Black gets easy squares. Trade their f5 bishop, then play f3 and e4.",
"why": [
"Takes space in the centre.",
"Hits d5 from the side.",
"Brings out a knight. It covers d4 and e5.",
"Brings out a knight. It covers e4 and d5.",
"Stops b5, so Black can’t keep the pawn.",
"Supports your centre.",
"Takes the pawn, so material is even.",
"King safe, and your rook gets closer to the centre.",
"Goes after their good bishop."
],
"ev": 16
},
{
"id": "o:queens:2",
"set": "queens",
"name": "Semi-Slav",
"side": "w",
"moves": "d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7 O-O a6 e4 c5 d5",
"idea": "Black expands on the queenside, you expand in the centre. Push e4 and then d5 or e5.",
"why": [
"Takes space in the centre.",
"Hits d5 from the side.",
"Brings out a knight. It covers d4 and e5.",
"Brings out a knight. It covers e4 and d5.",
"Supports your centre.",
"Supports e4, the push you want.",
"You take back, and material is even.",
"Supports e4, the push you want.",
"King safe, and your rook gets closer to the centre.",
"Here it is. Your centre starts moving.",
"Push past, before Black takes on d4."
],
"ev": 28
},
{
"id": "o:queens:3",
"set": "queens",
"name": "Accepted, Black keeps it simple",
"side": "w",
"moves": "d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 b3 b5 Be2 Bb7 Bb2 Nbd7 a4",
"idea": "You win the pawn back easily. Then hit their queenside pawns with a4.",
"why": [
"Takes space in the centre.",
"Offers a pawn Black can’t really keep.",
"Stops e5, their freeing move.",
"Opens your bishop to win the pawn back.",
"Takes the pawn, so material is even.",
"King safe, and your rook gets closer to the centre.",
"Lets your last bishop out.",
"Steps away from their pawn.",
"Your bishop takes the long diagonal.",
"Attacks their pawns before they settle."
],
"ev": 27
},
{
"id": "o:queens:4",
"set": "queens",
"name": "King’s Indian",
"side": "w",
"moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 b4 Nh5 Re1",
"idea": "Black attacks your king, you attack their queenside. Push c5 and open a file there first.",
"why": [
"Takes space in the centre.",
"Takes space.",
"Brings out a knight. It covers e4 and d5.",
"Black lets you have the whole centre, so take it.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Closes the centre. Now it’s a race.",
"Starts your attack on the queenside.",
"Leaves f1 free for your bishop to guard the king."
],
"ev": 84
},
{
"id": "o:queens:5",
"set": "queens",
"name": "Nimzo-Indian",
"side": "w",
"moves": "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4",
"idea": "You get two bishops and a strong centre. Prepare e4 and your bishops come alive.",
"why": [
"Takes space in the centre.",
"Takes space.",
"Brings out a knight. It covers e4 and d5.",
"Solid. It guards c4 and d4.",
"Brings out the bishop and gets ready to castle.",
"Brings out a knight. It covers d4 and e5.",
"King safe, and your rook gets closer to the centre.",
"Asks their bishop to decide.",
"More pawns in the centre, and you have both bishops.",
"You take back, and material is even."
],
"ev": 32
},
{
"id": "o:queens:6",
"set": "queens",
"name": "Grünfeld",
"side": "w",
"moves": "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2 Nc6 Rb1",
"idea": "Black gives you a big centre and attacks it. Hold d4, and your centre will win you space.",
"why": [
"Takes space in the centre.",
"Takes space.",
"Brings out a knight. It covers e4 and d5.",
"Trades pawns.",
"Chases the knight and builds a big centre.",
"You take back, and material is even.",
"Brings out a knight. It covers d4 and e5.",
"Holds d4, their main target.",
"Guards c3 and offers a queen trade that suits you.",
"Takes the open file and looks at b7."
],
"ev": 18
},
{
"id": "o:queens:7",
"set": "queens",
"name": "Tarrasch, Black plays c5",
"side": "w",
"moves": "d4 d5 c4 e6 Nc3 c5 cxd5 exd5 Nf3 Nc6 g3 Nf6 Bg2 Be7 O-O O-O dxc5 Bxc5 Bg5",
"idea": "Black gets active pieces and a lonely d5 pawn. Your g2 bishop will press it all game.",
"why": [
"Takes space in the centre.",
"Hits d5 from the side.",
"Brings out a knight. It covers e4 and d5.",
"Now d5 will stand alone.",
"Brings out a knight. It covers d4 and e5.",
"Your bishop will look straight at d5 from g2.",
"Your bishop takes the long diagonal.",
"King safe, and your rook gets closer to the centre.",
"Leaves their d-pawn without a friend.",
"Attacks the knight that guards d5."
],
"ev": 26
},
{
"id": "o:queens:8",
"set": "queens",
"name": "Albin, Black plays e5",
"side": "w",
"moves": "d4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Nge7 Bg2 Ng6 Bg5",
"idea": "Black gives a pawn for their d4 pawn. Never play e3 early. Put your bishop on g2 and castle.",
"why": [
"Takes space in the centre.",
"Hits d5 from the side.",
"Wins a pawn.",
"Attacks d4 and guards e5. Don’t play e3, it’s a trap.",
"Your bishop on g2 will be a monster.",
"Your bishop takes the long diagonal.",
"Develops with an attack on their queen."
],
"ev": 48
},
{
"id": "o:queens:9",
"set": "queens",
"name": "Chigorin, Black plays Nc6",
"side": "w",
"moves": "d4 d5 c4 Nc6 Nc3 dxc4 Nf3 Nf6 e4 Bg4 Be3 e6 Bxc4 Bb4 Qc2",
"idea": "Black plays with pieces, you play with pawns. Hold the centre and you’ll be better.",
"why": [
"Takes space in the centre.",
"Hits d5 from the side.",
"Brings out a knight. It covers e4 and d5.",
"Brings out a knight. It covers d4 and e5.",
"Take the whole centre.",
"Holds d4.",
"Takes the pawn, so material is even.",
"Guards c3 and steps away from their bishop."
],
"ev": 49
},
{
"id": "o:qg:solid",
"set": "qg",
"name": "Black develops quietly",
"side": "w",
"moves": "d4 d5 Nf3 Nf6 e3 e6 c4 Be7 Nc3 O-O Bd3 b6 O-O Bb7 cxd5 exd5 b3 c5 Bb2 Nc6 dxc5 bxc5 Rc1",
"idea": "Their pawns on c5 and d5 need guarding all game. Play Na4 to hit c5. If Black pushes one pawn, take the square beside it.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"The move you were missing. It hits d5 and gives your pieces room.",
"More pressure on d5.",
"With c4 played, the bishop is active here. It looks at h7.",
"King safe first. Then you attack.",
"Black takes back with a pawn, and that pawn blocks their own b7 bishop.",
"Lets your last bishop out through b2.",
"The slow bishop finally has a job on the long diagonal.",
"Now their c5 and d5 pawns have no pawn to guard them.",
"Lines up with c5. Next is Na4."
],
"ev": 30
},
{
"id": "o:qg:takes",
"set": "qg",
"name": "Black takes on c4",
"side": "w",
"moves": "d4 d5 Nf3 Nf6 e3 e6 c4 dxc4 Bxc4 c5 O-O a6 b3 b5 Be2 Bb7 Bb2 Nbd7 Nbd2 Be7 Rc1",
"idea": "Equal, but easy to play. Hit their queenside pawns with a4 and use your long diagonal.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"The move you were missing. It hits d5 at once.",
"You win the pawn back, and your bishop is already active. This is your Bc4.",
"King safe. There’s no rush, because Black can’t win a pawn.",
"Lets your last bishop out through b2.",
"Steps back from their pawns. Here e2 is a good square.",
"Now it looks all the way to g7.",
"Not c3, because that would block your b2 bishop.",
"Ready for when the c-file opens."
],
"ev": 7
},
{
"id": "o:qg:c5",
"set": "qg",
"name": "Black plays c5: their d5 pawn is weak",
"side": "w",
"moves": "d4 d5 Nf3 Nf6 e3 e6 c4 c5 Nc3 Nc6 cxd5 exd5 Bb5 cxd4 Nxd4 Bd7 O-O Be7 b3 O-O Bb2 Re8 Rc1",
"idea": "Put a knight on d4, in front of their lonely pawn. Then trade pieces and attack d5. With fewer pieces it gets weaker.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"Black fights for the centre, and so do you.",
"More pressure on d5.",
"If Black takes back with a pawn, d5 becomes your target.",
"Pins the knight that fights for d4.",
"Your knight sits in front of their lonely pawn.",
"King safe before you attack d5.",
"Lets your last bishop out through b2.",
"It backs up d4 from far away.",
"Takes the open file."
],
"ev": 30
},
{
"id": "o:qg:bf5",
"set": "qg",
"name": "Their bishop goes to f5",
"side": "w",
"moves": "d4 d5 Nf3 Nf6 e3 Bf5 c4 c6 Nc3 e6 Nh4 Bg6 Nxg6 hxg6 Bd2 Nbd7 cxd5 cxd5 Bd3 a6 Rc1",
"idea": "You have two bishops, Black doesn’t. Don’t rush. Open the game slowly and they get stronger.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"Their bishop left b7 unguarded, so Qb3 is now an idea.",
"Develops and adds pressure to d5.",
"Goes after their bishop. That trade is good for you.",
"Now you have two bishops against a bishop and a knight.",
"Quiet and useful. It clears c1 for your rook.",
"Opens the c-file for your rook.",
"Your best square, now that their bishop is gone.",
"Takes the open file."
],
"ev": 18
},
{
"id": "o:qg:g6",
"set": "qg",
"name": "Black plays g6",
"side": "w",
"moves": "d4 Nf6 Nf3 g6 e3 Bg7 c4 O-O Be2 d6 Nc3 Nbd7 O-O e5 b4 Re8 a4 e4 Nd2 Nf8 b5",
"idea": "You have space on the queenside, so play there: b4, a4, b5. Black will look at your king, so be faster.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports d4 and gives your bishop e2.",
"Black gave you the centre. Take it.",
"Here your Be2 is right. On d3 it would only hit their g6 pawn.",
"Holds the centre.",
"King safe before the race starts.",
"Your space is on the queenside, so play there.",
"Bring more pawns. The goal is to open a file.",
"The knight is safe here, and it looks at their e4 pawn.",
"Keep going. Next comes Ba3 or a5."
],
"ev": 41
},
{
"id": "o:qg:bg4",
"set": "qg",
"name": "Their bishop goes to g4",
"side": "w",
"moves": "d4 d5 Nf3 Nf6 e3 Bg4 c4 c6 h3 Bxf3 Qxf3 e6 Nc3 Nbd7 Bd3 dxc4 Bxc4 Bd6 O-O O-O e4",
"idea": "Two bishops and a big centre. When Black plays e5, push past them with d5.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"Their bishop left b7 unguarded, so hit the centre at once.",
"Ask the bishop right away: take, or go back?",
"You have two bishops, and your queen is fine here.",
"Develops and adds pressure to d5.",
"Ready to castle, then play e4.",
"You win the pawn back with an active bishop.",
"King safe. Now e4 is ready.",
"Threatens e5, which attacks their bishop and knight together."
],
"ev": 67
},
{
"id": "o:qg:slav",
"set": "qg",
"name": "Black builds with c6 and e6",
"side": "w",
"moves": "d4 d5 Nf3 Nf6 e3 c6 c4 e6 Nc3 Nbd7 Qc2 Bd6 Bd3 O-O O-O dxc4 Bxc4 b5 Be2 Bb7 e4 e5 dxe5 Nxe5 Nd4",
"idea": "Everything prepares e4. Once it’s played, e5 is a big threat because it forks two pieces.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"Hits d5. Black is solid, so you need space.",
"Fights for e4, the push you want.",
"Your queen helps e4 too.",
"Another helper for e4.",
"King safe before the centre opens.",
"You win the pawn back.",
"Steps back from their pawn. Next is e4.",
"Here it is. The threat is e5, a fork.",
"Opens the centre while your pieces are ready.",
"Heads for f5, near their king."
],
"ev": 4
},
{
"id": "o:qg:knight",
"set": "qg",
"name": "Black takes back with the knight",
"side": "w",
"moves": "d4 d5 Nf3 Nf6 e3 e6 c4 c5 Nc3 Nc6 cxd5 Nxd5 Bd3 Be7 O-O O-O a3 Nxc3 bxc3 b6 Qc2 g6 e4 Bb7 Bh6",
"idea": "Build pawns on d4 and e4. Aim your bishop and queen at h7. Black must weaken their king to stop you.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"Black fights for the centre, and so do you.",
"More pressure on d5.",
"You trade, and soon you’ll own the centre.",
"Looks straight at h7.",
"King safe first.",
"Keeps their knight out of b4, so your bishop stays.",
"More pawns in the centre. Now e4 is coming.",
"Queen and bishop line up. The threat is Bxh7+.",
"The big centre. All your pieces have room.",
"Black played g6, so their dark squares are weak. Use them."
],
"ev": 55
},
{
"id": "o:qg:iqp",
"set": "qg",
"name": "Black trades in the centre: you attack",
"side": "w",
"moves": "d4 d5 Nf3 Nf6 e3 e6 c4 dxc4 Bxc4 c5 O-O cxd4 exd4 Be7 Nc3 O-O Re1 Nc6 a3 b6 Qd3 Bb7 Ba2 Rc8 Bf4",
"idea": "Your d4 pawn stands alone, so attack before Black trades pieces. Your main break is d5. The other plan is Bb1, then the queen to h7.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"The move you were missing. It hits d5 at once.",
"This is your Bc4. The bishop is active.",
"King safe first.",
"Your other bishop is free now, and your knight can use e5.",
"Gets ready for the push d5.",
"Your rook takes the open file.",
"Keeps their knight out of b4.",
"Looks at h7. Your bishop can join from b1.",
"Safe, and it still helps d5. It can also go to b1.",
"Your last piece comes out. Now look for d5."
],
"ev": 82
},
{
"id": "o:qg:benoni",
"set": "qg",
"name": "Black plays c5 on move two",
"side": "w",
"moves": "d4 Nf6 Nf3 c5 d5 e6 c4 exd5 cxd5 d6 Nc3 g6 e4 Bg7 h3 O-O Bd3 Re8 O-O a6 a4",
"idea": "You have more space. Stop b5 with a4, then prepare e5.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Don’t defend. Push past them and take space.",
"Holds your d5 pawn.",
"This pawn makes life hard for all their pieces.",
"Guards d5 and gets ready for e4.",
"You own the whole centre.",
"Keeps their bishop out of g4.",
"Ready to castle.",
"King safe. Now watch their plan b5.",
"Stops b5, their main plan."
],
"ev": 118
},
{
"id": "o:london:0",
"set": "london",
"name": "The main setup",
"side": "w",
"moves": "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6 e4 Be7 e5",
"idea": "Get everyone ready, then break with e4. If Black lets you, e5 chases their knight and points at their king.",
"why": [
"Takes space in the centre.",
"Your bishop comes out before e3 locks it in.",
"Supports your centre.",
"Makes a solid pawn triangle.",
"Brings out a knight. It covers e4.",
"Brings out a knight. It covers d4 and e5.",
"Keeps the bishop. If Black takes, your h-file opens.",
"Looks at h7 and supports e4.",
"Everyone is ready, so open the game.",
"Chases the knight that guards their king."
],
"ev": 30
},
{
"id": "o:london:1",
"set": "london",
"name": "Black attacks b2 with Qb6",
"side": "w",
"moves": "d4 d5 Bf4 Nf6 e3 c5 c3 Qb6 Qb3 Nc6 Nd2 e6 Ngf3 Be7 Be2 O-O Qc2",
"idea": "Black goes for your b2 pawn. Meet their queen with yours, develop, then step to c2.",
"why": [
"Takes space in the centre.",
"Your bishop comes out before e3 locks it in.",
"Supports your centre.",
"Supports your centre.",
"Meets their queen with yours.",
"Brings out a knight. It covers e4.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"Now that you’re developed, step back and support e4."
],
"ev": 13
},
{
"id": "o:london:2",
"set": "london",
"name": "Their bishop goes to f5",
"side": "w",
"moves": "d4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Nc3 c6 Qb3 Qb6 c5 Qxb3 axb3",
"idea": "Their bishop left b7, so change plans: c4 and Qb3. Your a-file opens too.",
"why": [
"Takes space in the centre.",
"Your bishop comes out before e3 locks it in.",
"Supports your centre.",
"When their bishop leaves c8, hit d5 and look at b7.",
"Brings out a knight. It covers e4 and d5.",
"Attacks b7.",
"Gains space and makes them trade.",
"Doubled pawns, but your rook now has the a-file."
],
"ev": 104
},
{
"id": "o:london:3",
"set": "london",
"name": "Black plays g6",
"side": "w",
"moves": "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3 c5 O-O Nc6 c3 b6 a4",
"idea": "You’re solid everywhere. Then use the queenside with a4, or play for e4.",
"why": [
"Takes space in the centre.",
"Your bishop comes out before e3 locks it in.",
"Supports your centre.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"Gives your bishop a hiding place on h2.",
"King safe, and your rook gets closer to the centre.",
"Makes their g7 bishop bite on a wall.",
"Takes space on the queenside."
],
"ev": 28
},
{
"id": "o:london:4",
"set": "london",
"name": "Black trades on d4",
"side": "w",
"moves": "d4 d5 Bf4 Nf6 e3 c5 c3 cxd4 exd4 Nc6 Bd3 Bg4 Qb3 Qd7 Nd2 e6 Ngf3",
"idea": "You have the open e-file and the e5 square. Castle, then Ne5.",
"why": [
"Takes space in the centre.",
"Your bishop comes out before e3 locks it in.",
"Supports your centre.",
"Supports your centre.",
"Your rook will like the e-file.",
"Takes the best diagonal before their bishop can.",
"Steps out of the pin and hits b7.",
"Brings out a knight. It covers e4.",
"Brings out a knight. It covers d4 and e5."
],
"ev": 27
},
{
"id": "o:london:5",
"set": "london",
"name": "Black offers a bishop trade",
"side": "w",
"moves": "d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Bxg3 hxg3",
"idea": "Black opened your h-file. Keep your king in the middle for now and attack there.",
"why": [
"Takes space in the centre.",
"Your bishop comes out before e3 locks it in.",
"Supports your centre.",
"Brings out a knight. It covers d4 and e5.",
"Let them take. Your h-file would open.",
"Brings out the bishop and gets ready to castle.",
"Supports your centre.",
"Brings out a knight. It covers e4.",
"Your rook on h1 is already attacking."
],
"ev": 42
},
{
"id": "o:london:6",
"set": "london",
"name": "Black plays c5 on move two",
"side": "w",
"moves": "d4 Nf6 Bf4 c5 e3 Qb6 Nc3 d6 a4 Nc6 Bb5 a6 a5",
"idea": "Develop fast and make their queen uncomfortable.",
"why": [
"Takes space in the centre.",
"Your bishop comes out before e3 locks it in.",
"Supports your centre.",
"If Black takes b2, Nb5 comes with a big threat.",
"Prepares a5 to chase their queen.",
"Pins their knight.",
"Chases their queen while your bishop stays safe."
],
"ev": 50
},
{
"id": "o:catalan:0",
"set": "catalan",
"name": "Closed, Black holds d5",
"side": "w",
"moves": "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Nbd2 b6 e4",
"idea": "Prepare e4. When the centre opens, your g2 bishop wakes up.",
"why": [
"Takes space in the centre.",
"Takes space and hits d5.",
"Your bishop will press their centre from g2.",
"Your bishop takes the long diagonal.",
"Brings out a knight. It covers d4 and e5.",
"King safe, and your rook gets closer to the centre.",
"Guards c4 and supports e4.",
"Supports e4 and guards c4 again.",
"The push that opens your bishop."
],
"ev": 42
},
{
"id": "o:catalan:1",
"set": "catalan",
"name": "Open, Black takes on c4",
"side": "w",
"moves": "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7 Bd2",
"idea": "You win the pawn back. Now stop c5, because their c7 pawn is the weak one.",
"why": [
"Takes space in the centre.",
"Takes space and hits d5.",
"Your bishop will press their centre from g2.",
"Your bishop takes the long diagonal.",
"Brings out a knight. It covers d4 and e5.",
"King safe, and your rook gets closer to the centre.",
"Calmly wins the pawn back.",
"Takes the pawn, so material is even.",
"Calmly wins the pawn back.",
"Heading for a5, where it holds back c5."
],
"ev": 26
},
{
"id": "o:catalan:2",
"set": "catalan",
"name": "Open, Black hits back with c5",
"side": "w",
"moves": "d4 Nf6 c4 e6 g3 d5 Bg2 dxc4 Nf3 c5 O-O Nc6 Qa4 Bd7 Qxc4",
"idea": "You get your pawn back and your g2 bishop has an open road. Press on b7.",
"why": [
"Takes space in the centre.",
"Takes space and hits d5.",
"Your bishop will press their centre from g2.",
"Your bishop takes the long diagonal.",
"Brings out a knight. It covers d4 and e5.",
"King safe, and your rook gets closer to the centre.",
"Pins their knight and wins the pawn back.",
"Takes the pawn, so material is even."
],
"ev": 26
},
{
"id": "o:catalan:3",
"set": "catalan",
"name": "Black checks on b4",
"side": "w",
"moves": "d4 Nf6 c4 e6 g3 Bb4+ Bd2 Be7 Bg2 d5 Nf3 O-O O-O c6 Qc2 Nbd7 Rd1",
"idea": "Black only wants your bishop on a worse square. Carry on with your plan: Qc2, then e4.",
"why": [
"Takes space in the centre.",
"Takes space.",
"Your bishop will press their centre from g2.",
"Just block.",
"Your bishop takes the long diagonal.",
"Brings out a knight. It covers d4 and e5.",
"King safe, and your rook gets closer to the centre.",
"Finds a better square for your queen.",
"Your rook stands behind d4 before the centre opens."
],
"ev": 25
},
{
"id": "o:catalan:4",
"set": "catalan",
"name": "Black plays c6 and takes",
"side": "w",
"moves": "d4 d5 c4 c6 Nf3 Nf6 g3 dxc4 Bg2 b5 O-O Bb7 Ne5 a6 b3",
"idea": "Black is a pawn up for now. Break their chain with b3 and a4, and your g2 bishop does the rest.",
"why": [
"Takes space in the centre.",
"Hits d5 from the side.",
"Brings out a knight. It covers d4 and e5.",
"Your bishop will look at their queenside from g2.",
"Your bishop takes the long diagonal.",
"King safe, and your rook gets closer to the centre.",
"Opens your bishop’s diagonal.",
"Breaks their chain before it settles."
],
"ev": 47
},
{
"id": "o:catalan:5",
"set": "catalan",
"name": "King’s Indian setup",
"side": "w",
"moves": "d4 Nf6 c4 g6 g3 Bg7 Bg2 O-O Nc3 d6 Nf3 Nbd7 O-O e5 e4 c6 h3",
"idea": "You have more space and a safe king. Hold e4, then decide between d5 and Be3.",
"why": [
"Takes space in the centre.",
"Takes space.",
"The same bishop works here too.",
"Your bishop takes the long diagonal.",
"Brings out a knight. It covers e4 and d5.",
"Brings out a knight. It covers d4 and e5.",
"King safe, and your rook gets closer to the centre.",
"Takes your full share of the centre.",
"Keeps their pieces out of g4."
],
"ev": 78
},
{
"id": "o:jobava:0",
"set": "jobava",
"name": "Black plays e6",
"side": "w",
"moves": "d4 Nf6 Nc3 d5 Bf4 e6 Nb5 Na6 e3 Be7 Nf3 O-O a3 Bd7 Be2 c5 c3",
"idea": "Nb5 hits c7 at once. Later your knight goes back, and their a6 knight is badly placed.",
"why": [
"Takes space in the centre.",
"The Jobava idea: knight first, ready to jump to b5.",
"Now b5 and c7 are in your sights.",
"Attacks c7. Black must put their knight on the edge.",
"Supports your centre.",
"Brings out a knight. It covers d4 and e5.",
"Takes b4 away from their pieces.",
"Brings out the bishop and gets ready to castle.",
"Holds d4 and gives your knight a way home."
],
"ev": -19
},
{
"id": "o:jobava:1",
"set": "jobava",
"name": "Black plays c5",
"side": "w",
"moves": "d4 Nf6 Nc3 d5 Bf4 c5 e3 cxd4 exd4 a6 Nf3 Nc6 Ne5 e6 Be2",
"idea": "You have the e5 square and easy development. Castle, then bring your pieces towards their king.",
"why": [
"Takes space in the centre.",
"The Jobava idea: knight first, ready to jump to b5.",
"Brings out a bishop.",
"Holds d4. Now Nb5 is a real threat.",
"You take back, and material is even.",
"Brings out a knight. It covers d4 and e5.",
"Your best square.",
"Brings out the bishop and gets ready to castle."
],
"ev": -7
},
{
"id": "o:jobava:2",
"set": "jobava",
"name": "Black stops Nb5 with a6",
"side": "w",
"moves": "d4 Nf6 Nc3 d5 Bf4 a6 e3 e6 g4 Bb4 Nge2 h6 a3",
"idea": "Black used a move to stop your knight. Take space near their king with g4.",
"why": [
"Takes space in the centre.",
"The Jobava idea: knight first, ready to jump to b5.",
"Brings out a bishop.",
"Supports your centre.",
"Black spent time on a6, so gain space here.",
"Guards c3, so your pawns stay healthy.",
"Asks their bishop to decide."
],
"ev": 9
},
{
"id": "o:jobava:3",
"set": "jobava",
"name": "Their bishop goes to f5",
"side": "w",
"moves": "d4 Nf6 Nc3 d5 Bf4 Bf5 e3 e6 Bd3 Bg6 h4 Bd6 h5 Bxd3 Qxd3",
"idea": "Offer the bishop trade, then gain space with your h-pawn. Castle long.",
"why": [
"Takes space in the centre.",
"The Jobava idea: knight first, ready to jump to b5.",
"Brings out a bishop.",
"Supports your centre.",
"Challenges their best piece.",
"Attacks. The threat is h5.",
"Makes them trade.",
"Your queen is active, and you can castle long."
],
"ev": 6
},
{
"id": "o:jobava:4",
"set": "jobava",
"name": "Black plays g6",
"side": "w",
"moves": "d4 Nf6 Nc3 d5 Bf4 g6 e3 Bg7 h4 O-O h5 Nxh5 Rxh5 gxh5 Qxh5",
"idea": "You give a rook for a knight and rip open their king. Black needs perfect defence.",
"why": [
"Takes space in the centre.",
"The Jobava idea: knight first, ready to jump to b5.",
"Brings out a bishop.",
"Supports your centre.",
"Black castled into it. Send the h-pawn.",
"Opens your rook’s file.",
"Gives up the rook to break their king’s cover.",
"Your queen, bishop and knights join the attack."
],
"ev": 155
},
{
"id": "o:jobava:5",
"set": "jobava",
"name": "Black plays c6",
"side": "w",
"moves": "d4 Nf6 Nc3 d5 Bf4 c6 e3 Bf5 f3 e6 g4 Bg6 h4 h5 g5 Nfd7 Nh3",
"idea": "Black stopped Nb5, so switch to the other side and take space there.",
"why": [
"Takes space in the centre.",
"The Jobava idea: knight first, ready to jump to b5.",
"Brings out a bishop.",
"Supports your centre.",
"Prepares g4 and e4 at the same time.",
"Chases the bishop.",
"Keeps chasing. The threat is h5.",
"Pushes their knight away too.",
"Heads for f4, to hit their bishop and e6."
],
"ev": 27
},
{
"id": "o:jobava:6",
"set": "jobava",
"name": "Black leaves out d5",
"side": "w",
"moves": "d4 Nf6 Nc3 g6 e4 d6 Be3 Bg7 Qd2 O-O O-O-O c6 f3 b5 h4",
"idea": "Black lets you have the centre. Castle long and attack with your h-pawn.",
"why": [
"Takes space in the centre.",
"Prepares e4, and Black didn’t stop it.",
"Black gave you the whole centre, so take it.",
"Brings out a bishop.",
"Queen and bishop line up. Next is Bh6.",
"King safe, and your rook gets closer to the centre.",
"Holds e4 and supports g4.",
"Open the h-file against their king."
],
"ev": 108
},
{
"id": "o:sicilian:0",
"set": "sicilian",
"name": "White attacks with Bg5",
"side": "b",
"moves": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7 g4 b5",
"idea": "White attacks your king, you attack their. Push b5 and b4, and put a rook on c8.",
"why": [
"Fights for d4 from the side.",
"Supports your centre.",
"Trades a side pawn for a centre pawn.",
"Brings out a knight. It covers e4 and d5.",
"The Najdorf move. It stops Nb5 and prepares b5.",
"Solid. It guards d5 and lets your bishop out.",
"Brings out the bishop and gets ready to castle.",
"Looks down the c-file, where their king is going.",
"Brings out a knight. It covers e5.",
"Your attack starts. Next is Bb7 and b4."
],
"ev": -69
},
{
"id": "o:sicilian:1",
"set": "sicilian",
"name": "White plays Be3",
"side": "b",
"moves": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7 g4 b5",
"idea": "Take the centre with e5, then race. Your attack on the queenside must be faster than their on the kingside.",
"why": [
"Fights for d4 from the side.",
"Supports your centre.",
"Trades a side pawn for a centre pawn.",
"Brings out a knight. It covers e4 and d5.",
"The Najdorf move. It stops Nb5 and prepares b5.",
"Chases their knight and takes space.",
"Guards d5, your one weak square.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Brings out a knight. It covers e5.",
"Your attack starts. The next push is b4."
],
"ev": -39
},
{
"id": "o:sicilian:2",
"set": "sicilian",
"name": "White plays quietly with Be2",
"side": "b",
"moves": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Be3 Be6 Nd5 Nbd7",
"idea": "White plays slowly, so you equalise easily. Watch d5, and use the c-file.",
"why": [
"Fights for d4 from the side.",
"Supports your centre.",
"Trades a side pawn for a centre pawn.",
"Brings out a knight. It covers e4 and d5.",
"The Najdorf move. It stops Nb5 and prepares b5.",
"Chases their knight and takes space.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Guards d5, your one weak square.",
"Brings out a knight. It covers e5."
],
"ev": -20
},
{
"id": "o:sicilian:3",
"set": "sicilian",
"name": "White plays Bc4",
"side": "b",
"moves": "e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bc4 e6 Bb3 b5 O-O Be7 Qf3 Qc7",
"idea": "Their bishop bites on your e6 pawn. Expand with b5 and hit e4.",
"why": [
"Fights for d4 from the side.",
"Supports your centre.",
"Trades a side pawn for a centre pawn.",
"Brings out a knight. It covers e4 and d5.",
"The Najdorf move. It stops Nb5 and prepares b5.",
"Shuts their bishop’s diagonal.",
"Gains space, and b4 will chase the knight that guards e4.",
"Brings out the bishop and gets ready to castle.",
"Guards c6 and looks at the c-file."
],
"ev": -4
},
{
"id": "o:sicilian:4",
"set": "sicilian",
"name": "White plays c3",
"side": "b",
"moves": "e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5 Nxe5 Bd7",
"idea": "Hit e4 while c3 blocks their knight. Then take their centre apart piece by piece.",
"why": [
"Fights for d4 from the side.",
"Attacks e4. Their knight can’t use c3 to guard it.",
"Steps away from their pawn.",
"Trades pawns.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the front of their chain.",
"Moves away and hits their bishop.",
"Trades pawns.",
"Breaks the pin."
],
"ev": -10
},
{
"id": "o:sicilian:5",
"set": "sicilian",
"name": "White checks on b5",
"side": "b",
"moves": "e4 c5 Nf3 d6 Bb5+ Bd7 Bxd7+ Qxd7 O-O Nc6 c3 Nf6 Re1 e6 d4 cxd4 cxd4 d5 e5 Ne4",
"idea": "White avoids the main lines. Trade bishops and you have no problems at all.",
"why": [
"Fights for d4 from the side.",
"Supports your centre.",
"The simplest answer. You trade a passive bishop.",
"You take back, and material is even.",
"Brings out a knight. It covers d4 and e5.",
"Brings out a knight. It covers e4 and d5.",
"Supports your centre.",
"Trades pawns.",
"Stops their centre from rolling.",
"A strong square in the middle."
],
"ev": -7
},
{
"id": "o:sicilian:6",
"set": "sicilian",
"name": "Closed, White plays g3",
"side": "b",
"moves": "e4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Be3 Rb8 Qd2 b5",
"idea": "White plays near your king, slowly. You’re faster on the queenside with b5 and b4.",
"why": [
"Fights for d4 from the side.",
"Brings out a knight. It covers d4 and e5.",
"Your bishop on g7 will rule the dark squares.",
"Your bishop takes the long diagonal.",
"Supports your centre.",
"Prepares b5, your main plan.",
"Next is b4, to chase their knight."
],
"ev": 41
},
{
"id": "o:sicilian:7",
"set": "sicilian",
"name": "Grand Prix, White plays f4",
"side": "b",
"moves": "e4 c5 Nc3 Nc6 f4 g6 Nf3 Bg7 Bb5 Nd4 O-O Nxb5 Nxb5 d5",
"idea": "White wants a quick attack. Trade their bishop, then break in the centre.",
"why": [
"Fights for d4 from the side.",
"Brings out a knight. It covers d4 and e5.",
"Your bishop on g7 makes their attack harder.",
"Your bishop takes the long diagonal.",
"Hits their bishop and blocks the centre.",
"You now have the two bishops.",
"The classic answer to an attack on the side: hit the centre."
],
"ev": 16
},
{
"id": "o:sicilian:8",
"set": "sicilian",
"name": "Smith-Morra, White gives a pawn",
"side": "b",
"moves": "e4 c5 d4 cxd4 c3 Nf6 e5 Nd5 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb5 dxe5",
"idea": "You don’t need their pawn. Hit e4, and you’re back in a line you know.",
"why": [
"Fights for d4 from the side.",
"Trades pawns.",
"Refuses the gambit and attacks e4.",
"Steps away from their pawn.",
"Brings out a knight. It covers d4 and e5.",
"Attacks the front of their chain.",
"Moves away and hits their bishop.",
"Trades pawns."
],
"ev": -11
},
{
"id": "o:e5:0",
"set": "e5",
"name": "Ruy Lopez, the main line",
"side": "b",
"moves": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7",
"idea": "You hold e5 with everything. Then use the c-file and put pressure on d4.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Asks the bishop what it wants.",
"Brings out a knight. It covers e4 and d5.",
"Ready to castle. Now taking on e4 is a real threat.",
"Chases the bishop away from your knight.",
"Guards e5 for good.",
"King safe, and your rook gets closer to the centre.",
"Hits their best bishop and frees your c-pawn.",
"Takes space and fights for d4.",
"Guards e5 again and looks at the c-file."
],
"ev": -54
},
{
"id": "o:e5:1",
"set": "e5",
"name": "Ruy Lopez, White trades on c6",
"side": "b",
"moves": "e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4 c5 Nb3 Qxd1 Rxd1 Bg4",
"idea": "White broke your pawns but gave you two bishops. Trade queens and use them.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Asks the bishop what it wants.",
"Take towards the edge here, because it opens your queen and bishop.",
"Guards e5 simply.",
"Trades pawns.",
"Chases their knight.",
"Trades queens.",
"Develops with an attack on the rook."
],
"ev": -22
},
{
"id": "o:e5:2",
"set": "e5",
"name": "Ruy Lopez, White plays d3",
"side": "b",
"moves": "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 d3 b5 Bb3 d6 c3 O-O Re1 Na5 Bc2 c5",
"idea": "White builds slowly. You take space on the queenside and are ready for d5.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Asks the bishop what it wants.",
"Brings out a knight. It covers e4 and d5.",
"Brings out the bishop and gets ready to castle.",
"Chases the bishop away from your knight.",
"Supports your centre.",
"King safe, and your rook gets closer to the centre.",
"Hits their best bishop and frees your c-pawn.",
"Takes space and fights for d4."
],
"ev": -8
},
{
"id": "o:e5:3",
"set": "e5",
"name": "Italian",
"side": "b",
"moves": "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 Re1 Ba7 h3 h6 Nbd2 O-O Nf1 Be6",
"idea": "Mirror their calm play. Trade their c4 bishop, then think about d5.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Looks at f2, their weakest point.",
"Brings out a knight. It covers e4 and d5.",
"Supports your centre.",
"Gives your bishop a7, so it can’t be trapped.",
"Finds a better square for your bishop. It now covers d4.",
"Keeps their pieces out of g5.",
"King safe, and your rook gets closer to the centre.",
"Offers to trade their strong bishop."
],
"ev": -32
},
{
"id": "o:e5:4",
"set": "e5",
"name": "Scotch",
"side": "b",
"moves": "e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3 g6",
"idea": "Their e5 pawn is strong but lonely. Aim everything at it.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Trades pawns.",
"Attacks e4 straight away.",
"Take towards the centre.",
"Pins the e-pawn, so your knight is safe.",
"Steps away from their pawn.",
"Pins their c4 pawn to the queen.",
"From g7 your bishop will hit e5."
],
"ev": 0
},
{
"id": "o:e5:5",
"set": "e5",
"name": "Four Knights",
"side": "b",
"moves": "e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Ba4 Bc5 Nxe5 O-O Nd3 Bb6",
"idea": "Don’t just copy them. Nd4 takes over the game, even for a pawn.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Brings out a knight. It covers e4 and d5.",
"The active answer. It hits their bishop.",
"Develops fast. You don’t mind giving e5.",
"You’re ahead in development, and that’s worth the pawn.",
"Steps away from their knight."
],
"ev": -8
},
{
"id": "o:e5:6",
"set": "e5",
"name": "Vienna",
"side": "b",
"moves": "e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5 exf6 Bxf6",
"idea": "Answer f4 with d5, always. Your knight on e4 holds the game together.",
"why": [
"Takes space in the centre.",
"Develops and attacks e4.",
"The right answer to f4. Hit the centre, don’t take the pawn.",
"Takes the pawn.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Holds your strong knight.",
"You take back, and material is even."
],
"ev": -9
},
{
"id": "o:e5:7",
"set": "e5",
"name": "King’s Gambit",
"side": "b",
"moves": "e4 e5 f4 exf4 Nf3 d5 exd5 Nf6 Bc4 Nxd5 O-O Be6 Bb3 Nc6",
"idea": "Take the pawn, then hit back with d5 and develop. You’re safe and still have f4.",
"why": [
"Takes space in the centre.",
"Take it. White must prove it was worth it.",
"Frees all your pieces.",
"Brings out a knight. It covers e4 and d5.",
"Takes the pawn.",
"Holds your strong knight.",
"Fast development. You can castle long."
],
"ev": 55
},
{
"id": "o:e5:8",
"set": "e5",
"name": "Bishop’s Opening",
"side": "b",
"moves": "e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 Nc3 O-O O-O dxe4",
"idea": "White leaves the centre alone, so take it with c6 and d5.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Prepares d5, with a pawn behind it.",
"Takes the centre and hits their bishop.",
"Guards e5.",
"King safe, and your rook gets closer to the centre.",
"Trades at the right moment, and your d-file opens."
],
"ev": -16
},
{
"id": "o:french:0",
"set": "french",
"name": "Advance",
"side": "b",
"moves": "e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5 Bb2 Bd7",
"idea": "Attack d4 with everything: c5, Nc6, Qb6 and a knight on f5.",
"why": [
"Prepares d5.",
"Takes space in the centre.",
"Hits the base of their pawn chain.",
"Brings out a knight. It covers d4 and e5.",
"Attacks d4 and b2 together.",
"On its way to f5, to hit d4 again.",
"Trades pawns.",
"Finds a better square for your knight. It now covers d4.",
"Brings out a bishop."
],
"ev": -26
},
{
"id": "o:french:1",
"set": "french",
"name": "Classical, White plays Bg5",
"side": "b",
"moves": "e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5 Qd2 Nc6 dxc5 Nxc5",
"idea": "Trade the dark bishops, castle, then break their centre with c5 and f6.",
"why": [
"Prepares d5.",
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Breaks the pin.",
"Goes back to support c5.",
"You take back, and material is even.",
"King safe, and your rook gets closer to the centre.",
"Hits the base of their pawn chain.",
"Brings out a knight. It covers d4 and e5.",
"You take back, and material is even."
],
"ev": -30
},
{
"id": "o:french:2",
"set": "french",
"name": "Steinitz, White plays e5 at once",
"side": "b",
"moves": "e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 cxd4 Nxd4 Bc5 Qd2 O-O O-O-O a6",
"idea": "White has space, you have targets. Use the queenside: b5, b4 and pressure on d4.",
"why": [
"Prepares d5.",
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Goes back to support c5.",
"Hits the base of their pawn chain.",
"Brings out a knight. It covers d4 and e5.",
"Trades pawns.",
"Puts pressure on their d4 knight.",
"King safe, and your rook gets closer to the centre.",
"Prepares b5, where your attack will come."
],
"ev": -76
},
{
"id": "o:french:3",
"set": "french",
"name": "Tarrasch, White plays Nd2",
"side": "b",
"moves": "e4 e6 d4 d5 Nd2 c5 exd5 Qxd5 Ngf3 cxd4 Bc4 Qd6 O-O Nf6 Nb3 Nc6 Nbxd4 Nxd4 Nxd4 a6",
"idea": "Their knight on d2 is passive, so hit back with c5 at once. Then develop calmly.",
"why": [
"Prepares d5.",
"Takes space in the centre.",
"Their knight on d2 doesn’t attack d5, so you can strike now.",
"Your queen is safe, because Nc3 isn’t possible.",
"Trades pawns.",
"Steps back and holds the d4 pawn for a moment.",
"Brings out a knight. It covers e4 and d5.",
"Brings out a knight. It covers d4 and e5.",
"You take back.",
"Takes b5 from their pieces and prepares b5."
],
"ev": -28
},
{
"id": "o:french:4",
"set": "french",
"name": "Exchange",
"side": "b",
"moves": "e4 e6 d4 d5 exd5 exd5 Nf3 Nf6 Bd3 Bd6 O-O O-O Bg5 Bg4 Nbd2 Nbd7",
"idea": "It’s level. Your light bishop is finally free, so you have nothing to fear.",
"why": [
"Prepares d5.",
"Takes space in the centre.",
"Now your light bishop is free.",
"Brings out a knight. It covers e4 and d5.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Your bishop gets out. That’s the usual French problem solved.",
"Brings out a knight. It covers e5."
],
"ev": -28
},
{
"id": "o:french:5",
"set": "french",
"name": "King’s Indian Attack",
"side": "b",
"moves": "e4 e6 d3 d5 Nd2 Nf6 Ngf3 c5 g3 Nc6 Bg2 Be7 O-O O-O Re1 b5",
"idea": "White will push e5 and attack your king. You’re faster on the queenside.",
"why": [
"Prepares d5.",
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Takes space, since White doesn’t fight for d4.",
"Brings out a knight. It covers d4 and e5.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Start at once. Next is a5 and a4."
],
"ev": 0
},
{
"id": "o:french:6",
"set": "french",
"name": "Two Knights",
"side": "b",
"moves": "e4 e6 Nf3 d5 Nc3 Nf6 e5 Nfd7 d4 c5 dxc5 Nc6 Bf4 Bxc5 Bd3 f6",
"idea": "White gives up their d4 pawn. Hit e5 with f6 and your pieces come out.",
"why": [
"Prepares d5.",
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Goes back to support c5 and hit e5.",
"Hits the base of their pawn chain.",
"Brings out a knight. It covers d4 and e5.",
"Takes the pawn, so material is even.",
"Hits the front of their chain. The f-file will open for you."
],
"ev": -8
},
{
"id": "o:caro:0",
"set": "caro",
"name": "Advance: the main plan",
"side": "b",
"moves": "e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7 Nd2 Nbc6 N2f3 Bg4",
"idea": "Your light bishop is out before the pawns close. Then hit their chain with c5 and press d4 and e5.",
"why": [
"Prepares d5, and your light bishop stays free.",
"Takes space in the centre.",
"Gets the bishop out before e6.",
"Supports your centre.",
"Hits the base of their pawn chain.",
"Trades pawns.",
"Keeps f5 covered and lets the other knight use c6.",
"Brings out a knight. It covers d4 and e5.",
"Puts pressure on the knight that holds their centre."
],
"ev": -35
},
{
"id": "o:caro:1",
"set": "caro",
"name": "Advance: the h4 attack",
"side": "b",
"moves": "e4 c6 d4 d5 e5 Bf5 h4 h5 Bd3 Bxd3 Qxd3 Qa5+ Nd2 e6 Ngf3 Nh6 O-O Nf5",
"idea": "White wants to trap your bishop with g4. Stop it with h5, trade bishops, then own f5.",
"why": [
"Prepares d5, and your light bishop stays free.",
"Takes space in the centre.",
"Gets the bishop out before e6.",
"Stops g4, so your bishop is safe.",
"Trades bishops.",
"Pulls their knight to a passive square.",
"Supports your centre.",
"On its way to f5.",
"No pawn can chase it from here."
],
"ev": -36
},
{
"id": "o:caro:2",
"set": "caro",
"name": "Advance: the g4 attack",
"side": "b",
"moves": "e4 c6 d4 d5 e5 Bf5 Nc3 e6 g4 Bg6 Nge2 c5 h4 h5 Nf4 Bh7 Nxh5 Nc6",
"idea": "The sharpest line. White runs forward, so hit the centre while their king is still there.",
"why": [
"Prepares d5, and your light bishop stays free.",
"Takes space in the centre.",
"Gets the bishop out before e6.",
"Supports your centre.",
"Steps away from their pawn.",
"White attacks on the side, so you hit the centre.",
"Stops h5 from them and hits g4.",
"Finds a better square for your bishop. It now covers e4.",
"Give the h-pawn. Attacking d4 matters more."
],
"ev": 13
},
{
"id": "o:caro:3",
"set": "caro",
"name": "Modern main line",
"side": "b",
"moves": "e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Nxf6+ exf6 c3 Bd6 Bd3 O-O Qc2 Re8+ Ne2 h5 O-O h4",
"idea": "You accept doubled pawns for fast development. Rook to e8, then push the h-pawn.",
"why": [
"Prepares d5, and your light bishop stays free.",
"Takes space in the centre.",
"Trades pawns.",
"Attacks their knight.",
"Opens your bishop and the e-file.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Takes the open file with check.",
"Goes for their king’s cover. Their knight can’t rest on g3.",
"Keeps going. The next push is h3."
],
"ev": -38
},
{
"id": "o:caro:4",
"set": "caro",
"name": "Exchange",
"side": "b",
"moves": "e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Nf6 Bf4 Bg4 Qb3 Qd7 Nd2 e6 Ngf3 Bxf3 Nxf3 Bd6",
"idea": "Trade your light bishop for their knight, then push your b-pawn at their c3 pawn.",
"why": [
"Prepares d5, and your light bishop stays free.",
"Takes space in the centre.",
"You take back, and material is even.",
"Attacks d4.",
"Brings out a knight. It covers e4 and d5.",
"Your bishop gets out before e6.",
"Guards b7 and keeps everything together.",
"Supports your centre.",
"Trades your bishop for their knight.",
"Trades their best bishop."
],
"ev": -37
},
{
"id": "o:caro:5",
"set": "caro",
"name": "Panov attack",
"side": "b",
"moves": "e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Bd2 Nc6 Bd3 Be7 O-O O-O",
"idea": "White gets open lines and a lonely d-pawn. Keep a knight on d5 in front of it.",
"why": [
"Prepares d5, and your light bishop stays free.",
"Takes space in the centre.",
"You take back, and material is even.",
"Brings out a knight. It covers e4 and d5.",
"Holds d5.",
"Pins their knight and eases the pressure on d5.",
"The perfect square, right in front of their lonely pawn.",
"Brings out a knight. It covers d4 and e5.",
"Finds a better square for your bishop.",
"King safe, and your rook gets closer to the centre."
],
"ev": -34
},
{
"id": "o:caro:6",
"set": "caro",
"name": "Two Knights",
"side": "b",
"moves": "e4 c6 Nf3 d5 Nc3 Bg4 h3 Bxf3 Qxf3 e6 d4 Nf6 Bd3 dxe4 Nxe4 Qxd4 c3 Qd8 O-O Nbd7",
"idea": "You give up a bishop for a shape with no weaknesses. Take the d4 pawn when White offers it.",
"why": [
"Prepares d5, and your light bishop stays free.",
"Takes space in the centre.",
"Your bishop gets out and puts pressure on their knight.",
"Take it. Going back to h5 gets into trouble.",
"Supports your centre.",
"Brings out a knight. It covers e4 and d5.",
"Trades pawns.",
"It’s safe to take this one.",
"Step back. You’re a pawn up.",
"Brings out a knight. It covers e5."
],
"ev": -19
},
{
"id": "o:caro:7",
"set": "caro",
"name": "Fantasy",
"side": "b",
"moves": "e4 c6 d4 d5 f3 e6 Nc3 Bb4 Bf4 Ne7 Qd3 b6",
"idea": "Their f3 weakens their own king. Hold d5, pin their knight, and play Ba6.",
"why": [
"Prepares d5, and your light bishop stays free.",
"Takes space in the centre.",
"Holds d5. Their f3 pawn is in their own knight’s way.",
"Pins their knight, so e4 gets weaker.",
"Brings out a knight. It covers d5.",
"Prepares Ba6 to trade your worst piece."
],
"ev": -12
},
{
"id": "o:scandi:0",
"set": "scandi",
"name": "The main line",
"side": "b",
"moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Nd5 Qd8 Nxf6+ Qxf6 Qe2 Bg4",
"idea": "Your setup is always the same: c6, Bf5 or Bg4, e6. Solid like a Caro-Kann.",
"why": [
"Hits e4 at once.",
"You take back, and material is even.",
"A safe square. Your queen watches their c3 knight.",
"Brings out a knight. It covers e4 and d5.",
"Gives your queen a way back to c7 or d8.",
"Gets the bishop out before e6.",
"Supports your centre.",
"Step back. Their knight will be traded anyway.",
"You take back, and material is even.",
"Puts pressure on the knight that guards d4."
],
"ev": -71
},
{
"id": "o:scandi:1",
"set": "scandi",
"name": "White develops with Bd2 early",
"side": "b",
"moves": "e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Bd2 c6 Bc4 Bf5 Nf3 e6 Qe2 Bb4 O-O-O Nbd7 a3 Bxc3",
"idea": "Watch the knight jump that attacks your queen. Then Bb4 takes the sting out.",
"why": [
"Hits e4 at once.",
"You take back, and material is even.",
"A safe square. Your queen watches their c3 knight.",
"Brings out a knight. It covers e4 and d5.",
"Gives your queen a way back to c7 or d8.",
"Gets the bishop out before e6.",
"Supports your centre.",
"Pins the knight, so it can’t jump at your queen.",
"Brings out a knight. It covers e5.",
"Trades the dangerous knight."
],
"ev": -57
},
{
"id": "o:scandi:2",
"set": "scandi",
"name": "White plays d4 instead of Nc3",
"side": "b",
"moves": "e4 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 O-O-O c4 Qf5 Be3 Bxf3 Bxf3 Nxd4",
"idea": "Attack d4 with everything until it falls. If White takes your knight, Qe6+ and then Qe4 wins the bishop.",
"why": [
"Hits e4 at once.",
"You take back, and material is even.",
"Attacks d4.",
"Attacks the knight that guards d4.",
"Your rook attacks d4 too.",
"Steps away from their pawn.",
"Removes the piece that guards d4.",
"The pawn falls."
],
"ev": -11
},
{
"id": "o:scandi:3",
"set": "scandi",
"name": "White pushes e5",
"side": "b",
"moves": "e4 d5 e5 c5 c3 Nc6 d4 Bf5 Nf3 e6 dxc5 Bxc5",
"idea": "It’s like a French or Caro-Kann, but with your bishop already free.",
"why": [
"Hits e4 at once.",
"Stops them from getting a strong d4.",
"Brings out a knight. It covers d4 and e5.",
"Gets the bishop out before e6.",
"Supports your centre.",
"You take back with good development."
],
"ev": 67
},
{
"id": "o:scandi:4",
"set": "scandi",
"name": "White protects with Nc3",
"side": "b",
"moves": "e4 d5 Nc3 d4 Nce2 e5 d3 c5 f4 exf4 Bxf4 Nc6 Nf3 Bd6",
"idea": "Push past their knight and take the centre for free.",
"why": [
"Hits e4 at once.",
"Chases their knight and takes space.",
"Builds a strong centre.",
"Holds your d4 pawn.",
"Opens the game for your pieces.",
"Brings out a knight. It covers d4 and e5.",
"Trades their active bishop."
],
"ev": 57
},
{
"id": "o:scandi:5",
"set": "scandi",
"name": "White plays Nf3 first",
"side": "b",
"moves": "e4 d5 exd5 Qxd5 Nf3 Bg4 Be2 Nc6 d4 O-O-O c4 Qf5 Be3 Bxf3 Bxf3 Nxd4",
"idea": "The same plan: castle long and win the d4 pawn. If White takes your knight, play Qe6+ and then Qe4.",
"why": [
"Hits e4 at once.",
"You take back, and material is even.",
"Pressure on their knight right away.",
"Attacks d4 and lets you castle long.",
"Your rook attacks d4 too.",
"Steps away from their pawn.",
"Removes the piece that guards d4.",
"The pawn falls."
],
"ev": -10
},
{
"id": "o:qgd:0",
"set": "qgd",
"name": "Exchange: the Carlsbad",
"side": "b",
"moves": "d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 c6 Bd3 Nbd7 Qc2 O-O Nf3 Re8 O-O Nf8",
"idea": "White will push b4 and b5. You answer with a knight on e4 and play near their king.",
"why": [
"Takes space in the centre.",
"Holds d5 with a pawn.",
"Brings out a knight. It covers e4 and d5.",
"Your light bishop is free now.",
"Brings out the bishop and gets ready to castle.",
"Holds d5 for good.",
"Brings out a knight. It covers e5.",
"King safe, and your rook gets closer to the centre.",
"Your rook takes the half-open file, and f8 is free for the knight.",
"Guards h7, and later goes to e6 or g6."
],
"ev": -59
},
{
"id": "o:qgd:1",
"set": "qgd",
"name": "Main line with Bg5",
"side": "b",
"moves": "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5",
"idea": "Trade two pairs of pieces to get room. Then push c5.",
"why": [
"Takes space in the centre.",
"Holds d5 with a pawn.",
"Brings out a knight. It covers e4 and d5.",
"Breaks the pin.",
"King safe, and your rook gets closer to the centre.",
"Asks their bishop to decide.",
"Your light bishop will go to b7.",
"Trades pieces. You’re a bit cramped, so that helps.",
"You take back, and material is even.",
"You take back, and material is even."
],
"ev": -1
},
{
"id": "o:qgd:2",
"set": "qgd",
"name": "The Bf4 system",
"side": "b",
"moves": "d4 d5 c4 e6 Nc3 Nf6 Nf3 Be7 Bf4 O-O e3 c5 dxc5 Bxc5 Qc2 Nc6 a3 Qa5",
"idea": "With their bishop on f4 there’s no pin, so break with c5 early.",
"why": [
"Takes space in the centre.",
"Holds d5 with a pawn.",
"Brings out a knight. It covers e4 and d5.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Your freeing move. There’s no pin to stop it.",
"You take back, and material is even.",
"Brings out a knight. It covers d4 and e5.",
"Active, and it lets your rook come to d8."
],
"ev": -32
},
{
"id": "o:qgd:3",
"set": "qgd",
"name": "Catalan",
"side": "b",
"moves": "d4 d5 c4 e6 Nf3 Nf6 g3 Be7 Bg2 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7",
"idea": "Their g2 bishop looks at b7, so put your own bishop there. Then push c5.",
"why": [
"Takes space in the centre.",
"Holds d5 with a pawn.",
"Brings out a knight. It covers e4 and d5.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Now is a good time, because their bishop left f1.",
"Prepares b5 with time.",
"Wins a move by hitting their queen.",
"Stands up to their best bishop."
],
"ev": -29
},
{
"id": "o:qgd:4",
"set": "qgd",
"name": "London System",
"side": "b",
"moves": "d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3 b6",
"idea": "Don’t sit still. Play c5 early and trade their good bishop on d6.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Hits d4 before White has set up.",
"Brings out a knight. It covers d4 and e5.",
"Supports your centre.",
"Offers to trade their best piece.",
"King safe, and your rook gets closer to the centre.",
"Your light bishop goes to b7 or a6."
],
"ev": -36
},
{
"id": "o:qgd:5",
"set": "qgd",
"name": "English move order",
"side": "b",
"moves": "c4 e6 Nc3 d5 d4 Nf6 Nf3 Be7",
"idea": "Whatever order White uses, play e6 and d5. You get a position you know.",
"why": [
"Prepares d5.",
"You reach your own opening again.",
"Brings out a knight. It covers e4 and d5.",
"Brings out the bishop and gets ready to castle."
],
"ev": -30
},
{
"id": "o:qgd:6",
"set": "qgd",
"name": "Colle, White plays e3",
"side": "b",
"moves": "d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4 Qc7",
"idea": "White wants e4. Meet it with active pieces, and you’re fine.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Supports your centre.",
"Fights for the centre at once.",
"Brings out a knight. It covers d4 and e5.",
"Watches e5.",
"King safe, and your rook gets closer to the centre.",
"You take back, and material is even.",
"Stops e5 and gets off the d-file."
],
"ev": 19
},
{
"id": "o:slav:0",
"set": "slav",
"name": "The main line",
"side": "b",
"moves": "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 Nbd7",
"idea": "You gave up the centre but own e4 and b4. Trade a piece or two, then hit back with c5 or e5.",
"why": [
"Takes space in the centre.",
"Holds d5 and keeps your light bishop free.",
"Brings out a knight. It covers e4 and d5.",
"Now is the time, because White must spend a move on a4.",
"The whole point of the Slav: this bishop gets out.",
"Supports your centre.",
"Their a4 left this square weak, so use it.",
"King safe, and your rook gets closer to the centre.",
"Brings out a knight. It covers e5."
],
"ev": -41
},
{
"id": "o:slav:1",
"set": "slav",
"name": "White jumps to e5",
"side": "b",
"moves": "d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 Ne5 Nbd7 Nxc4 Nb6 Ne5 a5",
"idea": "White wants e4 with f3. Trade their knights and keep an eye on e4.",
"why": [
"Takes space in the centre.",
"Holds d5 and keeps your light bishop free.",
"Brings out a knight. It covers e4 and d5.",
"Now is the time, because White must spend a move on a4.",
"The whole point of the Slav: this bishop gets out.",
"Challenges their strong knight.",
"Hits the knight again.",
"Stops a5 and secures b4."
],
"ev": -50
},
{
"id": "o:slav:2",
"set": "slav",
"name": "Exchange",
"side": "b",
"moves": "d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Nf3 Nc6 Bf4 Bf5 e3 e6 Bd3 Bxd3 Qxd3 Bd6",
"idea": "It’s a mirror, so stay calm. Trade bishops and nothing can go wrong.",
"why": [
"Takes space in the centre.",
"Holds d5 and keeps your light bishop free.",
"You take back, and material is even.",
"Brings out a knight. It covers e4 and d5.",
"Brings out a knight. It covers d4 and e5.",
"Gets the bishop out before e6.",
"Supports your centre.",
"Trades their most dangerous attacker.",
"Trades another pair."
],
"ev": 1
},
{
"id": "o:slav:3",
"set": "slav",
"name": "Quiet, White plays e3",
"side": "b",
"moves": "d4 d5 c4 c6 Nf3 Nf6 e3 Bf5 Nc3 e6 Nh4 Bg6 Nxg6 hxg6 Bd3 Nbd7 O-O Bd6",
"idea": "White gets two bishops, but your h-file is open and you’re solid. Break with e5 later.",
"why": [
"Takes space in the centre.",
"Holds d5 and keeps your light bishop free.",
"Brings out a knight. It covers e4 and d5.",
"The whole point of the Slav: this bishop gets out.",
"Supports your centre.",
"Let them take. Your h-file opens.",
"Your rook on h8 now has work to do.",
"Brings out a knight. It covers e5.",
"Looks at h2, where your rook looks too."
],
"ev": -21
},
{
"id": "o:slav:4",
"set": "slav",
"name": "White plays g3",
"side": "b",
"moves": "d4 d5 c4 c6 Nf3 Nf6 g3 Bf5 Bg2 e6 O-O Be7 Nc3 h6 b3 O-O Bb2 Nbd7",
"idea": "Their bishop on g2 bites on your solid d5 pawn. You have no problems.",
"why": [
"Takes space in the centre.",
"Holds d5 and keeps your light bishop free.",
"Brings out a knight. It covers e4 and d5.",
"The whole point of the Slav: this bishop gets out.",
"Supports your centre.",
"Brings out the bishop and gets ready to castle.",
"Gives your f5 bishop a hiding place on h7.",
"King safe, and your rook gets closer to the centre.",
"Brings out a knight. It covers e5."
],
"ev": 13
},
{
"id": "o:slav:5",
"set": "slav",
"name": "London System",
"side": "b",
"moves": "d4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Nc3 Bb4 Nf3 O-O",
"idea": "The same good bishop. When White plays c4, pin their knight.",
"why": [
"Takes space in the centre.",
"Brings out a knight. It covers e4 and d5.",
"Copies their best idea.",
"Supports your centre.",
"Pins their knight and fights for e4.",
"King safe, and your rook gets closer to the centre."
],
"ev": -7
},
{
"id": "o:slav:6",
"set": "slav",
"name": "Early Nc3, you take",
"side": "b",
"moves": "d4 d5 c4 c6 Nc3 dxc4 e4 b5 a4 b4 Na2 Nf6 e5 Nd5 Bxc4 e6 Nf3 Be7",
"idea": "White takes the centre, you take d5 and the queenside. Your knight on d5 is a rock.",
"why": [
"Takes space in the centre.",
"Holds d5 and keeps your light bishop free.",
"White hasn’t played Nf3, so you can hold this pawn for a while.",
"Guards your extra pawn.",
"Chases their knight to the edge.",
"Brings out a knight. It covers e4 and d5.",
"The best square on the board.",
"Supports your centre.",
"Brings out the bishop and gets ready to castle."
],
"ev": -22
},
{
"id": "o:kid:0",
"set": "kid",
"name": "Classical, the race",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5",
"idea": "White goes for your queenside, you go for their king. Push f5, f4, g5 and g4.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 is the heart of this opening.",
"Your bishop takes the long diagonal.",
"Let them have the centre. You’ll hit it next.",
"King safe, and your rook gets closer to the centre.",
"Stakes your claim in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Heads for the kingside.",
"Clears the way for your f-pawn.",
"Your attack starts here.",
"Gains time on their bishop and locks the kingside.",
"Next is g4, to open their king."
],
"ev": -61
},
{
"id": "o:kid:1",
"set": "kid",
"name": "Classical, White plays b4",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 b4 Nh5 Re1 f5 Ng5 Nf6",
"idea": "Their queenside play is fast, so don’t waste time. Get f5 in and look at f4.",
"why": [
"Guards e4’s key squares and keeps their knight from e6.",
"Your bishop on g7 is the heart of this opening.",
"Your bishop takes the long diagonal.",
"Let them have the centre. You’ll hit it next.",
"King safe, and your rook gets closer to the centre.",
"Stakes your claim in the centre.",
"Brings out a knight. It covers d4 and e5.",
"Steps away from their pawn.",
"Heads for f4 and frees your f-pawn.",
"Your attack starts here.",
"Guards e4’s key squares and keeps their knight from e6."
],
"ev": -56
},
{
"id": "o:kid:2",
"set": "kid",
"name": "Sämisch, White plays f3",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 Nge2 Nc6 Qd2 a6 O-O-O",
"idea": "White builds a big wall. Hit it with c5, then open the queenside where their king goes.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 is the heart of this opening.",
"Your bishop takes the long diagonal.",
"Let them have the centre. You’ll hit it next.",
"King safe, and your rook gets closer to the centre.",
"Their f3 slowed them down, so hit d4.",
"Brings out a knight. It covers d4 and e5.",
"Prepares b5."
],
"ev": 59
},
{
"id": "o:kid:3",
"set": "kid",
"name": "Fianchetto, White plays g3",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nbd7 Nc3 e5 e4 exd4 Nxd4 Re8 h3 Nc5 Re1 a5",
"idea": "Their king is very safe, so play against e4 and use the dark squares.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 is the heart of this opening.",
"Your bishop takes the long diagonal.",
"King safe, and your rook gets closer to the centre.",
"Let them have the centre. You’ll hit it next.",
"Brings out a knight. It covers e5.",
"Stakes your claim in the centre.",
"Opens your bishop’s long diagonal.",
"Your rook looks at e4.",
"Hits e4 again.",
"Makes sure your knight can stay on c5."
],
"ev": -57
},
{
"id": "o:kid:4",
"set": "kid",
"name": "Four Pawns Attack",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 c5 d5 e6 Be2 exd5 cxd5 Bg4",
"idea": "White took too much too soon. Break their centre from both sides.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 is the heart of this opening.",
"Your bishop takes the long diagonal.",
"Let them have the centre. You’ll hit it next.",
"King safe, and your rook gets closer to the centre.",
"A big centre needs a fast answer.",
"Hits the centre again.",
"Trades pawns.",
"Trade this bishop. It has no better square."
],
"ev": -49
},
{
"id": "o:kid:5",
"set": "kid",
"name": "White plays h3",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 h3 O-O Nf3 e5 d5 a5 Be3 Na6 g4 Nc5 Nd2 c6",
"idea": "White keeps your pieces out of g4. Put a knight on c5 and play on the queenside.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 is the heart of this opening.",
"Your bishop takes the long diagonal.",
"Let them have the centre. You’ll hit it next.",
"King safe, and your rook gets closer to the centre.",
"Stakes your claim in the centre.",
"Makes sure your knight can stay on c5.",
"On its way to c5.",
"Its dream square. It hits e4.",
"Opens the c-file for you."
],
"ev": -61
},
{
"id": "o:kid:6",
"set": "kid",
"name": "London System",
"side": "b",
"moves": "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3 c5 c3 Qb6 Qb3 Be6",
"idea": "White hides behind their pawns. Hit d4 and b2, and trade queens happily.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 is the heart of this opening.",
"Your bishop takes the long diagonal.",
"King safe, and your rook gets closer to the centre.",
"Supports your centre.",
"Hits d4 at once.",
"Attacks b2, which their bishop left behind.",
"Develops with an attack on their queen."
],
"ev": 28
},
{
"id": "o:nimzo:0",
"set": "nimzo",
"name": "Quiet, White plays e3",
"side": "b",
"moves": "d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6 a3 Bxc3 bxc3 dxc4 Bxc4 Qc7",
"idea": "White has two bishops, so keep their centre blocked. Your target is the c4 and c3 area.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Lets your bishop out to b4.",
"Pins their knight, so White can’t play e4.",
"King safe, and your rook gets closer to the centre.",
"Takes your share of the centre.",
"Hits d4.",
"Brings out a knight. It covers d4 and e5.",
"Gives a bishop to break their pawns.",
"Trades pawns.",
"Watches c4 and supports e5."
],
"ev": -29
},
{
"id": "o:nimzo:1",
"set": "nimzo",
"name": "Classical, White plays Qc2",
"side": "b",
"moves": "d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 d5 Nf3 dxc4 Qxc4 b6 Bg5 Ba6",
"idea": "White keeps good pawns but falls behind. Develop fast and open the game.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Lets your bishop out to b4.",
"Pins their knight, so White can’t play e4.",
"King safe, and your rook gets closer to the centre.",
"Trades, and their queen has moved twice.",
"Hit the centre while White is behind.",
"Trades pawns.",
"Your light bishop is coming.",
"Hits their queen and stops them from castling easily."
],
"ev": -11
},
{
"id": "o:nimzo:2",
"set": "nimzo",
"name": "White plays a3 at once",
"side": "b",
"moves": "d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 b6 Bd3 Bb7 f3 Nc6",
"idea": "Their c4 pawn is weak for the rest of the game. Aim at it with Na5 and Ba6.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Lets your bishop out to b4.",
"Pins their knight, so White can’t play e4.",
"White spent a move to get doubled pawns.",
"Fixes their weak pawns.",
"Your bishop can hit e4 or c4.",
"Your bishop takes the long diagonal.",
"Brings out a knight. It covers d4 and e5."
],
"ev": 3
},
{
"id": "o:nimzo:3",
"set": "nimzo",
"name": "White plays f3",
"side": "b",
"moves": "d4 Nf6 c4 e6 Nc3 Bb4 f3 d5 a3 Bxc3+ bxc3 c5 cxd5 Nxd5 dxc5 Qa5",
"idea": "White wants e4 badly. Hit the centre at once, before White is ready.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Lets your bishop out to b4.",
"Pins their knight.",
"Stops e4 right away.",
"Trades your bishop for their knight.",
"Hits their centre while their pieces sleep.",
"You take back, and material is even.",
"Attacks c3 and wins the pawn back."
],
"ev": -31
},
{
"id": "o:nimzo:4",
"set": "nimzo",
"name": "White pins with Bg5",
"side": "b",
"moves": "d4 Nf6 c4 e6 Nc3 Bb4 Bg5 h6 Bh4 c5 d5 d6 e3 Bxc3+ bxc3 e5",
"idea": "Close the centre on dark squares. Their bishop on h4 will be out of play.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Lets your bishop out to b4.",
"Pins their knight, so White can’t play e4.",
"Asks their bishop to decide.",
"Hits d4.",
"Builds a dark-square wall.",
"Breaks their pawns.",
"Shuts their h4 bishop out of the game."
],
"ev": 41
},
{
"id": "o:nimzo:5",
"set": "nimzo",
"name": "White avoids it with Nf3",
"side": "b",
"moves": "d4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 c6 Bc3 d5",
"idea": "No knight on c3, no pin. So control e4 with your light bishop instead.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Lets your bishop out.",
"The partner of the Nimzo: your bishop will watch e4.",
"Hits c4 and makes them defend it.",
"Pulls their bishop to a worse square.",
"Steps away from their bishop.",
"Supports your centre.",
"Now take the centre."
],
"ev": -31
},
{
"id": "o:nimzo:6",
"set": "nimzo",
"name": "Catalan, White plays g3",
"side": "b",
"moves": "d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7",
"idea": "Take on c4, win a move with b5, and face their bishop with yours.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Lets your bishop out.",
"White isn’t attacking the centre, so take it.",
"Brings out the bishop and gets ready to castle.",
"King safe, and your rook gets closer to the centre.",
"Now is a good time, because their bishop left f1.",
"Keeps their pieces out of b5.",
"Wins a move by hitting their queen.",
"Stands up to their best bishop."
],
"ev": -25
},
{
"id": "o:nimzo:7",
"set": "nimzo",
"name": "London System",
"side": "b",
"moves": "d4 Nf6 Bf4 e6 e3 c5 c3 Nc6 Nd2 d5 Ngf3 Bd6 Bg3 O-O Bd3 b6",
"idea": "Don’t sit still. Play c5 early and trade their good bishop on d6.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Supports your centre.",
"Hits d4 before White has set up.",
"Brings out a knight. It covers d4 and e5.",
"Takes space in the centre.",
"Offers to trade their best piece.",
"King safe, and your rook gets closer to the centre.",
"Your light bishop goes to b7 or a6."
],
"ev": -44
},
{
"id": "o:grunfeld:0",
"set": "grunfeld",
"name": "Exchange, White plays Bc4",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O Bg4 f3 Na5",
"idea": "Everything aims at d4: your bishop, knight, c-pawn and queen.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 will hit their centre.",
"Invites them to build a big centre.",
"You take back, and material is even.",
"Trade, and their d4 pawn becomes your target.",
"Your bishop takes the long diagonal.",
"Hits d4 at once.",
"Brings out a knight. It covers d4 and e5.",
"King safe, and your rook gets closer to the centre.",
"Attacks the knight that guards d4.",
"Hits their bishop and takes c4."
],
"ev": -35
},
{
"id": "o:grunfeld:1",
"set": "grunfeld",
"name": "Exchange, White plays Nf3",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2 O-O Rc1 cxd4 cxd4 Qxd2+ Kxd2 Rd8",
"idea": "Trade queens and press d4. In the ending their king is in the middle, but so is your target.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 will hit their centre.",
"Invites them to build a big centre.",
"You take back, and material is even.",
"Trade, and their d4 pawn becomes your target.",
"Your bishop takes the long diagonal.",
"Hits d4 at once.",
"Attacks c3.",
"King safe, and your rook gets closer to the centre.",
"Trades pawns.",
"Without queens, their centre is easier to attack.",
"Your rook hits d4 too."
],
"ev": -15
},
{
"id": "o:grunfeld:2",
"set": "grunfeld",
"name": "Russian, White plays Qb3",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 Nc6 Be2 e5 d5 Nd4",
"idea": "Their queen is out early. Hit the centre fast and gain time on it.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 will hit their centre.",
"Invites them to take space.",
"Your bishop takes the long diagonal.",
"Pulls their queen into the open.",
"King safe, and your rook gets closer to the centre.",
"Fast development. Next is e5.",
"Strike before White castles.",
"Jumps into the middle."
],
"ev": -23
},
{
"id": "o:grunfeld:3",
"set": "grunfeld",
"name": "White plays Bf4",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 c5 dxc5 Qa5 Rc1 dxc4 Bxc4 O-O Nf3 Qxc5",
"idea": "Hit d4 with c5, even for a pawn. You win it back with active pieces.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 will hit their centre.",
"Invites them to take space.",
"Your bishop takes the long diagonal.",
"Hits d4 at once.",
"Pins their knight and wins the pawn back.",
"Trades pawns.",
"King safe, and your rook gets closer to the centre.",
"Takes the pawn, so material is even."
],
"ev": -19
},
{
"id": "o:grunfeld:4",
"set": "grunfeld",
"name": "Quiet, White plays e3",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 e3 O-O Be2 c5 dxc5 dxc4 Bxc4 Qxd1+ Kxd1 Nbd7",
"idea": "White plays safe, so you equalise easily. Trade queens and win back c5.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 will hit their centre.",
"Takes your share of the centre.",
"Your bishop takes the long diagonal.",
"King safe, and your rook gets closer to the centre.",
"Hits d4 at once.",
"Trades pawns.",
"Their king can’t castle now.",
"Attacks the c5 pawn."
],
"ev": 49
},
{
"id": "o:grunfeld:5",
"set": "grunfeld",
"name": "White plays g3",
"side": "b",
"moves": "d4 Nf6 c4 g6 Nf3 Bg7 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nc3 Nc6 e3 O-O O-O Re8",
"idea": "White has no big centre to attack, so prepare e5 to free your game.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 will hit their centre.",
"Your bishop takes the long diagonal.",
"Takes your share of the centre.",
"You take back, and material is even.",
"Steps back early, away from their bishop.",
"Presses d4 and supports e5.",
"King safe, and your rook gets closer to the centre.",
"Supports e5, your freeing push."
],
"ev": -44
},
{
"id": "o:grunfeld:6",
"set": "grunfeld",
"name": "London System",
"side": "b",
"moves": "d4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 c5 c3 b6 O-O Bb7 h3 d6 Nbd2 Nbd7",
"idea": "You’re comfortable. Prepare e5 with your rook on e8.",
"why": [
"Brings out a knight. It covers e4 and d5.",
"Your bishop on g7 looks at the centre.",
"Your bishop takes the long diagonal.",
"King safe, and your rook gets closer to the centre.",
"Hits d4 at once.",
"Your light bishop goes to b7.",
"Your bishop takes the long diagonal.",
"Supports your centre.",
"Brings out a knight. It covers e5."
],
"ev": -21
}
];
