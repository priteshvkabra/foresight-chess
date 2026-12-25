// Replays every puzzle, lesson position and championship game, and checks that the release is complete. Run: npm run data
import {readFileSync as rd,readdirSync,existsSync} from 'node:fs';
import {Chess} from '../chess.js';
import {OPENINGS,MASTERS,ENDINGS,STEP} from '../content.js';
import {DAILY} from '../daily.js';
import {outcomeOf} from '../why.js';
const R=new URL('..',import.meta.url),read=f=>rd(new URL(f,R),'utf8'),json=f=>JSON.parse(read('data/'+f));let bad=0;
const check=(name,ok,why='')=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',name,ok?'':why)},uci=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const all=(name,list,f)=>{const no=[];for(const x of list)try{if(f(x)===false)throw Error('wrong')}catch(e){no.push((x.id||x[0]||'?')+': '+e.message)}check(`${name}: ${list.length}`,!no.length,no.slice(0,3).join(' | '))};
const play=(s,ok=[])=>{const g=new Chess();for(const m of s.split(' '))g.move(m);for(const m of ok)new Chess(g.fen()).move(m);return g};

const P=json('puzzles.json'),core=P.items,more=readdirSync(new URL('data/more/',R)).flatMap(f=>json('more/'+f)),pz=[...core,...more];
all('puzzles are legal, and mates end in mate',pz,([i,f,m,r,t])=>{const g=new Chess(f);for(const u of m.split(' '))g.move(uci(u));return!t.some(k=>P.themes[k].startsWith('mateIn'))||g.isCheckmate()});
// Every group under Progress says what you achieve, so every puzzle in it must achieve that. Until foresight-43 "Winning pieces" went by the name of the tactic, and only 36% of it won a piece
const inT=(x,...n)=>x[4].some(k=>n.includes(P.themes[k])),after=x=>{const m=x[2].split(' '),g=new Chess(x[1]);const f=g.move(uci(m[0]));return{g,line:m.slice(1),lost:{n:3,b:3,r:5,q:9}[f.captured]||0}};
all('Checkmates end in checkmate',pz.filter(x=>inT(x,'mateIn2','mateIn3','backRankMate','smotheredMate','patternMate')),x=>{const{g,line}=after(x);for(const u of line)g.move(uci(u));return g.isCheckmate()});
all('Winning pieces win a piece, and not only the one just taken (every 8th)',pz.filter(x=>inT(x,'winsPiece')).filter((_,i)=>i%8===0),x=>{const{g,line,lost}=after(x),o=outcomeOf(g.fen(),line);return!!o.text&&!o.mate&&line.every((u,i)=>i%2||!u[4])&&o.net-lost>=2-1e-9});
all('Attacking gives check with at least half the moves',pz.filter(x=>inT(x,'hitsKing')),x=>{const{g,line}=after(x);let n=0,c=0;line.forEach((u,i)=>{g.move(uci(u));if(i%2===0){n++;c+=g.isCheck()}});return c*2>=n});
all('Defending wins nothing, it saves you',pz.filter(x=>inT(x,'defensiveMove')),x=>{const{g,line}=after(x),me=g.turn(),V={p:1,n:3,b:3,r:5,q:9,k:0},m=()=>g.board().flat().reduce((s,p)=>s+(p?(p.color===me?1:-1)*V[p.type]:0),0),a=m();for(const u of line)g.move(uci(u));return!g.isCheckmate()&&m()-a<=1});
all('Endings have few pieces',pz.filter(x=>x[4].some(k=>/Endgame/.test(P.themes[k]))),x=>(after(x).g.fen().split(' ')[0].match(/[nbrq]/gi)||[]).length<=4);
{const near=(n,r)=>pz.filter(x=>inT(x,n)&&Math.abs(x[3]-r)<=200).length;const few=[];for(const n of['winsPiece','hitsKing','defensiveMove'])for(let r=1200;r<=2600;r+=200)if(near(n,r)<30)few.push(n+' '+r+': '+near(n,r));check('enough puzzles in every group at every level',!few.length,few.join())}
check('no puzzle twice',new Set(pz.map(x=>x[0])).size===pz.length);
const D=json('deep.json'),L=json('lessons.json'),M=json('matches.json');
all('opening positions',Object.values(D).flatMap(s=>Object.values(s).flat()),x=>void play(x.moves,x.ok));
all('lesson positions',[...Object.values(L.ideas).flatMap(i=>i.items),...Object.values(L.like).flat(),...L.short.flatMap(o=>o.ch),...L.win,...L.hold],x=>void play(x.s,x.ok));
all('today’s positions',DAILY,x=>void play(x[2],[x[3]]));
all('championship games',M,g=>void play(g.moves));
all('opening lines and plans',[...OPENINGS,...MASTERS],l=>void play(l.moves));
all('endings',ENDINGS,l=>void new Chess(l.fen));
check('sets that can be opened',Object.keys(STEP).every(i=>/^[cwg]:\d+$/.test(i)));

