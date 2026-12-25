// Why the move works, in this exact position. Every sentence is a fact read off the board with the rules of chess:
// what is attacked, what is guarded, what cannot move, what the line wins. If nothing can be proven, nothing is said.
import {Chess} from './chess.js?v=44';
const V={p:1,n:3,b:3,r:5,q:9,k:99},N={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'},no=c=>c==='w'?'b':'w';
const X=s=>s.charCodeAt(0)-97,Y=s=>+s[1]-1,S=(x,y)=>x>=0&&x<8&&y>=0&&y<8?String.fromCharCode(97+x)+(y+1):null;
const mv=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});
const at=f=>new Chess(f,{skipValidation:true});
// squares strictly between two squares on one line, or null
const between=(a,b)=>{const dx=X(b)-X(a),dy=Y(b)-Y(a);if(dx&&dy&&Math.abs(dx)!==Math.abs(dy)||!dx&&!dy)return null;const n=Math.max(Math.abs(dx),Math.abs(dy)),r=[];for(let i=1;i<n;i++)r.push(S(X(a)+i*Math.sign(dx),Y(a)+i*Math.sign(dy)));return r};
const pieces=(g,c)=>g.board().flat().filter(p=>p&&p.color===c);
const kingOf=(g,c)=>pieces(g,c).find(p=>p.type==='k')?.square;
const hits=(g,from,to)=>{const p=g.get(from);return !!p&&g.attackers(to,p.color).includes(from)};
// the same position with the other side to move, if that is possible (not in check)
const pass=g=>{if(g.isCheck())return null;const f=g.fen().split(' ');f[1]=no(f[1]);f[3]='-';try{return at(f.join(' '))}catch{return null}};
const mateIn1=g=>{for(const m of g.moves({verbose:true}))if(m.san.endsWith('#'))return m;return null};
// what the side to move gains by capturing on sq, cheapest piece first (legal moves only)
function gain(g,sq,d=0){if(d>8)return 0;const t=g.get(sq);if(!t)return 0;const c=g.moves({verbose:true}).filter(m=>m.to===sq&&m.captured);if(!c.length)return 0;c.sort(cheap);const m=c[0],h=at(g.fen());h.move(m);return Math.max(0,V[m.captured]+(m.promotion?V[m.promotion]-1:0)-gain(h,sq,d+1))}
const cheap=(a,b)=>V[a.piece]-V[b.piece]||V[b.promotion||'p']-V[a.promotion||'p'];
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const count=t=>{const c={};for(const x of t)c[x]=(c[x]||0)+1;return ['q','r','b','n','p'].filter(k=>c[k]).map(k=>c[k]>1?`${['','','two','three','four','five','six','seven','eight'][c[k]]} ${N[k]}s`:`a ${N[k]}`)};

// the end of the line: mate, a draw saved, or what you win
function result(g0,me,ms,end){
 if(end.isCheckmate())return{k:'mate',n:Math.ceil(ms.length/2)};
 if(end.isStalemate())return{k:'stale'};
 const won=[],lost=[];
 for(const m of ms){const mine=m.color===me;if(m.captured)(mine?won:lost).push(m.captured);if(m.promotion){(mine?won:lost).push(m.promotion);(mine?lost:won).push('p')}}
 // if they can take back at the very end, count that too
 const L=ms.at(-1);if(L.color===me)for(let h=end,k=0;k<8&&gain(h,L.to)>0;k++){const t=h.get(L.to),c=h.moves({verbose:true}).filter(m=>m.to===L.to&&m.captured).sort(cheap)[0],n=at(h.fen());n.move(c);(c.color===me?won:lost).push(t.type);if(c.promotion){(c.color===me?won:lost).push(c.promotion);(c.color===me?lost:won).push('p')}h=n}
 const same=(a,b)=>a===b||'nb'.includes(a)&&'nb'.includes(b);
 for(let i=won.length-1;i>=0;i--){const j=lost.findIndex(x=>x===won[i])>=0?lost.findIndex(x=>x===won[i]):lost.findIndex(x=>same(x,won[i]));if(j>=0){won.splice(i,1);lost.splice(j,1)}}
 const net=won.reduce((t,x)=>t+V[x],0)-lost.reduce((t,x)=>t+V[x],0);
 return net>0&&won.length?{k:'win',won,lost,net}:{k:'none',net}}

