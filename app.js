import {Chess} from './chess.js';
import {Board} from './board.js';
import {think,chance,warm} from './engine.js';
import {OPENINGS,MASTERS,ENDINGS,PATH,CHAPTERS,THEMES,CHAMPS} from './content.js';
import {SAMPLE} from './sample.js';

const $=(s,r=document)=>r.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LESSON=Object.fromEntries([...OPENINGS,...MASTERS,...ENDINGS].map(l=>[l.id,l]));
const PIECE={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'},SIDE={w:'White',b:'Black'};
const today=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const GAPS=[1,3,7,16,35,80];
const wait=ms=>new Promise(r=>setTimeout(r,ms));

// ---------- saved progress: this browser first, then the account copy, merged item by item
const KEY='kyun-v1';
let st={done:{},cards:{},reviews:{},set:{},stats:{}};
let DATA;const data=()=>DATA??=Promise.all(['puzzles','moments','champs'].map(n=>fetch('data/'+n+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([p,m,c])=>({p,m,c})).catch(e=>{DATA=null;throw e});
const merge=(a,b)=>{for(const k of['done','cards','reviews','set','stats'])for(const[i,v]of Object.entries(b?.[k]||{}))if(!a[k][i]||(v.t||0)>(a[k][i].t||0))a[k][i]=v;return a};
try{merge(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
let doc=null,saving=null;
const KEEP=()=>{try{localStorage.setItem(KEY,JSON.stringify(doc?{set:{theme:st.set.theme}}:st))}catch{}}; // once the account copy works, only the theme choice stays in the browser
let again=false;
async function push(){if(saving){again=true;return}saving=true;try{const s=await doc.get();if(s.exists)merge(st,JSON.parse(JSON.stringify(s.data())));await doc.set(JSON.parse(JSON.stringify(st)));KEEP()}catch{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}}saving=false;if(again){again=false;push()}}
function save(){if(doc)push();else KEEP()}
(async()=>{try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 const d=db.doc('data/users/'+id+'/progress'),s=await d.get();if(s.metadata?.fromCache&&!s.exists)return;if(s.exists)merge(st,JSON.parse(JSON.stringify(s.data())));doc=d;save();setTheme(getv('theme','system'));if(view==='home'&&!scrollY)home()}catch{}})();
const setv=(k,v)=>{st.set[k]={v,t:Date.now()};save()},getv=(k,d)=>st.set[k]?.v??d;
const card=(id,ok)=>{const c=st.cards[id]||{step:-1},step=ok?Math.min(c.step+1,GAPS.length-1):0;st.cards[id]={step,due:today()+(ok?GAPS[step]:1),t:Date.now()};save()};
const reviews=()=>Object.values(st.reviews),games=()=>new Set(reviews().map(r=>r.game)).size;
const isDone=id=>id.startsWith('r:')?games()>=+id.slice(2):!!st.done[id];
const finish=id=>{st.done[id]={t:Date.now()};save()};
const due=()=>Object.entries(st.cards).filter(([,c])=>c.due<=today()).sort((a,b)=>a[1].due-b[1].due).map(([i])=>i).filter(i=>LESSON[i]||/^[pcw]:/.test(i)||st.reviews[i.slice(2)]);
function title(id){const[k,x,n]=id.split(':');if(k==='x')return'Fix a mistake from your game';if(k==='r')return x==='1'?'Review one of your games':`Review your games (${x} in total)`;
 if(k==='p')return x==='mix'?`Mixed puzzles ${n}`:`${THEMES[x][0]} puzzles ${n}`;if(k==='c')return`Think-deep puzzles ${x}`;if(k==='w')return`World Championship puzzles ${x}`;if(k==='g'){const c=CHAMPS[x-1];return`Guess ${last(c.side==='w'?c.w:c.b)}’s moves, ${c.y}`}
 if(k==='v')return{colour:'Light or dark square?',find:'Find the square',follow:`Picture ${n} moves in your head`,blind:'Play without seeing the pieces'}[x];const l=LESSON[id];return k==='o'?`${l.group}: ${l.name}`:k==='e'?`Ending: ${l.name}`:`Find the plan: ${last2(l.where)}`}
const last=n=>n.split(',')[0].replace('Kortschnoj','Korchnoi'),last2=w=>w.split(',')[0].replace(' against ',' v ').replace('two amateurs','amateurs');
const MIN={p:8,c:15,w:10,g:15,o:8,e:6,m:5,v:4,r:15,x:2},kind=id=>MIN[id[0]]+' min',mins=l=>l.reduce((s,i)=>s+MIN[i[0]],0);

// ---------- voice
let tts=null;(async()=>{try{tts=await claude.use('tts');if(tts&&view==='about')about()}catch{}})();
const spoken=s=>s.replace('O-O-O','castles queenside').replace('O-O','castles kingside').replace(/[KQRBN]/g,c=>({K:'king ',Q:'queen ',R:'rook ',B:'bishop ',N:'knight '})[c]).replace('x',' takes ').replace('=',' promotes to ').replace('#',', mate').replace('+',', check');
function say(t,now){if(!getv('voice',false)||!t)return;if(tts){const p=now?tts.speak(t,{language:'en'}):tts.add([{text:t,language:'en'}]);p?.catch?.(()=>{})}else if(window.LIVE&&window.speechSynthesis){if(now)speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(t))}}

// ---------- shared lesson screen
let view='',run=0,queue=[],B=null,G=null;
const LOOK=['Hide pieces','Hide fully','Show pieces'];
function screen(name,sub,{type=true,tools=true,onTap,coords=true}={}){
 app.innerHTML=`<section class="lesson play"><div class="bdw"><div id="bd"></div>${tools?`<div class="tools"><button id="look">${LOOK[0]}</button><button id="flip" >Flip board</button>${type?'<form id="typed"><input id="mv" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="or type Nf3" aria-label="Type a move, such as Nf3"></form>':''}</div>`:''}</div>
 <div class="head"><p class="soft small" id="lb">${esc(name)}</p><h2 id="tk" aria-live="polite">${esc(sub)}</h2></div><div class="stack" id="pn"></div></section>`;
 G=null;B=new Board($('#bd'),{onTap,coords});if(tools){$('#look').onclick=()=>look((B.look+1)%3);$('#flip').onclick=()=>B.flip()}
 if(type&&tools)$('#typed').onsubmit=e=>{e.preventDefault();const i=$('#mv');if(!B.game||!B.onMove)return;let m=null;const v=i.value.trim();
  for(const t of[v,v[0]?.toUpperCase()+v.slice(1)]){try{const g=new Chess(B.game.fen());m=g.move(t,{strict:false});break}catch{}}
  if(!m){i.setCustomValidity('That move isn’t possible here');i.reportValidity();i.oninput=()=>i.setCustomValidity('');return}i.value='';B.onMove(m)};
 scrollTo(0,0)}
function look(n){B.setLook(n);const b=$('#look');if(b)b.textContent=LOOK[n]}
const seen=()=>{const r=B.el.getBoundingClientRect();if(view!=='home'&&(r.top<56||r.bottom>innerHeight)){const h=document.querySelector('.head'),y=innerHeight-r.height>190&&h?Math.min(h.getBoundingClientRect().top,r.top):r.top;scrollBy({top:y-66,behavior:'smooth'})}};
function show(g,last){G=g;B.set(g.fen());B.arrow(null);B.marks(last?[[last.from],[last.to]]:[]);seen()}
const pn=h=>{$('#pn').innerHTML=h},task=t=>{$('#tk').textContent=t},label=t=>{$('#lb').textContent=t};
function ask(g,fn){B.game=g;B.onMove=fn}
const stop=()=>{if(B){B.game=null;B.onMove=null;B.pick(null)}};
const numbered=(ms,start=0)=>ms.map((m,i)=>{const p=i+start;return(p%2?i?'':(p+1>>1)+'… ':(p/2+1)+'. ')+m}).join(' ');
function sanLine(fen,pv,n=6){const g=new Chess(fen),out=[];for(const u of pv.slice(0,n)){try{out.push(g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}).san)}catch{break}}return out.join(' ')}
function ending(id,text,extra=''){const left=queue.filter(x=>x!==id);queue=left;pn(`<div class="answer">${text}</div>${extra}${left.length?'':`<div class="answer"><p class="soft small">Use this in your next real game</p><h3 style="line-height:1.3">${esc(PATH[stage()].rule)}</h3></div>`}<div class="row"><button class="main" id="nx">${left.length?'Next: '+esc(title(left[0])):'Done, go home'}</button><button id="ag">Do it again</button></div>`);$('#nx').onclick=()=>left.length?open(left[0]):go('home');$('#ag').onclick=()=>open(id)}

