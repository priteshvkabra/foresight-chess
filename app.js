import{speak,hush,left,cfg,ready,heard,blocked,knock,restart,off}from'./voice.js';
import {Chess} from './chess.js';
import {Board} from './board.js';
import {PIECES} from './pieces.js';
import {DAILY} from './daily.js';
import {think,chance,warm} from './engine.js';
import {SAMPLE} from './sample.js';
import {OPENINGS,MASTERS,ENDINGS,PATH,CHAPTERS,THEMES,CHAMPS} from './content.js';
import {BOOK} from './openings.js';
import {ROAD,FOUND} from './path.js';

const $=(s,r=document)=>r.querySelector(s),app=$('#app'),box=app,top0=()=>{box.scrollTop=0};
const esc=s=>String(s??'').replace(/\b([a-h])-(file|pawn)/g,'$1‑$2').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// ---------- openings: each player picks one as White, one against 1.e4 and one against 1.d4
const OP=Object.fromEntries(BOOK.map(b=>[b.id,b])),SETS=id=>[id,...OP[id].shared],COURSE=id=>SETS(id).flatMap(s=>OPENINGS.filter(l=>l.set===s)),AUTO={w:'italian',e:'caro',d:'qgd'};
const RAW=PATH.map(s=>[...s.items]);
const LESSON=Object.fromEntries([...OPENINGS,...MASTERS,...ENDINGS].map(l=>[l.id,l]));
const PIECE={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'},SIDE={w:'White',b:'Black'};
const today=t=>{const d=t?new Date(t):new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const GAPS=[1,3,7,16,35,80];
const wait=ms=>new Promise(r=>setTimeout(r,ms));

// ---------- saved progress: this browser first, then the account copy, merged item by item
const KEY='kyun-v1';
let st={done:{},cards:{},reviews:{},set:{},stats:{},pz:{}};
let DATA;const data=()=>DATA??=Promise.all(['puzzles','moments','champs'].map(n=>fetch('data/'+n+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([p,m,c])=>({p:p.items.map(([i,f,m,r,t])=>({i,f,m:m.split(' '),r,T:t.map(k=>p.themes[k])})),th:p.themes,m,c})).catch(e=>{DATA=null;throw e});
// 27,000 more puzzles, in one file per 200 rating points. Only the files around your level are fetched, once, and kept for offline. Without them the 5,051 above still work
const bandOf=r=>Math.max(800,Math.min(2800,Math.floor(r/200)*200)),got={},band=b=>got[b]??=(async()=>{const d=await data(),u=`data/more/${b}.json`;let c,r;try{c=await caches.open('puzzles-1');r=await c.match(u)}catch{}
 if(!r){r=await fetch(u);if(!r.ok)throw 0;try{await c.put(u,r.clone())}catch{}}
 d.p.push(...(await r.json()).map(([i,f,m,r,t])=>({i,f,m:m.split(' '),r,T:t.map(k=>d.th[k]),b})))})().catch(()=>{delete got[b]});
const more=(...at)=>placed()?Promise.all([...new Set((at.length?at:[level()]).flatMap(l=>[bandOf(l-60),bandOf(l+140)]))].map(band)):0,moreFor=l=>Promise.all([...new Set(l.map(p=>p?.b).filter(Boolean))].map(band));
const merge=(a,b)=>{for(const k of['done','cards','reviews','set','stats','pz'])for(const[j,v]of Object.entries(b?.[k]||{})){const i=j.replace(/^o:my:/,'o:qg:');if(!a[k][i]||(v.t||0)>(a[k][i].t||0))a[k][i]=v}return a};
let HAD=null;try{HAD=JSON.parse(localStorage.getItem(KEY)||'{}');merge(st,HAD)}catch{}
let doc=null,saving=null;
let wiped=false,PEND=null;PEND=(x=>x&&(x.k==='p'&&x.z||x.k==='e'||/^(h:day|n:w):/.test(x.id))?x:null)(HAD?.next);const HINT=['theme','snd','pl','level','climb','day','hello','pick','fn','start'],KEEP=()=>{if(wiped)return;try{localStorage.setItem(KEY,JSON.stringify({...(doc?{set:Object.fromEntries(HINT.filter(k=>st.set[k]).map(k=>[k,st.set[k]]))}:st),next:PEND}))}catch{}}; // with an account, only what the first screen needs stays here, so it opens at once
let again=false;
async function push(){if(saving){again=true;return}saving=true;try{const s=await doc.get();if(s.exists)merge(st,JSON.parse(JSON.stringify(s.data())));await doc.set(JSON.parse(JSON.stringify(st)));KEEP()}catch{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}}saving=false;if(again){again=false;push()}}
function save(){if(doc)push();else KEEP()}
let known1;const acct=new Promise(r=>known1=r);if(typeof claude==='undefined'||!claude.use)known1();else setTimeout(known1,6000);
(async()=>{try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 const d=db.doc('data/users/'+id+'/progress'),s=await d.get();if(s.metadata?.fromCache&&!s.exists)return;if(s.exists){const o=s.data().set||{};if((o.pl?.v>=10||o.checked?.v)&&!(getv('pl',0)>=10))for(const k of['pl','level','climb','sk','sl','fn','start','tl','themes','day'])delete st.set[k]}if(s.exists)merge(st,JSON.parse(JSON.stringify(s.data())));doc=d;save();setTheme(getv('theme','system'));if(view==='home'&&FI&&placed())rank();else if(view==='home'&&!busyF){FI=NXT=null;home()}else if(view!=='lesson')route()}catch{}known1()})();
const setv=(k,v)=>{st.set[k]={v,t:Date.now()};save()},getv=(k,d)=>st.set[k]?.v??d;
const card=(id,ok)=>{const c=st.cards[id]||{step:-1},step=ok?Math.min(c.step+1,GAPS.length-1):0;st.cards[id]={step,due:today()+(ok?GAPS[step]:1),t:Date.now(),...(ok?{}:{m:1})};save()}; // m: missed last time
const reviews=()=>Object.values(st.reviews);
const known=id=>getv('band',0)>1&&['v:colour','v:find','e:queen','e:rook'].includes(id); // skipped for stronger players
const isDone=id=>!!st.done[id]||known(id);
let passed=false,score=null; // how the last exercise went
const finish=id=>{passed=true;st.done[id]={t:Date.now()};save()};
const due=()=>Object.entries(st.cards).filter(([,c])=>c.due<=today()).sort((a,b)=>a[1].due-b[1].due).map(([i])=>i).filter(i=>LESSON[i]||/^w:/.test(i));
function title(id){const[k,x,n]=id.split(':');
 if(k==='z')return'Lessons to repeat';if(k==='p')return x==='due'?'Puzzles you missed':x==='mix'?`Mixed puzzles ${n}`:n==='0'?THEMES[x][0]:`${THEMES[x][0]} puzzles ${n}`;if(k==='c')return`Calculation ${x}`;if(k==='w')return`World Championship puzzles ${x}`;if(k==='g'){const c=CHAMPS[x-1];return`Guess ${last(c.side==='w'?c.w:c.b)}’s moves, ${c.y}`}
 if(k==='v')return{colour:'Light or dark?',find:'Find the square',follow:`Picture ${n} moves`,blind:'Blind game'}[x];const l=LESSON[id];return k==='o'?`${OP[l.set].name.startsWith('Shared')?'As White':OP[l.set].name}: ${l.name}`:k==='e'?`Ending: ${l.name}`:`Find the plan: ${last2(l.where)}`}
const last=n=>n.split(',')[0].replace('Kortschnoj','Korchnoi'),last2=w=>w.split(',')[0].replace(' against ',' v ').replace('two amateurs','amateurs');
const MIN={z:4,p:8,c:15,w:10,g:15,o:8,e:6,m:5,v:4,r:15,x:2},kind=id=>MIN[id[0]]+' min';

// ---------- voice
const spoken=s=>s,hears=()=>getv('snd',true);let VOX=false;const voice=()=>VOX&&hears(); // VOX: this screen is about listening, so moves are read aloud
cfg.on=hears;cfg.talks=()=>VOX;cfg.tell=()=>sound();const gap=ms=>wait(Math.max(ms,voice()?Math.min(left()*1000+40,2200):0)); // the next piece waits until the last move has been said
app.addEventListener('click',e=>{if(e.target.closest('#pv,#fw')){const m=G?.history().at(-1);if(m)say(m,true)}});
function say(t,now){if(!t)return;voice()?speak(t,now):knock(t.includes('x'),now?0:.15)} // the other side's move: a knock as the piece lands
const listen=()=>{VOX=true;ready();if(!hears())setv('snd',true);restart();sound()};
const I={on:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',off:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>',flip:'<path d="M8 4v15M8 4L4.5 7.5M8 4l3.5 3.5M16 20V5M16 20l-3.5-3.5M16 20l3.5-3.5"/>',eye0:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',eye1:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/>',eye2:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM4 20L20 4"/>'},ic=(b,n,l)=>{b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;b.setAttribute('aria-label',l);b.title=l};
// the icon shows what you can really hear: an iPhone can cut the sound by itself
const sound=()=>{const b=$('#snd'),h=hears()&&!blocked();ic(b,h?'on':'off',h?'Sound is on. Turn it off':hears()?'Sound was paused. Turn it on':'Sound is off. Turn it on');b.classList.toggle('mute',!h)};
let cut=false;addEventListener('pointerdown',()=>{cut=blocked()},{capture:true,passive:true});
const talk=on=>{setv('snd',on);if(on){restart();setTimeout(()=>knock(false),60)}else off();sound()};

// ---------- shared lesson screen
let view='',run=0,queue=[],B=null,G=null;
const LOOK=['Show discs','Hide pieces','Show pieces'];
function screen(name,sub,{type=true,tools=true,onTap,coords=true,sh=tools}={}){
 app.innerHTML=`<section class="lesson play"><div class="bdw"><div id="bd"></div>${tools?`<div class="tools"><button id="look">${LOOK[0]}</button><button id="flip" >Flip board</button>${type?'<form id="typed"><input id="mv" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type a move: Nf3" aria-label="Type a move, such as Nf3"></form>':''}</div>`:''}</div>
 <div class="head"><div class="ctx"><p class="soft small" id="lb">${esc(name)}</p><span id="tg"></span></div><h2 id="tk" aria-live="polite">${esc(sub)}</h2></div><div id="px"><div class="stack" id="pn"></div>${sh?'<div id="sh"></div>':''}<div id="ac"></div></div></section>`;VOX=BOTH=false;SH.g=null;SH.wait=false;SH.hint='';if(sh)new ResizeObserver(()=>requestAnimationFrame(sheet)).observe($('#sh'));document.body.classList.add('inplay');document.body.classList.remove('opts');document.body.classList.toggle('still',!tools);label(name);sound();ic($('#eye'),'eye0','Show discs instead of pieces');
 G=null;B=new Board($('#bd'),{onTap,coords});if(tools){$('#look').onclick=()=>look((B.look+1)%3);$('#flip').onclick=()=>B.flip()}
 if(type&&tools)$('#typed').onsubmit=e=>{e.preventDefault();const i=$('#mv');if(!B.game||!B.onMove)return;let m=null;const v=i.value.trim();
  for(const t of[v,v[0]?.toUpperCase()+v.slice(1)]){try{const g=new Chess(B.game.fen());m=g.move(t,{strict:false});break}catch{}}
  if(!m){i.setCustomValidity('That move isn’t legal here');i.reportValidity();i.oninput=()=>i.setCustomValidity('');return}i.value='';B.onMove(m)};
 top0()}
const num=m=>{const f=m.before.split(' ');return f[5]+(f[1]==='w'?'.\u00a0':'…\u00a0')+m.san.replaceAll('-','‑')}; // 12. Nf3 or 12… Nf6
const SH={g:null,wait:false,hint:''};
function sheet(){const el=$('#sh');if(!el||!SH.g)return;const h=SH.g.history({verbose:true}),f=SH.g.fen().split(' '),rows=new Map(),put=(n,c,v)=>rows.set(n,{...rows.get(n),[c]:v});
 for(const m of h)put(+m.before.split(' ')[5],m.color,m.san);const at=+f[5],turn=f[1],lastm=h.at(-1),first=h.length?+h[0].before.split(' ')[5]:at,ln=lastm?+lastm.before.split(' ')[5]:0;
 const K=getComputedStyle(el).flexGrow==='1'?Math.min(6,Math.floor((el.clientHeight-12)/32)):innerHeight<500?2:8;if(K<1){el.innerHTML='';return}const end=Math.max(SH.wait?at:ln||at,first),from=Math.max(first,end-K+1);let o='';
 for(let n=from;n<from+K;n++){const r=rows.get(n)||{};if(n>end)break;o+=`<li><b>${n}</b>`+['w','b'].map(c=>{const now=SH.wait&&n===at&&c===turn,cur=n===ln&&c===lastm?.color;return`<span class="${now?'now':cur?'last':''}">${esc((r[c]||(now?SH.hint:'')||(c==='w'&&n===first&&(r.b||(n===at&&turn==='b'))?'…':'')).replaceAll('-','‑'))}</span>`}).join('')+'</li>'}
 el.innerHTML=`<ol class="sheet" aria-label="Moves so far">${o}</ol>`}
addEventListener('resize',()=>requestAnimationFrame(sheet));
function look(n){B.setLook(n);const b=$('#look');if(b)b.textContent=LOOK[n];ic($('#eye'),'eye'+n,LOOK[n])}
const seen=()=>{const r=B.el.getBoundingClientRect(),v=box.getBoundingClientRect();if(r.height&&view!=='home'&&(r.top<v.top||r.bottom>v.bottom))box.scrollBy({top:r.top-v.top-60,behavior:'smooth'})};
function show(g,last){G=g;SH.g=g;SH.wait=false;SH.hint='';sheet();B.set(g.fen());B.arrow(null);B.marks(last?[[last.from],[last.to]]:[]);seen()}
const pn=h=>{const p=$('#pn'),c=$('#ac');p.innerHTML=h;c.replaceChildren(...[...p.children].filter(e=>e.matches('.row')))},task=t=>{$('#tk').textContent=t;oneLine()};
function label(t){$('#lb').textContent=t;oneLine()}
const bare=b=>{$('.play').classList.toggle('nob',b);document.body.classList.toggle('noboard',b)}; // screens that don't need the board
// whose move, on every board. As the title when the task is just "find the move", as a small tag when the title says something else
let BOTH=false;const turnTag=(c,t)=>`<span class="turn ${c}"><svg viewBox="0 0 45 45" aria-hidden="true"><use href="#p-${c}k"/></svg>${t}</span>`,tag=c=>{const e=$('#tg');if(e)e.innerHTML=c&&!$('#tk .turn')?turnTag(c,SIDE[c]):''};
function ask(g,fn,hint=''){if(!BOTH&&!B.frozen)tag(g.turn());B.game=g;B.onMove=m=>{hush();if(!VOX)knock(!!m.captured);fn(m)};SH.g=g;SH.wait=true;SH.hint=hint;sheet()}
const stop=()=>{if(SH.wait){SH.wait=false;sheet()}if(B){B.game=null;B.onMove=null;B.pick(null)}};
const numbered=(ms,start=0)=>ms.map((m,i)=>{const p=i+start;return(p%2?i?'':(p+1>>1)+'… ':(p/2+1)+'. ')+m.replaceAll('-','‑')}).join(' ');
function sanLine(fen,pv,n=6){const g=new Chess(fen),out=[];for(const u of pv.slice(0,n)){try{const m=g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});out.push(m.color==='w'||!out.length?num(m):m.san)}catch{break}}return out.join(' ')}
let queueBack='home',lastOp='';
function ending(id,text,extra='',nob=false){if(FEED)return feedEnd(text,extra);if(lesson&&id!=='day'){lesson=false;setv('les',today());setv('ln',getv('ln',0)+1)}const left=queue.filter(x=>x!==id);queue=left;const bk=trail?'home':queueBack,way=bk.match(/^m-.*-([a-z]+)$/),again2=/to move on/.test(text),sc=nob&&$('#tk').textContent.match(/^(\d+) of (\d+)/);queueBack='home';bare(nob);$('.play').classList.toggle('res',nob);pn(`${sc&&sc[2]<=20?`<div class="dots" aria-hidden="true">${[...Array(+sc[2]).keys()].map(i=>`<i class="${i<sc[1]?'on':''}"></i>`).join('')}</div>`:''}<div class="stack tight">${text}${way&&!again2?`<p class="soft">Next: ${WAYS.find(w=>w[0]===way[1])[1].toLowerCase()}.</p>`:''}</div>${extra}<div class="row">${again2?'<button id="nx">Later</button><button class="main" id="ag">Try again</button>':`${id==='day'?'':`<button id="ag">${/^p:(?!due)|^i-/.test(id)?'More':'Repeat'}</button>`}<button class="main" id="nx">${left.length||/^m-.*-[a-z]+$/.test(bk)?'Next':'Done'}</button>`}</div>`);$('#nx').onclick=()=>left.length?open(left[0]):go(again2&&!trail&&bk[0]==='m'?bk.replace(/-[a-z]+$/,''):bk);if($('#ag'))$('#ag').onclick=()=>id==='day'?go('day'):id==='repeat'?go('l-z-due'):/^[dmikhs]-/.test(id)?go(id):open(id)}

// ---------- openings: learn with an arrow, then recall alone
function opening(id,learn,W){const me=++run,l=LESSON[id],ms=l.moves.split(' '),mine=l.side==='w'?0:1;learn??=!st.cards[id];let miss=0,ply=0,slip=0;const g=new Chess();
 screen(W?`${W.name}: ${l.name}`:title(id),learn?'Learn the moves.':'Now from memory.');$('.play').classList.add('plan');if(!W&&lastOp)queueBack='op-'+lastOp;if(l.side==='b')B.flip('b');show(g);
 pn(`<p class="msg" id="ms" aria-live="polite"></p><p class="soft" id="pi">${esc(l.idea)}</p><div class="row">${learn?'<button id="kn">Skip to the test</button>':''}</div>`);
 if($('#kn'))$('#kn').onclick=()=>opening(id,false,W);
 const want=()=>{const h=new Chess(g.fen());return h.move(ms[ply])};
 const step=async()=>{if(me!==run)return;
  if(ply>=ms.length||(ply===ms.length-1&&ply%2!==mine)){stop();if(learn){task('Good. Now from memory.');await wait(1100);if(me===run)opening(id,false,W);return}
   card(id,slip===0);finish(id);if(W){task(slip?'Done. You know it again.':'All correct.');pn(`<p>${esc(l.idea)}</p><div class="row"><button class="main" id="nx">Next</button></div>`);$('#nx').onclick=()=>{clearTimeout(ticking);W.then()};if(!slip)flow(2600);return}const gap=st.cards[id].due-today();task(slip?`${slip} ${slip>1?'moves':'move'} to go over again.`:'All correct.');ending(id,`<p>${esc(l.idea)}</p><p class="soft small">Next repeat: ${gap===1?'tomorrow':'in '+gap+' days'}.</p>`,`<p class="moves wide">${numbered(ms)}</p>`);return}
  if(ply%2!==mine){stop();await gap(380);if(me!==run)return;const m=g.move(ms[ply++]);show(g,m);say(spoken(m.san));step();return}
  const w=want();task(learn?`Play ${num(w)}`:`From memory: move ${(ply>>1)+1}`);if(learn)B.arrow(w.from+w.to);if(learn&&l.why){$('#ms').textContent=spell(w.san)+'.';$('#ms').className='msg';$('#pi').textContent=l.why[ply>>1]}
  ask(g,m=>{if(m.san!==w.san){if(!learn&&!miss)slip++;miss++;B.set(g.fen());$('#ms').className='msg bad';$('#ms').textContent=miss>1?`It’s ${num(w)}. Follow the arrow.`:learn?`Look again: ${spell(w.san)}.`:'Not that one. Try again.';if(learn||miss>1)B.arrow(w.from+w.to);return}
   miss=0;$('#ms').className='msg';if(!learn){$('#ms').textContent=spell(w.san)+'.';if(l.why)$('#pi').textContent=l.why[ply>>1]}g.move(w.san);ply++;show(g,m);step()},learn?w.san:'')};step()}

// ---------- master games: decide first, then see
function master(id){const me=++run,l=LESSON[id],ms=l.moves.split(' '),g=new Chess();for(const m of ms.slice(0,l.ply))g.move(m);const fen=g.fen(),right=new Chess(fen).move(ms[l.ply]),h=g.history({verbose:true}).at(-1);
 screen(l.where.replace(' against ',' v '),`What would ${SIDE[l.side]} play?`);$('.play').classList.add('plan');if(l.side==='b')B.flip('b');show(g,h);
 pn(`<p>${esc(l.ask)}</p><p class="msg" id="ms" aria-live="polite"></p>`);
 solve({g,last:h,ok:[right.san],done:r=>{const hit=!r.miss;card(id,hit);finish(id);let ply=l.ply+1;const at=n=>{ply=Math.max(0,Math.min(ms.length,n));const x=new Chess();let last;for(const s of ms.slice(0,ply))last=x.move(s);show(x,last);$('#ct').textContent=ply?numbered([ms[ply-1]],ply-1):'Start'};
  task(verdict(r));ending(id,`<p>${r.note?`The game went ${r.note}. `:''}${esc(l.why)}</p>`,'<div class="row"><button id="pv" class="step" aria-label="Previous move">‹</button><button id="fw" class="step" aria-label="Next move">›</button><span class="moves" id="ct"></span></div>');at(ply);$('#pv').onclick=()=>at(ply-1);$('#fw').onclick=()=>at(ply+1);if(r.alt)show(plusMove(g,r.m.san),r.m)}})}

// ---------- endings and blind game: play it out against the engine
const over=g=>g.isCheckmate()?'mate':g.isStalemate()?'stalemate':g.isDraw()?'draw':'';
function endgame(id){const me=++run,l=LESSON[id];let g=new Chess(l.fen),n=0,busy=false;const side=g.turn();
 screen(l.name,l.goal==='mate'?'Checkmate the black king.':l.goal==='hold'?'Hold the draw for 15 moves.':l.goal==='read'?'Two knights can’t force checkmate.':'Turn your pawn into a queen.',{type:l.goal!=='read'});if(l.goal==='read')$('.play').classList.add('plan');if(side==='b')B.flip('b');show(g);
 const list=`<ul class="steps">${l.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`,steps=l.goal==='read'?list:`<details class="how" open><summary>How it works</summary>${list}</details>`;
 if(l.goal==='read'){pn(`<p>${esc(l.steps[0])}</p><details class="how"><summary>Why not?</summary><p>${esc(l.steps[1])} ${esc(l.steps[2])}</p></details>`+'<div class="row"><button class="main" id="ok">Got it</button></div>');$('#ok').onclick=()=>{finish(id);go('home')};return}
 pn(`<p class="msg" id="ms" aria-live="polite"></p><div class="row">${l.nohint?'':'<button id="hint">Show a move</button>'}<button id="rs">Restart</button></div>${steps}`);if(innerWidth<900&&box.scrollHeight>box.clientHeight+2)$('.how').open=false;
 warm().then(k=>{if(!k&&me===run)$('#ms').textContent='The engine didn’t load. Check your connection and reload.'});
 const msg=(t,c='')=>{$('#ms').textContent=t;$('#ms').className='msg '+c};
 $('#rs').onclick=()=>endgame(id);if($('#hint'))$('#hint').onclick=async()=>{if(busy)return;const r=await think(g.fen(),{ms:900});if(me===run&&!busy&&r.best){B.arrow(r.best);seen()}};
 const win=t=>{stop();finish(id);task(t+'.');ending(id,`<p>${l.goal==='mate'?`Perfect play needs ${l.par} moves.`:'Well done.'}</p>`)};
 const lose=t=>{stop();msg(t+' Press Restart.','bad')};
 const turn=()=>ask(g,async m=>{busy=true;stop();g.move(m.san);n++;show(g,m);let o=over(g);if(o==='mate')return win(`Checkmate in ${n} moves`);if(o)return l.goal==='hold'?win('You held the draw'):lose(o==='stalemate'?'Stalemate.':'That’s a draw.');
  msg(`Move ${n}`);let r;try{r=await think(g.fen(),{ms:350})}catch{msg('The engine didn’t load. Check your connection and reload.','bad');return}await gap(150);if(me!==run)return;const k=g.move({from:r.best.slice(0,2),to:r.best.slice(2,4),promotion:r.best[4]});show(g,k);say(spoken(k.san));o=over(g);
  if(o==='mate')return lose('Checkmate. You lost.');if(o)return l.goal==='hold'?win('You held the draw'):lose('That’s a draw.');
  if(l.goal==='promote'&&/[QR]/.test(g.fen().split(' ')[0])&&g.board().flat().some(p=>p&&p.type==='q'&&p.color===side))return win(`Queened in ${n} moves`);
  if(l.goal==='promote'&&!g.board().flat().some(p=>p&&p.type==='p')){const e=await think(g.fen(),{ms:300});if(me!==run)return;return e.cp>500?win('The pawn won the rook. That wins'):lose('The pawn is gone.')}
  if(l.goal==='hold'){if(g.board().flat().some(p=>p&&p.type==='q'))return lose('White made a queen.');if(n>=15)return win('You held the draw')}
  msg(`${SIDE[side==='w'?'b':'w']} played ${num(k)}.`);busy=false;turn()});turn()}
function blind(id){const me=++run;const g=new Chess();let elo=1400,side='w';
 screen('Blind game','Play a full game in your head.');listen();show(g);bare(true);
 pn(`<p>The pieces are hidden. You hear and read each move. If you lose track, peek for two seconds.</p><div class="stack tight"><span class="small soft">Opponent</span><div class="seg" id="elo">${[[1400,'Easy'],[1700,'Medium'],[2000,'Hard']].map(([e,t],i)=>`<button data-e="${e}" aria-pressed="${!i}">${t}</button>`).join('')}</div></div><div class="row"><button id="b">Play Black</button><button class="main" id="w">Play White</button></div>`);
 const start=s=>{bare(false);document.body.classList.add('opts');task('Your move.');side=s;if(s==='b')B.flip('b');look(2);let looks=0,mine='';
  pn('<p class="msg" id="lst" aria-live="polite"></p><p class="msg bad" id="ms"></p><div class="row"><button id="pk">Peek</button><button id="re">Resign</button></div>');
  $('#pk').onclick=async()=>{looks++;look(0);await wait(2000);if(me===run&&$('#pk'))look(2)};
  const end=t=>{stop();look(0);finish(id);task(t+'.');ending(id,`<p>${Math.ceil(g.history().length/2)} moves, ${looks} ${looks===1?'peek':'peeks'}.</p>`,`<p class="moves">${numbered(g.history())}</p>`)};
  $('#re').onclick=()=>end('You resigned');const o=()=>({mate:g.turn()===side?'Checkmate. You lost':'Checkmate. You won',stalemate:'Stalemate',draw:'Draw'})[over(g)];
  const reply=async()=>{stop();if(o())return end(o());let r;try{r=await think(g.fen(),{ms:300,elo})}catch{$('#ms').textContent='The engine didn’t load. Check your connection and reload.';return}await gap(150);if(me!==run)return;const k=g.move({from:r.best.slice(0,2),to:r.best.slice(2,4),promotion:r.best[4]});show(g,k);B.marks([]);$('#lst').textContent=`${SIDE[k.color]} played ${num(k)}.`;say(spoken(k.san));if(o())return end(o());turn()};
  const turn=()=>ask(g,m=>{mine=m.san;say(spoken(m.san));g.move(m.san);show(g,m);B.marks([]);reply()});s==='w'?turn():reply()};
 $('#elo').onclick=e=>{const v=e.target.dataset.e;if(!v)return;elo=+v;for(const x of $('#elo').children)x.setAttribute('aria-pressed',x===e.target)};$('#w').onclick=()=>start('w');$('#b').onclick=()=>start('b')}

// ---------- vision drills
const pickOne=a=>a[Math.random()*a.length|0],sq=()=>pickOne([...'abcdefgh'])+(1+(Math.random()*8|0)),dark=s=>('abcdefgh'.indexOf(s[0])+1+ +s[1])%2===0;
function drill(id,mode){const me=++run,N=20;let n=0,ok=0,t0=0,cur='',lock=false;
 const answer=(right,s)=>{if(lock||!t0||me!==run)return;ok+=right;lock=true;n++;$('#ms').textContent=right?'Correct':mode==='colour'?`${s} is ${dark(s)?'dark':'light'}`:`Not ${s}`;$('#ms').className='msg '+(right?'good':'bad');B.marks([[s,right?'ok':'no']]);setTimeout(()=>{if(me===run){lock=false;next()}},right?260:1000)};
 screen('Know the squares',mode==='colour'?'Light or dark?':'Tap the square.',{tools:false,coords:false,onTap:mode==='find'?s=>{if(cur)answer(s===cur,cur)}:()=>{}});B.set('8/8/8/8/8/8/8/8 w');
 bare(mode==='colour');
 pn(`<p id="it">${mode==='colour'?'20 quick questions, no board. The trick: count a as 1, b as 2, and so on. Add the number. Even means dark.':'20 quick questions. The board flips halfway.'}</p><p class="say" id="sy" aria-live="polite">&nbsp;</p><p class="msg" id="ms"></p><div class="row" id="ct"><button class="main" id="go">Start</button></div>`);
 const next=()=>{B.marks([]);$('#ms').textContent='';if(n>=N){const s=(Date.now()-t0)/1000/N,pass=ok>=18&&s<3.5;t0=0;if(pass)finish(id);task(`${ok} of ${N} right, ${s.toFixed(1)} seconds each.`);ending(id,`<p>${pass?'Passed.':'To pass: 18 right, under 3.5 seconds each.'}</p>`,'',true);return}
  if(mode==='find'&&n===N/2)B.flip('b');let s;do s=sq();while(s===cur);cur=s;$('#sy').textContent=s;say(s,true)};
 $('#go').onclick=()=>{$('#it').remove();$('#ct').innerHTML=mode==='colour'?'<button id="li">Light</button><button id="da">Dark</button>':'';if(mode==='colour'){$('#li').onclick=()=>answer(!dark(cur),cur);$('#da').onclick=()=>answer(dark(cur),cur)}t0=Date.now();next()}}
function follow(id){const me=++run,N=+id.split(':')[2],src=pickOne([...OPENINGS,...MASTERS].filter(l=>l.moves.split(' ').length>=N)),ms=src.moves.split(' ').slice(0,N),g=new Chess();let i=0,ok=0,q=0;
 let tap=null;screen(`Picture ${N} moves`,'Play each move in your head.',{tools:false,onTap:s=>tap&&tap(s)});listen();B.set('8/8/8/8/8/8/8/8 w');
 pn('<p id="it">Start from the opening position. One move at a time, then 3 questions.</p><p class="say" id="sy" aria-live="polite">&nbsp;</p><p class="msg" id="ms" aria-live="polite"></p><div class="row" id="ct"><button class="main" id="nm">First move</button></div>');
 $('#nm').onclick=()=>{$('#it')?.remove();if(i<N){const m=g.move(ms[i]);$('#sy').textContent=numbered([m.san],i);say(spoken(m.san));i++;$('#nm').textContent=i<N?'Next move':'Ask me'}else quiz()};
 const all=()=>g.board().flat().filter(Boolean),moved=[...new Set((()=>{const x=new Chess();return ms.map(m=>x.move(m).to)})())];
 const quiz=()=>{if(q===3){const pass=ok===3;score=[ok>1?1:0,1];B.set(g.fen());if(pass)finish(id);setv('follow',Math.max(4,Math.min(24,pass?Math.max(getv('follow',4),N+2):N-(ok<2?2:0))));task(`${ok} of 3 right.`);ending(id,`<p>${pass?'Passed. Next time, two more moves.':'This is the real position. Compare it with yours.'}</p>`,`<p class="moves wide">${numbered(ms)}</p>`);return}q++;task(`Question ${q} of 3`);
  const done=(r,t)=>{ok+=r;tap=null;$('#ms').textContent=r?'Correct':t;$('#ms').className='msg '+(r?'good':'bad');$('#ct').innerHTML='<button class="main" id="nq">Next</button>';$('#nq').onclick=()=>{B.marks([]);$('#ms').textContent='';quiz()}};
  if(q===2){const k=pickOne(all().filter(p=>'kq'.includes(p.type)));$('#sy').textContent=`Tap ${SIDE[k.color]}’s ${PIECE[k.type]}`;$('#ct').innerHTML='';tap=s=>{B.marks([[k.square,s===k.square?'ok':'no']]);done(s===k.square,`It’s on ${k.square}`)};return}
  const s=q===1?pickOne(moved):pickOne([...moved,'d4','e4','d5','e5','f3','c6','f6','c3']),p=g.get(s),nm=x=>x?`${SIDE[x.color]} ${PIECE[x.type]}`:'Empty',right=nm(p),pool=['Empty','White pawn','Black pawn','White knight','Black knight','White bishop','Black bishop'].filter(x=>x!==right).sort(()=>Math.random()-.5).slice(0,3);
  $('#sy').textContent=`What stands on ${s}?`;$('#ct').innerHTML=[right,...pool].sort().map(x=>`<button data-a="${x}">${x}</button>`).join('');$('#ct').onclick=e=>{const a=e.target.dataset.a;if(a){$('#ct').onclick=null;done(a===right,`${s}: ${right.toLowerCase()}`)}}}}

// ---------- a right answer moves on by itself; touching the board controls stops that
let ticking=0;
function flow(ms=2200){const b=$('#nx'),me=run;if(!b)return;clearTimeout(ticking);b.classList.add('fill');b.style.setProperty('--t',ms+'ms');const off=()=>{clearTimeout(ticking);b.classList.remove('fill')};for(const i of['#pv','#fw'])$(i)?.addEventListener('click',off);ticking=setTimeout(()=>{if(me===run&&b.isConnected&&b.classList.contains('fill'))b.click()},ms)}

// ---------- shared pieces for puzzles
const uci=m=>m.from+m.to+(m.promotion||'');
const play=(g,u)=>g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const sameMove=(m,u)=>m.from+m.to===u.slice(0,4)&&(!u[4]||u[4]==='q'||m.promotion===u[4]);
const PLAYER='<div class="row"><button id="pv" class="step" aria-label="Previous move">‹</button><button id="fw" class="step" aria-label="Next move">›</button><span class="moves" id="ct"></span></div>';
function walk(fen,line,at){let i=at??line.length;const go=n=>{i=Math.max(0,Math.min(line.length,n));const g=new Chess(fen);let m;for(const u of line.slice(0,i))m=play(g,u);show(g,m);$('#ct').textContent=m?m.san:'Start'};go(i);$('#pv').onclick=()=>go(i-1);$('#fw').onclick=()=>go(i+1)}
const loading=async(name,sub,plain)=>{const me=++run;screen(name,sub,plain?{type:false,tools:false}:{});if(plain)$('.play').classList.add('puz');show(new Chess());bare(true);pn('<p class="soft">Setting up the board.</p>');try{const d=await data();return me===run?[me,d]:null}catch{if(me===run)pn('<p class="bad">This didn’t load. Check your connection and reload.</p>');return null}};
const log=(id,row)=>{const s=st.stats[id]||{runs:[]};st.stats[id]={runs:[...s.runs,[today(),...row]].slice(-12),t:Date.now()};save()};

// ---------- the right puzzle for you: hard enough to teach, easy enough to solve most of the time
const STRICT=200,shown=(r=level())=>r-STRICT; // inside, ratings are on the Lichess puzzle scale. On screen they are 200 lower: our scale is strict on purpose
const level=()=>getv('level',0)||1500,placed=()=>getv('pl',0)>=10,learn=(r,s,k=24)=>setv('level',Math.round(Math.max(600,Math.min(3200,level()+k*(s-1/(1+10**((r-level())/400)))))));
const SK={tac:{n:'Winning pieces',s:'One good idea, and something falls',g:'tac',t:['fork','pin','skewer','discoveredAttack','discoveredCheck','capturingDefender','deflection','attraction']},mate:{n:'Checkmates',s:'Finish the game when you can',g:'mate',t:['mateIn2','mateIn3','backRankMate','smotheredMate','patternMate']},attack:{n:'Attacking',s:'Go for the king',g:'attack',t:['kingsideAttack','exposedKing','sacrifice']},def:{n:'Defending',s:'Find the move that saves you',g:'def',t:['defensiveMove']},end:{n:'Endings',s:'Turn a small edge into a win',g:'end',t:['pawnEndgame','rookEndgame','bishopEndgame','knightEndgame','queenEndgame']},calc:{n:'Seeing ahead',s:'Three moves or more',g:'think',t:[]}},SKS=Object.keys(SK);
const inSk=(z,k)=>k==='calc'?z.m.length>=6:z.T.some(t=>SK[k].t.includes(t)),// for each skill, your last ten answers: 1 is right without a slip, 0 is not. That is all we show, because nobody has to decode "2 of your last 10"
 lg=k=>getv('sl',{})[k]||'',hits=k=>lg(k).split('1').length-1,rateOf=k=>(hits(k)+1)/(lg(k).length+2),
 skl=k=>{const n=lg(k).length;return level()+(n?Math.max(-150,Math.min(150,Math.round((rateOf(k)-.47)*400*n/(n+4)))):0)}, // how hard its puzzles should be: your rating, a little up or down
 ranked=()=>SKS.filter(k=>lg(k)).sort((a,b)=>rateOf(b)-rateOf(a)), // strongest first. Few answers count for less, so 0 of 1 is not worse than 1 of 10
 weakest=()=>{const l=ranked();return l.length>1&&rateOf(l.at(-1))<rateOf(l[0])?l.at(-1):null}, // always the last bar on Path, so the picture and the button agree
 lowSk=()=>weakest()||SKS[Math.random()*6|0],
 tally10=k=>`${hits(k)} of your last ${lg(k).length}`;
const rate=(z,s)=>{const L={...getv('sl',{})};for(const k of SKS)if(inSk(z,k))L[k]=((L[k]||'')+(s?1:0)).slice(-10);setv('sl',L)};
// people who played before this was kept: rebuild it from the puzzles they did
const relog=d=>{if(getv('sl',0)||!Object.keys(st.pz).length)return;const L={},by=new Map(d.p.map(z=>[z.i,z]));for(const[i,p]of Object.entries(st.pz).sort((a,b)=>a[1].t-b[1].t)){const z=by.get(i);if(z)for(const k of SKS)if(inSk(z,k))L[k]=((L[k]||'')+(p.due&&p.due-today(p.t)<2?0:1)).slice(-10)}setv('sl',L)};
const mark=(z,q)=>{rate(z,q===2?0:q===1?.85:1);const n={...getv('themes',{})};for(const t of z.T){const[a,b]=n[t]||[0,0];n[t]=[Math.round((a*.95+(q===2?0:q===1?.7:1))*100)/100,Math.round((b*.95+1)*100)/100]}setv('themes',n);{const L={...getv('tl',{})},s=q===2?0:q===1?.85:1;for(const t of z.T)if(THEMES[t]){const o=L[t]||{r:level(),s:level(),n:0};L[t]={r:Math.round(Math.max(600,Math.min(3200,o.r+(o.n<10?40:24)*(s-1/(1+10**((z.r-o.r)/400)))))),s:o.s,n:o.n+1}}setv('tl',L)}st.pz[z.i]={t:Date.now(),due:q===2?today()+1:q===1?today()+7:0,...(z.b?{b:z.b}:{})};save()}; // missed: tomorrow. slow: in a week. seen at once: never again
const tl=t=>Math.max(level()-150,Math.min(level()+150,getv('tl',{})[t]?.r??level())); // a topic never drifts far from your rating
const owed=()=>Object.values(st.pz).filter(p=>p.due&&p.due<=today()).length;
function pick(all,{th='mix',n=8,at,min=1,max=5,back=3}){const fit=z=>{const k=z.m.length/2;return k>=min&&k<=max&&(th==='mix'||th==='due'?z.T.length:z.T.includes(th))},old=all.filter(z=>st.pz[z.i]?.due&&st.pz[z.i].due<=today()&&fit(z)).slice(0,back),
 far=new Map(all.map(z=>[z,Math.abs(z.r-at)+Math.random()*60])),fresh=all.filter(z=>!st.pz[z.i]&&fit(z)).sort((a,b)=>far.get(a)-far.get(b)),rest=all.filter(z=>st.pz[z.i]&&!old.includes(z)&&fit(z)).sort((a,b)=>st.pz[a.i].t-st.pz[b.i].t);
 return(th==='due'?old:[...old,...fresh,...rest].slice(0,n)).map(z=>({...z,t:z.T.includes(th)?th:z.T[0]})).sort((a,b)=>a.r-b.r)}
// ---------- patterns: answer in ten seconds if you can, then calculate
const INSTINCT=10;
const calm=z=>{const g=new Chess(z.f);play(g,z.m[0]);const m=play(g,z.m[1]);return!m.captured&&!/[+#]/.test(m.san)};
async function patterns(id,W){const th=id.split(':')[1],T=THEMES[th],name=W?W.name:title(id),r=await loading(name,'',true);if(!r)return;let[me,d]=r;const at=PATH.findIndex(s=>s.items.includes(id)),L0=level(),blend=!W&&getv('band',0)>1&&th!=='mix'&&th!=='due'&&!/:0$/.test(id),near1=level()-20+Math.max(0,at)*1.5,solo=/^p:\w+:0$/.test(id),own=W?W.items:solo?pick(d.p,{th,n:8,at:tl(th)+10,max:6,back:4}):pick(d.p,{th,n:blend?4:8,at:level()-20+Math.max(0,at)*1.5,max:th==='mix'?4:5,back:th==='due'?8:3}),set=blend?[...own,...pick(d.p.filter(z=>!z.T.includes(th)),{n:4,at:near1,max:5,back:0})].sort(()=>Math.random()-.5):own,shown={};if(!set.length)return go('lessons');const res=[],times=[];let k=0;
 // new topic: the idea in one line, one worked example, then your turn
 const ex=solo&&!getv('tl',{})[th]?.n&&d.p.filter(z=>z.T.includes(th)&&z.m.length>2&&z.m.length<7&&!own.includes(z)&&z.r>tl(th)-450).sort((a,b)=>a.r-b.r).slice(0,80).filter(z=>th!=='quietMove'||calm(z))[3];
 if(ex||(solo&&THEMES[th]&&!getv('met',{})[th])){const z=ex||own[0],g=new Chess(z.f);bare(false);if(B.side!==(g.turn()==='w'?'b':'w'))B.flip();play(g,z.m[0]);task('How it works');pn(`<p>${esc(THEMES[th][1])}</p>${PLAYER.replace('</div>','<button class="main" id="go">Start</button></div>')}`);walk(z.f,z.m,1);B.arrow(z.m[1]);
  $('#go').onclick=()=>{setv('met',{...getv('met',{}),[th]:1});next()}}else setTimeout(()=>me===run&&next(),0);
 let rested=false;const next=async()=>{if(k>=set.length)return W?W.then():end();
  if(!W&&!rested&&res.length>2&&res.slice(-3).every(x=>x===2)){rested=true;bare(true);task('Time for a break?');pn('<p>Three misses in a row usually means you’re tired.</p><div class="row"><button id="kg">Keep going</button><button class="main" id="sp">Stop for now</button></div>');$('#kg').onclick=next;$('#sp').onclick=end;return}
  const z=set[k],g=new Chess(z.f),line=z.m;let ply=1,miss=0,t0=0,t1=0;bare(false);if(B.side!==(g.turn()==='w'?'b':'w'))B.flip();show(g);
  label(`${blend?'Puzzle':name+(W?', puzzle':':')} ${k+1} of ${set.length}`);goal(B.side);pn('<p class="msg" id="ms" aria-live="polite">Find the best move.</p>');
  const step=k;await gap(420);if(me!==run)return;const f=play(g,line[0]);show(g,f);say(spoken(f.san));t0=Date.now();
  setTimeout(()=>{if(me===run&&k===step&&!t1&&$('#ms')&&!miss)$('#ms').textContent='Take your time. Checks first, then captures.'},INSTINCT*1000);
  const turn=()=>ask(g,async m=>{t1||=Date.now()-t0;const t=new Chess(g.fen());t.move(m.san);if(!sameMove(m,line[ply])&&!t.isCheckmate()){miss++;show(t,m);stop();await wait(420);if(me!==run)return;show(g);$('#ms').className='msg bad';$('#ms').className='msg';if(miss>1){B.arrow(line[ply]);$('#ms').textContent='Follow the arrow.'}else $('#ms').textContent='Try another move.';return turn()}
   g.move(m.san);show(g,m);ply++;if(ply>=line.length||t.isCheckmate())return done();stop();await gap(450);if(me!==run)return;const o=play(g,line[ply++]);show(g,o);say(spoken(o.san));$('#ms').className='msg';$('#ms').textContent='Keep going.';turn()});turn();
  const done=()=>{stop();const seen=!miss&&t1<=INSTINCT*1000;task(miss>1?MISSED:miss?LINE.second:seen?'Correct, and quick.':'Correct.');const q=miss?2:seen?0:1,cue=miss||!shown[z.t];shown[z.t]=1;res.push(q);mark(z,q);learn(z.r,miss?0:seen?1:.85);times.push(t1/1000);const u=THEMES[z.t];k++;
   pn(`${u&&cue?`<p><strong>${esc(u[0])}.</strong> ${esc(u[1])}</p>`:''}${PLAYER}<div class="row"><button class="main" id="nx">${k<set.length?'Next':W?'Next':'See result'}</button></div>`);walk(z.f,line);$('#nx').onclick=()=>{clearTimeout(ticking);next()};if(!miss)flow(cue?2200:900)}};
 const end=()=>{const c=n=>res.filter(x=>x===n).length,avg=times.reduce((a,b)=>a+b,0)/times.length,ok=c(2)<=set.length*.25;score=[c(0)+c(1),set.length];log(id,[c(0),c(1),c(2),Math.round(avg*10)/10]);if(th!=='due')finish(id);const up=level()-L0;task(`${c(0)+c(1)} of ${res.length} correct.`);ending(id,`<p>${c(0)} right away, ${c(1)} after thinking, ${c(2)} to look at again.</p><p>Your puzzle rating: <strong>${shown()}</strong>${up>0?` (+${up})`:''}.</p><p class="soft small">${c(2)?'The ones you missed come back tomorrow.':''}</p>`,'',true)}}

// ---------- calculation: candidates, then the whole line, with the board frozen
async function calc(id){const r=await loading(title(id),'See the whole line before you move.');if(!r)return;let[me,d]=r;const set=pick(d.p,{n:3,at:level()+40+Math.max(0,PATH.findIndex(s=>s.items.includes(id)))*1.2,min:level()<1500?2:3,max:8,back:1});let k=0,cand=0,saw=0,of=0;
 if(Object.keys(st.stats).some(k=>k.startsWith('c:')))setTimeout(()=>me===run&&next(),0);else{pn(`<ul class="steps"><li><strong>Step 1.</strong> Pick two moves worth thinking about.</li><li><strong>Step 2.</strong> Enter the whole line, both sides. The pieces stay still, so you have to picture it.</li><li><strong>Step 3.</strong> See how far you got it right.</li></ul><p class="soft small">${set.length} puzzles, up to 5 minutes each.</p><div class="row"><button class="main" id="go">Start</button></div>`);$('#go').onclick=()=>next();}
 const next=()=>{if(k>=set.length)return end();const z=set[k],g0=new Chess(z.f),first=play(g0,z.m[0]),fen=g0.fen(),sol=z.m.slice(1),mine=g0.turn();if(B.side!==mine)B.flip();B.frozen=false;show(g0,first);say(spoken(first.san));const picks=[];bare(false);
  label(`${title(id)}: ${k+1} of ${set.length}`);task('Pick two moves.');
  pn(`<p>Don’t decide yet. Just choose what looks interesting.</p><p class="moves" id="ml"></p><p class="msg" id="ms" aria-live="polite"></p><div class="row"><button id="un">Clear</button></div>`);
  const pick=()=>ask(g0,m=>{B.set(fen);const u=uci(m);if(picks.some(p=>p.u===u))return;picks.push({u,san:m.san});B.arrow(picks.map(p=>p.u));$('#ml').textContent=picks.map(p=>p.san).join(' and ');if(picks.length===2){stop();setTimeout(()=>me===run&&line(),700)}});pick();
  $('#un').onclick=()=>{picks.length=0;B.arrow(null);$('#ml').textContent='';pick()};
  const line=()=>{task('Now enter the whole line.');B.arrow(null);B.frozen=true;const L=[],sans=[];let g=new Chess(fen);
   pn(`<p id="it">Your move, the best reply, your next move. The pieces stay still.</p><p class="msg" id="ms" aria-live="polite"></p><div class="row"><button id="un">Undo</button><button class="main" id="dn">Check</button></div>`);
   const off=mine==='w'?0:1,draw=()=>{},take=()=>{ask(g,m=>{$('#it')?.remove();B.pick(null);L.push(uci(m));sans.push(m.san);say(spoken(m.san));g.move(m.san);draw();$('#ms').textContent=g.isCheckmate()?'That’s checkmate.':g.turn()===mine?'Your next move, or press Check.':'Now the best reply.';if(g.isCheckmate()){stop();setTimeout(()=>me===run&&$('#dn')?.click(),600)}else take()})};take();
   $('#un').onclick=()=>{L.pop();sans.pop();g=new Chess(fen);L.forEach(u=>play(g,u));draw();take()};
   $('#dn').onclick=()=>{if(!L.length){$('#ms').textContent='Enter your first move.';return}stop();B.frozen=false;let n=0;const t=new Chess(fen);while(n<sol.length&&n<L.length&&L[n].slice(0,4)===sol[n].slice(0,4)){play(t,L[n]);n++}
    const mate=n===L.length&&t.isCheckmate(),need=Math.ceil(sol.length/2),got=mate?need:Math.ceil(n/2),hit=picks.some(p=>p.u.slice(0,4)===sol[0].slice(0,4));cand+=hit;saw+=got;of+=need;mark(z,got>=need*.6?0:2);learn(z.r,got/need,16);
    const full=numbered((()=>{const x=new Chess(fen);return sol.map(u=>play(x,u).san)})(),off).replace(/^/,'');let why;
    if(got===need)why='You saw everything.';else if(!n)why=hit?'The right move was one of your two, but you chose the other. Think both through.':'The right move wasn’t one of your two. Look at every check and capture first.';else if(n%2&&L.length>n)why=`Your moves were right, but there was a better reply: ${sanLine(t.fen(),[sol[n]])}.`;else if(L.length===n)why='Right so far. There was one more move to see.';else why='A good start. The next move was different.';
    k++;task(`You saw ${got} of ${need} ${need>1?'moves':'move'}.`);pn(`<p>${why}</p><p class="moves">${esc(full)}</p>${PLAYER}<div class="row"><button class="main" id="nx">${k<set.length?'Next':'See result'}</button></div>`);walk(fen,sol,0);$('#nx').onclick=next}}};
 const end=()=>{score=[saw,of];task(`You saw ${saw} of ${of} moves.`);const ok=saw>=of*.6;log(id,[cand,set.length,saw,of]);finish(id);ending(id,`<p>${cand<set.length&&saw<of?`In ${set.length-cand} of ${set.length}, the right move wasn’t one of your two. Look for more ideas first.`:saw<of?'You find the right ideas. Now see one move further.':'Excellent. The next ones are harder.'}</p>`,'',true)}}

// ---------- championship moments
async function moments(id){const r=await loading(title(id),'',true);if(!r)return;let[me,d]=r;const set=d.m.sets[id].map(i=>d.m.items[i]);let k=0,right=0;
 const next=()=>{if(k>=set.length){score=[right,set.length];log(id,[right,set.length]);card(id,right*2>=set.length);finish(id);task(`You found ${right} of ${set.length}.`);return ending(id,'<p>This set comes back later.</p>','',true)}
  bare(false);
  const z=set[k],g=new Chess(z.f),me2=g.turn(),who=last(me2==='w'?z.w:z.b),opp=last(me2==='w'?z.b:z.w);if(B.side!==me2)B.flip();show(g);
  label(`${last(z.w)} v ${last(z.b)}, ${z.y}: ${k+1} of ${set.length}`);goal(me2);
  pn(`<p class="msg" id="ms" aria-live="polite">Find ${esc(who)}’s move.</p>`);
  solve({g,last:null,strict:true,ok:[new Chess(z.f).move({from:z.m[0].slice(0,2),to:z.m[0].slice(2,4),promotion:z.m[0][4]}).san],done:r=>{right+=!r.miss;const best=sanLine(z.f,[z.m[0]]);k++;task(verdict(r));pn(`<p>${z.hit?`${esc(who)} found ${esc(best)} at the board.`:`${esc(who)} missed it and played ${esc(z.san)}.`}</p><p class="wide">Winning chances: about ${z.win[0]}%. With the next best move: ${z.win[1]}%.</p>${z.m.length>1?`<p class="moves">${esc(sanLine(z.f,z.m,9))}</p>`:''}${PLAYER}<div class="row"><button class="main" id="nx">${k<set.length?'Next':'See result'}</button></div>`);walk(z.f,z.m,1);$('#nx').onclick=next}})};next()}

// ---------- guess the champion's moves through a whole game
async function champion(id){const c=CHAMPS[+id.split(':')[1]-1],side=c.side,who=last(side==='w'?c.w:c.b),opp=last(side==='w'?c.b:c.w),r=await loading(`${last(c.w)} v ${last(c.b)}, ${c.y}`,`Guess ${who}’s next move.`);if(!r)return;let[me,d]=r;const ms=d.c[+id.split(':')[1]-1].split(' '),g=new Chess();let ply=0,n=0,match=0,pts=0;const MAX=20;if(side==='b')B.flip('b');
 const from=side==='w'?16:17;let lm;while(ply<from)lm=g.move(ms[ply++]);bare(false);show(g,lm);
 pn(`<p id="it">Play your move, then see what ${esc(who)} really played. Up to ${MAX} moves.</p><p class="msg" id="ms" aria-live="polite"></p><p class="moves" id="sc"></p><div class="row"><button id="en">Finish here</button></div>`);
 const end=()=>{stop();const pc=n?Math.round(pts/n/3*100):0;if(n){log(id,[match,n,pc]);finish(id)}task(`You matched ${match} of ${n} moves.`);ending(id,`<p>Quality of your moves: ${pc}%. Step through the game to compare.</p>`,PLAYER);let i=ms.length;const at=x=>{i=Math.max(0,Math.min(ms.length,x));const q=new Chess();let l;for(const s of ms.slice(0,i))l=q.move(s);show(q,l);$('#ct').textContent=i?numbered([ms[i-1]],i-1):'Start'};at(ply);$('#pv').onclick=()=>at(i-1);$('#fw').onclick=()=>at(i+1)};
 $('#en').onclick=end;
 const turn=()=>{if(ply>=ms.length||n>=MAX)return end();ask(g,async m=>{stop();const fen=g.fen(),t=new Chess(fen);t.move(m.san);show(t,m);const w=new Chess(fen),cm=w.move(ms[ply]);let p=3,txt;n++;$('#it')?.remove();
  if(m.san===cm.san){match++;txt=`Yes, ${who} played ${num(cm)}.`}else{$('#ms').textContent='Comparing';let loss=0;try{const a=await think(w.fen(),{ms:350}),b=await think(t.fen(),{ms:350});loss=t.isCheckmate()?0:chance(b.cp)-chance(a.cp)}catch{}if(me!==run)return;p=loss<=3?3:loss<=10?2:loss<=20?1:0;txt=`${who} played ${num(cm)}. Your ${m.san} ${['gives too much away','is weaker','is a little weaker','is just as good'][p]}.`}
  pts+=p;$('#ms').textContent=txt;$('#sc').textContent=`${n} of ${MAX}. Same as ${who}: ${match}.`;await gap(m.san===cm.san?500:1300);if(me!==run)return;const q=g.move(ms[ply++]);show(g,q);if(m.san!==cm.san)say(cm.san);if(ply<ms.length){await gap(700);if(me!==run)return;const o=g.move(ms[ply++]);show(g,o);say(spoken(o.san))}turn()})};turn()}

// ---------- progress
// ---------- how to use it
function guide(){++run;view='about';nav();B=null;const part=(h,l)=>`<div class="stack tight"><h3>${h}</h3><ul class="steps group">${l.map(([b,t])=>`<li><strong>${b}</strong><br><span class="soft">${t}</span></li>`).join('')}</ul></div>`;
 app.innerHTML=`<section class="home deep"><a class="back" href="#about">‹ Settings</a><h1>How it works</h1>${part('That’s all there is to it',[['Play the position','There’s always one waiting on Home.'],['How your rating moves','Up when you find the move first time, down when you don’t. Harder puzzles count for more.'],['It adapts to you','Harder puzzles when you do well, easier ones when you don’t. What you miss comes back another day.'],['Look back any time','Recent positions, under Path, has everything you’ve played.'],['Bring your real games','Paste one under Games and fix the moves that cost you.']])}</section>`;top0()}

// ---------- your games
const SHORT=['Their threat','My chance','Calculation','No plan','Wrong plan','Rushed'],CAUSE=['Missed a threat','Missed a chance','Miscalculated','No plan','Wrong plan','Rushed'],TIP=['After each of their moves, ask: what does it threaten?','Before every move, look at all your checks and captures.','Before you play, find the best answer to your own move.','No plan? Improve your worst piece.','Every five moves, ask what the other side wants.','Slow down at move 15. Take one full minute.'];
let cur=null;
function pattern(){const r=reviews().filter(x=>x.cause);if(!r.length)return'';const c=CAUSE.map(k=>[k,r.filter(x=>x.cause===k).length]).sort((a,b)=>b[1]-a[1]),n=r.length;
 return`<div class="stack"><h3>${n<8?`${n} ${n>1?'mistakes':'mistake'} so far`:`Mostly: ${c[0][0].toLowerCase()}`}</h3><div>${c.filter(x=>x[1]).map(([k,v])=>`<div class="cause"><span>${k}</span><div class="bar"><i style="width:${v/c[0][1]*100}%"></i></div><span>${v}</span></div>`).join('')}</div></div>`}
function gamesView(){++run;view='games';nav();B=null;const live=window.LIVE&&navigator.clipboard?.readText;
 app.innerHTML=`<section class="lesson gms"><div class="stack"><h1>Games</h1><div class="stack tight"><h3>Before you play</h3><ol class="today"><li><a href="#warm"><span class="two2">Warm up<small>Three quick puzzles and last minute tips</small></span><span>›</span></a></li><li><a id="cc" href="https://www.chess.com/play/online" target="_blank" rel="noopener"><span>Play on Chess.com</span><span>↗</span></a></li></ol></div></div><div class="stack"><div class="stack tight"><h3>After you play</h3><p class="soft">Paste a game you lost, and fix the moves that cost you. On Chess.com: open the game, press Share, choose PGN and copy it.</p></div><textarea id="pgn" aria-label="Paste your game" placeholder="Paste your game here" spellcheck="false"></textarea><p class="msg bad" id="ms" aria-live="polite"></p><div class="row two" id="who">${live?'<button class="main" id="ps">Paste game</button>':''}<button id="sm">Try a sample</button></div><div id="side">${pattern()}</div></div></section>`;
 const box=$('#pgn'),sample=()=>{cur=JSON.parse(JSON.stringify(SAMPLE));moment(0)};$('#sm').onclick=sample;box.value=draft;
 const read=()=>{draft=box.value;const v=draft.trim();$('#ms').textContent='';if(v.length<20)return;const g=new Chess();try{g.loadPgn(v);if(g.history().length<6)throw 0}catch{$('#ms').textContent='That isn’t a full game. Copy the whole PGN and paste it again.';return}
  const h=g.getHeaders?.()||{},w=h.White&&h.White!=='?'?h.White:'',b=h.Black&&h.Black!=='?'?h.Black:'',me=getv('name','').toLowerCase(),begin=s=>{const n=s==='w'?w:b;if(n)setv('name',n);$('#who').innerHTML='';box.blur();analyse(g,s,h)};
  if(me&&w.toLowerCase()===me)return begin('w');if(me&&b.toLowerCase()===me)return begin('b');
  $('#who').innerHTML=`<button class="main" id="pw">I was ${esc(w||'White')}</button><button class="main" id="pb">I was ${esc(b||'Black')}</button>`;$('#pw').onclick=()=>begin('w');$('#pb').onclick=()=>begin('b')};
 box.oninput=read;if(live)$('#ps').onclick=async()=>{try{box.value=await navigator.clipboard.readText();read()}catch{box.focus()}};if(draft)read()}
let draft='';
async function analyse(g,side,h){const me=++run,hist=g.history({verbose:true}),pl=$('#side');setTimeout(()=>pl.scrollIntoView({block:'nearest',behavior:'smooth'}),50);
 pl.innerHTML='<div class="prog"><h3 id="pt">Starting the engine</h3><div class="bar"><i id="pb2" style="width:0"></i></div></div>';
 if(!await warm()){pl.innerHTML='<p class="bad">The engine didn’t load. Check your connection and reload.</p>';return}
 const fens=[hist[0].before,...hist.map(m=>m.after)],ev=[];
 for(let i=0;i<fens.length;i++){if(me!==run)return;const x=new Chess(fens[i]);ev.push(x.isCheckmate()?{cp:-10000,pv:[]}:x.isGameOver()?{cp:0,pv:[]}:await think(fens[i],{ms:260}));if(me!==run)return;$('#pt').textContent=`Reading move ${Math.ceil(i/2)} of ${Math.ceil(hist.length/2)}`;$('#pb2').style.width=(i+1)/fens.length*100+'%'}
 const first=hist.map((m,i)=>({i,l:m.color===side?chance(ev[i].cp)-chance(-ev[i+1].cp):0})).filter(x=>x.l>=6).sort((a,b)=>b.l-a.l).slice(0,8);
 for(const[n,x]of first.entries()){$('#pt').textContent=`Looking deeper, ${n+1} of ${first.length}`;for(const j of[x.i,x.i+1]){const p=new Chess(fens[j]);if(!p.isGameOver())ev[j]=await think(fens[j],{ms:1200});if(me!==run)return}}
 const found=first.length?hist.map((m,i)=>({i,m,loss:chance(ev[i].cp)-chance(-ev[i+1].cp),b:ev[i]})).filter(x=>x.m.color===side&&x.loss>=7&&first.some(f=>f.i===x.i)&&x.b.best!==x.m.from+x.m.to).sort((a,b)=>b.loss-a.loss).slice(0,5).sort((a,b)=>a.i-b.i):[];
 const key=hist.map(m=>m.san).join(' ');let hash=0;for(const c of key)hash=(hash*31+c.charCodeAt(0))|0;
 cur={game:'g'+(hash>>>0),side,vs:h[side==='w'?'Black':'White']||'',moments:found.map(x=>({ply:x.i,fen:x.m.before,played:x.m.san,from:x.m.from,to:x.m.to,best:x.b.best,pv:x.b.pv.slice(0,6),reply:ev[x.i+1].pv.slice(0,4),after:x.m.after,was:Math.round(chance(x.b.cp)),now:Math.round(chance(x.b.cp)-x.loss),prev:x.i?hist[x.i-1]:null}))};
 if(!found.length){setv('loop',0);setv('reviewed',1);setv('rev',today());pl.innerHTML='<div class="answer"><h3 class="good">No big mistakes found</h3><p>Well played. Try a game you lost.</p></div>';return}
 moment(0)}
function moment(k){const me=++run,x=cur.moments[k],g=new Chess(x.fen),N=cur.moments.length,lb=`${cur.sample?'Sample game':'Your game'+(cur.vs&&cur.vs!=='?'?' v '+cur.vs:'')}, mistake ${k+1} of ${N}`;view='games';nav();
 screen(lb,`You played ${num(new Chess(x.fen).move(x.played))}. Find a better move.`);$('.play').classList.add('plan');if(cur.side==='b')B.flip('b');show(g,x.prev);B.arrow(x.from+x.to);
 pn(`<p>The arrow shows your move.${x.now<x.was-20?' It was a big mistake.':''}</p><p class="msg" id="ms" aria-live="polite"></p>`);
 const next=()=>k+1<N?moment(k+1):end();
 const end=()=>{task('Review done.');bare(true);if(!cur.sample){setv('loop',0);setv('reviewed',1);setv('rev',today())}const tip=!cur.sample&&auto();pn(`<div class="answer">${cur.sample?'<p>Nothing from the sample was saved. Now try one of your own.</p>':`<p>${cur.miss?`${cur.miss} ${cur.miss>1?'mistakes':'mistake'} will come back in your next warm-up.`:'You fixed every mistake yourself.'}</p>${tip?`<p><strong>Next time:</strong> ${esc(tip)}</p>`:''}`}</div><div class="row"><button id="m">Another game</button><button class="main" id="h">Done</button></div>`);$('#h').onclick=()=>go('home');$('#m').onclick=()=>{draft='';go('games')}};
 ask(g,async m=>{stop();const t=new Chess(x.fen);t.move(m.san);show(t,m);const same=sameMove(m,x.best);let val=x.was;
  if(!same){$('#ms').textContent='Checking your move';try{val=t.isCheckmate()?100:t.isDraw()?50:Math.round(100-chance((await think(t.fen(),{ms:700})).cp))}catch{val=null}if(me!==run)return}
  const good=same||(val!==null&&val>=x.was-4),best=sanLine(x.fen,[x.best]),punish=sanLine(x.after,x.reply,3);
  task(good?`Correct. ${num(m)} is better.`:`The better move was ${best}.`);
  pn(`<p>${esc(x.played)} took your winning chances from about ${x.was}% to ${x.now}%.${punish?` <span class="lg">The answer: <strong>${esc(punish)}</strong>.</span>`:''}</p><p class="moves wide">Best line: ${esc(sanLine(x.fen,x.pv))}</p>${good?`<div class="row"><button class="main" id="nx">${k+1<N?'Next':'Finish'}</button></div>`:`<div class="row picks"><p class="askp"><strong>What did you miss?</strong><button data-c="" class="skip">Skip</button></p>${CAUSE.map((c,n)=>`<button data-c="${c}">${SHORT[n]}</button>`).join('')}</div>`}`);
  if(good){$('#nx').onclick=()=>{clearTimeout(ticking);next()};flow();return}
  show(new Chess(x.fen),x.prev);B.arrow(x.best);
  $('#px').onclick=e=>{const c=e.target.dataset?.c;if(c===undefined)return;$('#px').onclick=null;if(!cur.sample){const rid=cur.game+'-'+x.ply;st.reviews[rid]={game:cur.game,side:cur.side,fen:x.fen,best:x.best,pv:x.pv,played:x.played,cause:c,t:Date.now()};st.cards['x:'+rid]={step:-1,due:today(),t:Date.now()};cur.miss=(cur.miss||0)+1;save()}next()}})}
function revisit(id,then,name){const me=++run,r=st.reviews[id.slice(2)],g=new Chess(r.fen);screen(name,'Find a better move this time.');if(r.side==='b')B.flip('b');show(g);
 pn(`<p>From your own game. You played ${num(new Chess(r.fen).move(r.played))}.</p><p class="msg" id="ms" aria-live="polite"></p>`);
 ask(g,async m=>{stop();const t=new Chess(r.fen);t.move(m.san);show(t,m);let ok=sameMove(m,r.best);if(!ok){$('#ms').textContent='Checking your move';try{const a=await think(r.fen,{ms:700}),b=await think(t.fen(),{ms:700});ok=t.isCheckmate()||chance(a.cp)-chance(-b.cp)<4}catch{}if(me!==run)return}
  card(id,ok);if(!ok){st.cards[id].due=today();save()}task(ok?'Correct. You fixed it.':`The answer was ${sanLine(r.fen,[r.best])}.`);if(!ok){show(new Chess(r.fen));B.arrow(r.best)}pn(`<p>${ok?'It comes back later, to make sure it stays.':'It comes back in your next warm-up.'}</p><p class="moves">${esc(sanLine(r.fen,r.pv))}</p><div class="row"><button class="main" id="nx">Next</button></div>`);$('#nx').onclick=()=>{clearTimeout(ticking);then()};if(ok)flow(2200)})}

// ---------- one opening, all the way down: moves, threats, surprises, plans, then without the board
let deepData=null;const deepLoad=()=>deepData?Promise.resolve(deepData):fetch('data/deep.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>deepData=d);
const DEEPOF=(id,k)=>SETS(id).flatMap(s=>deepData[s][k]),right1=i=>(st.cards[i]?.step??-1)>=0,callId=l=>'d:'+l.set+':call:'+l.id.split(':')[2],playId=l=>'d:'+l.set+':play:'+l.id.split(':')[2];
const PLAYS=id=>COURSE(id).filter(l=>l.set===id&&l.ev>-80&&l.ev<130).slice(0,4);
const STEPS=id=>[['Learn the moves','o',COURSE(id).map(l=>l.id),right1],['See the threats','why',DEEPOF(id,'why').map(x=>x.id),right1],['Handle surprises','sur',DEEPOF(id,'sur').map(x=>x.id),right1],['Find the plan','plan',DEEPOF(id,'plan').map(x=>x.id),right1],['Call the moves aloud','call',COURSE(id).filter(l=>l.set===id).map(callId),i=>!!st.done[i]],['Play it out','play',PLAYS(id).map(playId),i=>!!st.done[i]]].filter(r=>r[2].length).map(([name,k,ids,ok])=>({name,k,n:ids.filter(ok).length,of:ids.length,due:ids.filter(i=>st.cards[i]&&st.cards[i].due<=today()).length}));
const owned=id=>{const s=STEPS(id);return s.reduce((x,r)=>x+r.n/r.of,0)/s.length},nextStep=id=>{const s=STEPS(id);return s.find(r=>r.due)||[...s].sort((a,b)=>a.n/a.of-b.n/b.of)[0]};
const nextLine=id=>{const L=COURSE(id),seen=L.filter(l=>st.cards[l.id]).sort((a,b)=>st.cards[a.id].due-st.cards[b.id].due);return seen.find(l=>st.cards[l.id].due<=today())||L.find(l=>!st.cards[l.id])||seen[0]};
const stepHref=(id,r)=>r.k==='o'?'#'+slug(nextLine(id).id):`#d-${r.k}-${id}`;
const needDeep=async then=>{if(deepData)return then();const me=++run;app.innerHTML='<section class="home"><p class="soft">Getting your openings ready.</p></section>';try{await deepLoad();if(me===run)then()}catch{if(me===run)app.innerHTML='<section class="home"><p class="bad">This didn’t load. Check your connection and reload.</p></section>'}};
const WHO={w:'As White',e:'Against 1. e4',d:'Against 1. d4'},GROUP={we:'White, starting with 1. e4',wd:'White, starting with 1. d4',be:'Black, against 1. e4',bd:'Black, against 1. d4'},slot=id=>({we:'w',wd:'w',be:'e',bd:'d'})[OP[id].group];
// the moves that make each opening what it is
const SHOWS={italian:'e4 e5 Nf3 Nc6 Bc4',ruy:'e4 e5 Nf3 Nc6 Bb5',scotch:'e4 e5 Nf3 Nc6 d4',vienna:'e4 e5 Nc3',kingsg:'e4 e5 f4',queens:'d4 d5 c4',qg:'d4 d5 Nf3 Nf6 e3',london:'d4 d5 Bf4',catalan:'d4 Nf6 c4 e6 g3',jobava:'d4 d5 Nc3 Nf6 Bf4',sicilian:'e4 c5',e5:'e4 e5',french:'e4 e6',caro:'e4 c6',scandi:'e4 d5',qgd:'d4 d5 c4 e6',slav:'d4 d5 c4 c6',kid:'d4 Nf6 c4 g6 Nc3 Bg7',nimzo:'d4 Nf6 c4 e6 Nc3 Bb4',grunfeld:'d4 Nf6 c4 g6 Nc3 d5',we:'e4',wd:'d4'};
if(!$('#pcs'))document.body.insertAdjacentHTML('beforeend',`<svg id="pcs" width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(PIECES).map(([k,v])=>`<symbol id="p-${k<'a'?'w'+k.toLowerCase():'b'+k}" viewBox="0 0 45 45">${v.replace(/ id="[^"]*"/g,'')}</symbol>`).join('')}</svg>`);
const shot=id=>{const g=new Chess();let m;for(const s of SHOWS[id].split(' '))m=g.move(s);return[g,m]};
function pic(g,m,side){const q=s=>{const x='abcdefgh'.indexOf(s[0]),y=8-s[1];return side==='w'?[x*45,y*45]:[315-x*45,315-y*45]};let h='<rect class="lt" width="360" height="360"/><path class="dk" d="'+[...Array(32).keys()].map(i=>{const y=i>>2,x=(i&3)*2+(y+1&1);return`M${x*45} ${y*45}h45v45h-45z`}).join('')+'"/>';for(const s of m?[m.from,m.to]:[]){const[x,y]=q(s);h+=`<rect class="mark" x="${x}" y="${y}" width="45" height="45"/>`}
 for(const p of g.board().flat())if(p){const[x,y]=q(p.square);h+=`<use href="#p-${p.color+p.type}" x="${x}" y="${y}" width="45" height="45"/>`}return`<svg class="mini" viewBox="0 0 360 360" aria-hidden="true">${h}</svg>`}
const mini=(id,side=/^b/.test(OP[id]?.group||'w')?'b':'w')=>pic(...shot(id),side);
const pct=x=>Math.round(x*100)+'%';
// one opening at a time: the one you're on, one button, and the rest behind "See all"
const ownPick=()=>getv('pick',0)||{},nowOp=()=>{const o=getv('opn','');return OP[o]?.group?o:Object.values(ownPick())[0]||'italian'};
function deep(){++run;queue=[];lastOp='';view='lessons';nav();lastLib='';B=null;const id=nowOp(),o=OP[id],own=owned(id);
 app.innerHTML=`<section class="home deep"><a class="back" href="#lessons">‹ Practice</a><div class="stack tight"><h1>Openings</h1><p class="soft">Learn the first moves of a game, one opening at a time.</p></div>
 <a class="one" href="#op-${id}">${mini(id)}<span class="stack tight"><strong>${esc(o.name)}</strong><span>${esc(o.blurb)}</span>${own?`<span class="soft small">You know ${pct(own)} by heart.</span>`:''}</span></a>
 <a class="link" href="#openings">See all openings</a><a class="cta" href="${stepHref(id,nextStep(id))}">${own?'Continue this opening':'Learn this opening'}</a></section>`;$('.cta').onclick=()=>setv('opn',id);top0()}
// all of them
function library(){++run;queue=[];lastOp='';view='lessons';nav();B=null;const p=Object.values(ownPick());
 app.innerHTML=`<section class="home deep"><a class="back" href="#deep">‹ Openings</a><div class="stack tight"><h1>All openings</h1><p class="soft">Pick one you already play, or one you like the look of.</p></div>${Object.entries(GROUP).map(([g,t])=>`<div class="stack" style="gap:10px"><h3>${t}</h3><ol class="today pics">${BOOK.filter(b=>b.group===g).map(b=>`<li><a href="#op-${b.id}">${mini(b.id)}<span class="two2"><span>${esc(b.name)}</span><small>${numbered(SHOWS[b.id].split(' '))}</small></span><span>${p.includes(b.id)?'✓':'›'}</span></a></li>`).join('')}</ol></div>`).join('')}<ol class="today"><li><a href="#shorts"><span class="two2">47 more openings<small>A shorter look at each</small></span><span>›</span></a></li></ol></section>`;top0()}
// one opening
function course(id){++run;queue=[];lastOp=id;view='lessons';nav();B=null;const o=OP[id],s=STEPS(id),cur=nextStep(id),k=slot(id),yours=ownPick()[k]===id,all=owned(id)===1;
 app.innerHTML=`<section class="home deep"><div class="stack" style="gap:8px"><a class="back" href="#openings">‹ All openings</a><div class="meet">${mini(id)}<div class="stack tight"><h1>${esc(o.name)}</h1><p class="soft">${numbered(SHOWS[id].split(' '))}</p></div></div><p class="soft">${esc(o.blurb)}</p></div>
 <ol class="today">${s.map((r,i)=>`<li${r===cur?' class="cur" aria-current="step"':''}><a href="${stepHref(id,r)}"><b>${r.n===r.of?'✓':i+1}</b><span>${r.name}</span><span>${r.n} of ${r.of}</span></a></li>`).join('')}</ol>
 <a class="cta" href="${stepHref(id,cur)}">${all?'Keep it fresh':owned(id)?'Continue this opening':'Learn this opening'}</a>${yours?'':'<button id="mk">I play this opening</button>'}</section>`;$('.cta').onclick=()=>setv('opn',id);
 if($('#mk'))$('#mk').onclick=()=>{setv('pick',{...ownPick(),[k]:id});setv('opn',id);applyPick();course(id)};top0()}
// Lessons and openings: any move as strong as the listed one counts. Today’s positions, title moments and puzzles have one right move (strict), checked with a deep search. A weaker one gets its reply on the board, then another try.
async function weigh(fen,best,san,ms=500){const a=new Chess(fen),b=new Chess(fen);a.move(best);b.move(san);if(b.isCheckmate())return{loss:0,mates:true};
 const job=async()=>{const p=a.isCheckmate()?{cp:-10000}:await think(a.fen(),{ms}),q=b.isDraw()?{cp:0}:await think(b.fen(),{ms});let reply=null;if(q.best&&q.best.length>3)reply=b.move({from:q.best.slice(0,2),to:q.best.slice(2,4),promotion:q.best[4]});return{loss:chance(q.cp)-chance(p.cp),reply,mate:p.cp<-9000,mates:q.cp<-9000}};
 try{return await Promise.race([job(),wait(8000).then(()=>({loss:99}))])}catch{return{loss:99}}}
const plusMove=(g,san)=>{const h=g.history({verbose:true}),x=new Chess(h[0]?.before||g.fen());for(const m of h)x.move(m.san);x.move(san);return x};
function solve({g,last,ok,q,idea,strict,done}){const me=run,fen=g.fen();let miss=0,tries=0,weak=0,shown=false;warm();const feed=FEED,note=(t,c='')=>{$('#ms').textContent=t;$('#ms').className='msg '+c};
 const turn=()=>ask(g,async m=>{stop();show(plusMove(g,m.san),m);const end=()=>done({m,tries,shown,miss:miss>0||shown&&weak>0,alt:m.san!==ok[0],note:m.san!==ok[0]&&!miss?num(new Chess(fen).move(ok[0])):''});
  if(ok.includes(m.san))return end();
  note(feed?'Checking…':`Checking ${num(m)}.`);const w=await weigh(fen,ok[0],m.san);if(me!==run)return;
  if((w.mates||w.loss<=4&&!strict)&&!idea&&!q)return end();tries++;
  if(w.loss<=4&&!strict)note(`${num(m)} is good too. Now find ${q?'the main line':'the one that fits the idea'}.`);
  else if(w.loss<=12){weak++;note(feed?'Good move. There’s a stronger one.':`${num(m)} is playable. There’s something stronger.`)}
  else{weak++;miss++;note(feed?w.reply?'They can reply like this. Try again.':'Try another move.':w.reply?`After ${num(m)}, ${SIDE[w.reply.color]} has ${num(w.reply)}.`:`${num(m)} isn’t the best here.`,'bad');if(w.reply)B.arrow(w.reply.from+w.reply.to)}
  await gap(1700);if(me!==run)return;show(g,last);if(miss>1||tries>2){shown=true;const w=new Chess(fen).move(ok[0]);B.arrow(w.from+w.to);note(feed?'Follow the arrow.':`The move is ${num(w)}. Follow the arrow.`)}turn()});turn()}
const verdict=r=>r.miss?`The answer was ${num(r.m)}.`:r.alt?`Correct. ${num(r.m)} works too.`:`Correct: ${num(r.m)}.`;
const posOf=x=>setup(x.s);
const setup=s=>{const g=new Chess();let last;for(const m of s.split(' '))last=g.move(m);return[g,last]},turnTo=c=>{if(B.side!==c)B.flip(c)};
const after=id=>{queueBack='op-'+id};
function spots(kind,id){const me=++run,all=DEEPOF(id,kind),due=all.filter(x=>st.cards[x.id]&&st.cards[x.id].due<=today()),fresh=all.filter(x=>!st.cards[x.id]),rest=all.filter(x=>st.cards[x.id]&&!due.includes(x)).sort((a,b)=>st.cards[a.id].due-st.cards[b.id].due),set=[...due,...fresh,...rest].slice(0,5),name={why:'See the threats',sur:'Handle surprises',plan:'Find the plan'}[kind];let k=0,ok=0;
 screen(name,'');const next=()=>{if(me!==run)return;if(k>=set.length){after(id);score=[ok,set.length];task(`${ok} of ${set.length} right.`);return ending(`d-${kind}-${id}`,`<p>${ok<set.length?'The ones you missed come back tomorrow.':'These come back in a few days, to make sure they stay.'}</p>`,'',true)}
  const x=set[k],[g,last]=setup(x.moves),his=num(last),foe=SIDE[last.color];bare(false);turnTo(g.turn());show(g,last);say(last.san);label(`${OP[id].name}, ${name.toLowerCase()}: ${k+1} of ${set.length}`);
  task(kind==='why'?`${foe} ignored your threat. Punish ${his}.`:kind==='sur'?`${foe} surprises you with ${his}. Your move.`:'Find the plan.');
  pn('<p class="msg" id="ms" aria-live="polite"></p>');solve({g,last,ok:x.ok,done:r=>{const m=r.m;card(x.id,!r.miss);if(!r.miss)ok++;k++;task(verdict(r));
   pn(`${x.name?`<p><strong>${esc(x.name)}</strong></p>`:''}<p>${r.note?`The main move is ${r.note}. `:''}${esc(x.text)}</p>${x.ok.length>1?`<p class="soft small">Also good: ${x.ok.filter(o=>o!==m.san).join(', ')}.</p>`:''}${x.line?`<p class="moves lg">Best line: ${esc(x.line)}</p>`:''}<div class="row"><button class="main" id="nx">${k<set.length?'Next':'See result'}</button></div>`);$('#nx').onclick=next}})};next()}
// say the move before the app does. First with the pieces, then without them.
function call(op){const L=COURSE(op).filter(l=>l.set===op),l=L.find(l=>!st.done[callId(l)]&&st.cards[l.id])||L.find(l=>!st.done[callId(l)])||pickOne(L);callLine(l,callId(l),'d-call-'+op,()=>after(op))}
function callLine(l,id,again,back){const me=++run,blind=getv(id,0)>0,ms=l.moves.split(' '),mine=l.side==='w'?0:1,total=ms.filter((_,i)=>i%2===mine).length,g=new Chess();let ply=0,bad=0,hit=true;
 screen(`Call the moves: ${l.name}`,blind?'Say each move, without the pieces.':'Say each move before we do.',{type:false,tools:false,sh:true});listen();$('.play').classList.add('plan');turnTo(l.side);show(g);tag(l.side);if(blind)B.setLook(2);
 pn(`<p>Say your move aloud, like “knight f3”, before the line runs out. Then we play it.</p><div class="row"><button class="main" id="go">Start</button></div>`);
 const put=()=>{const m=g.move(ms[ply]);show(g,m);if(blind)B.marks([]);say(m.san);ply++;return m};
 const loop=async()=>{while(ply<ms.length){if(ply%2!==mine){await wait(900);if(me!==run)return;put();await wait(700);if(me!==run)return;continue}
   task(`Say your move ${(ply>>1)+1}.`);SH.wait=true;sheet();hit=false;const i=$('#tm i');i.classList.remove('five');void i.offsetWidth;i.style.animationDuration=(ply<6?3:5)+'s';i.classList.add('five');await wait(ply<6?3000:5000);if(me!==run)return;put();task('Was that yours?');await wait(1500);if(me!==run)return}
  const pass=bad<=1;B.setLook(0);show(g);if(pass){if(blind)finish(id);else setv(id,1)}back();task(`You called ${total-bad} of ${total} moves.`);ending(again,`<p>${pass?blind?'You know it without the pieces.':'Next time, the pieces are hidden.':'Go through the moves once more, then try again.'}</p>`,`<p class="moves wide">${numbered(ms)}</p>`)};
 $('#go').onclick=()=>{pn('<div class="bar" id="tm"><i style="width:100%"></i></div><div class="row"><button id="no">I missed it</button></div>');$('#no').onclick=()=>{if(ply&&!hit){hit=true;bad++;$('#no').textContent=`Missed: ${bad}`}};loop()}}
// the opening ends, the game starts: hold your own for 12 moves
function playOut(op){const me=++run,L=PLAYS(op),l=L.find(l=>!st.done[playId(l)])||pickOne(L),id=playId(l),[g,last]=setup(l.moves),you=l.side,elo=level()>=1900?2000:level()>=1500?1700:1400;let n=0;const N=12,need=Math.min(46,Math.round(chance(l.ev))-5);
 screen(`Play it out: ${l.name}`,'Now play the plan.');$('.play').classList.add('plan');turnTo(you);show(g,last);
 pn(`<p class="msg" id="ms" aria-live="polite">Hold your position for ${N} moves against a ${elo} engine.</p><p class="soft" id="pi">${esc(l.idea)}</p>`);
 const end=(t,ok,text)=>{stop();if(ok)finish(id);after(op);task(t);ending('d-play-'+op,`<p>${text}</p>`,`<p class="moves wide">${numbered(g.history())}</p>`)};
 const over1=()=>{const o=over(g);if(!o)return false;const won=o==='mate'&&g.turn()!==you;end(won?'Checkmate. You won.':o==='mate'?'Checkmate. You lost.':'It’s a draw.',won||o!=='mate',won?'The plan worked.':o==='mate'?'Look at the last moves, then try again.':'You held on.');return true};
 const his=async()=>{stop();if(over1())return;let r;try{r=await think(g.fen(),{ms:350,elo})}catch{$('#ms').textContent='The engine didn’t load. Check your connection and reload.';return}await gap(150);if(me!==run)return;const m=g.move({from:r.best.slice(0,2),to:r.best.slice(2,4),promotion:r.best[4]});show(g,m);say(m.san);if(over1())return;
  if(n>=N){$('#ms').textContent='Checking the position';const e=await think(g.fen(),{ms:1200});if(me!==run)return;const c=Math.round(chance(e.cp));return end(`About ${c}% winning chances.`,c>=need,c>=need?'Well played. You held the position.':'You lost a little ground. Read the plan, then try again.')}
  $('#ms').textContent=`Your move, ${n+1} of ${N}.`;turn()};
 const turn=()=>ask(g,m=>{g.move(m.san);n++;show(g,m);his()});
 warm();g.turn()===you?turn():his()}

// ---------- learn chess from championship matches: one game, five ways
let MG=null;const needGames=async then=>{if(MG)return then();const me=++run;app.innerHTML='<section class="home"><p class="soft">Setting up the board.</p></section>';try{MG=await fetch('data/matches.json').then(r=>{if(!r.ok)throw 0;return r.json()});if(me===run)then()}catch{if(me===run)app.innerHTML='<section class="home"><p class="bad">This didn’t load. Check your connection and reload.</p></section>'}};
const WAYS=[['read','Read the game'],['find','Find the key moves'],['ear','Play by ear'],['see','See ahead'],['call','Call the moves']],game=id=>MG.find(g=>g.id===id),qid=(g,k)=>`q:${g.id}:${k}`,waysOf=g=>WAYS.filter(([k])=>k!=='find'||g.key.length),did=g=>waysOf(g).filter(([k])=>st.done[qid(g,k)]).length;
const outcome=g=>g.res==='1-0'?`${g.w} won`:g.res==='0-1'?`${g.b} won`:'Draw',sideOf=g=>g.res==='0-1'?'b':'w',vs=g=>`${g.w} v ${g.b}`;
function matches(){++run;queue=[];lastOp='';view='lessons';nav();B=null;const row=g=>`<li><a href="#m-${g.id}"><span class="two2">${esc(g.title)}<small>${esc(vs(g))}${g.y==='2026'?`, game ${g.n}`:`, ${g.y}`}</small></span><span>${g.id==='1892-4'&&!MG.some(did)?'Start here':did(g)===waysOf(g).length?'✓':did(g)?`${did(g)} of ${waysOf(g).length}`:Math.ceil(g.moves.split(' ').length/2)+' moves'}</span></a></li>`,old=MG.filter(g=>g.y!=='2026'),now=MG.filter(g=>g.y==='2026');
 app.innerHTML=`<section class="home deep"><a class="back" href="#lessons">‹ Practice</a><div class="stack tight"><h1>Learn chess from championship matches</h1><p class="soft">Read a real game, then play it by ear and from memory.</p></div>
 <div class="stack" style="gap:10px"><h3>The classics</h3><ol class="today">${old.map(row).join('')}</ol></div><div class="stack" style="gap:10px"><h3>Gukesh v Sindarov, 2026</h3><p class="soft">All 13 games. Sindarov won 7½ to 5½.</p><ol class="today">${now.map(row).join('')}</ol></div><div class="stack" style="gap:10px"><h3>More from the champions</h3><ol class="today">${[['like','Play like a champion','Pick one of 16 and find the moves they found'],['learn-guess','Guess the champion’s moves','Play through a whole game and match their choices'],[slug(MOM()),'Moments from title matches','Five positions at a time']].map(([h,t,s])=>`<li><a href="#${h}"><span class="two2">${t}<small>${s}</small></span><span>›</span></a></li>`).join('')}</ol></div></section>`;top0()}
const MOM=()=>{const l=PATH.flatMap(s=>s.items).filter((x,i,l)=>x[0]==='w'&&l.indexOf(x)===i);return l.find(i=>!isDone(i))||l[Math.random()*l.length|0]};
function match(id){++run;queue=[];lastOp='';view='lessons';nav();B=null;const g=game(id),W=waysOf(g),n=W.find(([k])=>!st.done[qid(g,k)]);
 app.innerHTML=`<section class="home deep"><a class="back" href="#matches">‹ All matches</a><div class="stack tight"><p class="soft small">${esc(vs(g))}, ${g.y}, game ${g.n}. ${esc(outcome(g))}.</p><h1>${esc(g.title)}</h1><p class="soft">${esc(g.line)}</p></div>
 <ol class="today">${W.map(([k,t],i)=>`<li${n&&n[0]===k?' class="cur" aria-current="step"':''}><a href="#m-${id}-${k}"><b>${st.done[qid(g,k)]?'✓':i+1}</b><span>${t}</span><span></span></a></li>`).join('')}</ol><a class="cta" href="#m-${id}-${n?n[0]:'read'}">${n?did(g)?'Continue':'Start':'Read it again'}</a></section>`;top0()}
const onward=(g,k)=>{const n=waysOf(g).find(([x])=>x!==k&&!st.done[qid(g,x)]);queueBack='m-'+g.id+(n?'-'+n[0]:'')};
const WORD={K:'King',Q:'Queen',R:'Rook',B:'Bishop',N:'Knight'};
// Nxf3+ becomes "Knight takes f3, check"
function spell(san){const end=san.includes('#')?', checkmate':san.includes('+')?', check':'';if(san.startsWith('O-O-O'))return'Castles on the queen’s side'+end;if(san.startsWith('O-O'))return'Castles on the king’s side'+end;const m=san.match(/^([KQRBN])?([a-h])?([1-8])?(x)?([a-h][1-8])(?:=([QRBN]))?/);
 const who=m[1]?WORD[m[1]]:m[4]?`Pawn on the ${m[2]}-file`:'Pawn',from=m[1]&&(m[2]||m[3])?m[2]&&m[3]?` from ${m[2]+m[3]}`:m[2]?` from the ${m[2]}-file`:` from row ${m[3]}`:'';return`${who}${from} ${m[4]?'takes':'to'} ${m[5]}${m[6]?`, becomes a ${WORD[m[6]].toLowerCase()}`:''}${end}`}
const SIGNS=[['castle',/^O-O(?!-O)/,'O-O is castling: the king goes to safety, the rook joins in.'],['long',/^O-O-O/,'O-O-O is castling on the queen’s side.'],['mate',/#/,'# means checkmate.'],['queen',/=/,'= shows what the pawn becomes.'],['two',/^[RNBQ][a-h1-8]x?[a-h]/,'The extra letter or number shows which piece moves.'],['x',/x/,'x means takes.'],['check',/\+/,'+ means check.'],['N',/^N/,'N is the knight, because K is the king.'],['B',/^B/,'B is the bishop.'],['R',/^R/,'R is the rook.'],['Q',/^Q/,'Q is the queen.'],['K',/^K/,'K is the king.'],['pawn',/^[a-h]/,'No capital letter means a pawn. e4 is the square it goes to.']];
const sign=san=>{const s=getv('signs',[]),n=SIGNS.find(([k,re])=>!s.includes(k)&&re.test(san));if(!n)return'';setv('signs',[...s,n[0]]);return n[2]};
function mRead(id){const me=++run,G=game(id),ms=G.moves.split(' '),g=new Chess();let ply=0,miss=0,auto=false,tip='';screen(`${vs(G)}, ${G.y}`,'Read the move, then play it.',{type:false});BOTH=true;show(g);
 pn('<p id="ms" aria-live="polite"></p><p class="soft" id="tp"></p><div class="row"><button id="au">Play the rest for me</button></div>');
 const slip=()=>G.key.some(k=>k.slip&&k.at===ply),done=()=>{stop();finish(qid(G,'read'));onward(G,'read');task(`${outcome(G)}.`);ending(`m-${id}-read`,`<p>${G.key.length?'You’ve read a whole title game. Now find the moves that decided it.':'You’ve read a whole title game. Now play the opening by ear.'}</p>`,PLAYER);let i=ms.length;const at=n=>{i=Math.max(0,Math.min(ms.length,n));const x=new Chess();let l;for(const s of ms.slice(0,i))l=x.move(s);show(x,l);$('#ct').textContent=i?numbered([ms[i-1]],i-1):'Start'};at(i);$('#pv').onclick=()=>at(i-1);$('#fw').onclick=()=>at(i+1)};
 const put=()=>{const m=g.move(ms[ply++]);show(g,m);say(m.san)},note=()=>{$('#tp').textContent=slip()?`${g.turn()==='b'?G.w:G.b} just made a mistake.`:tip};
 const next=()=>{if(me!==run)return;if(ply>=ms.length)return done();miss=0;const san=ms[ply];tip=auto?'':sign(san);task(`${auto?'':'Play '}${numbered([san],ply)}`);$('#ms').className='';$('#ms').textContent=spell(san)+'.';note();
  if(auto){stop();setTimeout(()=>{if(me!==run||!auto)return;put();gap(slip()?1500:350).then(next)},1050);return}
  ask(g,m=>{if(m.san!==san){miss++;B.set(g.fen());$('#ms').className='bad';$('#ms').textContent=`Look again: ${spell(san)}.`;if(miss>1){const w=new Chess(g.fen()).move(san);B.arrow(w.from+w.to)}return}stop();put();gap(280).then(next)},san)};
 $('#au').onclick=()=>{auto=!auto;$('#au').textContent=auto?'Pause':'Play the rest for me';next()};next()}
function mFind(id){const me=++run,G=game(id);let k=0,ok=0;screen(vs(G),'');const next=()=>{if(me!==run)return;if(k>=G.key.length){if(ok*2>=G.key.length)finish(qid(G,'find'));onward(G,'find');task(`You found ${ok} of ${G.key.length}.`);return ending(`m-${id}-find`,ok*2>=G.key.length?'':'<p>Find at least half to move on.</p>','',true)}
  const x=G.key[k],[g,last]=setup(G.moves.split(' ').slice(0,x.at).join(' ')),who=g.turn()==='w'?G.w:G.b,foe=g.turn()==='w'?G.b:G.w;bare(false);turnTo(g.turn());show(g,last);say(last.san);label(`${vs(G)}, ${G.y}: ${k+1} of ${G.key.length}`);goal(g.turn());pn(`<p class="msg" id="ms" aria-live="polite">${esc(x.slip?`${foe}’s ${num(last)} is a mistake. Punish it.`:`Find ${who}’s move.`)}</p>`);solve({g,last,ok:x.ok,done:r=>{const m=r.m;if(!r.miss)ok++;k++;task(verdict(r));pn(`<p>${r.note?`The main move is ${r.note}. `:''}${esc(x.text)}</p><p class="moves lg">Best line: ${esc(x.line)}</p><div class="row"><button class="main" id="nx">${k<G.key.length?'Next':'See result'}</button></div>`);$('#nx').onclick=next}})};next()}
function mEar(id){const me=++run,G=game(id),ms=G.moves.split(' ').slice(0,20),g=new Chess();let ply=0,bad=0,miss=0;screen(`${vs(G)}, ${G.y}`,'Listen, then play the move.',{type:false});BOTH=true;show(g);listen();
 pn('<p>The first 10 moves, both sides. Nothing is written.</p><div class="row"><button class="main" id="go">Start</button></div>');
 const tell=()=>say(ms[ply],true),next=()=>{if(me!==run)return;if(ply>=ms.length){const pass=bad<=4;if(pass)finish(qid(G,'ear'));onward(G,'ear');task(`${ms.length-bad} of ${ms.length} by ear.`);return ending(`m-${id}-ear`,pass?'':'<p>Get 16 right to move on.</p>',`<p class="moves wide">${numbered(ms)}</p>`)}
  miss=0;label(`${vs(G)}, ${G.y}: ${ply+1} of ${ms.length}`);$('#ms').textContent='';tell();ask(g,m=>{if(m.san!==ms[ply]){if(!miss++)bad++;B.set(g.fen());$('#ms').textContent=miss>1?`${numbered([ms[ply]],ply)}: ${spell(ms[ply]).toLowerCase()}.`:'Not that one. Listen again.';if(miss>1){const w=new Chess(g.fen()).move(ms[ply]);B.arrow(w.from+w.to)}else tell();return}stop();show(g,g.move(ms[ply++]));setTimeout(next,420)})};
 $('#go').onclick=()=>{pn('<p class="msg bad" id="ms" aria-live="polite"></p><div class="row"><button class="main" id="re">Hear it again</button></div>');$('#re').onclick=tell;next()}}
function mSee(id){const me=++run,G=game(id),ms=G.moves.split(' '),starts=[8,16,24].filter(s=>s+4<=ms.length);let r=0,ok=0;screen(vs(G),'',{tools:false});
 const round=()=>{if(r>=starts.length){const pass=ok*2>starts.length;if(pass)finish(qid(G,'see'));onward(G,'see');task(`${ok} of ${starts.length} right.`);return ending(`m-${id}-see`,pass?'':'<p>Get two right to move on.</p>','',true)}
  const s=starts[r++],[g,last]=setup(ms.slice(0,s).join(' '));let i=0;const touched=[];bare(false);show(g,last);label(`${vs(G)}, ${G.y}: ${r} of ${starts.length}`);task('Picture the next 4 moves.');
  pn(`<p id="it">The pieces stay where they are. Move them in your head.</p><p class="say mid" id="sy" aria-live="polite">&nbsp;</p><div class="row" id="ct2"><button class="main" id="nm">First move</button></div>`);
  $('#nm').onclick=()=>{$('#it')?.remove();if(i<4){const m=g.move(ms[s+i]);touched.push(m.from,m.to);$('#sy').textContent=numbered([m.san],s+i);say(m.san);i++;$('#nm').textContent=i<4?'Next move':'Ask me';return}
   const before=new Chess(last.after),all=[...new Set(touched)],moved=all.filter(q=>JSON.stringify(before.get(q)||0)!==JSON.stringify(g.get(q)||0)),q=pickOne(moved.length?moved:all),p=g.get(q),nm=x=>x?`${SIDE[x.color]} ${PIECE[x.type]}`:'Nothing',right=nm(p),was=nm(before.get(q)),pool=[...new Set([was,'Nothing','White knight','Black knight','White pawn','Black pawn','White bishop','Black bishop'])].filter(x=>x!==right).slice(0,3);
   task(`What’s on ${q} now?`);pn(`<div class="row picks">${[right,...pool].sort().map(x=>`<button data-a="${x}">${x}</button>`).join('')}</div>`);$('#ac').onclick=e=>{const v=e.target.dataset.a;if(!v)return;$('#ac').onclick=null;const hit=v===right;ok+=hit;show(g);B.marks([[q,hit?'ok':'no']]);task(hit?'Correct.':`It’s ${right==='Nothing'?'empty':'a '+right.toLowerCase()}.`);pn(`<p class="moves">${numbered(ms.slice(s,s+4),s)}</p><div class="row"><button class="main" id="nx">${r<starts.length?'Next':'See result'}</button></div>`);$('#nx').onclick=round}}};round()}
function mCall(id){const G=game(id);callLine({name:`${vs(G)}, ${G.y}`,side:sideOf(G),moves:G.moves.split(' ').slice(0,20).join(' ')},qid(G,'call'),`m-${id}-call`,()=>onward(G,'call'))}

// ---------- skill check: where you stand
// ---------- home: a board, and it's your move. Everything you need comes to you, one position at a time
let FEED=false,FI=null,busyF=false,streak=0,hint=0,used=0,tally={n:0,from:0};const met=new Set();
const at=()=>Math.max(0,Math.min(ROAD.length-1,getv('climb',0))),climbOf=r=>{const n=ROAD.findIndex(x=>shown(r)<x.hi);return n<0?ROAD.length-1:n};
// earlier versions measured six skills first: carry that over
const carry=()=>{if(getv('scale',0)!==STRICT){if(placed())setv('climb',climbOf(level()));if(getv('level',0))setv('scale',STRICT)}if(getv('pl',0)||!getv('level',0))return;if(getv('checked',0))setv('level',Math.round(SKS.reduce((t,k)=>t+(getv('sk',{})[k]?.r??level()),0)/SKS.length));setv('pl',10);setv('climb',Math.max(getv('climb',0),climbOf(level())))};
const near=(l,t)=>{let b=null,m=1e9;for(const z of l){const x=Math.abs(z.r-t)+Math.random()*70;if(x<m){m=x;b=z}}return b};
const topic=z=>Object.keys(FOUND).find(t=>z.T.includes(t));
// obvious: one move and it's over, or just taking back the piece that landed. Only real beginners get those
const obvious=z=>z.m.length===2||z.r<2000&&z.m[0].slice(2,4)===z.m[1].slice(2,4),ABOVE=40;
function puzzle(all,n){const pl=getv('pl',0),L=all.filter(z=>!st.pz[z.i]&&!met.has(z.i)&&z.m.length<(placed()?11:7)&&(level()<1200||!obvious(z))),t=placed()?level()+ABOVE+(Math.random()*160-80):level();if(!placed())return near(L.filter(z=>inSk(z,SKS[pl%6])),t);
 const th=ROAD[at()].t,own=n%2?L.filter(z=>th.some(x=>z.T.includes(x))):L.filter(z=>inSk(z,n%4?SKS[Math.random()*6|0]:lowSk())),z=near(own,t);return z&&Math.abs(z.r-t)<200?z:near(L,t)}
const spot=(id,x,more)=>({k:'s',id,...x,...more});
async function choose(){const n=getv('fn',0),c=at(),now=today();
 if(placed()&&!AIM&&getv('day',{}).n!==now)return homeSpot('h:day:'+dayN(),{day:true});
 const d=await data();if(!placed())return{k:'p',z:puzzle(d.p,n)};
 if(AIM)return{k:'p',z:near(d.p.filter(z=>!st.pz[z.i]&&!met.has(z.i)&&z.m.length<11&&inSk(z,AIM.k)&&(level()<1200||!obvious(z))),skl(AIM.k)+ABOVE+Math.random()*160-80)};
 if(n%3===1){const z=d.p.find(z=>st.pz[z.i]?.due&&st.pz[z.i].due<=now&&!met.has('r'+z.i));if(z){met.add('r'+z.i);return{k:'p',z,again:true}}
  const id=Object.keys(st.cards).find(i=>/^(h:day|n:w):\d+$/.test(i)&&st.cards[i].due<=now&&!met.has('r'+i));if(id){met.add('r'+id);const x=homeSpot(id,{again:true},d);if(x)return x}}
 // mostly puzzles at your strength. Two in twelve come from big matches, one is an ending, all near your level
 if(n%6===3&&c>1){const lo=[9,9,1,2,2,3,5,7,9][c],l=d.m.items.map((_,i)=>i).filter(i=>{const m=d.m.items[i],id='n:w:'+i;return!st.cards[id]&&!met.has(id)&&m.d>=lo&&m.d<lo+4});if(l.length)return homeSpot('n:w:'+l[Math.random()*l.length|0],{},d)}
 if(n%12===6){const e=ROAD[c].e.find(i=>!st.done[i]&&!met.has(i));if(e)return{k:'e',id:e}}
 return{k:'p',z:puzzle(d.p,n)}}
const homeSpot=(id,more,d)=>{const n=+id.split(':')[2];if(id.startsWith('h:day')){const x=DAILY[n]&&dayX(n);return x&&spot(id,x,more)}const m=d?.m.items[n];return m&&{...momSpot(m,n),...more}};
function libSpot(id){const[k,x,n]=id.split(':');if(k==='s'){const I=IDEA.ideas[x],it=I?.items[n];return it&&spot(id,it,{idea:true,name:I.name,say:I.p[0],ask:I.ask})}if(k==='h'){const it=x==='day'?dayX(+n):IDEA.like[x]?.[n];return it&&spot(id,it,{})}if(k==='n'&&x!=='w'){const o=shortOf(x),it=o?.ch[n];return it&&spot(id,it,{op:o.name,say:it.text})}return null}
const momSpot=(m,i)=>{const w=m.f.split(' ')[1]==='w';return{k:'s',id:'n:w:'+i,f:m.f,ok:[new Chess(m.f).move({from:m.m[0].slice(0,2),to:m.m[0].slice(2,4),promotion:m.m[0][4]}).san],who:last(w?m.w:m.b),v:`${last(m.w)} v ${last(m.b)}, ${m.y}`,missed:!m.hit&&m.san,line:sanLine(m.f,m.m,6)}};
let NXT=null,AIM=null;const stash=i=>{if(AIM)return;PEND=i?{...i}:null;KEEP()},prep=()=>{NXT=AIM?.n>4?null:choose().then(i=>(stash(i),i)).catch(()=>null)}; // the next position is ready before you ask for it
async function home(){++run;lastOp='';queue=[];view='home';applyPick();FEED=true;const me=run;carry();
 if(!FI&&PEND&&!AIM&&(placed()?getv('day',{}).n===today():PEND.k==='p'&&getv('hello',0)))NXT??=Promise.resolve(PEND);
 if(!FI){if(!placed()){if(!$('.play.feed .pc')&&fresh1())today0();await Promise.race([acct,wait(6000)]);if(me!==run)return;carry();if(fresh1())return hello();first(false)}
  try{const q=NXT;NXT=null;const i=await q||await choose();if(me!==run)return;FI=i}catch{if(me===run){frame('','No connection.');bare(true);pn('<p class="soft">Open Foresight Chess once with internet, and it works.</p><div class="row"><button class="main" id="nx">Try again</button></div>');$('#nx').onclick=home}return}}
 deal();stash(FI)}
// while we learn who you are, today's position is already on the board
const DEMO=['1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17','d1d8']; // Morphy's last move at the opera: shows what a puzzle asks, and is never one of the ten
const fresh1=()=>!placed()&&!getv('pl',0)&&!getv('level',0)&&!getv('hello',0),first=on=>{const d=document.documentElement;on?d.dataset.first=1:delete d.dataset.first};
const today0=()=>{const n=fresh1(),x=n?null:dayX(dayN()),[g,lm]=n?[new Chess(DEMO[0]),null]:posOf(x);frame('','');first(n);if(B.side!==g.turn())B.flip(g.turn());show(g,lm);if(n)B.arrow(DEMO[1]);pn('')};
// the very first time: what you do, what you get, one button
function hello(){const on=()=>{first(false);setv('hello',1);home()};prep();frame('','How far could you go in chess?');first(true);if(B.side!=='w')B.flip('w');show(new Chess(DEMO[0]),null);B.arrow(DEMO[1]);B.onTap=on;$('.play').classList.add('hello');
 pn('<p>Solve 10 puzzles.<br>See where you stand.</p><div class="row"><button class="main" id="nx">Start puzzle 1</button></div>');$('#ac').insertAdjacentHTML('beforeend','<p class="soft small" id="fr">Free. No sign-up.</p>');$('#nx').onclick=on;oneLine();tight()}
function frame(lb,tk){view='home';screen(lb,tk,{type:false,sh:false,tools:false});nav();document.body.classList.add('inplay','live');$('.play').classList.add('feed');rank();oneLine()}
const oneLine=()=>{for(const[q,min]of[['.feed #tk',15],['.feed #lb',11]]){const e=$(q);if(!e)continue;e.style.removeProperty('font-size');let s=parseFloat(getComputedStyle(e).fontSize);while(e.scrollWidth>e.clientWidth&&s>min)e.style.setProperty('font-size',(s-=.5)+'px','important')}};
function rank(up){const pl=getv('pl',0),b=$('#rt');b.innerHTML=placed()?`<b>${shown()}</b>${up?`<i class="${up>0?'up':'dn'}">${up>0?'+':'−'}${Math.abs(up)}</i>`:''}`:getv('hello',0)||pl?`<span>${Math.min(10,up===undefined?pl+1:pl)} of 10</span>`:'';const L=$('#ln'),part=AIM?(AIM.n+(up===undefined?0:1))/5:placed()?null:pl/10;L.classList.toggle('rest',part===null);L.style.setProperty('--p',(part||0)*100+'%')}
const skipRow=()=>`<div class="row">${FI?.replay?'':'<button id="sk">Skip</button>'}<button id="hi">Hint</button></div>`,skip=()=>{const f=FI;if(f.k==='s')met.add(f.id);if(f.day)setv('day',{n:today(),hit:false});if(f.k==='e')met.add(f.id);if(f.k==='p')met.add(f.z.i);setv('fn',getv('fn',0)+1);FI=PEND=null;home()};
function deal(){const f=FI,me=run;hint=used=0;busyF=false;
 if(f.k==='e'){passed=false;endgame(f.id);view='home';nav();document.body.classList.add('inplay','live');$('.play').classList.add('feed','long');rank();$('#ac').querySelectorAll('#hint').forEach(b=>b.textContent='Hint');const b=document.createElement('button');b.textContent='Skip';b.onclick=skip;let r=$('#ac .row');if(!r){r=document.createElement('div');r.className='row';$('#ac').append(r)}r.prepend(b);oneLine();tight();return}
 f.k==='p'?dealPuzzle(f,me):dealSpot(f,me);tight()}
const goal=c=>{$('#tk').innerHTML=turnTag(c,SIDE[c]+' to move');tag();oneLine()},back1=f=>f.again?'This one came back. ':'';
const arrive=(before,after,m,me,go)=>{if(!m){show(after);go();return}show(before);setTimeout(()=>{if(me!==run)return;show(after,m);say(m.san);go()},420)}; // you see and hear their move at the same time
const hinting=get=>{const s=$('#sk');if(s)s.onclick=skip;$('#hi').onclick=()=>{const u=get();if(!u)return;hint++;used=Math.max(used,hint);if(hint===1){B.marks([...(B.last||[]).filter(x=>x[1]!=='ok'),[u.slice(0,2),'ok']]);$('#ms').className='msg';$('#ms').textContent='It’s this piece.'}else{B.arrow(u);$('#hi').disabled=true}}};
function dealPuzzle(f,me){const z=f.z,g=new Chess(z.f),mine=g.turn()==='w'?'b':'w';let ply=1,miss=0,tries=0,t0=0,think0=0,alt=null;const o0=play(g,z.m[0]);f.lm=o0;frame('','');goal(mine);if(B.side!==mine)B.flip(mine);setTimeout(warm,600);
 pn(`<p class="msg" id="ms" aria-live="polite">${AIM?`${SK[AIM.k].n}, ${AIM.n+1} of 5`:back1(f)||(placed()?'':'Find the best move.')}</p>`+skipRow());hinting(()=>ply<z.m.length&&B.game?z.m[ply]:null);
 const turn=()=>ask(g,async m=>{busyF=true;think0||=Date.now()-t0;const t=new Chess(g.fen());t.move(m.san);
   if(!sameMove(m,z.m[ply])&&!t.isCheckmate()){stop();show(t,m);const say1=x=>{$('#ms').className='msg';$('#ms').textContent=x};say1('Checking…');const want=play(new Chess(g.fen()),z.m[ply]),w=await weigh(g.fen(),want.san,m.san,400);if(me!==run)return;
    const slow=w.mate;if(w.mates){alt=[m,want];f.lm=m;return done()} // another way to force mate counts. Nothing else does: a deep check of 2,005 puzzle moves found no other move as good, and a quick check on a phone would wrongly pass some
    tries++;if(w.loss<=12)say1(slow?'Good move. But there’s a checkmate.':'Good move. There’s a stronger one.');
    else{miss++;if(w.reply){B.arrow(w.reply.from+w.reply.to);say1(miss>1?'They can reply like this. Follow the arrow.':'They can reply like this. Try again.')}else say1('Try another move.')}
    await wait(1500);if(me!==run)return;show(g,f.lm);if(miss>1||tries>2){used=2;B.arrow(z.m[ply])}return turn()}
   g.move(m.san);show(g,m);f.lm=m;ply++;if(ply>=z.m.length||t.isCheckmate())return done();stop();$('#ms').textContent='';await gap(430);if(me!==run)return;const o=play(g,z.m[ply++]);f.lm=o;show(g,o);say(o.san);$('#ms').className='msg';$('#ms').textContent='Keep going.';hint=0;$('#hi').disabled=false;turn()});
 arrive(new Chess(z.f),g,o0,me,()=>{t0=Date.now();turn()});
 const done=()=>{stop();const q=miss||used>1?2:used||think0>12000?1:0,old=level(),pl=getv('pl',0),e=1/(1+10**((z.r-old)/400)),s=q===2?0:used?.7:1;
  if(f.replay){if(q<2)st.pz[z.i]={...st.pz[z.i],due:0}}else{mark(z,q);setv('level',Math.round(Math.max(600,Math.min(3200,old+(placed()?20:[400,330,280,230,190,160,130,110,90,80][pl]*(q===0&&think0<8000&&pl<4?1.25:1))*(s-e)))))}
  const T=FOUND[topic(z)]||['',''],x=new Chess(z.f);play(x,z.m[0]);
  settle({ok:q<2,how:howOf(miss,tries,used),name:alt?'':T[0],text:alt?`${num(alt[0])} is as good as ${num(alt[1])}. Both are right.`:T[1],moves:sanLine(x.fen(),z.m.slice(1),7),fen:z.f,line:z.m,i:alt?ply:undefined,hard:z.r-old>=120,quick:!used&&think0<6000,old,r:z.r})}}
function dealSpot(f,me){const[g,lm]=f.f?[new Chess(f.f),null]:setup(f.s),c=g.turn();let from=null;if(lm){from=new Chess(lm.before)}
 frame('','');goal(c);if(B.side!==c)B.flip(c);const where=f.v?`${f.day?'Today’s position: ':''}${f.v}. `:f.op?`${f.op}. `:'';
 pn(`<p class="msg" id="ms" aria-live="polite">${esc(back1(f)+where+(f.missed?`${f.who} missed it.`:typeof f.ask==='string'?f.ask:f.q?'What does the main line play?':''))}</p>`+skipRow());hinting(()=>{if(!B.game)return null;const m=new Chess(g.fen()).move(f.ok[0]);return m.from+m.to});
 arrive(from,g,lm,me,()=>solve({g,last:lm,ok:f.ok,q:f.q,idea:f.idea,strict:/^(h:day|n:w):/.test(f.id),done:r=>{const miss=r.miss||used>1;stop();if(f.replay){const k=st.cards[f.id];if(!miss&&k){delete k.m;k.t=Date.now()}}else{if(f.day)setv('day',{n:today(),hit:!miss});if(!f.day||miss)card(f.id,!miss);else st.done[f.id]={t:Date.now()}}const best=num(new Chess(g.fen()).move(f.ok[0])),x=new Chess(g.fen());let u=[];try{for(const s of(f.line||f.ok[0]).replace(/\d+(\.+|…)\s*/g,'').replaceAll('‑','-').split(/\s+/)){const m=x.move(s);u.push(uci(m))}}catch{}
  settle({ok:!miss,how:howOf(miss,r.tries,r.shown?2:used),champ:f.missed&&!miss&&f.who,name:f.name||'',text:f.op||f.idea?f.say:f.missed?miss?`${f.who} missed it too.`:`${f.who} played ${f.missed} instead.`:r.alt?`${f.who} chose ${best}. Yours works too.`:miss?`${f.who} played ${best}.`:`Same move as ${f.who}.`,moves:f.line||best,fen:g.fen(),line:u,at:1,when:f.v,alt:r.alt})}}))}
// The line after every answer. It has one job: say if you got it right, in words nobody has to think about
const howOf=(miss,tries,used)=>used>1?'shown':miss?tries<2?'second':'end':used?'hint':'',MISSED='You missed this one.',LINE={shown:MISSED,second:'Found it on the second try.',end:'You got there in the end.',hint:'Correct, with a hint.'};
function settle(x){const rp=!!FI?.replay,n=getv('fn',0)+(rp?0:1),pl=getv('pl',0),first=!placed();if(!rp){setv('fn',n);streak=x.ok?streak+1:0;if(!tally.n)tally.from=x.old||level();tally.n++}if(FI?.k==='s')met.add(FI.id);if(first&&!rp)setv('pl',pl+1);const now=first&&placed();if(now){tally={n:0,from:level()};setv('climb',climbOf(level()));setv('scale',STRICT);setv('start',level())}
 const over=!rp&&placed()&&!now&&shown()>=ROAD[at()].hi&&at()<ROAD.length-1;if(over)setv('climb',at()+1);
 const h=now?`Your puzzle rating: ${shown()}`:over?`You reached ${ROAD[at()].lo}.`:x.head?x.head:x.how?LINE[x.how]:x.champ?`Correct. ${x.champ} missed it.`:x.hard&&!first?'Correct. That was a hard one.':!rp&&streak>2&&streak%2?`Correct. That’s ${streak} in a row.`:x.quick&&n%2?'Correct, and quick.':'Correct.';
 const text=now?'Every puzzle makes it more exact. Our scale is strict, about 200 below Lichess.':over?`Next level: ${ROAD[at()].hi}.`:x.text;
 label('');task(h);const rest=tally.n===12&&!now&&!over&&!rp;
 pn(`<p>${x.name&&!now&&!over?`<strong>${esc(x.name)}.</strong> `:''}${esc(text||'')}</p>${x.moves&&!now?`<p class="moves">${x.how==='shown'?'<b>Answer:</b> ':''}${esc(x.moves)}</p>${x.when?`<p class="soft small when">${esc(x.when)}</p>`:''}`:''}${rest?`<p class="soft">12 positions done${level()>tally.from?`, and ${level()-tally.from} points up`:''}. A good moment for a real game.</p>`:''}${x.extra||''}<div class="row">${x.line?.length>1&&!rest?'<button id="pv" class="step" aria-label="Previous move">‹</button><button id="fw" class="step" aria-label="Next move">›</button><span class="moves" id="ct"></span>':''}${rest?'<button id="gm">Play a game</button>':''}<button class="main" id="nx">${rp?'Back to the list':'Next'}</button></div>`);
 if(x.line?.length>1&&!rest){const F=x.fen,l=x.line;let i=x.i??(x.at||l.length);const go=k=>{i=Math.max(0,Math.min(l.length,k));const g=new Chess(F);let m;for(const u of l.slice(0,i))m=play(g,u);show(g,m);$('#pv').disabled=!i;$('#fw').disabled=i===l.length};$('#pv').onclick=()=>go(i-1);$('#fw').onclick=()=>go(i+1);$('#fw').disabled=i===l.length;if(x.at)show((()=>{const g=new Chess(F);play(g,l[0]);return g})(),new Chess(F).move({from:l[0].slice(0,2),to:l[0].slice(2,4),promotion:l[0][4]}))}
 $('.play').classList.add(x.ok?'won':'lost');$('.play').classList.toggle('said',x.ok&&!now&&!over);oneLine();rank(first||rp?0:level()-(x.old||level()));if(rest)$('#gm').onclick=()=>{FI=null;go('warm')};FI=null;busyF=false;if(rp){save();$('#nx').onclick=()=>go('recent');tight();return}PEND=null;$('#nx').onclick=home;tight();save();more();
 if(AIM)AIM.ok+=x.ok?1:0;if(AIM&&++AIM.n>4){const k=AIM.k;pn(`${$('#pn').innerHTML}<p><strong>${SK[k].n}: you got ${AIM.ok} of 5 right.</strong></p><div class="row"><button id="mx">Mix it up</button><button class="main" id="nx">Five more</button></div>`);$('#mx').onclick=()=>go('home');$('#nx').onclick=()=>{aim(k);home()};tight()}prep()}
const aim=k=>{if(k)more(skl(k));AIM=k?{k,n:0,ok:0}:null;FI=NXT=null};
// the page never scrolls for one more line of text
function tight(){const e=$('.feed');if(!e)return;const L=['t1','t2','t3','t4'];e.classList.remove(...L);for(const c of['',...L]){if(c)e.classList.add(c);if(box.scrollHeight<=box.clientHeight)return}}
function feedEnd(text,extra){const f=FI,h=$('#tk').textContent;if(f.k==='e'&&passed)st.done[f.id]={t:Date.now()};settle({ok:passed,head:h,text:text.replace(/<[^>]+>/g,' ').replace('Well done.','').replace(/\s+/g,' ').trim(),moves:'',name:''})}
// everything you've played lately. The ones that got away come first
const PAST=/^(h:day|h:\w+|n:\w+|s:\w+):\d+$/,past=()=>{const o=Object.entries(st.pz).map(([i,p])=>({i:'p:'+i,t:p.t,miss:!!p.due&&p.due-today(p.t)<2}));for(const[i,c]of Object.entries(st.cards))if(PAST.test(i))o.push({i,t:c.t,miss:!!c.m});for(const[i,c]of Object.entries(st.done))if(i.startsWith('h:day:')&&!st.cards[i])o.push({i,t:c.t,miss:false});return o.sort((a,b)=>b.t-a.t)};
const pastSpot=(i,d)=>{const f=i[0]==='p'?(z=>z&&{k:'p',z})(d.p.find(z=>'p:'+z.i===i)):/^(h:day|n:w):/.test(i)?homeSpot(i,{},d):libSpot(i);return f&&{...f,replay:true}};
const needPast=async then=>{const me=++run;if(!DATA||!IDEA)app.innerHTML='<section class="home"><p class="soft">Setting up the board.</p></section>';try{const[d,l]=await Promise.all([data(),IDEA||fetch('data/lessons.json').then(r=>{if(!r.ok)throw 0;return r.json()})]);IDEA=l;await moreFor(past().slice(0,60).map(x=>x.i[0]==='p'&&st.pz[x.i.slice(2)]));if(me===run)then(d)}catch{if(me===run)app.innerHTML='<section class="home"><p class="bad">This didn’t load. Check your connection and reload.</p></section>'}};
const ago=t=>{const n=today()-today(t);return n<1?'today':n<2?'yesterday':new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
function recent(d){++run;queue=[];lastOp='';view='path';nav();B=null;const l=past(),row=x=>{const f=pastSpot(x.i,d);if(!f)return'';let g,m;if(f.k==='p'){g=new Chess(f.z.f);m=play(g,f.z.m[0])}else[g,m]=f.f?[new Chess(f.f),null]:setup(f.s);const c=g.turn();return`<li><a href="#again-${x.i.replaceAll(':','-')}">${pic(g,m,c)}<span class="two2">${SIDE[c]} to move<small>${esc(f.k==='p'?'Puzzle':f.v||f.op)}, ${ago(x.t)}</small></span><span>›</span></a></li>`},part=(h,k,n)=>{const r=l.filter(x=>x.miss===k).slice(0,n).map(row).join('');return r?`<div class="stack" style="gap:10px"><h3>${h}</h3><ol class="today pics">${r}</ol></div>`:''};
 if(!l.length)return go('path');app.innerHTML=`<section class="home deep"><a class="back" href="#path">‹ Path</a><div class="stack tight"><h1>Recent positions</h1><p class="soft">Tap one to play it again. Your rating won’t change.</p></div>${part('Worth another look',true,20)}${part('Solved',false,30)}</section>`;top0()}
let AGAIN=false,HOLD=null;
function replay(i,d){const f=pastSpot(i,d);if(!f)return go('recent');++run;if(!AGAIN)HOLD=FI;AGAIN=true;FEED=true;queue=[];lastOp='';FI=f;deal()}
function path(){++run;queue=[];lastOp='';view='path';nav();B=null;carry();const ok=placed(),c0=ok?at():-1,L=shown(),x=ROAD[Math.max(0,c0)],lo=ok&&weakest();
 app.innerHTML=`<section class="home deep climb"><div class="stack tight"><p class="soft small">Your puzzle rating</p><h1 class="big">${ok?L:'?'}</h1><p>${!ok?(getv('pl',0)?`${10-getv('pl',0)} more ${getv('pl',0)>8?'puzzle':'puzzles'} to see it.`:'Solve 10 puzzles to see it.'):x.hi>L?`${x.hi-L} more to reach ${x.hi}.`:'You’re at the very top.'}</p></div>${ok?`<div class="bars"><p class="soft small">Right first time, in your last 10 of each</p><ul>${ranked().map(k=>`<li${k===lo?' class="low"':''}><span>${SK[k].n}</span><i style="--p:${hits(k)/lg(k).length*100}%" aria-hidden="true"></i><b>${hits(k)} of ${lg(k).length}</b></li>`).join('')}</ul></div>`:''}<ol class="today">${past().length?'<li><a href="#recent"><span>Recent positions</span><span>›</span></a></li>':''}<li><a href="#lessons"><span>Pick a topic yourself</span><span>›</span></a></li></ol><a class="cta" href="#${lo?`train-${lo}`:'home'}">${lo?`Practise ${SK[lo].n.toLowerCase()}`:ok?'Solve the next puzzle':getv('pl',0)?`Continue with puzzle ${getv('pl',0)+1}`:'Find my puzzle rating'}</a></section>`;top0()}

// ---------- lesson library: everything by topic. Openings, tactics, mates, attack, strategy, endings, thinking
let IDEA=null,lastLib='';const needIdeas=async then=>{if(IDEA)return then();const me=++run;app.innerHTML='<section class="home"><p class="soft">Setting up the board.</p></section>';try{IDEA=await fetch('data/lessons.json').then(r=>{if(!r.ok)throw 0;return r.json()});if(me===run)then()}catch{if(me===run)app.innerHTML='<section class="home"><p class="bad">This didn’t load. Check your connection and reload.</p></section>'}};
const ideas=g=>Object.keys(IDEA.ideas).filter(k=>IDEA.ideas[k].g===g).map(k=>'i:'+k),T=l=>l.split(' ').map(t=>`p:${t}:0`),E=l=>l.split(' ').map(t=>'e:'+t);
const LIB=()=>[
 ['start','Foundations','Good first moves, a safe king and the basic checkmates',[...ideas('start'),...T('earlyMistake mateIn1'),...E('ladder queen rook')]],
 ['open','Openings','20 in depth and 47 short ones, all with challenges',['y:deep','y:openings','y:shorts']],
 ['tac',SK.tac.n,SK.tac.s,T('fork pin skewer discoveredAttack discoveredCheck doubleCheck capturingDefender deflection attraction clearance intermezzo interference trappedPiece quietMove')],
 ['mate','Checkmates',SK.mate.s,T('mateIn2 mateIn3 backRankMate smotheredMate patternMate')],
 ['def',SK.def.n,SK.def.s,[...T('defensiveMove'),'i:prevent','k:hold',...E('straight philidor philidor2 rookpawn wrongbishop oppbishops vancura'),...T('hangingPiece')]],
 ['attack',SK.attack.n,SK.attack.s,[...ideas('attack'),...T('kingsideAttack exposedKing sacrifice')]],
 ['plan','Strategy','Make a plan, and get more from a good position',[...ideas('plan'),...MASTERS.map(m=>m.id)]],
 ['end','Endings',SK.end.s,[...ideas('win'),...E('square kpkey opposition triangle breakthrough outside majority lucena lucena2 bishops bn bn2 nn'),...T('pawnEndgame rookEndgame bishopEndgame knightEndgame queenEndgame advancedPawn promotion zugzwang')]],
 ['think',SK.calc.n,SK.calc.s,['c:0','v:follow:'+getv('follow',4),...T('quietMove'),'k:win','v:blind','v:colour','v:find']],
 ['guess','Guess the champion’s moves','Play through a whole game and match their choices',PATH.flatMap(s=>s.items).filter((x,i,l)=>x[0]==='g'&&l.indexOf(x)===i).sort((x,y)=>CHAMPS[x.split(':')[1]-1].y-CHAMPS[y.split(':')[1]-1].y)]];
const YN={deep:'Your three openings',openings:'20 openings in depth',shorts:'More openings, with challenges',matches:'Championship matches',like:'Play like a champion'},YH={shorts:'shorts',like:'like'};
const termOf=i=>i[0]==='p'&&FOUND[i.split(':')[1]]?.[1]||''; // most visitors never learned the words, so the meaning stands beside them
const libName=i=>{const[k,x]=i.split(':');return k==='y'?YN[x]:k==='i'?IDEA.ideas[x].name:i==='c:0'?'Calculate a whole line':k==='k'?x==='win'?'Win a won game':'Save a hard game':k==='m'?LESSON[i].name:k==='e'?LESSON[i].name:title(i)},
 libHref=i=>{const[k,x]=i.split(':');return k==='y'?x:k==='i'||k==='k'?`${k}-${x}`:i==='c:0'?slug(PATH.flatMap(s=>s.items).filter(j=>j[0]==='c').find(j=>!isDone(j))||'c:1'):slug(i)},
 ideaDone=x=>IDEA.ideas[x].items.filter((_,n)=>right1(`s:${x}:${n}`)).length,
 libState=i=>{const[k,x]=i.split(':');if(k==='y'){if(x==='deep')return getv('pick',0)?'✓':'';const l=x==='shorts'?IDEA.short.map(o=>shortDone(o)>o.ch.length):x==='like'?Object.keys(IDEA.like).map(w=>likeIds(w).every(right1)):x==='matches'&&MG?MG.map(g=>did(g)===waysOf(g).length):[],n=l.filter(Boolean).length;return n?`${n} of ${l.length}`:''}if(k==='i'){const n=ideaDone(x),of=IDEA.ideas[x].items.length;return n===of?'✓':n?`${n} of ${of}`:''}if(k==='p'){const o=getv('tl',{})[x];return o&&getv('met',{})[x]?'✓':''}if(k==='k'){const n=Object.keys(st.done).filter(d=>d.startsWith(i+':')).length;return n?`${n} of ${IDEA[x].length}`:''}return st.done[i]?'✓':''};
const nextIn=g=>{const l=LIB().find(x=>x[0]===g)[3].filter(i=>!/^(y:|v:(blind|colour|find))/.test(i));const even=getv('ln',0)%2===0,mine=l.filter(i=>/^[pc]/.test(i)===even);return mine.find(i=>!libState(i))||l.filter(i=>i[0]==='p').sort((x,y)=>tl(x.split(':')[1])-tl(y.split(':')[1]))[0]||l[Math.random()*l.length|0]};
let lesson=false;
function learnOne(g){const r=LIB().find(x=>x[0]===g);if(!r)return go('lessons');++run;queue=[];lastOp='';view='lessons';nav();lastLib=g;B=null;const next=r[3].find(i=>!libState(i))||r[3][0],sk=SKS.find(k=>SK[k].g===g);
 app.innerHTML=`<section class="home deep"><a class="back" href="${g==='guess'?'#matches':'#lessons'}">‹ ${g==='guess'?'Championship matches':'Pick a topic'}</a><div class="stack tight"><h1>${r[1]}</h1><p class="soft">${r[2]}.${sk&&placed()&&lg(sk)?` You got <strong>${tally10(sk)}</strong> right.`:''}</p></div><a class="cta" href="#${libHref(next)}">Next: ${esc(libName(next))}</a><ol class="today">${r[3].map(i=>`<li${i===next?' class="cur" aria-current="step"':''}><a href="#${libHref(i)}"><span${termOf(i)?' class="two2"':''}>${esc(libName(i))}${termOf(i)?`<small>${esc(termOf(i))}</small>`:''}</span><span>${libState(i)}</span></a></li>`).join('')}</ol></section>`;top0()}
// one idea of strategy: what it is, how a champion used it, then find it yourself
function idea(x){const me=++run,I=IDEA.ideas[x],ids=I.items.map((_,n)=>`s:${x}:${n}`),fresh=ids.filter(i=>!st.cards[i]),due=ids.filter(i=>st.cards[i]?.due<=today()),rest=ids.filter(i=>st.cards[i]&&!due.includes(i)).sort((a,b)=>st.cards[a].due-st.cards[b].due),first=!getv('met',{})['i:'+x],pool=[...due,...fresh,...rest].filter(i=>!first||i!==ids[0]),set=pool.slice(0,4).map(i=>+i.split(':')[2]);let k=0,ok=0;
 screen(I.name,'');const at=n=>{const it=I.items[n],[g,last]=setup(it.s);bare(false);turnTo(g.turn());show(g,last);return[it,g,last]},played=it=>`${it.who} played it: ${it.v}.`;
 const intro=()=>{const[it,g]=at(0),m=new Chess(g.fen()).move(it.ok[0]);B.arrow(m.from+m.to);$('.play').classList.add('plan');label(it.v);task(I.name);pn(`<ul class="steps pts">${I.p.map(p=>`<li>${esc(p)}</li>`).join('')}</ul><div class="row"><button class="main" id="go">Your turn</button></div>`);$('#go').onclick=()=>{setv('met',{...getv('met',{}),['i:'+x]:1});next()}};
 const next=()=>{if(me!==run)return;if(k>=set.length){score=[ok,set.length];task(`You found ${ok} of ${set.length}.`);if(ok*2>=set.length)finish('i:'+x);return ending('i-'+x,`<p>${ok<set.length?'The ones you missed come back tomorrow.':'These come back in a few days, to make sure they stay.'}</p>`,'',true)}
  $('.play').classList.remove('plan');const n=set[k],[it,g,last]=at(n);say(last.san);label(`${I.name}: ${k+1} of ${set.length}`);task(I.ask);pn(`<p class="msg" id="ms" aria-live="polite">${esc(it.v)}.</p>`);solve({g,last,ok:it.ok,idea:true,done:r=>{const m=r.m;card(`s:${x}:${n}`,!r.miss);if(!r.miss)ok++;k++;task(r.miss?`The answer was ${num(m)}.`:`Correct: ${num(m)}.`);
   pn(`<p>${m.san===it.ok[0]?esc(played(it)):`${esc(it.who)} played ${it.ok[0]}. Yours is just as good.`}</p>${m.san===it.ok[0]&&it.line?`<p class="moves">Best line: ${esc(it.line)}</p>`:''}<div class="row"><button class="main" id="nx">${k<set.length?'Next':'See result'}</button></div>`);$('#nx').onclick=next}})};
 first?intro():next()}
// the other openings: play the main line with an arrow, once from memory, then answer the usual slips
const owedLib=()=>Object.entries(st.cards).filter(([i,c])=>/^(s|h):\w+:\d+$|^n:\w+:\d+$/.test(i)&&c.due<=today()).map(([i])=>i);
function repeats(){const ids=owedLib().filter(i=>{const[k,x,n]=i.split(':');return k==='s'?IDEA.ideas[x]?.items[n]:k==='h'?x==='day'?DAILY[n]:IDEA.like[x]?.[n]:shortOf(x)?.ch[n]});if(!ids.length)return go('lessons');quiz('From your lessons','repeat',ids,i=>{const[k,x,n]=i.split(':');if(k==='s'){const it=IDEA.ideas[x].items[n];return{...it,sub:it.v+'.',text:`${it.who} played ${it.ok[0]} here.`,ask:()=>IDEA.ideas[x].ask}}if(k==='h'&&x==='day')return dayX(+n);if(k==='h'){const it=IDEA.like[x][n];return{...it,sub:it.v+'.',text:`${it.who} played it.`,ask:(m,f,y)=>`Find the move for ${y}.`}}const o=shortOf(x);return{...o.ch[n],sub:o.name+'.',ask:(m,foe)=>o.ch[n].q?'What does the main line play?':`${foe} played ${m}. What’s your answer?`}})}
const setOf=(ids)=>{const due=ids.filter(i=>st.cards[i]?.due<=today()),fresh=ids.filter(i=>!st.cards[i]),rest=ids.filter(i=>st.cards[i]&&!due.includes(i)).sort((x,y)=>st.cards[x].due-st.cards[y].due);return[...due,...fresh,...rest]};
function quiz(name,again,ids,get,done){const me=++run,set=setOf(ids).slice(0,5);let k=0,ok=0;screen(name,'');const next=()=>{if(me!==run)return;if(k>=set.length){score=[ok,set.length];task(`${ok} of ${set.length} right.`);done?.(ok,set.length);return ending(again,`<p>${ok<set.length?'The ones you missed come back tomorrow.':'These come back in a few days, to make sure they stay.'}</p>`,'',true)}
  const id=set[k],x=get(id),[g,last]=posOf(x);bare(false);turnTo(g.turn());show(g,last);say(last.san);label(`${name}: ${k+1} of ${set.length}`);task(x.ask(num(last),SIDE[last.color],SIDE[g.turn()]));pn(`<p class="msg" id="ms" aria-live="polite">${esc(x.sub||'')}</p>`);solve({g,last,ok:x.ok,q:x.q,done:r=>{const m=r.m;card(id,!r.miss);if(!r.miss)ok++;k++;task(verdict(r));pn(`<p>${r.note?`The main move is ${r.note}. `:''}${esc(x.text)}</p>${x.line?`<p class="moves">Best line: ${esc(x.line)}</p>`:''}<div class="row"><button class="main" id="nx">${k<set.length?'Next':'See result'}</button></div>`);$('#nx').onclick=next}})};next()}
const shortOf=x=>IDEA.short.find(o=>o.id===x),chIds=o=>o.ch.map((_,n)=>`n:${o.id}:${n}`),shortDone=o=>chIds(o).filter(right1).length+(st.done['n:'+o.id]?1:0);
function shortLine(o){const me=++run,ms=o.moves.split(' '),mine=o.side==='w'?0:1;let learn=true,ply=0,miss=0,g=new Chess();screen(o.name,'Learn the moves.');$('.play').classList.add('plan');turnTo(o.side);show(g);
 pn(`<p class="msg" id="ms" aria-live="polite"></p><p class="soft" id="pi">${esc(o.idea)}</p><div class="row"><button id="kn">Skip to the challenges</button></div>`);const on=()=>{finish('n:'+o.id);go('s-'+o.id+'-try')};$('#kn').onclick=on;
 const step=async()=>{if(me!==run)return;if(ply>=ms.length||(ply===ms.length-1&&ply%2!==mine)){stop();if(learn){learn=false;task('Good. Now from memory.');await gap(1100);if(me!==run)return;g=new Chess();ply=0;show(g);$('#pi').textContent=o.idea;$('#ms').textContent='';return step()}task('That’s the main line.');finish('n:'+o.id);pn(`<p>${esc(o.idea)}</p><div class="row"><button class="main" id="nx">${o.ch.length} challenges</button></div>`);$('#nx').onclick=on;return}
  if(ply%2!==mine){stop();await gap(380);if(me!==run)return;const m=g.move(ms[ply++]);show(g,m);say(m.san);step();return}
  const w=new Chess(g.fen()).move(ms[ply]);task(learn?`Play ${num(w)}`:`From memory: move ${(ply>>1)+1}`);if(learn){B.arrow(w.from+w.to);$('#ms').className='msg';$('#ms').textContent=spell(w.san)+'.';$('#pi').textContent=o.why[ply>>1]}
  ask(g,m=>{if(m.san!==w.san){miss++;B.set(g.fen());$('#ms').className='msg bad';$('#ms').textContent=learn||miss>1?`It’s ${num(w)}. Follow the arrow.`:'Not that one. Try again.';if(learn||miss>1)B.arrow(w.from+w.to);return}miss=0;$('#ms').className='msg';if(!learn){$('#ms').textContent=spell(w.san)+'.';$('#pi').textContent=o.why[ply>>1]}g.move(w.san);ply++;show(g,m);step()},learn?w.san:'')};step()}
const shortTry=o=>quiz(o.name,'s-'+o.id+'-try',chIds(o),id=>{const x=o.ch[+id.split(':')[2]];return{...x,ask:(n,foe)=>x.q?'What does the main line play?':`${foe} played ${n}. What’s your answer?`}});
function shorts(){++run;queue=[];lastOp='';view='lessons';nav();lastLib='open';B=null;const sec=(t,f)=>{const l=IDEA.short.filter(f);return`<div class="stack" style="gap:10px"><h3>${t}</h3><ol class="today">${l.map(o=>{const n=shortDone(o),of=o.ch.length+1;return`<li><a href="#s-${o.id}"><span class="two2"><span>${esc(o.name)}</span><small>${numbered(o.moves.split(' ').slice(0,o.name.length>26?4:6))}</small></span><span>${n===of?'✓':n?`${n} of ${of}`:''}</span></a></li>`}).join('')}</ol></div>`};
 app.innerHTML=`<section class="home deep"><a class="back" href="#openings">‹ All openings</a><div class="stack tight"><h1>More openings</h1><p class="soft">Short lessons: one main line, then challenges.</p></div>${sec('After 1. e4',o=>o.moves.startsWith('e4'))}${sec('After 1. d4',o=>o.moves.startsWith('d4'))}${sec('Other first moves',o=>!/^[ed]4/.test(o.moves))}</section>`;top0()}
// play like a champion: their best moves, one after the other
const likeIds=w=>IDEA.like[w].map((_,n)=>`h:${w}:${n}`);
function likeAll(){++run;queue=[];lastOp='';view='lessons';nav();lastLib='';B=null;
 app.innerHTML=`<section class="home deep"><a class="back" href="#matches">‹ Championship matches</a><div class="stack tight"><h1>Play like a champion</h1><p class="soft">Find the moves they found.</p></div><ol class="today">${Object.keys(IDEA.like).map(w=>{const n=likeIds(w).filter(right1).length,of=likeIds(w).length;return`<li><a href="#h-${w}"><span>${esc(IDEA.like[w][0].who)}</span><span>${n===of?'✓':n?`${n} of ${of}`:''}</span></a></li>`}).join('')}</ol></section>`;top0()}
const like=w=>quiz(`Play like ${IDEA.like[w][0].who}`,'h-'+w,likeIds(w),id=>{const x=IDEA.like[w][+id.split(':')[2]];return{...x,text:`${x.who} played it. It’s the best move here.`,sub:x.v+'.',ask:(n,foe,you)=>`Find the move for ${you}.`}});

// play a champion's position to the end of the hard part, against the engine
function keep(kind){const me=++run,L=IDEA[kind],n=L.findIndex((_,i)=>!st.done[`k:${kind}:${i}`]),at=n<0?Math.random()*L.length|0:n,it=L[at],[g,last]=setup(it.s),you=g.turn(),N=kind==='win'?14:12,elo=level()>=1900?2100:level()>=1500?1800:1500,start=Math.round(chance(it.cp));let c=0;
 screen(it.v,kind==='win'?'You’re winning. Finish it.':'You’re worse. Hold on.');$('.play').classList.add('plan');turnTo(you);show(g,last);
 pn(`<p class="msg" id="ms" aria-live="polite">Your winning chances: about ${start}%.</p><p class="soft" id="pi">${kind==='win'?`Keep it for ${N} moves. Trade pieces, stop their tricks, don’t rush.`:`Last ${N} moves. Guard what’s weak and set small problems.`}</p>`);
 const end=(t,ok,text)=>{stop();if(ok)finish(`k:${kind}:${at}`);task(t);ending('k-'+kind,`<p>${text}</p>`)};
 const over1=()=>{const o=over(g);if(!o)return false;const won=o==='mate'&&g.turn()!==you;end(won?'Checkmate. You won.':o==='mate'?'Checkmate. You lost.':'It’s a draw.',won||(o!=='mate'&&kind==='hold'),won?'Clean finish.':o==='mate'?'Look at the last moves, then try again.':kind==='hold'?'You saved it.':'There was more in it. Try again.');return true};
 const his=async()=>{stop();if(over1())return;let r;try{r=await think(g.fen(),{ms:350,elo})}catch{$('#ms').textContent='The engine didn’t load. Check your connection and reload.';return}await gap(150);if(me!==run)return;const m=g.move({from:r.best.slice(0,2),to:r.best.slice(2,4),promotion:r.best[4]});show(g,m);say(m.san);if(over1())return;
  if(c>=N){$('#ms').textContent='Checking the position';const e=await think(g.fen(),{ms:1200});if(me!==run)return;const now=Math.round(chance(e.cp)),good=now>=start-(kind==='win'?8:10);return end(`From ${start}% to ${now}%.`,good,good?kind==='win'?'You kept the win in your hands.':'You held on. The game is still alive.':'Look for the move where it changed, then try again.')}
  $('#ms').textContent=`Your move, ${c+1} of ${N}.`;turn()};
 const turn=()=>ask(g,m=>{g.move(m.san);c++;show(g,m);his()});warm();turn()}

// ---------- before you play: three easy puzzles, one line for each colour, one thing to remember
const auto=()=>{const r=reviews().filter(x=>x.cause).sort((a,b)=>b.t-a.t).slice(0,10);if(!r.length)return'';const n={};for(const x of r)n[x.cause]=(n[x.cause]||0)+1;return TIP[CAUSE.indexOf(Object.entries(n).sort((a,b)=>b[1]-a[1])[0][0])]};
const mine=()=>Object.entries(st.cards).filter(([i,c])=>i[0]==='x'&&c.due<=today()&&st.reviews[i.slice(2)]).sort((a,b)=>a[1].due-b[1].due||a[1].t-b[1].t).map(([i])=>i).slice(0,2);
const dayOf=t=>new Date(t).toDateString(),lineOf=ids=>{const all=ids.flatMap(COURSE),k=all.filter(l=>st.cards[l.id]).sort((a,b)=>st.cards[a.id].due-st.cards[b.id].due);if(k[0]&&st.cards[k[0].id].due<=today())return k[0];if(k.some(l=>dayOf(st.cards[l.id].t)===dayOf(Date.now())))return null;
 const n=ids.map(i=>COURSE(i)).sort((a,b)=>a.filter(l=>st.cards[l.id]).length-b.filter(l=>st.cards[l.id]).length);return n.flatMap(L=>L.find(l=>!st.cards[l.id])||[])[0]||null}; // due first, then one new line a day, then nothing
const linesFor=s=>{const p=ownPick();return lineOf((s==='w'?[p.w]:[p.e,p.d]).filter(Boolean))};
async function warmUp(){const r=await loading('Warm-up','Getting ready');if(!r)return;const d=r[1],w=linesFor('w'),b=linesFor('b'),pool=pick(d.p,{n:3,at:level()-350,max:3,back:0}),own=mine();warm();
 const line=(l,c,then)=>l?opening(l.id,undefined,{name:`Warm-up, your opening as ${c}`,then}):then();
 const first=k=>k<own.length?revisit(own[k],()=>first(k+1),`Warm-up, a mistake from your own game`):puzzles(),go=()=>first(0),puzzles=()=>patterns('warm',{items:pool.slice(0,3-own.length),name:'Warm-up',then:()=>line(w,'White',()=>line(b,'Black',remember))});
 go()}
// the same three before every game, so they stick: the saying trainers use, and a full sentence that says what to do
const HABITS=[['Checks, captures, threats.','Look at your opponent’s last move. What can they check, capture or threaten now? Then look for your own.'],['Loose pieces drop off.','A piece that nothing protects is easy to lose. Protect yours and attack theirs.']];
function remember(){++run;screen('','Last minute tips',{type:false,tools:false});show(new Chess());stop();bare(true);$('.play').classList.add('tip');
 pn(`<ol class="habits">${HABITS.map(([a,t],i)=>`<li><b>${i+1}</b><span><strong>${a}</strong>${t}</span></li>`).join('')}</ol><div class="row"><button id="dn">Not now</button><a class="cta" id="pl" href="https://www.chess.com/play/online" target="_blank" rel="noopener">Play on Chess.com</a></div>`);
 $('#pl').addEventListener('click',()=>setv('loop',1));$('#dn').onclick=()=>{setv('loop',1);go('home')}}

// ---------- home
const picked=()=>({...AUTO,...getv('pick',{})}),applyPick=()=>{const p=picked(),L={w:COURSE(p.w),e:COURSE(p.e),d:COURSE(p.d)};PATH.forEach((s,i)=>{s.items=RAW[i].map(x=>x[0]==='@'?L[x[1]][+x.slice(2)]?.id:x).filter(Boolean)})};
let trail=false;
const dayN=()=>((today()-20810)%DAILY.length+DAILY.length)%DAILY.length,dayX=n=>{const[v,who,s,ok,line]=DAILY[n];return{v,who,s,ok:[ok],line,sub:v+'.',text:`${who} played it. It’s the best move here.`,ask:(m,foe,y)=>`Find the move for ${y}.`}};
function daily(){const n=dayN(),x=dayX(n);screen('Today’s position','');const[g,last]=posOf(x);turnTo(g.turn());show(g,last);say(last.san);label(x.v);task(x.ask('','',SIDE[g.turn()]));pn('<p class="msg" id="ms" aria-live="polite">One move is clearly best.</p>');
 solve({g,last,ok:x.ok,strict:true,done:r=>{setv('day',{n:today(),hit:!r.miss});if(r.miss)card('h:day:'+n,false);task(verdict(r));ending('day',`<p>${r.note?`${esc(x.who)} chose ${r.note}.`:esc(x.text)}${r.miss?' It comes back tomorrow.':''}</p>${x.line?`<p class="moves">Best line: ${esc(x.line)}</p>`:''}`)}})}
function lessons(){++run;lastOp='';applyPick();queue=[];view='lessons';nav();B=null;const ck=placed(),lo=ck&&weakest(),pk=picked(),owe=owedLib().length+owed(),row=(t,s,h)=>`<li><a href="${h}"><span class="two2">${t}<small>${s}</small></span><span>›</span></a></li>`;
 app.innerHTML=`<section class="home deep"><a class="back" href="#path">‹ Path</a><div class="stack tight"><h1>Pick a topic</h1><p class="soft">Whatever you feel like today.</p></div>
 <ol class="today sk6">${SKS.map(k=>`<li${ck&&k===lo?' class="cur"':''}><a href="#learn-${SK[k].g}"><span class="two2">${SK[k].n}<small>${SK[k].s}</small></span><span>${ck&&lg(k)?`${hits(k)} of ${lg(k).length} right`:'›'}</span></a></li>`).join('')}</ol>
 <div class="stack" style="gap:10px"><h3>${owe?'Repeats and more':'More to learn'}</h3><ol class="today">${owe?row('Repeat what you missed',`${owe} waiting`,owedLib().length?'#l-z-due':'#l-p-due-1'):''}${row('Openings','Learn the first moves of a game, one at a time','#deep')}${row('Strategy','Make a plan, and get more from a good position','#learn-plan')}${row('Learn chess from championship matches','23 title games, 1892 to 2026','#matches')}${row('Foundations','Good first moves, a safe king and the basic checkmates','#learn-start')}</ol></div></section>`;top0()}
const LOOKS={dark:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',system:'<rect x="3" y="4" width="18" height="12.5" rx="2"/><path d="M9 20.5h6M12 16.5v4"/>'};
const mode=()=>{const t=getv('theme','system');return LOOKS[t]?t:'system'};
const MODE={light:'Light',dark:'Dark',system:'Auto'};
// Settings holds only what has no better place. Sound is the speaker on the board, openings live under Openings, and the rating keeps itself right
function about(){++run;view='about';nav();B=null;const some=window.LIVE&&!doc&&(getv('pl',0)||past().length);
 app.innerHTML=`<section class="home deep setts"><h1>Settings</h1><div class="group"><button class="line" id="lk"><span>Appearance</span><span class="ico1">${MODE[mode()]}<svg viewBox="0 0 24 24" aria-hidden="true">${LOOKS[mode()]}</svg></span></button></div>
 <ol class="today"><li><a href="#guide"><span>How it works</span><span>›</span></a></li><li><a href="#credits"><span>About and credits</span><span>›</span></a></li></ol>
 ${some?'<div class="group" id="fresh"><button class="line warn" id="fr0">Start fresh</button></div>':''}</section>`;top0();
 $('#lk').onclick=()=>{const o=matchMedia('(prefers-color-scheme:dark)').matches?['system','light','dark']:['system','dark','light'],t=o[(o.indexOf(mode())+1)%3];setv('theme',t);setTheme(t);about();$('#lk').focus({preventScroll:true})};
 if(some)$('#fr0').onclick=()=>{$('#fresh').innerHTML='<div class="sure"><p><strong>Clear your rating and every position you’ve played?</strong></p><p class="soft small">This can’t be undone.</p><div class="row two"><button id="no1">Keep them</button><button class="danger" id="yes1">Clear</button></div></div>';$('#no1').onclick=about;$('#yes1').onclick=()=>{const keep={};wiped=true;for(const k of['theme','snd'])if(st.set[k])keep[k]=st.set[k];try{localStorage.setItem(KEY,JSON.stringify({set:keep}))}catch{}location.replace(location.pathname+location.search)}}}
function credits(){++run;view='about';nav();B=null;const part=(h,t)=>`<div class="stack tight"><h3>${h}</h3><p class="soft">${t}</p></div>`;
 app.innerHTML=`<section class="home deep"><a class="back" href="#about">‹ Settings</a><h1>About and credits</h1>${part('Free and private',`No ads and nothing to buy. Your games are checked on your own device, never sent to us. ${doc?'Progress is saved in your Claude account.':'Progress is saved in this browser, so clearing its data erases it.'}`)}${part('Accuracy','Opening lines and key moves were checked with Stockfish, one of the strongest chess engines. Winning chances are estimates. Puzzle ratings start from Lichess, and we show them 200 lower, so every point here is earned.')}<p class="soft small">Engine: Stockfish 19 lite by the Stockfish team, packaged as Stockfish.js, GPLv3 (<a href="https://github.com/nmrugg/stockfish.js" style="text-decoration:underline">source</a>). Pieces by Colin M.L. Burnett, CC BY-SA 3.0. Rules by chess.js, BSD. Puzzles from the Lichess open database, CC0. Opening names from the Lichess chess-openings list, CC0. Voice made with Kokoro, Apache 2.0. Championship games from public records, 1886 to&nbsp;2026.</p></section>`;top0()}

// ---------- moving around
const slug=i=>'l-'+i.replaceAll(':','-'),unslug=s=>s.slice(2).split('-').join(':');
const nav=()=>{if(view!=='lesson'){if(view!=='home')trail=false;lastLib=''}document.body.classList.remove('inplay','opts','live','noboard');document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(AIM||AGAIN?'path':/^#(warm|games)/.test(location.hash)?'games':{lessons:'path'}[view]||view)))};
const up=()=>{const h=location.hash.slice(1);if(h.startsWith('again-'))return'recent';const m=h.match(/^m-(\d{4}-\d+)-/),d=h.match(/^d-\w+-(\w+)$/);return h==='recent'||h.startsWith('train-')?'path':h==='warm'||h==='games'?'games':trail?'home':h.startsWith('s-')?'shorts':h.startsWith('h-')?'like':lastLib?'learn-'+lastLib:m?'m-'+m[1]:d?'op-'+d[1]:h.startsWith('l-')?lastOp?'op-'+lastOp:'lessons':h==='games'?'games':h==='deep'?'lessons':'home'};
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};
const open=i=>go(slug(i));
function route(){const h=location.hash.slice(1),tr=h.match(/^train-(\w+)$/);FEED=false;if(AGAIN&&!h.startsWith('again-')){AGAIN=false;FI=HOLD;HOLD=null}if(tr&&SK[tr[1]]){if(!placed())return go('home');if(AIM?.k!==tr[1])aim(tr[1]);return home()}if(AIM)aim(null);if(h==='recent')return needPast(recent);if(h.startsWith('again-')){const i=h.slice(6).replaceAll('-',':');return needPast(d=>replay(i,d))}queueBack=lastLib?'learn-'+lastLib:'home';if(h==='path')return path();if(h==='games')return gamesView();if(h==='lessons')return lessons();if(h==='lesson')return needIdeas(()=>{const i=libHref(nextIn(SK[lowSk()].g));trail=true;lesson=true;view='lesson';history.replaceState(null,'','#'+i);route()});if(h==='day'){view='lesson';nav();return daily()}if(h==='shorts')return needIdeas(shorts);if(h==='like')return needIdeas(likeAll);{const s=h.match(/^s-(\w+?)(-try)?$/),c=h.match(/^h-(\w+)$/);if(s)return needIdeas(()=>{const o=shortOf(s[1]);if(!o)return shorts();view='lesson';nav();queueBack=trail?'home':'shorts';s[2]?shortTry(o):shortLine(o)});if(c)return needIdeas(()=>{if(!IDEA.like[c[1]])return likeAll();view='lesson';nav();queueBack='like';like(c[1])})}{const m=h.match(/^learn-(\w+)$/);if(m?.[1]==='open')return needDeep(deep);if(m)return needIdeas(()=>learnOne(m[1]));const x=h.match(/^([ik])-(\w+)$/);if(x)return needIdeas(()=>{if(x[1]==='i'?!IDEA.ideas[x[2]]:!IDEA[x[2]]?.length)return go('lessons');view='lesson';nav();x[1]==='i'?idea(x[2]):keep(x[2])})}if(h==='first'){view='lesson';nav();applyPick();return opening(nextLine(picked().w).id)}if(h==='warm'){view='lesson';nav();return warmUp()}if(h==='about')return about();if(h==='openings')return library();if(h==='matches')return needGames(matches);{const m=h.match(/^m-(\d{4}-\d+)(?:-([a-z]+))?$/);if(m)return needGames(()=>{const g=game(m[1]);if(!g)return home();if(!m[2])return match(m[1]);view='lesson';nav();({read:mRead,find:mFind,ear:mEar,see:mSee,call:mCall})[m[2]]?.(m[1])})}if(h==='deep')return needDeep(deep);{const m=h.match(/^op-(\w+)$/);if(m&&OP[m[1]]?.group)return needDeep(()=>course(m[1]));const d=h.match(/^d-(why|sur|plan|call|play)-(\w+)$/);if(d&&OP[d[2]]?.group){view='lesson';nav();return needDeep(()=>{lastOp=d[2];d[1]==='call'?call(d[2]):d[1]==='play'?playOut(d[2]):spots(d[1],d[2])})}}if(/^(progress|learn|stages)$/.test(h))return lessons();if(h==='guide')return guide();if(h==='credits')return credits();
 if(h==='l-z-due'||h==='repeat')return needIdeas(()=>{view='lesson';nav();repeats()});if(h.startsWith('l-')){const i=unslug(h),[k,a]=i.split(':');if((i==='p:due:1'||(k==='p'&&THEMES[a]&&/:0$/.test(i))||PATH.some(s=>s.items.includes(i)))&&'pcwg'.includes(k)){view='lesson';nav();return({p:patterns,c:calc,w:moments,g:champion})[k](i)}
 if(LESSON[i]||(k==='v'&&/^(colour|find|follow|blind)$/.test(a))){view='lesson';nav();return k==='o'?opening(i):k==='m'?master(i):k==='e'?endgame(i):a==='follow'?follow(i):a==='blind'?blind(i):drill(i,a)}}
 home();top0()}
const crumb=()=>{const h=location.hash.slice(1)||'home',play=document.body.classList.contains('inplay');document.body.classList.toggle('sub',!!AIM||AGAIN||!FEED&&(play||!['home','path','games','about'].includes(h)))};
const fit=()=>{crumb();const h=app.firstElementChild;if(!h?.matches('.home,.lesson:not(.play)'))return;const L=['c1','c2','c3','c4','c5'],over=()=>box.scrollHeight-box.clientHeight>0;h.classList.remove(...L);if(!over())return;const n=view==='home'?5:4;for(const c of L.slice(0,n)){h.classList.add(c);if(!over())return}if(view!=='home')h.classList.remove(...L)};
new MutationObserver(fit).observe(app,{childList:true});new ResizeObserver(fit).observe(app);document.fonts?.ready.then(fit);
setTimeout(()=>data().then(d=>{relog(d);more();moreFor(Object.values(st.pz).filter(p=>p.due&&p.due<=today()))}).catch(()=>{}),placed()&&PEND?900:0);applyPick();addEventListener('hashchange',route);
$('#bk').onclick=e=>{e.preventDefault();go(app.querySelector('a.back')?.hash.slice(1)||up())};$('#flp').onclick=()=>B?.flip();$('#eye').onclick=()=>look((B.look+1)%3);$('#snd').onclick=e=>talk(!(hears()&&!(e.detail?cut:blocked())));sound();
const hot=window.claude?.hot;hot?.ready?hot.ready(route):route();

addEventListener('click',e=>{const f=document.activeElement;if(e.detail&&f&&/^(A|BUTTON)$/.test(f.tagName))f.blur()});