// how the mate holds: only what the final board shows
function mateWhy(g,me){const k=kingOf(g,no(me)),ch=g.attackers(k,me);if(ch.length>1)return{k:'two'};const c=ch[0],p=g.get(c),near=[];for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++)if(dx||dy){const s=S(X(k)+dx,Y(k)+dy);if(s)near.push(s)}
 const own=near.filter(s=>g.get(s)?.color===no(me)),free=near.filter(s=>g.get(s)?.color!==no(me)&&s!==c);
 if(p.type==='n'&&own.length===near.length)return{k:'boxed',c};
 if(near.includes(c)){const by=g.attackers(c,me)[0];return by?{k:'guard',c,p:p.type,by,bp:g.get(by).type}:{k:'plain'}}
 // which of your other pieces take the escape squares (the king itself does not hide a square)
 const h=at(g.fen());h.remove(k);const need=free.filter(s=>!h.attackers(s,me).includes(c)),help=[...new Set(need.flatMap(s=>{const a=h.attackers(s,me);return a.length===1?a:[]}))];
 if(own.length>=2&&own.every(s=>g.get(s).type==='p')&&!need.length)return{k:'pawns',c,p:p.type};
 if(own.length>=2&&!need.length)return{k:'ownwall',c,p:p.type};
 if(help.length===1&&need.every(s=>h.attackers(s,me).includes(help[0])))return{k:'cover',c,p:p.type,by:help[0],bp:g.get(help[0]).type};
 return{k:'plain'}}