// ---------- openings: learn with an arrow, then recall alone
function opening(id,learn){const me=++run,l=LESSON[id],ms=l.moves.split(' '),mine=l.side==='w'?0:1;learn??=!st.cards[id];let miss=0,ply=0,slip=0;const g=new Chess();
 screen(`${l.group}: ${l.name}`,learn?'Play the move the arrow shows.':'Play the same moves without the arrow.');if(l.side==='b')B.flip('b');show(g);
 pn(`<p class="msg" id="ms" aria-live="polite">You play ${SIDE[l.side]}. The other side moves by itself.</p>${learn?`<div class="answer"><p><strong>The plan.</strong> ${esc(l.idea)}</p></div>`:'<button class="plain" id="pl" style="justify-self:start">Remind me of the plan</button>'}<p class="moves" id="ml"></p>${learn?'<div class="row"><button id="kn">I know this one, test me</button></div>':''}`);
 if($('#pl'))$('#pl').onclick=e=>{e.target.outerHTML=`<p>${esc(l.idea)}</p>`};if($('#kn'))$('#kn').onclick=()=>opening(id,false);
 const want=()=>{const h=new Chess(g.fen());return h.move(ms[ply])};
 const step=async()=>{if(me!==run)return;$('#ml').textContent=numbered(ms.slice(0,ply));
  if(ply>=ms.length||(ply===ms.length-1&&ply%2!==mine)){stop();if(learn){task('Good. Now without the arrow.');await wait(1100);if(me===run)opening(id,false);return}
   card(id,slip===0);finish(id);const gap=st.cards[id].due-today();ending(id,`<h3 class="${slip?'':'good'}">${slip?`You forgot ${slip} ${slip>1?'moves':'move'}`:'Perfect, all from memory'}</h3><p>${esc(l.idea)}</p><p class="soft small">You’ll repeat this ${gap===1?'tomorrow':'in '+gap+' days'}.</p>`,`<p class="moves">${numbered(ms)}</p>`);return}
  if(ply%2!==mine){stop();await wait(380);if(me!==run)return;const m=g.move(ms[ply++]);show(g,m);say(spoken(m.san));step();return}
  const w=want();if(learn)B.arrow(w.from+w.to);
  ask(g,m=>{if(m.san!==w.san){if(!learn&&!miss)slip++;miss++;B.set(g.fen());$('#ms').textContent=miss>1?`The move is ${w.san}. Play it.`:'Not that one. Try again.';if(miss>1)B.arrow(w.from+w.to);return}
   miss=0;$('#ms').textContent='';g.move(w.san);ply++;show(g,m);say(spoken(m.san));step()})};step()}

// ---------- master games: decide first, then see
function master(id){const me=++run,l=LESSON[id],ms=l.moves.split(' '),g=new Chess();for(const m of ms.slice(0,l.ply))g.move(m);const fen=g.fen(),right=new Chess(fen).move(ms[l.ply]),h=g.history({verbose:true}).at(-1);
 screen(l.where,`You are ${SIDE[l.side]}. What would you play?`);if(l.side==='b')B.flip('b');show(g,h);
 pn(`<p>${esc(l.ask)}</p><label class="stack" style="gap:6px"><span><strong>1.</strong> Write your plan in a few words.</span><textarea id="why" placeholder="I want to…"></textarea></label><p><strong>2.</strong> Play your move on the board.</p><p class="msg" id="ms" aria-live="polite"></p>`);
 const wire=()=>ask(g,m=>{const why=$('#why').value.trim();if(why.length<4){B.set(fen);$('#ms').textContent='Write your plan first, then play the move.';$('#ms').className='msg bad';$('#why').focus();return}
  stop();say(spoken(m.san));const hit=m.san===right.san;card(id,hit);finish(id);let ply=l.ply+1;const at=n=>{ply=Math.max(0,Math.min(ms.length,n));const x=new Chess();let last;for(const s of ms.slice(0,ply))last=x.move(s);show(x,last);$('#ct').textContent=ply?numbered([ms[ply-1]],ply-1):'Start'};
  task(l.name);ending(id,`<h3 class="${hit?'good':''}">${hit?'You found it':'The master played '+esc(right.san)}</h3>${hit?'':`<p class="soft">You played ${esc(m.san)}.</p>`}<p>${esc(l.why)}</p><p class="soft small">Your plan: ${esc(why)}</p>`,'<div class="row"><button id="pv" aria-label="Previous move">Back</button><button id="fw" aria-label="Next move">Forward</button><span class="moves" id="ct"></span></div>');at(ply);$('#pv').onclick=()=>at(ply-1);$('#fw').onclick=()=>at(ply+1)});wire()}

// ---------- endings and blind game: play it out against the engine
const over=g=>g.isCheckmate()?'mate':g.isStalemate()?'stalemate':g.isDraw()?'draw':'';
function endgame(id){const me=++run,l=LESSON[id];let g=new Chess(l.fen),n=0,busy=false;const side=g.turn();
 screen(`Ending: ${l.name}`,l.goal==='mate'?'Checkmate the black king.':l.goal==='hold'?'Don’t lose for 15 moves.':l.goal==='read'?'Two knights can’t force checkmate.':'Get your pawn to the last row.',{type:l.goal!=='read'});if(side==='b')B.flip('b');show(g);
 const steps=`<ul class="steps">${l.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`;
 if(l.goal==='read'){pn(steps+'<div class="row"><button class="main" id="ok">Got it</button></div>');$('#ok').onclick=()=>{finish(id);ending(id,'<h3>Good. That’s one less thing to fear.</h3>')};return}
 pn(`<p class="msg" id="ms" aria-live="polite">You play ${SIDE[side]}. Make your first move.</p><div class="row">${l.nohint?'':'<button id="hint">Show me the move</button>'}<button id="rs">Start again</button></div>${steps}`);
 warm().then(k=>{if(!k&&me===run)$('#ms').textContent='The engine didn’t load. Reload the page to try again.'});
 const msg=(t,c='')=>{$('#ms').textContent=t;$('#ms').className='msg '+c};
 $('#rs').onclick=()=>endgame(id);if($('#hint'))$('#hint').onclick=async()=>{if(busy)return;const r=await think(g.fen(),{ms:900});if(me===run&&!busy&&r.best){B.arrow(r.best);seen()}};
 const win=t=>{stop();finish(id);ending(id,`<h3 class="good">${t}</h3><p>${l.goal==='mate'?`The fastest possible is ${l.par} moves.`:'Well done.'}</p>`)};
 const lose=t=>{stop();msg(t+' Press Start again.','bad')};
 const turn=()=>ask(g,async m=>{busy=true;stop();g.move(m.san);n++;show(g,m);say(spoken(m.san));let o=over(g);if(o==='mate')return win(`Mate in ${n} moves`);if(o)return l.goal==='hold'?win('Draw held'):lose(o==='stalemate'?'Stalemate.':'That’s a draw.');
  msg(`Move ${n}`);let r;try{r=await think(g.fen(),{ms:350})}catch{msg('The engine didn’t load. Reload the page to try again.','bad');return}if(me!==run)return;await wait(150);const k=g.move({from:r.best.slice(0,2),to:r.best.slice(2,4),promotion:r.best[4]});show(g,k);say(spoken(k.san));o=over(g);
  if(o==='mate')return lose('He mated you.');if(o)return l.goal==='hold'?win('Draw held'):lose('That’s a draw.');
  if(l.goal==='promote'&&/[QR]/.test(g.fen().split(' ')[0])&&g.board().flat().some(p=>p&&p.type==='q'&&p.color===side))return win(`Queened in ${n} moves`);
  if(l.goal==='promote'&&!g.board().flat().some(p=>p&&p.type==='p')){const e=await think(g.fen(),{ms:300});if(me!==run)return;return e.cp>500?win('The pawn won his rook. That’s winning'):lose('The pawn is gone.')}
  if(l.goal==='hold'){if(g.board().flat().some(p=>p&&p.type==='q'))return lose('He made a queen.');if(n>=15)return win('Draw held for 15 moves')}
  msg(`Move ${n}. You: ${m.san}. Engine: ${k.san}.`);busy=false;turn()});turn()}
