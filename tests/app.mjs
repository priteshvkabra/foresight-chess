// Plays the app in the engines of Chrome and Safari, with the security headers of the live site. Run: npm test
// One engine: node tests/app.mjs webkit
import {createServer} from 'node:http';
import {readFile,mkdir} from 'node:fs/promises';
import {chromium,webkit} from 'playwright';
import {Chess} from '../chess.js';
const R=new URL('..',import.meta.url),HEAD=Object.fromEntries(JSON.parse(await readFile(new URL('vercel.json',R),'utf8')).headers[0].headers.map(h=>[h.key,h.value]));
const TYPE={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',wasm:'application/wasm',svg:'image/svg+xml',png:'image/png',ico:'image/x-icon',mp3:'audio/mpeg',wav:'audio/wav',webmanifest:'application/manifest+json'};
// only here: a window into the app, so a test can ask for a certain puzzle and knows the right moves
const HOOK='\n;window.__t={get FI(){return FI},get st(){return st},get B(){return B},deal(x){FI=x;deal()},data,missed,level};';
const server=createServer(async(q,a)=>{const p=new URL(q.url,'http://x').pathname,f=p==='/'?'index.html':p.slice(1);try{let b=await readFile(new URL(f,R));if(f==='app.js')b=b+HOOK;a.writeHead(200,{...HEAD,'Content-Type':TYPE[f.split('.').pop()]||'text/plain','Cache-Control':'no-cache'});a.end(b)}catch{a.writeHead(404,HEAD);a.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const URL0=`http://127.0.0.1:${server.address().port}/`;
await mkdir(new URL('out/',import.meta.url),{recursive:true});
let bad=0;const check=(n,ok,why='')=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':typeof why==='string'?why:JSON.stringify(why))},wait=ms=>new Promise(r=>setTimeout(r,ms));

const P=JSON.parse(await readFile(new URL('data/puzzles.json',R),'utf8')),DAY=Math.floor(Date.now()/864e5);
// a player with thirty puzzles behind him, and one mistake of every kind
const player=()=>{const t=Date.now(),v=x=>({v:x,t}),pz={};P.items.filter(x=>x[3]>1650&&x[3]<1850).slice(0,30).forEach((x,i)=>pz[x[0]]={t:t-i*6e5,due:i%3?0:DAY+2});for(const k in pz)if(pz[k].due)pz[k].due=Math.floor((pz[k].t-new Date().getTimezoneOffset()*6e4)/864e5)+1;
 return{done:{},stats:{},pz,cards:{'n:w:109':{step:0,due:DAY+1,t:t-9e6,m:1},'d:e4x:why:4fc0f':{step:0,due:DAY,t:t-3e6,m:1},'x:g1-20':{step:-1,due:DAY,t}},reviews:{'g1-20':{game:'g1',side:'w',fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',best:'f3g5',pv:['f3g5','d7d5'],played:'a3',cause:'',t}},
  set:{hello:v(1),pl:v(10),fn:v(30),level:v(1690),climb:v(3),scale:v(200),xh:v(9),xu:v(9),see:v({n:2,s:0,b:1}),day:v({n:DAY,hit:true}),sl:v({tac:'1101111011',mate:'111011011',attack:'10110101',def:'0010010',end:'110101',calc:'1010110110'}),pick:v({w:'italian',e:'caro',d:'qgd'})}}};
async function open(b,w,h,saved,more={}){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,serviceWorkers:'block',reducedMotion:'reduce',...more}),p=await c.newPage();p.err=[];
 p.on('pageerror',e=>p.err.push(e.message.slice(0,200)));p.on('console',m=>{if(m.type()==='error'&&!/foresight-chess\.vercel\.app|ERR_|Failed to load|icon/.test(m.text()))p.err.push(m.text().slice(0,200))});
 if(saved)await c.addInitScript(s=>{if(!localStorage.getItem('kyun-v1'))localStorage.setItem('kyun-v1',s)},JSON.stringify(saved));await p.goto(URL0);await wait(900);return p}
const go=async(p,h,ms=350)=>{await p.evaluate(h=>{location.hash=h},h);await wait(ms)},text=(p,q)=>p.evaluate(q=>[...document.querySelectorAll(q)].filter(e=>e.getClientRects().length).map(e=>e.innerText).join(' '),q);
const board=p=>p.evaluate(()=>{const r=document.querySelector('#bd')?.getBoundingClientRect();return r?[r.x,r.y,r.width].map(Math.round).join():''});
async function move(p,u){for(const q of[u.slice(0,2),u.slice(2,4)]){const[x,y]=await p.evaluate(q=>{const B=__t.B,r=B.el.getBoundingClientRect(),[x,y]=B.xy(q),k=r.width/360;return[r.left+(x+22.5)*k,r.top+(y+22.5)*k]},q);await p.mouse.click(x,y);await wait(50)}
 const c=await p.evaluate(k=>{if(!__t.B?.opts)return null;const r=__t.B.c.querySelectorAll(':scope>g')['qrbn'.indexOf(k)].getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},u[4]||'q');if(c)await p.mouse.click(...c)}
const deal=(p,id)=>p.evaluate(async id=>{const d=await __t.data();__t.deal({k:'p',z:d.p.find(z=>z.i===id)})},id).then(()=>wait(800));
const solve=async(p,L)=>{for(let i=0;i<L.length;i+=2){await move(p,L[i]);await wait(1000)}await wait(500)};
// text that is cut, covered or off the screen, a crowded top bar, buttons below the edge. Empty means good
const LOOK=()=>{const S=document.querySelector('#set'),on=S&&!S.hidden,o=[],app=on?S.querySelector('main'):document.querySelector('#app'),W=innerWidth,tb=document.querySelector('.tabs'),end=!on&&tb.getClientRects().length?tb.getBoundingClientRect().top:innerHeight,vis=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
 const hd=[...document.querySelectorAll(on?'#set header>*':'body>.bar0 header>*')].filter(vis).map(e=>[e.id||e.className,e.getBoundingClientRect()]).filter(x=>x[1].width>1).sort((a,b)=>a[1].left-b[1].left);hd.forEach((x,i)=>{if(i&&x[1].left<hd[i-1][1].right-1)o.push(`${hd[i-1][0]} over ${x[0]}`)});
 for(const e of document.querySelectorAll('header a,.tabs a,main button,main a,main p,main h1,main h2,main small,main li span,main input')){if(e.closest('[inert]')||!vis(e)||!e.innerText?.trim())continue;if(e.className==='logo'){const g=document.createRange();g.selectNodeContents(e);if(g.getBoundingClientRect().top>=e.getBoundingClientRect().bottom-1)continue}const r=e.getBoundingClientRect(),c=getComputedStyle(e),f=parseFloat(c.fontSize),n=e.innerText.slice(0,30);if(r.right>W+1||r.left<-1)o.push('off the side: '+n);if(c.display!=='inline'&&e.scrollWidth>e.clientWidth+1)o.push('cut: '+n);if(f&&f<14.9)o.push(`small ${f}: ${n}`)}
 if(!on&&document.querySelector('.play:not(.nob)')){const bt=[...document.querySelectorAll('#ac button')].filter(vis).map(e=>e.getBoundingClientRect()),tx=[...document.querySelectorAll('#pn p')].filter(e=>vis(e)&&e.innerText.trim()).map(e=>e.getBoundingClientRect());if(app.scrollHeight<=app.clientHeight+1&&bt.some(b=>b.bottom>end+1))o.push('buttons below the edge');if(tx.some(t=>bt.some(b=>t.bottom>b.top+2&&t.top<b.bottom-2&&t.left<b.right&&t.right>b.left)))o.push('text under buttons')}
 return o};
const TABS=['','puzzles','home','lessons','games','progress'],PAGES=['mistakes','about','guide','credits','keep','report','stockfish','pick','paste','warm','matches','m-1892-4','m-1892-4-read','m-1892-4-find','m-1892-4-ear','m-1892-4-see','m-1892-4-call','like','h-carlsen','learn-guess','learn-tac','learn-mate','learn-attack','learn-def','learn-end','learn-think','learn-plan','learn-start','deep','openings','shorts','op-italian','d-why-italian','d-sur-italian','d-plan-italian','d-call-italian','d-play-italian','l-p-fork-0','l-c-1','l-e-lucena','l-v-colour','l-v-find','l-v-blind','k-win','k-hold','i-king','l-w-1','l-g-1','train-def'];
const SETTINGS=['about','guide','credits','keep','report'];

async function run(kind,name){const b=await kind.launch();console.log(`\n${name} ${b.version()}`);
 // every screen, at every size
 for(const[w,h,wide]of[[393,650],[320,568],[375,553],[844,390],[768,1024],[1280,800],[360,640,1]]){const p=await open(b,w,h,player(),{colorScheme:w===393?'dark':'light'}),no=[];if(wide)await p.addStyleTag({content:'*{font-family:"DejaVu Sans",Verdana!important}'});
  for(const x of[...TABS,...PAGES]){await go(p,x,x[0]==='d'||x[0]==='m'?450:320);const e=await p.evaluate(LOOK),s=await p.evaluate(()=>{const v=q=>!!document.querySelector(q)?.getClientRects().length,g=document.querySelector('body>.bar0 #gr'),r=g.getBoundingClientRect(),h=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return{set:!document.querySelector('#set').hidden,dots:!!h&&g.contains(h),sub:document.body.classList.contains('sub'),empty:!document.querySelector('#app').firstElementChild,board:v('.play #bd'),snd:v('#snd')&&getComputedStyle(document.querySelector('#snd')).visibility!=='hidden'}});
   if(SETTINGS.includes(x)!==s.set)e.push('Settings layer');if(!s.set){if(!s.dots)e.push('no dots');if(s.sub===TABS.includes(x))e.push('wrong bars');if(s.empty)e.push('empty');if(s.board!==s.snd)e.push('speaker')}if(e.length)no.push(`#${x}: ${e.slice(0,3).join(', ')}`)}
  check(`${w}x${h}${wide?' with a wide font':''}: ${TABS.length+PAGES.length} screens`,!no.length&&!p.err.length,no.concat(p.err).slice(0,4).join(' | '));if(no.length)await p.screenshot({path:new URL(`out/${name}-${w}.png`,import.meta.url).pathname});await p.context().close()}

 // the first visit, up to the rating and one more
 let p=await open(b,393,650);check('a new visitor sees the welcome page',await text(p,'#app h1')==='Get better at chess');await p.click('a.cta');await wait(600);const at=await board(p);let still=true;
 await move(p,'d1d7');await wait(2600);still&&=await board(p)===at;check('a wrong move says why',await text(p,'#tk')==='Not the best move.');await p.click('#ta');await wait(400);await move(p,'d1d8');await wait(1500);still&&=await board(p)===at;check('found on the second try',await text(p,'#tk')==='Found it on the second try.',await text(p,'#tk'));await p.click('#nx');await wait(1200);
 for(let i=0;i<10;i++){await solve(p,await p.evaluate(()=>__t.FI.z.m.slice(1)));still&&=await board(p)===at;const e=await p.evaluate(LOOK);if(e.length)check('answer '+(i+1),false,e);if(i===9)check('the tenth answer shows the rating',(await text(p,'#pn')).includes('Your puzzle rating is'),await text(p,'#pn'));await p.click('#nx');await wait(900)}
 check('the board never moves',still&&await board(p)===at);await go(p,'progress');check('the rating stands under Progress',/^\d{3,4}$/.test(await text(p,'#app h1')));await go(p,'home');check('the welcome page is gone',await text(p,'#app h1')==='');check('no errors on the first visit',!p.err.length,p.err);await p.context().close();

 // answers: another checkmate counts, a pawn can become a knight, and a queen there is wrong
 p=await open(b,393,650,player());let n=0;
 for(const[id,f,m]of P.items){if(n>1)break;const g=new Chess(f),U=m.split(' '),mv=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});for(const u of U.slice(0,-1))g.move(mv(u));const o=g.moves({verbose:true}).filter(x=>x.san.includes('#')&&x.from+x.to!==U.at(-1).slice(0,4)&&!x.promotion);if(!o.length)continue;n++;await deal(p,id);const L=U.slice(1,-1);await solve(p,L);await move(p,o[0].from+o[0].to);await wait(1500);check('another checkmate is right too: '+id,(await text(p,'#tk')).startsWith('Correct')&&(await text(p,'#pn')).includes('Both are right'),await text(p,'#tk'))}
 const K='08kOh',L=P.items.find(x=>x[0]===K)[2].split(' ').slice(1);await deal(p,K);await solve(p,L);check('a pawn becomes a knight',(await text(p,'#tk')).startsWith('Correct'),await text(p,'#tk'));await deal(p,K);await solve(p,L.slice(0,1));await move(p,'e2e1q');await wait(2600);check('a queen there is wrong',await text(p,'#tk')==='Not the best move.',await text(p,'#tk'));

 // Settings never cost you your place
 await go(p,'stockfish',600);await p.click('#w');await wait(400);await move(p,'e2e4');await wait(2800);const f0=await p.evaluate(()=>__t.B.game?.fen());await p.click('body>.bar0 #gr');await wait(200);await p.click('#set #bk');await wait(300);check('Settings and back: the same game',!!f0&&f0===await p.evaluate(()=>__t.B.game?.fen()));
 // your mistakes
 await go(p,'mistakes',900);const m0=await p.evaluate(()=>[__t.missed().length,__t.level(),document.querySelectorAll('ol.pics a').length]);await p.click('a[href="#again-d-e4x-why-4fc0f"]');await wait(1300);await move(p,'c3d5');await wait(1300);await p.click('#nx');await wait(900);const m1=await p.evaluate(()=>[__t.missed().length,__t.level()]);check('a fixed mistake leaves the list, the rating stays',m0[0]===m0[2]&&m1[0]===m0[0]-1&&m1[1]===m0[1],[m0,m1]);
 // any address opens something
 for(const h of['constructor','__proto__','i-__proto__','h-constructor','train-constructor','l-zz','m-1-1','nonsense']){await go(p,h,300);if(!await p.evaluate(()=>!!document.querySelector('#app').firstElementChild))check('address #'+h,false,'empty')}check('no errors while playing',!p.err.length,p.err);await p.context().close();

 // when something does not arrive
 p=await open(b,393,650);await p.route('**/why.js',r=>r.abort());await p.reload();await wait(1500);check('the app did not load: it says so',await text(p,'#app h1')==='Foresight Chess did not load',await text(p,'#app'));await p.unroute('**/why.js');await p.click('#again');await wait(1500);check('and Try again works',await text(p,'#app h1')==='Get better at chess');await p.context().close();
 // a Settings address opened directly is not an app that did not load
 p=await open(b,393,650,player());await p.clock.install();await p.goto(URL0+'?x#report');await p.clock.runFor(20000);check('a Settings address opened directly',await text(p,'#set h1')==='Report a problem'&&!await p.evaluate(()=>!!document.querySelector('#app').firstElementChild));await p.context().close();
 // offline
 if(name==='chromium'){p=await open(b,393,650,player(),{serviceWorkers:'allow'});await p.waitForFunction(async()=>{const k=(await caches.keys()).find(x=>x.startsWith('foresight-'));return k&&(await(await caches.open(k)).keys()).length>28},null,{timeout:60000});await wait(1500);await p.context().setOffline(true);const no=[];for(const x of['','lessons','games','progress','mistakes','about','m-1892-4-read','l-e-lucena','op-italian']){await p.goto(URL0+'#'+x);await p.reload();await wait(900);if(!await p.evaluate(()=>!!document.querySelector('#set:not([hidden]) h1,#app>*')))no.push(x)}check('works offline',!no.length,no.join());await p.context().close()}
 await b.close()}
const only=process.argv[2];if(!only||only==='chromium')await run(chromium,'chromium');if(!only||only==='webkit')await run(webkit,'webkit');
server.close();console.log(bad?`\n${bad} failed`:'\nEverything works.');process.exit(bad?1:0);