// the idea behind your move number i in the line (0 is the first), or null
function idea(G,ms,i,me){const m=ms[i],b=G[i],a=G[i+1],r=ms[i+1],n=ms[i+2],foe=no(me),fk=kingOf(a,foe),P=m.promotion||m.piece,out=[];
 const live=n&&n.color===me;
 // two targets, and the next move takes one of them
 if(live&&n.from===m.to&&n.captured){const T=pieces(a,foe).filter(p=>hits(a,m.to,p.square)&&(p.type==='k'||V[p.type]>V[P]||p.type!=='p'&&!a.attackers(p.square,foe).length||p.square===n.to&&V[p.type]>=3));if(T.length>1&&T.some(p=>p.square===n.to)&&(r.from!==n.to)&&r.to!==n.to){
   // one behind the other on a line is a skewer, not a fork
   T.sort((x,y)=>V[y.type]-V[x.type]);out.push({k:'fork',p:P,s:m.to,t:T.slice(0,2).map(x=>x.type),sq:T.slice(0,2).map(x=>x.square)});if(!T.slice(0,2).some(x=>x.square===n.to)){const x=T.find(y=>y.square===n.to);out.pop();out.push({k:'fork',p:P,s:m.to,t:[T[0].type,x.type],sq:[T[0].square,x.square]})}}
  // the front piece moves, the one behind it is taken
  else{const w=between(m.to,n.to);if('brq'.includes(P)&&w?.includes(r.from)&&!w.includes(r.to)&&a.get(r.from)?.color===foe&&hits(a,m.to,r.from)&&w.every(q=>q===r.from||!a.get(q)))out.push({k:'skewer',p:P,s:m.to,f:r.piece,fs:r.from,b:n.captured,bs:n.to})}}
 // they block a check, and you take the blocker
 if(live&&n.captured&&V[n.captured]>=3&&a.isCheck()&&r.to===n.to&&!r.captured&&r.piece!=='k')out.push({k:'block',d:r.promotion||r.piece,s:r.to});
 // a piece steps away and the one behind it hits
 const lineTo=(y,t)=>{const w=between(y,t);return w&&w.includes(m.from)&&!w.includes(m.to)&&w.every(q=>q===m.from||!b.get(q))};
 if(m.piece!=='k'||!/[Oo0]-[Oo0]/.test(m.san)){const dc=fk&&a.attackers(fk,me).filter(s=>s!==m.to&&'brq'.includes(a.get(s).type)&&lineTo(s,fk));if(dc?.length)out.push({k:a.attackers(fk,me).length>1?'double':'dcheck',p:m.piece,by:a.get(dc[0]).type,bs:dc[0]});
  else if(live&&n.captured&&n.from!==m.to&&n.to!==m.to&&'brq'.includes(n.piece)&&lineTo(n.from,n.to)&&hits(a,n.from,n.to)&&b.get(n.to)?.color===foe)out.push({k:'disc',p:m.piece,by:n.piece,bs:n.from,t:n.captured,ts:n.to})}
 // it lands where a piece would take it, but that piece is pinned to the king
 const legal=a.moves({verbose:true}).filter(x=>x.to===m.to&&x.captured),want=a.attackers(m.to,foe).filter(s=>a.get(s).type!=='k');
 if(!legal.length&&want.length&&!a.isCheck()){out.push({k:'pinned',d:a.get(want[0]).type,ds:want[0],s:m.to,p:P})}
 // nobody guards what you take
 if(m.captured&&m.captured!=='p'&&!m.san.includes('e.p.')&&b.get(m.to)&&!b.attackers(m.to,foe).length&&!a.attackers(m.to,foe).length&&!(i&&ms[i-1].to===m.to))out.push({k:'free',t:m.captured,s:m.to});
 // take the guard, then what it guarded
 if(live&&m.captured&&n.captured&&n.to!==m.to&&b.get(n.to)?.color===foe&&hits(b,m.to,n.to)&&b.attackers(n.to,foe).length===1&&!G[i+2].attackers(n.to,foe).length)out.push({k:'guard',d:m.captured,ds:m.to,t:n.captured,ts:n.to});
 // their piece has to leave, and stops guarding the square you use next
 else if(live&&r&&r.piece!=='p'&&n.to!==r.to&&n.to!==r.from&&hits(a,r.from,n.to)&&!hits(G[i+2],r.to,n.to)&&!G[i+2].attackers(n.to,foe).filter(s=>s!==kingOf(G[i+2],foe)||G[i+2].attackers(n.to,me).length<2).length&&(a.isCheck()||r.to===m.to))out.push({k:'pull',d:r.piece,ds:r.from,to:n.to,t:n.captured||'',by:n.piece,mate:n.san.endsWith('#'),took:r.to===m.to});
 // nowhere to run
 if(live&&n.captured&&V[n.captured]>=3&&!a.isCheck()){const t=a.get(n.to);if(t&&t.color===foe&&r.from!==n.to&&gain(pass(a)||a,n.to)>0){const e=a.moves({verbose:true}).filter(x=>x.from===n.to);if(e.length&&e.length<9||!e.length){const safe=e.some(x=>{const h=at(a.fen());h.move(x);return gain(h,x.to)<=(x.captured?V[x.captured]:0)});if(!safe)out.push({k:'trap',t:t.type,ts:n.to})}}}
 // what the move threatens, when it isn't a check or a capture
 if(!m.captured&&!a.isCheck()&&!m.promotion){const q=pass(a);if(q&&!q.isCheck()){const x=mateIn1(q);if(x&&!mateIn1(pass0(b)||q0))out.push({k:'tmate',s:x.to,p:x.piece});else if(!x){let best=null;for(const t of pieces(a,foe)){if(t.type==='k'||t.type==='p')continue;const w=gain(q,t.square);if(w>=2&&(!best||w>best.w)&&(!b.isCheck()?gain(b,t.square)<w:true))best={w,t}}const nx=live&&n.captured&&a.get(n.to);if(nx&&nx.color===foe&&V[nx.type]>=3&&gain(q,n.to)>=2&&(b.isCheck()||gain(b,n.to)<gain(q,n.to)))best={t:{type:nx.type,square:n.to}};if(best)out.push({k:'threat',t:best.t.type,ts:best.t.square})}}}
 return out}
const q0=new Chess(),pass0=b=>b; // before your move it is your turn already: the threat must be new

// what they were about to do, and your move stops
function defence(b,a,me){if(b.isCheck())return null;const q=pass(b);if(!q||q.isCheck())return null;const x=mateIn1(q);if(x&&!mateIn1(a))return{k:'stopmate',s:x.to};return null}