function blind(id){const me=++run;const g=new Chess();let elo=1400,side='w';
 screen('Play without seeing the pieces','Choose who you play against.');show(g);
 pn(`<p>The pieces will be hidden. You’ll read the other side’s moves and keep the board in your head. You can peek for two seconds when you’re lost.</p><label class="stack" style="gap:6px"><span class="small soft">Opponent strength</span><select id="elo"><option value="1400">Easy, about 1400</option><option value="1700">Medium, about 1700</option><option value="2000">Hard, about 2000</option></select></label><div class="row"><button class="main" id="w">Play White</button><button id="b">Play Black</button></div>`);
 const start=s=>{task('Make your move. Tap two squares, or type it.');side=s;elo=+$('#elo').value;if(s==='b')B.flip('b');look(2);let looks=0,mine='';
  pn('<p class="say" id="lst" aria-live="polite">&nbsp;</p><p class="moves" id="ml"></p><p class="msg" id="ms"></p><div class="row"><button id="pk">Peek for 2 seconds</button><button id="re">Resign</button></div>');
  $('#pk').onclick=async()=>{looks++;look(0);await wait(2000);if(me===run&&$('#pk'))look(2)};
  const end=t=>{stop();look(0);finish(id);ending(id,`<h3>${t}</h3><p>${Math.ceil(g.history().length/2)} moves, ${looks} ${looks===1?'look':'looks'}.</p>`,`<p class="moves">${numbered(g.history())}</p>`)};
  $('#re').onclick=()=>end('Resigned');const o=()=>({mate:g.turn()===side?'He mated you':'Checkmate, you won',stalemate:'Stalemate',draw:'Draw'})[over(g)];
  const reply=async()=>{stop();if(o())return end(o());let r;try{r=await think(g.fen(),{ms:300,elo})}catch{$('#ms').textContent='The engine didn’t load. Reload the page to try again.';return}if(me!==run)return;const k=g.move({from:r.best.slice(0,2),to:r.best.slice(2,4),promotion:r.best[4]});show(g,k);B.marks([]);$('#lst').textContent=(mine?`You ${mine}. `:'')+`Engine ${k.san}`;$('#ml').textContent=numbered(g.history());say(spoken(k.san));if(o())return end(o());turn()};
  const turn=()=>ask(g,m=>{mine=m.san;say(spoken(m.san));g.move(m.san);show(g,m);B.marks([]);$('#ml').textContent=numbered(g.history());reply()});s==='w'?turn():reply()};
 $('#w').onclick=()=>start('w');$('#b').onclick=()=>start('b')}

// ---------- vision drills
const pickOne=a=>a[Math.random()*a.length|0],sq=()=>pickOne([...'abcdefgh'])+(1+(Math.random()*8|0)),dark=s=>('abcdefgh'.indexOf(s[0])+1+ +s[1])%2===0;
function drill(id,mode){const me=++run,N=20;let n=0,ok=0,t0=0,cur='',lock=false;
 const answer=(right,s)=>{if(lock||!t0||me!==run)return;ok+=right;lock=true;n++;$('#ms').textContent=right?'Right':mode==='colour'?`${s} is ${dark(s)?'dark':'light'}`:`That was not ${s}`;$('#ms').className='msg '+(right?'good':'bad');B.marks([[s,right?'ok':'no']]);setTimeout(()=>{if(me===run){lock=false;next()}},right?260:1000)};
 screen('Know the squares',mode==='colour'?'Is this square light or dark?':'Tap the square shown.',{tools:false,coords:false,onTap:mode==='find'?s=>{if(cur)answer(s===cur,cur)}:()=>{}});B.set('8/8/8/8/8/8/8/8 w');
 if(mode==='colour')B.q.style.opacity=.12;
 pn(`<p>${mode==='colour'?'20 quick questions. Try not to look at the board. A trick: a is 1, b is 2, and so on. Add the number. If it’s even, the square is dark.':'20 quick questions. The board flips halfway.'}</p><p class="say" id="sy" aria-live="polite">&nbsp;</p><p class="msg" id="ms"></p><div class="row" id="ct"><button class="main" id="go">Start</button></div>`);
 const next=()=>{B.marks([]);$('#ms').textContent='';if(n>=N){const s=(Date.now()-t0)/1000/N,pass=ok>=18&&s<3.5;t0=0;if(pass)finish(id);ending(id,`<h3 class="${pass?'good':''}">${ok} of ${N}, ${s.toFixed(1)} seconds each</h3><p>${pass?'You passed.':'To pass: 18 right, under 3.5 seconds each. Try again.'}</p>`);return}
  if(mode==='find'&&n===N/2)B.flip('b');let s;do s=sq();while(s===cur);cur=s;$('#sy').textContent=s;say(s.split('').join(' '),true)};
 $('#go').onclick=()=>{$('#ct').innerHTML=mode==='colour'?'<button id="li">Light</button><button id="da">Dark</button>':'';if(mode==='colour'){$('#li').onclick=()=>answer(!dark(cur),cur);$('#da').onclick=()=>answer(dark(cur),cur)}t0=Date.now();next()}}
function follow(id){const me=++run,N=+id.split(':')[2],src=pickOne([...OPENINGS,...MASTERS].filter(l=>l.moves.split(' ').length>=N)),ms=src.moves.split(' ').slice(0,N),g=new Chess();let i=0,ok=0,q=0;
 let tap=null;screen(`Picture ${N} moves`,'Make each move in your head.',{tools:false,onTap:s=>tap&&tap(s)});B.set('8/8/8/8/8/8/8/8 w');
 pn('<p>Imagine the normal starting position. You’ll read one move at a time. Then you get 3 questions about where the pieces are.</p><p class="say" id="sy" aria-live="polite">&nbsp;</p><p class="msg" id="ms" aria-live="polite"></p><div class="row" id="ct"><button class="main" id="nm">Show the first move</button></div>');
 $('#nm').onclick=()=>{if(i<N){const m=g.move(ms[i]);$('#sy').textContent=numbered([m.san],i);say(spoken(m.san));i++;$('#nm').textContent=i<N?'Next move':'I’m ready for the questions'}else quiz()};
 const all=()=>g.board().flat().filter(Boolean),moved=[...new Set((()=>{const x=new Chess();return ms.map(m=>x.move(m).to)})())];
 const quiz=()=>{if(q===3){const pass=ok===3;B.set(g.fen());if(pass)finish(id);setv('follow',Math.max(4,Math.min(24,pass?Math.max(getv('follow',4),N+2):N-(ok<2?2:0))));ending(id,`<h3 class="${pass?'good':''}">${ok} of 3</h3><p>${pass?'You passed. Next time: two more moves.':'This is the real position. Compare it with the one in your head.'}</p>`,`<p class="moves">${numbered(ms)}</p>`);return}q++;task(`Question ${q} of 3`);
  const done=(r,t)=>{ok+=r;tap=null;$('#ms').textContent=r?'Right':t;$('#ms').className='msg '+(r?'good':'bad');$('#ct').innerHTML='<button class="main" id="nq">Continue</button>';$('#nq').onclick=()=>{B.marks([]);$('#ms').textContent='';quiz()}};
  if(q===2){const k=pickOne(all().filter(p=>'kq'.includes(p.type)));$('#sy').textContent=`Tap ${SIDE[k.color]}’s ${PIECE[k.type]}`;$('#ct').innerHTML='';tap=s=>{B.marks([[k.square,s===k.square?'ok':'no']]);done(s===k.square,`It’s on ${k.square}`)};return}
  const s=q===1?pickOne(moved):pickOne([...moved,'d4','e4','d5','e5','f3','c6','f6','c3']),p=g.get(s),nm=x=>x?`${SIDE[x.color]} ${PIECE[x.type]}`:'Empty',right=nm(p),pool=['Empty','White pawn','Black pawn','White knight','Black knight','White bishop','Black bishop'].filter(x=>x!==right).sort(()=>Math.random()-.5).slice(0,3);
  $('#sy').textContent=`What stands on ${s}?`;$('#ct').innerHTML=[right,...pool].sort().map(x=>`<button data-a="${x}">${x}</button>`).join('');$('#ct').onclick=e=>{const a=e.target.dataset.a;if(a){$('#ct').onclick=null;done(a===right,`${s}: ${right.toLowerCase()}`)}}}}

