// Your progress as one short piece of text, so it can move to another phone, or from Safari to the Home Screen app.
// It holds ratings and puzzle numbers only. It travels after the # in a link, which browsers never send to a server.
import {Chess} from './chess.js?v=47';
const DAY=864e5,b64=u=>btoa(Array.from(u,c=>String.fromCharCode(c)).join('')).replaceAll('+','-').replaceAll('/','_').replaceAll('=',''),un64=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
const through=async(u,T,max=4e5)=>{const r=new Blob([u]).stream().pipeThrough(T).getReader(),a=[];let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>max)throw Error('too big');a.push(value)}const o=new Uint8Array(n);let i=0;for(const x of a){o.set(x,i);i+=x.length}return o};
// days are counted in the player's own time zone, like in app.js
const day=t=>{const d=new Date(t||0);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)},noon=n=>new Date(1970,0,1+n,12).getTime(),SETS={level:[600,3200],climb:[0,8],pl:[0,10],fn:[0,1e6]},SKILLS=['tac','mate','attack','def','end','calc'],BANDS=[800,1000,1200,1400,1600,1800,2000,2200,2400,2600,2800];
const num=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b,ID=/^[a-z]:[\w:.-]{1,60}$/,PZ=/^[A-Za-z0-9]{5}$/;
export const LIMIT=3500;
export async function pack(st){const v=k=>st.set[k]?.v,pz=Object.entries(st.pz).sort((a,b)=>b[1].t-a[1].t).map(([i,p])=>[i,day(p.t),p.due?p.due-day(p.t):0,p.b||0]),cards=Object.entries(st.cards).sort((a,b)=>(b[1].t||0)-(a[1].t||0)).map(([i,c])=>[i,c.step,c.due,c.m?1:0]),done=Object.keys(st.done),
 own=Object.entries(st.reviews).filter(([i,r])=>r?.fen&&!(st.cards['x:'+i]?.step>=0&&!st.cards['x:'+i].m)).sort((a,b)=>b[1].t-a[1].t).slice(0,12).map(([i,r])=>[i,r.fen,r.played,r.best,(r.pv||[]).slice(0,5).join(' '),day(r.t)]); // moves from your own games that are not fixed yet
 // the newest puzzles come first, and the oldest are left out if the link would get too long
 for(let n=Math.min(pz.length,400),k=400;;n=Math.floor(n*.7),k=n<20?Math.floor(k*.7):k){const j=new TextEncoder().encode(JSON.stringify({v:1,s:Object.fromEntries(Object.keys(SETS).map(k=>[k,v(k)]).filter(x=>x[1]!==undefined)),k:SKILLS.map(k=>v('sl')?.[k]||''),p:pz.slice(0,n),c:cards.slice(0,k),d:done.slice(0,k),r:own}));let out;try{out='z'+b64(await through(j,new CompressionStream('deflate-raw')))}catch{out='j'+b64(j)}if(out.length<=LIMIT||n<1&&k<1)return out}}
// Someone else may have written this text, so nothing is trusted: every value is checked, and a new, clean state is built from it
export async function unpack(s){try{if(!/^[zj][\w-]{8,20000}$/.test(s))return null;const u=un64(s.slice(1)),j=JSON.parse(new TextDecoder().decode(s[0]==='z'?await through(u,new DecompressionStream('deflate-raw')):u));if(j?.v!==1||typeof j.s!=='object'||!num(j.s?.level,600,3200))return null;
 const t=Date.now(),now=day(t),st={done:{},cards:{},reviews:{},set:{hello:{v:1,t}},stats:{},pz:{}};
 for(const[k,[a,b]]of Object.entries(SETS))if(num(j.s[k],a,b))st.set[k]={v:j.s[k],t};
 const sl={};if(Array.isArray(j.k))SKILLS.forEach((k,i)=>{if(/^[01]{1,10}$/.test(j.k[i]))sl[k]=j.k[i]});st.set.sl={v:sl,t};
 (Array.isArray(j.p)?j.p.slice(0,3000):[]).forEach((x,i)=>{if(!Array.isArray(x)||typeof x[0]!=='string'||!PZ.test(x[0])||!num(x[1],18000,now+1)||!num(x[2],0,400))return;st.pz[x[0]]={t:Math.min(t,noon(x[1]))-i,due:x[2]?x[1]+x[2]:0,...(BANDS.includes(x[3])?{b:x[3]}:{})}});
 (Array.isArray(j.c)?j.c.slice(0,3000):[]).forEach((x,i)=>{if(Array.isArray(x)&&typeof x[0]==='string'&&ID.test(x[0])&&num(x[1],0,20)&&num(x[2],0,now+400))st.cards[x[0]]={step:x[1],due:x[2],t:t-i,...(x[3]===1?{m:1}:{})}});
 (Array.isArray(j.d)?j.d.slice(0,3000):[]).forEach(x=>{if(typeof x==='string'&&ID.test(x))st.done[x]={t}});
 (Array.isArray(j.r)?j.r.slice(0,12):[]).forEach((x,n)=>{try{if(!Array.isArray(x)||!/^g\d{1,10}-\d{1,3}$/.test(x[0])||typeof x[1]!=='string'||x[1].length>90||!num(x[5],18000,now+1))return;const g=new Chess(x[1]),m=new Chess(x[1]).move(x[2]),to=u=>({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]}),h=new Chess(x[1]),pv=[];new Chess(x[1]).move(to(x[3]));for(const u of String(x[4]).split(' ').slice(0,5)){h.move(to(u));pv.push(u)}
  st.reviews[x[0]]={game:x[0].split('-')[0],side:g.turn(),fen:g.fen(),best:x[3],pv,played:m.san,cause:'',t:Math.min(t,noon(x[5]))-n};st.cards['x:'+x[0]]={step:-1,due:now,t:t-n}}catch{}});
 return st}catch{return null}}
// finds the text inside whatever was pasted: a whole link, or only its last part
export const codeIn=s=>String(s).trim().match(/(?:#back-|^)([zj][\w-]{8,20000})$/)?.[1]||null;