// the name that goes with each reason. Reasons that are not here keep the puzzle's own label
export const NAMES={fork:'Fork',skewer:'Skewer',double:'Double check',dcheck:'Discovered check',disc:'Discovered attack',guard:'Remove the guard',pull:'Deflection',pinned:'Pin',trap:'Trapped piece',free:'Loose piece',stopmate:'Defence',promo:'Promotion',race:'Passed pawn',threat:'Threat',tmate:'Threat',block:'',boxed:'Smothered mate',mate:'Checkmate'};
const RANK=['fork','skewer','double','dcheck','disc','guard','block','pull','pinned','trap','tmate','free','threat'];
export function facts(fen,line,T=[]){const G=[new Chess(fen)],me=G[0].turn(),ms=[];for(const u of line){const g=new Chess(G.at(-1).fen());ms.push(g.move(mv(u)));G.push(g)}
 const res=result(G[0],me,ms,G.at(-1)),how=[];
 for(let i=0;i<ms.length;i+=2)for(const f of idea(G,ms,i,me))how.push({...f,i});
 const d=defence(G[0],G[1],me);if(d)how.push({...d,i:0});
 const pr=ms.findIndex(m=>m.color===me&&m.promotion);if(pr>=0)how.push({k:'promo',i:pr,to:ms[pr].promotion,s:ms[pr].to});
 // a lone pawn race: their king is outside the square, and nothing else is on the board
 const e=G.at(-1),all=e.board().flat().filter(Boolean);if(all.every(p=>'kp'.includes(p.type))){const k=kingOf(e,no(me)),turn=e.turn()===no(me);for(const p of all.filter(p=>p.type==='p'&&p.color===me)){const left=me==='w'?7-Y(p.square):Y(p.square),steps=left-((me==='w'?Y(p.square)===1:Y(p.square)===6)?1:0),end=S(X(p.square),me==='w'?7:0),path=between(p.square,end)||[];if([...path,end].some(s=>e.get(s)))continue;const kd=Math.max(Math.abs(X(k)-X(end)),Math.abs(Y(k)-Y(end)));if(kd-(turn?1:0)>steps){how.push({k:'race',s:p.square,i:ms.length-1});break}}}
 const mate=res.k==='mate'?mateWhy(G.at(-1),me):null;
 return{me,res,how,mate,sac:sacOf(G,ms,me),G,ms}}
// a real sacrifice: your piece is taken for less, and you still win
function sacOf(G,ms,me){for(let i=0;i+1<ms.length;i+=2){const m=ms[i],r=ms[i+1];if(r.captured&&r.to===m.to&&V[m.promotion||m.piece]>=3&&V[m.promotion||m.piece]-(m.captured?V[m.captured]:0)>=2&&!m.promotion){const b=ms[i+2];if(b&&b.to===m.to&&V[r.piece]>=V[m.piece])continue;return{p:m.piece,s:m.to,i}}}return null}

const sq=s=>s;
function how(f,ms){const their=t=>`their ${N[t]}`;switch(f.k){
 case'fork':return f.t[0]===f.t[1]?`Your ${N[f.p]} on ${f.s} attacks both ${N[f.t[0]]}s at once.`:`Your ${N[f.p]} on ${f.s} attacks the ${N[f.t[0]]} and the ${N[f.t[1]]} at once.`;
 case'skewer':return`Their ${N[f.f]} has to move, and the ${N[f.b]} behind it falls.`;
 case'block':return`Their ${N[f.d]} blocks the check, and you take it.`;
 case'double':return'Two checks at once, so their king has to move.';
 case'dcheck':return`Your ${N[f.p]} moves away, and the ${N[f.by]} behind it gives check.`;
 case'disc':return`Your ${N[f.p]} moves away, and the ${N[f.by]} behind it attacks their ${N[f.t]}.`;
 case'guard':return`Their ${N[f.d]} was the only guard of the ${N[f.t]}. Take it, and the ${N[f.t]} falls.`;
 case'pull':return f.mate?`Their ${N[f.d]} was guarding ${f.to}. Once it moves, you give checkmate there.`:f.t?`Their ${N[f.d]} was guarding the ${N[f.t]} on ${f.to}. Once it moves, you take it.`:`Their ${N[f.d]} was guarding ${f.to}. Once it moves, your ${N[f.by]} goes there.`;
 case'pinned':return`Their ${N[f.d]} can’t take back: it is pinned to the king.`;
 case'trap':return`Their ${N[f.t]} on ${f.ts} has no safe square left.`;
 case'tmate':return`Now you threaten checkmate on ${f.s}.`;
 case'threat':return`Now you threaten the ${N[f.t]} on ${f.ts}.`;
 case'free':return`Nobody was guarding the ${N[f.t]} on ${f.s}.`;
 case'stopmate':return`They were threatening checkmate on ${f.s}. This stops it.`;
 case'promo':return f.to==='q'?'Your pawn gets through and becomes a queen.':`Your pawn becomes a ${N[f.to]}.`;
 case'race':return`Their king is too far away to stop your pawn on ${f.s}.`}}