// ---------- shared pieces for puzzles
const uci=m=>m.from+m.to+(m.promotion||'');
const play=(g,u)=>g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const sameMove=(m,u)=>m.from+m.to===u.slice(0,4)&&(!u[4]||u[4]==='q'||m.promotion===u[4]);
const PLAYER='<div class="row"><button id="pv" aria-label="Previous move">Back</button><button id="fw" aria-label="Next move">Forward</button><span class="moves" id="ct"></span></div>';
function walk(fen,line,at){let i=at??line.length;const go=n=>{i=Math.max(0,Math.min(line.length,n));const g=new Chess(fen);let m;for(const u of line.slice(0,i))m=play(g,u);show(g,m);$('#ct').textContent=m?m.san:'Start'};go(i);$('#pv').onclick=()=>go(i-1);$('#fw').onclick=()=>go(i+1)}
const loading=async(name,sub)=>{const me=++run;screen(name,sub);show(new Chess());pn('<p class="soft">Setting up the position.</p>');try{const d=await data();return me===run?[me,d]:null}catch{if(me===run)pn('<p class="bad">The positions didn’t load. Check your connection and reload.</p>');return null}};
const log=(id,row)=>{const s=st.stats[id]||{runs:[]};st.stats[id]={runs:[...s.runs,[today(),...row]].slice(-12),t:Date.now()};save()};

// ---------- patterns: answer in ten seconds if you can, then calculate
const INSTINCT=10;
async function patterns(id){const th=id.split(':')[1],T=THEMES[th],r=await loading(title(id),'Find the best move.');if(!r)return;let[me,d]=r;const set=d.p.sets[id].map(i=>d.p.items[i]),res=[],times=[];let k=0;
 const before=st.stats[id]?.runs.at(-1);
 pn(`<p>${set.length} short puzzles. If you see the move, play it right away. If not, take your time.</p>${T?`<div class="answer"><p><strong>${esc(T[0])}.</strong> ${esc(T[1])}</p></div>`:''}${before?`<p class="soft small">Last time you saw ${before[1]} of ${set.length} right away.</p>`:''}<div class="row"><button class="main" id="go">Start</button></div>`);$('#go').onclick=()=>next();
 const next=async()=>{if(k>=set.length)return end();const z=set[k],g=new Chess(z.f),line=z.m;let ply=1,miss=0,t0=0,t1=0;if(B.side!==(g.turn()==='w'?'b':'w'))B.flip();show(g);
  label(`${title(id)}: ${k+1} of ${set.length}`);task('Watch the last move.');pn('<div class="bar" id="tm"><i style="width:100%"></i></div><p class="msg" id="ms" aria-live="polite"></p>');
  const step=k;await wait(420);if(me!==run)return;const f=play(g,line[0]);show(g,f);say(spoken(f.san));task(`You are ${SIDE[g.turn()]}. Find the best move.`);t0=Date.now();$('#tm i').classList.add('tick');
  setTimeout(()=>{if(me===run&&k===step&&!t1&&$('#ms')&&!miss)$('#ms').textContent='No hurry now. Look at checks first, then captures.'},INSTINCT*1000);
  const turn=()=>ask(g,async m=>{t1||=Date.now()-t0;const t=new Chess(g.fen());t.move(m.san);if(!sameMove(m,line[ply])&&!t.isCheckmate()){miss++;show(t,m);stop();await wait(420);if(me!==run)return;show(g);$('#ms').className='msg bad';if(miss>1){B.arrow(line[ply]);$('#ms').textContent='The arrow shows the right move. Play it.'}else $('#ms').textContent='Not the best move. Try once more.';return turn()}
   g.move(m.san);show(g,m);say(spoken(m.san));ply++;if(ply>=line.length||t.isCheckmate())return done();stop();await wait(450);if(me!==run)return;const o=play(g,line[ply++]);show(g,o);say(spoken(o.san));$('#ms').className='msg';$('#ms').textContent='Correct. Now the next move.';turn()});turn();
  const done=()=>{stop();task(miss?'Look at the solution.':'Well done.');const seen=!miss&&t1<=INSTINCT*1000;res.push(miss?2:seen?0:1);times.push(t1/1000);const u=THEMES[z.t];k++;
   pn(`<div class="answer"><h3 class="${miss?'':'good'}">${miss?'Missed. You’ll see it again':seen?'Correct, and fast':'Correct'}</h3>${u?`<p><strong>${esc(u[0])}.</strong> ${esc(u[1])}</p>`:''}</div>${PLAYER}<div class="row"><button class="main" id="nx">${k<set.length?'Next puzzle':'See my result'}</button></div>`);walk(z.f,line);$('#nx').onclick=next;$('#nx').focus({preventScroll:true})}};
 const end=()=>{task('Your result');const c=n=>res.filter(x=>x===n).length,avg=times.reduce((a,b)=>a+b,0)/times.length,ok=c(2)<=set.length*.25;log(id,[c(0),c(1),c(2),Math.round(avg*10)/10]);card(id,ok);finish(id);
  ending(id,`<h3 class="${ok?'good':''}">${c(0)+c(1)} of ${set.length} correct</h3><p>${c(0)} right away, ${c(1)} after thinking, ${c(2)} missed.</p><p>${before?(c(0)>before[1]?`Last time only ${before[1]} came right away. Your instinct is getting better.`:`Last time ${before[1]} came right away.`):'You’ll get the same puzzles again. Each time, more of them should come right away.'}</p><p class="soft small">You’ll repeat this ${st.cards[id].due-today()===1?'tomorrow':'in '+(st.cards[id].due-today())+' days'}.</p>`)}}

