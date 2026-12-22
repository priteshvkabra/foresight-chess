// Stockfish in a web worker. One request at a time. Scores are for the side to move.
let w,ready,chain=Promise.resolve(),onLine=()=>{};
function boot(){return ready??=new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('slow')),45000);try{w=new Worker(new URL('engine/stockfish-19-lite-single.js',location.href))}catch(e){no(e);return}
 w.onerror=e=>no(new Error(e.message||'engine'));w.onmessage=e=>{const l=String(e.data);if(l==='uciok'){clearTimeout(t);ok()}onLine(l)};w.postMessage('uci')})}
export const warm=()=>boot().then(()=>true,()=>false);
export function think(fen,{ms=300,moves,elo}={}){const job=async()=>{await boot();return new Promise(done=>{let r={cp:0,pv:[]};onLine=l=>{let m;if(l.startsWith('info')&&(m=l.match(/ score (cp|mate) (-?\d+)/))){if(/bound/.test(l))return;const n=+m[2];r.cp=m[1]==='cp'?n:n>0?10000-n:-10000-n;r.pv=(l.split(' pv ')[1]||'').split(' ').filter(Boolean)}
 if(l.startsWith('bestmove')){onLine=()=>{};r.best=l.split(' ')[1];done(r)}};
 w.postMessage('setoption name UCI_LimitStrength value '+!!elo);if(elo)w.postMessage('setoption name UCI_Elo value '+elo);w.postMessage('position fen '+fen);w.postMessage(`go movetime ${ms}`+(moves?' searchmoves '+moves.join(' '):''))})};
 const p=chain.then(job,job);chain=p.catch(()=>{});return p}
export const chance=cp=>50+50*(2/(1+Math.exp(-.00368208*Math.max(-1500,Math.min(1500,cp))))-1);
