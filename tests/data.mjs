// Replays every puzzle, lesson position and championship game, and checks that the release is complete. Run: npm run data
import {readFileSync as rd,readdirSync,existsSync} from 'node:fs';
import {Chess} from '../chess.js';
import {OPENINGS,MASTERS,ENDINGS,STEP} from '../content.js';
import {DAILY} from '../daily.js';
const R=new URL('..',import.meta.url),read=f=>rd(new URL(f,R),'utf8'),json=f=>JSON.parse(read('data/'+f));let bad=0;
const check=(name,ok,why='')=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',name,ok?'':why)},uci=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const all=(name,list,f)=>{const no=[];for(const x of list)try{if(f(x)===false)throw Error('wrong')}catch(e){no.push((x.id||x[0]||'?')+': '+e.message)}check(`${name}: ${list.length}`,!no.length,no.slice(0,3).join(' | '))};
const play=(s,ok=[])=>{const g=new Chess();for(const m of s.split(' '))g.move(m);for(const m of ok)new Chess(g.fen()).move(m);return g};

const P=json('puzzles.json'),core=P.items,more=readdirSync(new URL('data/more/',R)).flatMap(f=>json('more/'+f)),pz=[...core,...more];
all('puzzles are legal, and mates end in mate',pz,([i,f,m,r,t])=>{const g=new Chess(f);for(const u of m.split(' '))g.move(uci(u));return!t.some(k=>P.themes[k].startsWith('mateIn'))||g.isCheckmate()});
check('no puzzle twice',new Set(pz.map(x=>x[0])).size===pz.length);
const D=json('deep.json'),L=json('lessons.json'),M=json('matches.json');
all('opening positions',Object.values(D).flatMap(s=>Object.values(s).flat()),x=>void play(x.moves,x.ok));
all('lesson positions',[...Object.values(L.ideas).flatMap(i=>i.items),...Object.values(L.like).flat(),...L.short.flatMap(o=>o.ch),...L.win,...L.hold],x=>void play(x.s,x.ok));
all('today’s positions',DAILY,x=>void play(x[2],[x[3]]));
all('championship games',M,g=>void play(g.moves));
all('opening lines and plans',[...OPENINGS,...MASTERS],l=>void play(l.moves));
all('endings',ENDINGS,l=>void new Chess(l.fen));
check('sets that can be opened',Object.keys(STEP).every(i=>/^[cwg]:\d+$/.test(i)));

// the release
const sw=read('sw.js'),app=read('app.js'),V=+sw.match(/foresight-(\d+)/)[1],files=[...sw.split(';')[0].matchAll(/"([^"]+)"/g)].map(x=>x[1]);
check('same version in sw.js and app.js',V===+app.match(/const VER=(\d+)/)[1]);
check('the log knows this version',read('LOG.md').includes(`(foresight-${V})`));
check('every file kept for offline exists',files.every(f=>f==='./'||existsSync(new URL(f,R))),files.filter(f=>f!=='./'&&!existsSync(new URL(f,R))).join());
const need=[...read('index.html').matchAll(/(?:src|href)="([\w./-]+\.(?:js|css|webmanifest))"/g)].map(x=>x[1]);
check('everything the page needs is kept for offline',need.every(f=>files.includes(f)),need.filter(f=>!files.includes(f)).join());
check('no script written inside the page',!/<script(?![^>]*\ssrc=)/.test(read('index.html'))&&!/script-src[^;]*unsafe-inline/.test(read('vercel.json')));
const text=['app.js','content.js','path.js','why.js','index.html','README.md','data/lessons.json','data/matches.json','data/deep.json'];
check('no em dashes',text.every(f=>!read(f).includes('—')),text.filter(f=>read(f).includes('—')).join());
check('nothing that stops an iPhone on iOS 16.0 to 16.3',['app.js','board.js','why.js','keep.js','voice.js','engine.js','boot.js','theme.js'].every(f=>!/\(\?<[=!]/.test(read(f))));
if(bad){console.log(bad+' failed');process.exit(1)}console.log('All data is good.');