// ---------- calculation: candidates, then the whole line, with the board frozen
async function calc(id){const r=await loading(title(id),'Think the whole line through before you move.');if(!r)return;let[me,d]=r;const set=d.p.sets[id].map(i=>d.p.items[i]);let k=0,cand=0,saw=0,of=0;
 pn(`<ul class="steps"><li><strong>Step 1.</strong> Tap two moves you want to think about.</li><li><strong>Step 2.</strong> Enter the whole line: your move, his reply, your next move. The pieces won’t move, so keep the board in your head.</li><li><strong>Step 3.</strong> See how much of it was right.</li></ul><p class="soft small">${set.length} puzzles. Take up to 5 minutes for each.</p><div class="row"><button class="main" id="go">Start</button></div>`);$('#go').onclick=()=>next();
 const next=()=>{if(k>=set.length)return end();const z=set[k],g0=new Chess(z.f),first=play(g0,z.m[0]),fen=g0.fen(),sol=z.m.slice(1),mine=g0.turn();if(B.side!==mine)B.flip();B.frozen=false;show(g0,first);say(spoken(first.san));const picks=[];
  label(`${title(id)}: ${k+1} of ${set.length}`);task(`Step 1. Tap two good moves for ${SIDE[mine]}.`);
  pn(`<p>Don’t decide yet. Just pick two moves that look interesting.</p><p class="moves" id="ml"></p><p class="msg" id="ms" aria-live="polite"></p><div class="row"><button id="un">Clear</button></div>`);
  const pick=()=>ask(g0,m=>{B.set(fen);const u=uci(m);if(picks.some(p=>p.u===u))return;picks.push({u,san:m.san});B.arrow(picks.map(p=>p.u));$('#ml').textContent=picks.map(p=>p.san).join(' and ');if(picks.length===2){stop();setTimeout(()=>me===run&&line(),700)}});pick();
  $('#un').onclick=()=>{picks.length=0;B.arrow(null);$('#ml').textContent='';pick()};
  const line=()=>{task('Step 2. Enter the whole line.');B.arrow(null);B.frozen=true;const L=[],sans=[];let g=new Chess(fen);
   pn(`<p>Tap or type your move, then his best reply, then your next move. The pieces stay still on purpose.</p><p class="say" id="sy" style="font-size:24px;line-height:1.35" aria-live="polite">&nbsp;</p><p class="msg" id="ms" aria-live="polite"></p><div class="row"><button class="main" id="dn">Done, check it</button><button id="un">Undo</button></div>`);
   const off=mine==='w'?0:1,draw=()=>{$('#sy').textContent=L.length?numbered(sans,off):'\u00a0'},take=()=>{ask(g,m=>{B.pick(null);L.push(uci(m));sans.push(m.san);say(spoken(m.san));g.move(m.san);draw();$('#ms').textContent=g.isCheckmate()?'That’s checkmate. Press Done.':g.turn()===mine?'Now your next move, or press Done.':'Now his best reply.';take()})};take();
   $('#un').onclick=()=>{L.pop();sans.pop();g=new Chess(fen);L.forEach(u=>play(g,u));draw();take()};
   $('#dn').onclick=()=>{if(!L.length){$('#ms').textContent='Enter at least your first move.';return}stop();B.frozen=false;let n=0;const t=new Chess(fen);while(n<sol.length&&n<L.length&&L[n].slice(0,4)===sol[n].slice(0,4)){play(t,L[n]);n++}
    const mate=n===L.length&&t.isCheckmate(),need=Math.ceil(sol.length/2),got=mate?need:Math.ceil(n/2),hit=picks.some(p=>p.u.slice(0,4)===sol[0].slice(0,4));cand+=hit;saw+=got;of+=need;
    const full=numbered((()=>{const x=new Chess(fen);return sol.map(u=>play(x,u).san)})(),off);let why;
    if(got===need)why='You saw everything. Excellent.';else if(!n)why=hit?'You picked the right move in step 1, but then chose the other one. Next time, think both through.':'The right move wasn’t one of your two. Next time, look at every check and capture first.';else if(n%2&&L.length>n)why=`Your first moves were right, but he had a better reply: ${sanLine(t.fen(),[sol[n]])}.`;else if(L.length===n)why='Right so far, but there was more to see. Go one move further next time.';else why='You started right. The next move was a different one.';
    k++;task('Step 3. The solution.');pn(`<div class="answer"><h3 class="${got===need?'good':''}">You saw ${got} of ${need} ${need>1?'moves':'move'}</h3><p>${why}</p><p class="moves">${esc(full)}</p></div>${PLAYER}<div class="row"><button class="main" id="nx">${k<set.length?'Next puzzle':'See my result'}</button></div>`);walk(fen,sol,0);$('#nx').onclick=next}}};
 const end=()=>{task('Your result');const ok=saw>=of*.6;log(id,[cand,set.length,saw,of]);card(id,ok);finish(id);ending(id,`<h3 class="${ok?'good':''}">You saw ${saw} of ${of} moves</h3><p>${cand<set.length&&saw<of?`In ${set.length-cand} of ${set.length} puzzles you didn’t consider the right move at all. So work on finding ideas first.`:saw<of?'You find the right ideas. Now try to see one move further.':'Excellent. The next ones are harder.'}</p>`)}}

// ---------- championship moments
async function moments(id){const r=await loading(title(id),'Find the best move.');if(!r)return;let[me,d]=r;const set=d.m.sets[id].map(i=>d.m.items[i]);let k=0,right=0;
 const next=()=>{if(k>=set.length){log(id,[right,set.length]);card(id,right*2>=set.length);finish(id);return ending(id,`<h3 class="${right*2>=set.length?'good':''}">${right} of ${set.length} found</h3><p>You’ll repeat this set later.</p>`)}
  const z=set[k],g=new Chess(z.f),me2=g.turn(),who=last(me2==='w'?z.w:z.b),opp=last(me2==='w'?z.b:z.w);if(B.side!==me2)B.flip();show(g);
  label(`World Championship ${z.y}: ${last(z.w)} v ${last(z.b)}, puzzle ${k+1} of ${set.length}`);task(`You are ${who}, with ${SIDE[me2]}. Find the best move.`);
  pn(`<p>This really happened in a title match. One move is much better than the rest. Take your time, you get one try.</p><p class="msg" id="ms" aria-live="polite"></p>`);
  ask(g,async m=>{stop();const t=new Chess(z.f);t.move(m.san);show(t,m);say(spoken(m.san));let ok=sameMove(m,z.m[0]);if(!ok){$('#ms').textContent='Checking your move';try{const a=await think(z.f,{ms:900}),b=await think(t.fen(),{ms:900});ok=t.isCheckmate()||chance(a.cp)-chance(-b.cp)<4}catch{}if(me!==run)return}
   right+=ok;const best=sanLine(z.f,[z.m[0]]);k++;
   pn(`<div class="answer"><h3 class="${ok?'good':''}">${ok?(sameMove(m,z.m[0])?'That’s it':`${esc(m.san)} works too`):'The move was '+esc(best)}</h3><p>${z.hit?`${esc(who)} found ${esc(best)} at the board.`:`${esc(who)} missed it and played ${esc(z.san)}. Even champions miss things.`}</p><p>Best play gives about ${z.win[0]}% winning chances. The next best move gives about ${z.win[1]}%.</p><p class="moves">${esc(sanLine(z.f,z.m,9))}</p></div>${PLAYER}<div class="row"><button class="main" id="nx">${k<set.length?'Next puzzle':'See my result'}</button></div>`);walk(z.f,z.m,1);$('#nx').onclick=next})};next()}

// ---------- guess the champion's moves through a whole game
async function champion(id){const c=CHAMPS[+id.split(':')[1]-1],side=c.side,who=last(side==='w'?c.w:c.b),opp=last(side==='w'?c.b:c.w),r=await loading(`World Championship ${c.y}: ${last(c.w)} v ${last(c.b)}`,`Guess ${who}’s next move.`);if(!r)return;let[me,d]=r;const ms=d.c[+id.split(':')[1]-1].split(' '),g=new Chess();let ply=0,n=0,match=0,pts=0;const MAX=20;if(side==='b')B.flip('b');
 const from=side==='w'?16:17;let lm;while(ply<from)lm=g.move(ms[ply++]);show(g,lm);
 pn(`<p>You are ${esc(who)}, with ${SIDE[side]}. Play the move you think he played. Then you’ll see his real move. Up to ${MAX} guesses.</p><p class="msg" id="ms" aria-live="polite"></p><p class="moves" id="sc"></p><div class="row"><button id="en">Stop here</button></div>`);
 const end=()=>{stop();task('Your result');const pc=n?Math.round(pts/n/3*100):0;if(n){log(id,[match,n,pc]);finish(id)}ending(id,`<h3 class="good">You matched ${match} of ${n} moves</h3><p>Your moves scored ${pc}% for quality. ${pc>=75?'Very strong.':pc>=50?'Good. Step through the game below and look at the moves you missed.':'Step through the game below and ask why each move was played.'}</p>`,PLAYER);let i=ms.length;const at=x=>{i=Math.max(0,Math.min(ms.length,x));const q=new Chess();let l;for(const s of ms.slice(0,i))l=q.move(s);show(q,l);$('#ct').textContent=i?numbered([ms[i-1]],i-1):'Start'};at(ply);$('#pv').onclick=()=>at(i-1);$('#fw').onclick=()=>at(i+1)};
 $('#en').onclick=end;
 const turn=()=>{if(ply>=ms.length||n>=MAX)return end();ask(g,async m=>{stop();const fen=g.fen(),t=new Chess(fen);t.move(m.san);show(t,m);say(spoken(m.san));const w=new Chess(fen),cm=w.move(ms[ply]);let p=3,txt;n++;
  if(m.san===cm.san){match++;txt=`Yes, ${who} played ${cm.san}.`}else{$('#ms').textContent='Comparing';let loss=0;try{const a=await think(w.fen(),{ms:350}),b=await think(t.fen(),{ms:350});loss=t.isCheckmate()?0:chance(b.cp)-chance(a.cp)}catch{}if(me!==run)return;p=loss<=3?3:loss<=10?2:loss<=20?1:0;txt=`${who} played ${cm.san}. Your ${m.san} ${['loses too much','is weaker','is a little weaker','is just as good'][p]}.`}
  pts+=p;$('#ms').textContent=txt;$('#sc').textContent=`Guess ${n} of ${MAX}. Same as ${who}: ${match}.`;await wait(m.san===cm.san?500:1300);if(me!==run)return;const q=g.move(ms[ply++]);show(g,q);if(m.san!==cm.san)say(`${who} played ${spoken(cm.san)}`);if(ply<ms.length){await wait(700);if(me!==run)return;const o=g.move(ms[ply++]);show(g,o);say(spoken(o.san))}turn()})};turn()}

