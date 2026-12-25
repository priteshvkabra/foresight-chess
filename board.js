// The board: draws a position, takes taps, drags and typed moves, and can hide the pieces.
import {PIECES} from './pieces.js?v=45';
const F='abcdefgh',S=45;
export class Board{
 constructor(el,{onMove,onTap,coords=true}={}){
  this.el=el;this.onMove=onMove;this.onTap=onTap;this.side='w';this.look=0;this.map={};this.els=new Map();this.game=null;this.coords=coords;
  el.className='board';el.innerHTML='<svg viewBox="0 0 360 360" role="img"><g class="q"></g><g class="m"></g><g class="p"></g><g class="a" pointer-events="none"></g><g class="c"></g></svg>';
  [this.q,this.m,this.p,this.a,this.c]=['q','m','p','a','c'].map(c=>el.querySelector('.'+c));this.grid();
  el.addEventListener('pointerdown',e=>this.down(e));el.addEventListener('pointermove',e=>this.drag(e));
  el.addEventListener('pointerup',e=>this.up(e));el.addEventListener('pointercancel',()=>{this.held=null;this.place()});
 }
 xy(s){let x=F.indexOf(s[0]),y=8-s[1];return this.side==='w'?[x*S,y*S]:[(7-x)*S,(7-y)*S]}
 at(e){const r=this.el.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*8),y=Math.floor((e.clientY-r.top)/r.height*8);if(x<0||y<0||x>7||y>7)return null;return this.side==='w'?F[x]+(8-y):F[7-x]+(y+1)}
 grid(){let h='';for(let y=0;y<8;y++)for(let x=0;x<8;x++){const d=(x+y)%2,f=this.side==='w'?F[x]:F[7-x],r=this.side==='w'?8-y:y+1;h+=`<rect class="${d?'dk':'lt'}" x="${x*S}" y="${y*S}" width="45" height="45"/>`;if(this.coords){if(y===7)h+=`<text class="${d?'cd':'cl'}" x="${x*S+41}" y="355.500" text-anchor="end">${f}</text>`;if(!x)h+=`<text class="${d?'cd':'cl'}" x="3" y="${y*S+10}">${r}</text>`}}this.q.innerHTML=h}
 flip(side){this.shut();this.side=side||(this.side==='w'?'b':'w');this.el.dataset.side=this.side;this.grid();this.place();this.marks(this.last||[]);this.arrow()}
 set(fen){this.shut();const n={};fen.split(' ')[0].split('/').forEach((r,i)=>{let x=0;for(const c of r)if(c>0)x+=+c;else n[F[x++]+(8-i)]=c});
  const old=new Map(this.els),next=new Map(),free=[];
  for(const[s,e]of old)if(n[s]===e.c)next.set(s,e);else free.push(e);
  for(const s in n)if(!next.has(s)){let i=free.findIndex(e=>e.c===n[s]),e=i>=0?free.splice(i,1)[0]:null;if(!e){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','pc');g.dataset.s='';g.innerHTML=PIECES[n[s]];this.p.append(g);e={c:n[s],g}}next.set(s,e)}
  free.forEach(e=>e.g.remove());this.els=next;this.map=n;this.place();this.el.firstChild.setAttribute('aria-label',this.look===2?'Chess board, pieces hidden':'Chess board: '+Object.entries(n).map(([s,c])=>c+' '+s).join(', '))}
 place(){for(const[s,e]of this.els){const[x,y]=this.xy(s);e.g.style.transform=`translate(${x}px,${y}px)`;e.g.setAttribute('class','pc');this.dress(e)}}
 dress(e){e.g.style.opacity=this.look===2?0:1;const want=this.look===1?'disc':'';if(e.g.dataset.s!==want){e.g.dataset.s=want;e.g.innerHTML=want?`<circle cx="22.5" cy="22.5" r="11" fill="${e.c<'a'?'#fff':'#1b161c'}" stroke="#1b161c" stroke-width="1.2"/>`:PIECES[e.c]}}
 setLook(n){this.look=n;this.place()}
 rect(s,c){const[x,y]=this.xy(s);return`<rect class="${c}" x="${x}" y="${y}" width="45" height="45"/>`}
 marks(l){this.last=l;this.m.innerHTML=l.map(([s,c='mark'])=>this.rect(s,c)).join('')}
 arrow(u){this.ar=u===undefined?this.ar:u;this.a.innerHTML=this.ar?[].concat(this.ar).map(v=>this.shaft(v)).join(''):''}
 shaft(v){const[a,b]=[v.slice(0,2),v.slice(2,4)].map(s=>this.xy(s).map(n=>n+22.5)),D=Math.hypot(b[0]-a[0],b[1]-a[1]),c=(b[0]-a[0])/D,s=(b[1]-a[1])/D,p=(l,w)=>(a[0]+c*l-s*w).toFixed(1)+' '+(a[1]+s*l+c*w).toFixed(1),e=D-3,n=e-16,o=Math.min(17,n-6);return`<path class="ahead" d="M${p(o,3.4)}L${p(n,3.4)}L${p(n,10)}L${p(e,0)}L${p(n,-10)}L${p(n,-3.4)}L${p(o,-3.4)}Z"/>`}
 pick(s){this.shut();this.sel=s;const l=(this.last||[]).filter(x=>x[1]!=='sel');this.m.innerHTML=l.map(([q,c='mark'])=>this.rect(q,c)).join('')+(s?this.rect(s,'sel'):'')+(s&&!this.look&&!this.frozen&&this.game?this.game.moves({square:s,verbose:true}).map(m=>{const[x,y]=this.xy(m.to);return`<circle class="dot" cx="${x+22.5}" cy="${y+22.5}" r="6"/>`}).join(''):'')}
 mine(s){return this.game&&this.game.get(s)?.color===this.game.turn()}
 down(e){const s=this.at(e);if(!s)return;if(this.opts){e.preventDefault();const o=this.opts,k=s[0]===o[0].to[0]&&'qrbn'[o[0].color==='w'?8-s[1]:s[1]-1];this.shut();const m=k&&o.find(x=>x.promotion===k);if(m)this.onMove?.(m);return}if(this.onTap){this.onTap(s);return}if(!this.onMove||!this.game)return;e.preventDefault();
  if(this.sel&&this.sel!==s&&!this.mine(s)){const f=this.sel;this.pick(null);if(!this.try(f,s))this.onMiss?.(f,s);return}
  if(this.mine(s)){this.was=this.sel===s;this.pick(s);this.onPick?.(s);this.held=this.frozen?null:this.els.get(s);this.from=s;this.el.setPointerCapture(e.pointerId)}else{this.pick(null);this.onMiss?.(s)}}
 drag(e){if(!this.held||this.look===2)return;const r=this.el.getBoundingClientRect(),k=360/r.width;this.moved=true;this.el.classList.add('drag');this.held.g.classList.add('held');this.held.g.style.transform=`translate(${(e.clientX-r.left)*k-22.5}px,${(e.clientY-r.top)*k-22.5}px)`;this.p.append(this.held.g)}
 up(e){if(!this.held)return;const s=this.at(e),f=this.from;this.held=null;this.el.classList.remove('drag');if(s&&s!==f){this.pick(null);if(!this.try(f,s))this.place()}else{this.place();if(this.was)this.pick(null)}this.moved=false}
 try(from,to){const m=this.game.moves({square:from,verbose:true}).filter(m=>m.to===to);if(!m.length)return false;m[0].promotion?this.choose(m):this.onMove(m[0]);return true}
 // A pawn reaches the last row: it stands there, and the four pieces it can become are on that square and the three behind it, the queen first.
 // So a second tap on the same square is a queen. A tap anywhere else takes the move back
 choose(m){this.place();this.opts=m;const w=m[0].color==='w',at=i=>this.xy(m[0].to[0]+(w?8-i:1+i)),[x,y]=at(0),y3=at(3)[1];this.els.get(m[0].from).g.style.opacity=0;
  this.c.innerHTML=`<rect class="veil" width="360" height="360"/><rect class="opt" x="${x-1.5}" y="${Math.min(y,y3)-1.5}" width="48" height="183" rx="8"/>`+[...'qrbn'].map((k,i)=>`<g transform="translate(${at(i)})" role="img" aria-label="${{q:'Queen',r:'Rook',b:'Bishop',n:'Knight'}[k]}">${PIECES[w?k.toUpperCase():k]}</g>`).join('')}
 shut(){if(this.opts){this.opts=null;this.c.innerHTML='';this.place()}}
}
