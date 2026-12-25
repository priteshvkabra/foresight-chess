const V='foresight-48',F=["./", "index.html", "style.css", "theme.js", "boot.js", "app.js", "board.js", "engine.js", "content.js", "voice.js", "openings.js", "daily.js", "path.js", "keep.js", "why.js", "moves.mp3","wood.wav", "pieces.js", "chess.js", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png", "data/deep.json", "data/matches.json", "data/lessons.json", "data/puzzles.json", "data/moments.json", "data/champs.json", "data/only.json", "engine/stockfish-19-lite-single.js", "engine/stockfish-19-lite-single.wasm"];
// Everything on a page must come from one release. On 25 December 2026 a phone showed the new style.css with the old app.js: huge bars, and nothing to tap.
// A new release used to take over at once, also while a page was still loading, so the page got half of each. Now it is stored and waits.
// The page says 'go' once it is loaded and ready to start again (boot.js), or it takes over when the app is closed. A page never changes release under your hands.
const all=async()=>{const c=await caches.open(V);await c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})));
 // the server may still hand out an old file in the first seconds of a release. Then nothing is kept, and the phone tries again later
 for(const[f,t]of[['app.js','VER='],['style.css','--rel:']])if(!(await(await c.match(f)).text()).includes(t+V.slice(10))){await caches.delete(V);throw Error('two releases')}
 // releases up to 43 cannot say 'go'. A phone or computer that was last opened before foresight-44 still needs this line. It may go in 2027
 if((await caches.keys()).some(k=>k.startsWith('foresight-')&&+k.slice(10)<44)){await new Promise(r=>setTimeout(r,5000));skipWaiting()}};
addEventListener('install',e=>e.waitUntil(all()));
addEventListener('message',e=>{if(e.data==='go')skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='puzzles-2').map(x=>caches.delete(x)))).then(()=>clients.claim())));
// The extra puzzle files (data/more) are kept by app.js in 'puzzles-2', so a new release doesn't download them again.
// Saved copy first, so the app opens at once with no signal or a weak one. The page looks for a new release when it opens, when you come back to it, and every half hour.
// 'no-cache' asks the server about every file but only downloads the ones that changed.
// 'no-store': the browser must not keep these in its own memory, or it could use an old one after a new release
const fresh=r=>{const h=new Headers(r.headers);h.set('Cache-Control','no-store');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})};
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/og\.png|\/_vercel\/|\/data\/more\/|\/sw\.js/.test(u.pathname))return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r?/\.(js|css)$|\/$/.test(u.pathname)?fresh(r):r:fetch(e.request)))});