// ---------- progress
function progress(){++run;view='progress';nav();B=null;const S=Object.entries(st.stats),H=S.filter(([i])=>i[0]==='h').flatMap(([,s])=>s.runs),runs=k=>S.filter(([i])=>i[0]===k).flatMap(([i,s])=>s.runs.map(r=>[i,...r])),P=runs('p').sort((a,b)=>a[1]-b[1]),C=runs('c').sort((a,b)=>a[1]-b[1]),G=runs('g'),sum=(a,i)=>a.reduce((x,r)=>x+r[i],0),pc=(a,b)=>b?Math.round(a/b*100)+'%':'–';
 const inst=l=>sum(l,2)/(sum(l,2)+sum(l,3)+sum(l,4)||1),old=P.slice(0,-6),now=P.slice(-6),th={};for(const r of P){const t=r[0].split(':')[1];if(!THEMES[t])continue;(th[t]??=[0,0]);th[t][0]+=r[2]+r[3]*.5;th[t][1]+=r[2]+r[3]+r[4]}
 const weak=Object.entries(th).map(([t,[a,b]])=>[t,a/b]).sort((a,b)=>a[1]-b[1]).slice(0,6),fig=[['Puzzles solved right away',P.length?Math.round(inst(now)*100)+'%':'–',old.length?`${Math.round(inst(old)*100)}% before`:'inside 10 seconds'],['Time to first move',P.length?(sum(now,5)/now.length).toFixed(0)+' s':'–','average, last 6 sets'],['Right move considered',pc(sum(C,2),sum(C,3)),'in think-deep puzzles'],['Moves seen ahead',pc(sum(C,4),sum(C,5)),'of the full line'],['Rules used in real games',H.length?`${H.filter(x=>x[1]).length} of ${H.length}`:'–','from your check-ins'],['Quality of your guesses',G.length?Math.round(sum(G,4)/G.length)+'%':'–','in champions’ games']];
 app.innerHTML=`<section class="home"><h1>Progress</h1><div class="figs">${fig.map(f=>`<div><p class="soft small">${f[0]}</p><p class="num">${f[1]}</p><p class="soft small">${f[2]}</p></div>`).join('')}</div>${weak.length?`<div class="stack"><h2>Your weakest topics</h2><p class="soft">Tap one to practise it.</p><div class="group">${weak.map(([t,v])=>{const ids=PATH.flatMap(s=>s.items).filter(i=>i.startsWith('p:'+t+':')),n=ids.find(i=>!isDone(i))||ids[0];return`<a class="weak" href="#${slug(n)}"><span>${esc(THEMES[t][0])}</span><span class="bar"><i style="width:${Math.round(v*100)}%"></i></span><span>${Math.round(v*100)}%</span></a>`}).join('')}</div></div>`:'<p class="soft">Nothing here yet. Do your first puzzles and your results will show up here.</p>'}${pattern()?`<div class="stack"><h2>Your own mistakes</h2>${pattern()}</div>`:''}</section>`}

// ---------- how to use it
function guide(){++run;view='guide';nav();B=null;app.innerHTML=`<section class="home" style="max-width:760px"><h1>How to use this</h1>
 <div class="answer"><h3>Every day</h3><ul class="steps"><li><strong>1.</strong> Press Start.</li><li><strong>2.</strong> Do what the big line on the screen says.</li><li><strong>3.</strong> Press Next until it says you’re done.</li></ul></div>
 <div class="answer"><h3>Every week</h3><ul class="steps"><li><strong>1.</strong> Read the rule on the home screen. Play two slow games on chess.com and use it, 15 minutes each or longer.</li><li><strong>2.</strong> Come back and tap Yes or I forgot. Then paste a game you lost into Games.</li><li><strong>3.</strong> Open Progress and practise your weakest topic.</li></ul></div>
 <div class="answer"><h3>Before every move in a real game</h3><ul class="steps"><li><strong>1.</strong> What is he threatening?</li><li><strong>2.</strong> Do I have a good check, capture or threat?</li><li><strong>3.</strong> Is my move safe?</li></ul></div><div class="stack"><h2>What each exercise does for you</h2><ul class="steps"><li><strong>Puzzles</strong> make good moves jump out at you.</li><li><strong>Think-deep puzzles</strong> teach you to see further ahead.</li><li><strong>World Championship puzzles</strong> are real moments from title matches.</li><li><strong>Guess the moves</strong> shows you how champions think in quiet positions.</li><li><strong>Openings</strong> give you a start you know by heart.</li><li><strong>Endings</strong> help you win won games.</li><li><strong>Picture the board</strong> trains you to play without looking.</li></ul></div>
 <div class="stack"><h2>Good to know</h2><ul class="steps"><li>Things you get wrong come back sooner. Things you know come back later.</li><li>Don’t guess. If you don’t see it, take your time.</li><li>One stage takes about two days. There’s no rush.</li></ul></div>
 <div class="row"><button class="main" id="go">Start</button></div></section>`;$('#go').onclick=()=>{const p=plan();queue=[...p];open(p[0])}}

// ---------- your games
const CAUSE=['Missed his threat','Missed my chance','Miscalculated','No plan','Wrong plan','Rushed'],QUICK=['Improving a piece','Stopping a threat','Attacking','Trading','It looked natural'];
let cur=null;
function pattern(){const r=reviews();if(!r.length)return'';const c=CAUSE.map(k=>[k,r.filter(x=>x.cause===k).length]).sort((a,b)=>b[1]-a[1]),n=r.length;
 return`<div class="stack"><h3>${n<8?`Your pattern so far, from ${n} ${n>1?'moments':'moment'}`:`Mostly: ${c[0][0].toLowerCase()}`}</h3><div>${c.filter(x=>x[1]).map(([k,v])=>`<div class="cause"><span>${k}</span><div class="bar"><i style="width:${v/c[0][1]*100}%"></i></div><span>${v}</span></div>`).join('')}</div>${n<8?'<p class="soft small">Give it 8 moments before you trust it.</p>':''}</div>`}
function gamesView(){++run;view='games';nav();B=null;
 app.innerHTML=`<section class="lesson"><div class="stack"><h1>Your games</h1><p class="soft">Paste a game you lost. We’ll find the moves that cost you the game and fix them together.</p><label class="stack" style="gap:6px"><span class="small soft">On chess.com, open the game, press Share, then PGN, and copy the text.</span><textarea id="pgn" style="min-height:150px" spellcheck="false"></textarea></label><div class="row" role="group" aria-label="Which side were you?"><span class="soft">I played</span><button id="pw" aria-pressed="true">White</button><button id="pb" aria-pressed="false">Black</button></div><p class="msg bad" id="ms" aria-live="polite"></p><div class="row"><button class="main" id="an">Find my mistakes</button><button id="sm">Try with a sample game</button></div></div><div class="stack" id="side">${pattern()||'<div class="answer"><h3>What happens next</h3><ul class="steps"><li><strong>1.</strong> You see a move you played and say why.</li><li><strong>2.</strong> You try to find a better one.</li><li><strong>3.</strong> You see the best move and pick what went wrong.</li></ul></div>'}</div></section>`;
 let me='w';const pick=c=>{me=c;$('#pw').setAttribute('aria-pressed',c==='w');$('#pb').setAttribute('aria-pressed',c==='b')};$('#pw').onclick=()=>pick('w');$('#pb').onclick=()=>pick('b');
 $('#pgn').value=draft;$('#pgn').oninput=e=>{draft=e.target.value;const n=getv('name','').toLowerCase();if(n){if(draft.toLowerCase().includes(`[black "${n}"]`))pick('b');else if(draft.toLowerCase().includes(`[white "${n}"]`))pick('w')}};
 $('#sm').onclick=()=>{cur=JSON.parse(JSON.stringify(SAMPLE));moment(0)};
 $('#an').onclick=()=>{const g=new Chess();try{g.loadPgn($('#pgn').value.trim());if(g.history().length<6)throw 0}catch{$('#ms').textContent='That doesn’t read as a full game. Copy the whole PGN and paste it again.';return}
  const h=g.getHeaders?.()||{},nm=h[me==='w'?'White':'Black'];if(nm&&nm!=='?')setv('name',nm);analyse(g,me,h)}}