const MATE={two:()=>'Two checks at once, and the king has nowhere to go.',boxed:()=>'Their king is shut in by its own pieces, and only a knight can reach it.',guard:f=>`Their king can’t take the ${N[f.p]}: your ${N[f.bp]} guards it.`,pawns:()=>'Their own pawns shut the king in.',ownwall:()=>'Their own pieces block the way out.',cover:f=>`Your ${N[f.bp]} on ${f.by} covers the king’s way out.`,plain:()=>'Their king has no way out.'};
// `only`: for quiet moves, what Stockfish found about the next best move. [kind, that move, their reply]
// gives {k: what was proven, t: the sentence}
export function why(fen,line,T=[],only){const w=proof(fen,line,T);if(w.t||!only)return w;try{const g=new Chess(fen),num=(m,g)=>`${g.moveNumber()}${m.color==='w'?'.':'…'} ${m.san}`,k=only[0],a=mv(only[1]),h=new Chess(fen),x=h.move(a),alt=num(x,g),y=only[2]&&h.move(mv(only[2]));
 return{k:'only',t:k==='W'?`This is the only move that wins. After ${alt} they hold${y?` with ${y.san}`:''}.`:k==='D'?`This is the only move that saves the game. After ${alt} you lose${y?` to ${y.san}`:''}.`:k==='G'?`${num(new Chess(fen).move(mv(line[0])),g)} ${only[3]===only[4]?`is a little better than ${alt}, the next best move`:`leaves ${only[3]}. The next best move, ${alt}, leaves ${only[4]}`}.`:`The next best move was ${alt}${y?`, but then ${y.san} is a strong answer`:', but it is much weaker'}.`}}catch{return{t:''}}}
function proof(fen,line,T){let F;try{F=facts(fen,line,T)}catch{return{t:''}}
 const{res,mate,sac,ms}=F,a=[];
 if(res.k==='mate'){if(sac)a.push(`You give up your ${N[sac.p]}.`);a.push(MATE[mate.k](mate));return{k:mate.k==='boxed'?'boxed':mate.k==='two'?'double':T.some(t=>/backRankMate|patternMate/.test(t))?'label':'mate',t:a.join(' ')}}
 const L=F.how.filter(f=>f.k!=='threat'||f.i===0).sort((x,y)=>RANK.indexOf(x.k)-RANK.indexOf(y.k)),pick=L.find(f=>RANK.includes(f.k)&&f.k!=='free'&&f.k!=='threat'&&f.k!=='tmate')||L.find(f=>f.k==='stopmate')||L.find(f=>f.k==='promo')||L.find(f=>f.k==='tmate'&&f.i===0)||L.find(f=>f.k==='free')||L.find(f=>f.k==='race')||L.find(f=>f.k==='threat');
 if(pick)a.push(how(pick,ms));
 if(res.k==='stale')a.push('It ends in stalemate, so you save the draw.');
 else if(res.k==='win'){const w=list(count(res.won)),l=list(count(res.lost));a.push(l?`You win ${w} for ${l}.`:`You win ${w}.`)}
 return{k:pick?pick.k:'result',t:a.join(' ')}}
// what an engine line brings, for the review of your own games: checkmate, or pieces won once nothing of yours can still be taken for profit.
// If something can, the line is read two moves shorter. A first version skipped that, and 13 of 77 claims did not last. Pawns are left out: they come and go
export function outcomeOf(fen,line){try{const g=new Chess(fen),me=g.turn(),ms=line.map(u=>g.move(mv(u)));if(g.isCheckmate())return{mate:true,n:(line.length+1)/2};
 for(let l=line.length;l>0;l-=2){const h=new Chess(fen);for(const u of line.slice(0,l))h.move(mv(u));if(h.isCheck()||h.board().flat().some(p=>p&&p.color===me&&gain(h,p.square)>0))continue;
  const r=result(new Chess(fen),me,ms.slice(0,l),h);if(r.k!=='win')continue;const big=l=>l.filter(x=>x!=='p'),W=big(r.won),O=big(r.lost),net=[...W].reduce((t,x)=>t+V[x],0)-O.reduce((t,x)=>t+V[x],0);if(net<2||r.net<2)continue;const w=list(count(W)),o=list(count(O));return{net:Math.min(net,r.net),n:(l+1)/2,text:o?`You win ${w} for ${o}`:`You win ${w}`}}
 return{}}catch{return{}}}