// the best lines with the longer part the app adds to them, found with the app's own rule. Until foresight-45 the French Winawer ("n:winawer") got the moves of a big match ("n:w"), and its challenges had no working board
{const keyOf=new Function('return '+read('app.js').match(/const keyOf=(id=>.*?),longer=/)[1])(),O=json('only.json'),MO=json('moments.json');
 const fromSan=(f,s)=>{const g=new Chess(f),u=[];for(const x of s.replace(/\d+(\.+|…)\s*/g,'').replaceAll('‑','-').trim().split(/\s+/)){const m=g.move(x);u.push(m.from+m.to+(m.promotion||''))}return u};
 const rows=[...L.short.flatMap(o=>o.ch.map((x,n)=>[`n:${o.id}:${n}`,x.s,x.ok,x.line])),...Object.entries(L.ideas).flatMap(([k,I])=>I.items.map((x,n)=>[`s:${k}:${n}`,x.s,x.ok,x.line])),...Object.entries(L.like).flatMap(([k,l])=>l.map((x,n)=>[`h:${k}:${n}`,x.s,x.ok,x.line])),...DAILY.map((x,n)=>['h:day:'+n,x[2],[x[3]],x[4]]),...MO.items.map((m,n)=>['n:w:'+n,null,null,m.m,m.f])];
 all('the best line of every lesson, day and big match',rows,([id,s,ok,line,f])=>{const g=f?new Chess(f):new Chess();for(const m of s?s.split(' '):[])g.move(m);const F=g.fen(),u=Array.isArray(line)?line:fromSan(F,line||ok[0]),x=O['+'+keyOf(id)],h=new Chess(F);for(const y of x?[...u,...x.split(' ')]:u)h.move(uci(y))})}

// the release
const sw=read('sw.js'),app=read('app.js'),V=+sw.match(/foresight-(\d+)/)[1],files=[...sw.split(';')[0].matchAll(/"([^"]+)"/g)].map(x=>x[1]);
check('same version in sw.js, app.js and style.css',V===+app.match(/const VER=(\d+)/)[1]&&V===+read('style.css').match(/--rel:(\d+)/)[1]);
check('the log knows this version',read('LOG.md').includes(`(foresight-${V})`));
check('every file kept for offline exists',files.every(f=>f==='./'||existsSync(new URL(f,R))),files.filter(f=>f!=='./'&&!existsSync(new URL(f,R))).join());
const need=[...read('index.html').matchAll(/(?:src|href)="([\w./-]+\.(?:js|css|webmanifest))(?:\?v=\d+)?"/g)].map(x=>x[1]);
// Safari keeps code files in memory by name. So every one is asked for under the number of its release, and none is loaded early
{const own=files.filter(f=>/^[\w-]+\.js$/.test(f)),asks=own.flatMap(f=>[...read(f).matchAll(/from\s*'(\.\/[^']+)'/g)].map(x=>f+' '+x[1])).concat([...read('index.html').matchAll(/(?:src|href)="([\w-]+\.(?:js|css)[^"]*)"/g)].map(x=>'index.html '+x[1])),old=asks.filter(x=>!x.endsWith('?v='+V));check(`every code file is asked for by its release: ${asks.length}`,asks.length>15&&!old.length&&!/modulepreload/.test(read('index.html')),old.join())}
check('everything the page needs is kept for offline',need.every(f=>files.includes(f)),need.filter(f=>!files.includes(f)).join());
check('no script written inside the page',!/<script(?![^>]*\ssrc=)/.test(read('index.html'))&&!/script-src[^;]*unsafe-inline/.test(read('vercel.json')));
const text=['app.js','content.js','path.js','why.js','index.html','README.md','data/lessons.json','data/matches.json','data/deep.json'];
check('no em dashes',text.every(f=>!read(f).includes('—')),text.filter(f=>read(f).includes('—')).join());
check('nothing that stops an iPhone on iOS 16.0 to 16.3',['app.js','board.js','why.js','keep.js','voice.js','engine.js','boot.js','theme.js'].every(f=>!/\(\?<[=!]/.test(read(f))));
if(bad){console.log(bad+' failed');process.exit(1)}console.log('All data is good.');