let draft='';
async function analyse(g,side,h){const me=++run,hist=g.history({verbose:true}),pl=$('#side');$('#an').disabled=true;
 pl.innerHTML='<div class="prog"><h3 id="pt">Waking the engine</h3><div class="bar"><i id="pb2" style="width:0"></i></div></div>';
 if(!await warm()){pl.innerHTML='<p class="bad">The engine didn’t load. Reload the page and try again.</p>';$('#an').disabled=false;return}
 const fens=[hist[0].before,...hist.map(m=>m.after)],ev=[];
 for(let i=0;i<fens.length;i++){if(me!==run)return;const x=new Chess(fens[i]);ev.push(x.isCheckmate()?{cp:-10000,pv:[]}:x.isGameOver()?{cp:0,pv:[]}:await think(fens[i],{ms:260}));if(me!==run)return;$('#pt').textContent=`Reading move ${Math.ceil(i/2)} of ${Math.ceil(hist.length/2)}`;$('#pb2').style.width=(i+1)/fens.length*100+'%'}
 const first=hist.map((m,i)=>({i,l:m.color===side?chance(ev[i].cp)-chance(-ev[i+1].cp):0})).filter(x=>x.l>=6).sort((a,b)=>b.l-a.l).slice(0,8);
 for(const[n,x]of first.entries()){$('#pt').textContent=`Checking moment ${n+1} of ${first.length} more deeply`;for(const j of[x.i,x.i+1]){const p=new Chess(fens[j]);if(!p.isGameOver())ev[j]=await think(fens[j],{ms:1200});if(me!==run)return}}
 const found=first.length?hist.map((m,i)=>({i,m,loss:chance(ev[i].cp)-chance(-ev[i+1].cp),b:ev[i]})).filter(x=>x.m.color===side&&x.loss>=7&&first.some(f=>f.i===x.i)&&x.b.best!==x.m.from+x.m.to).sort((a,b)=>b.loss-a.loss).slice(0,5).sort((a,b)=>a.i-b.i):[];
 const key=hist.map(m=>m.san).join(' ');let hash=0;for(const c of key)hash=(hash*31+c.charCodeAt(0))|0;
 cur={game:'g'+(hash>>>0),side,vs:h[side==='w'?'Black':'White']||'',moments:found.map(x=>({ply:x.i,fen:x.m.before,played:x.m.san,from:x.m.from,to:x.m.to,best:x.b.best,pv:x.b.pv.slice(0,6),reply:ev[x.i+1].pv.slice(0,4),after:x.m.after,was:Math.round(chance(x.b.cp)),now:Math.round(chance(x.b.cp)-x.loss),prev:x.i?hist[x.i-1]:null}))};
 if(!found.length){pl.innerHTML='<div class="answer"><h3 class="good">No big mistakes found</h3><p>Nothing cost you much here. Bring a game you lost.</p></div>';$('#an').disabled=false;return}
 moment(0)}
function moment(k){const me=++run,x=cur.moments[k],g=new Chess(x.fen);view='games';nav();
 screen(`${cur.sample?'Sample game (two computers)':'Your game'+(cur.vs&&cur.vs!=='?'?' against '+cur.vs:'')}, mistake ${k+1} of ${cur.moments.length}`,`Step 1. Why did you play ${x.played}?`);if(cur.side==='b')B.flip('b');show(g,x.prev);B.arrow(x.from+x.to);
 pn(`<label class="stack" style="gap:6px"><span>Tap a reason or write your own.</span><textarea id="why" placeholder="Because…"></textarea></label><div class="row">${QUICK.map(q=>`<button data-q="${q}" style="min-height:40px;padding:0 12px;font-size:14px">${q}</button>`).join('')}</div><p class="msg bad" id="ms" aria-live="polite"></p><div class="row"><button class="main" id="ok">Continue</button></div>`);
 $('#pn').onclick=e=>{const q=e.target.dataset.q;if(q)$('#why').value=q};
 $('#ok').onclick=()=>{const why=$('#why').value.trim();if(why.length<4){$('#ms').textContent='Tap or write a reason first.';$('#why').focus();return}$('#pn').onclick=null;B.arrow(null);task('Step 2. Play a better move.');
  pn(`<p>${x.now<x.was-20?'This was a big mistake.':'There was a better move.'} Look at what his last move did, then play your new move on the board.</p><p class="msg" id="ms" aria-live="polite"></p>`);
  ask(g,async m=>{stop();const t=new Chess(x.fen);t.move(m.san);show(t,m);say(spoken(m.san));const same=m.from+m.to===x.best.slice(0,4);let val=x.was;
   if(!same){$('#ms').textContent='Checking your move';try{val=t.isCheckmate()?100:t.isDraw()?50:Math.round(100-chance((await think(t.fen(),{ms:700})).cp))}catch{val=null}if(me!==run)return}
   const good=same||(val!==null&&val>=x.was-4),bestSan=sanLine(x.fen,[x.best]),line=sanLine(x.fen,x.pv),punish=sanLine(x.after,x.reply,3);task('Step 3. What went wrong?');
   pn(`<div class="answer"><h3 class="${good?'good':''}">${same?'Yes, that’s the move':good?`${esc(m.san)} is good too`:'The better move was '+esc(bestSan)}</h3><p>${esc(x.played)} took your winning chances from about ${x.was}% to ${x.now}%.${good||val===null?'':` Your second try gives about ${val}%.`}</p>${punish?`<p>After ${esc(x.played)}, he had <strong>${esc(punish)}</strong>.</p>`:''}<p class="moves">Best line: ${esc(line)}</p></div><p>Pick the closest reason.</p><div class="row">${CAUSE.map(c=>`<button data-c="${c}">${c}</button>`).join('')}</div><button class="plain" id="lb" style="justify-self:start">Show me the best move</button>`);
   $('#lb').onclick=()=>{show(new Chess(x.fen),x.prev);B.arrow(x.best)};
   $('#pn').onclick=e=>{const c=e.target.dataset.c;if(!c)return;$('#pn').onclick=null;
    if(!cur.sample){const rid=cur.game+'-'+x.ply;st.reviews[rid]={game:cur.game,side:cur.side,fen:x.fen,best:x.best,pv:x.pv,played:x.played,why,cause:c,t:Date.now()};card('x:'+rid,good)}
    if(k+1<cur.moments.length)moment(k+1);else{queue=queue.filter(q=>q[0]!=='r');pn(`<div class="answer"><h3 class="good">Review done</h3><p>${cur.sample?'That was a sample, so nothing was saved. Bring one of your own losses next.':'These positions will come back in your daily session until you solve them.'}</p></div>${cur.sample?'':pattern()}<div class="row"><button class="main" id="h">Done, go home</button><button id="m">Another game</button></div>`);$('#h').onclick=()=>go('home');$('#m').onclick=()=>{draft='';go('games')}}}})}}
function revisit(id){const me=++run,r=st.reviews[id.slice(2)],g=new Chess(r.fen);screen('A mistake from your own game','Find the better move.');if(r.side==='b')B.flip('b');show(g);
 pn(`<p>Last time you played ${esc(r.played)}, because: “${esc(r.why)}”. </p><p class="msg" id="ms" aria-live="polite"></p>`);
 ask(g,async m=>{stop();const t=new Chess(r.fen);t.move(m.san);show(t,m);let ok=m.from+m.to===r.best.slice(0,4);if(!ok){$('#ms').textContent='Checking your move';try{const a=await think(r.fen,{ms:700}),b=await think(t.fen(),{ms:700});ok=t.isCheckmate()||chance(a.cp)-chance(-b.cp)<4}catch{}if(me!==run)return}
  card(id,ok);ending(id,`<h3 class="${ok?'good':''}">${ok?'Fixed':'Not yet. It was '+esc(sanLine(r.fen,[r.best]))}</h3><p class="moves">${esc(sanLine(r.fen,r.pv))}</p>`)})}

