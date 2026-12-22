const V='foresight-2',F=["./", "index.html", "style.css", "theme.js", "app.js", "board.js", "engine.js", "content.js", "sample.js", "pieces.js", "chess.js", "manifest.webmanifest", "icon-192.png", "icon-180.png", "data/puzzles.json", "data/moments.json", "data/champs.json", "engine/stockfish-19-lite-single.js", "engine/stockfish-19-lite-single.wasm"];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Network first, so a new version shows at once; cache when offline.
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