// ---------- one rule to use in a real game
const stage=()=>{const i=PATH.findIndex(s=>s.items.some(i=>!isDone(i)));return i<0?PATH.length-1:i};
function habit(){const n=stage(),k='h:'+n,r=st.stats[k]?.runs||[],yes=r.filter(x=>x[1]).length;return`<div class="answer" id="hb"><p class="soft small">Use this in your next real game</p><h3 style="font-size:21px;line-height:1.3">${esc(PATH[n].rule)}</h3><p>Played a game? Did you do it?</p><div class="row"><button data-h="1">Yes</button><button data-h="0">I forgot</button></div><p class="msg small soft" id="hm" aria-live="polite">${r.length?`Done in ${yes} of ${r.length} games.`:''}</p></div>`}
function wireHabit(){const n=stage(),k='h:'+n;$('#hb')?.addEventListener('click',e=>{const v=e.target.dataset?.h;if(v===undefined)return;log(k,[+v]);const r=st.stats[k].runs,yes=r.filter(x=>x[1]).length;$('#hm').textContent=(+v?'Good. ':'That’s normal. Say the rule once before the next game. ')+`Done in ${yes} of ${r.length} ${r.length>1?'games':'game'}.`})}

// ---------- home
function plan(){const d=due().slice(0,4),nexts=PATH.flatMap(s=>s.items).filter(i=>!isDone(i)),list=[...d];const s=PATH.find(s=>s.items.some(i=>!isDone(i)&&i[0]!=='r')),n=nexts.find(i=>i[0]!=='r');if(s)list.push(...s.items.filter(i=>!isDone(i)&&i[0]!=='r').slice(0,d.length>2?1:3));const v='v:follow:'+getv('follow',4);if(!list.some(i=>i[0]==='v'))list.push(v);const r=nexts.find(i=>i[0]==='r');if(r&&PATH.findIndex(s=>s.items.includes(r))<=PATH.findIndex(s=>s.items.includes(n)))list.push(r);return[...new Set(list)]}
function home(){++run;queue=[];view='home';nav();const p=plan(),lead=p.find(i=>LESSON[i])||PATH.flatMap(s=>s.items).find(i=>LESSON[i]&&!isDone(i))||'o:caro:3',l=LESSON[lead];
 const at=PATH.findIndex(s=>s.items.some(i=>!isDone(i))),d=due().length;
 app.innerHTML=`<section class="home"><div class="top"><div id="bd"></div><div class="stack" style="gap:24px"><div class="stack" style="gap:10px"><h1>Today’s lesson</h1><p class="soft">${at<0?'All 100 stages done. Keep repeating.':`Stage ${at+1} of 100: ${esc(PATH[at].name)}.`} About ${mins(p)} minutes. Press Start and follow the screen.</p></div><ul class="today">${p.map((i,x)=>`<li><a href="#${slug(i)}"><span>${x+1}. ${esc(title(i))}</span><span>${st.cards[i]?'Repeat':kind(i)}</span></a></li>`).join('')}</ul><div class="row"><button class="main" id="go">Start</button><a href="#guide" class="link">How to use this</a></div>${d>4?`<p class="soft small">${d-4} more to repeat after this</p>`:''}${habit()}</div></div>
 <div class="path"><h2 style="margin-bottom:22px">All 100 stages</h2>${CHAPTERS.map((c,ci)=>{const part=PATH.slice(ci*20,ci*20+20),full=part.filter(s=>s.items.every(isDone)).length,here=at>=ci*20&&at<ci*20+20;return`<details class="chap group"${here?' open':''}><summary><h3>${esc(c[0])}</h3><span class="soft small">${full} of 20 done</span><p>${esc(c[1])}</p></summary>${part.map((s,k)=>{const n=ci*20+k,d=s.items.filter(isDone).length;return`<details${n===at?' open':''}><summary><h3>${n+1}. ${esc(s.name)}</h3><span class="bar" role="img" aria-label="${d} of ${s.items.length} done"><i style="width:${d/s.items.length*100}%"></i></span><p>${s.aim?esc(s.aim)+' ':''}About ${mins(s.items)} minutes.</p></summary><div class="items">${s.items.map(i=>`<a href="#${slug(i)}" class="${isDone(i)?'done':''}"><span>${esc(title(i))}</span><span>${isDone(i)?'Done':kind(i)}</span></a>`).join('')}</div></details>`}).join('')}</details>`}).join('')}</div></section>`;
 B=new Board($('#bd'),{});const g=new Chess(l.fen);let last;if(l.moves)for(const m of l.moves.split(' ').slice(0,l.ply??99))last=g.move(m);if((l.side||'w')==='b')B.flip('b');show(g,last);$('#bd').style.pointerEvents='none';
 wireHabit();$('#go').onclick=()=>{queue=[...p];open(p[0])}}
function about(){++run;view='about';nav();const v=getv('voice',false);
 app.innerHTML=`<section class="home" style="max-width:720px"><h1>Settings</h1><div class="stack" style="gap:10px"><h3>Appearance</h3><div class="seg" role="group" aria-label="Appearance">${['light','dark','system'].map(t=>`<button data-t="${t}" aria-pressed="${getv('theme','system')===t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div></div>${tts||window.LIVE&&window.speechSynthesis?`<div class="stack" style="gap:10px"><h3>Voice</h3><div class="row"><button id="vo" aria-pressed="${v}">Say moves aloud: ${v?'on':'off'}</button></div></div>`:''}<p><a class="link" href="#guide">How to use this</a></p><p class="soft small">Engine: Stockfish 19 lite by the Stockfish team, packaged as Stockfish.js, GPLv3 (<a href="https://github.com/nmrugg/stockfish.js" style="text-decoration:underline">source</a>). Pieces by Colin M.L. Burnett, CC BY-SA 3.0. Rules by chess.js, BSD. Puzzles from the Lichess open database, CC0. Championship games from public records, 1886 to 2024. Winning chances are estimates from the engine score.</p><p class="soft small">${doc?'Your progress is saved to your Claude account. Only your theme choice stays in this browser.':'Your progress is saved in this browser only.'} Nothing is installed: the engine runs inside this page and stops when you close it.</p></section>`;
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{setv('theme',b.dataset.t);setTheme(b.dataset.t);about()});if($('#vo'))$('#vo').onclick=()=>{setv('voice',!v);about();say('knight f3')}}

// ---------- moving around
const slug=i=>'l-'+i.replaceAll(':','-'),unslug=s=>s.slice(2).split('-').join(':');
const nav=()=>document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+view));
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};
const open=i=>i[0]==='r'?go('games'):i[0]==='x'?(view='lesson',nav(),revisit(i)):go(slug(i));
function route(){const h=location.hash.slice(1);if(h==='games')return gamesView();if(h==='about')return about();if(h==='progress')return progress();if(h==='guide')return guide();
 if(h.startsWith('l-')){const i=unslug(h),[k,a]=i.split(':');if(PATH.some(s=>s.items.includes(i))&&'pcwg'.includes(k)){view='lesson';nav();return({p:patterns,c:calc,w:moments,g:champion})[k](i)}
 if(LESSON[i]||(k==='v'&&/^(colour|find|follow|blind)$/.test(a))){view='lesson';nav();return k==='o'?opening(i):k==='m'?master(i):k==='e'?endgame(i):a==='follow'?follow(i):a==='blind'?blind(i):drill(i,a)}if(k==='r'){return go('games')}if(k==='x'){const r='x:'+h.slice(4);if(st.reviews[r.slice(2)]){view='lesson';nav();return revisit(r)}}}
 home();scrollTo(0,0)}
addEventListener('hashchange',route);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({draft}));
const start=d=>{draft=d?.draft||'';route()};hot?.ready?hot.ready(start):start(hot?.data);
