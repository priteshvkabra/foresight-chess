const V='foresight-41',F=["./", "index.html", "style.css", "theme.js", "boot.js", "app.js", "board.js", "engine.js", "content.js", "voice.js", "openings.js", "daily.js", "path.js", "keep.js", "why.js", "moves.mp3","wood.wav", "pieces.js", "chess.js", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png", "data/deep.json", "data/matches.json", "data/lessons.json", "data/puzzles.json", "data/moments.json", "data/champs.json", "data/only.json", "engine/stockfish-19-lite-single.js", "engine/stockfish-19-lite-single.wasm"];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='puzzles-1').map(x=>caches.delete(x)))).then(()=>clients.claim())));
// The extra puzzle files (data/more) are kept by app.js in 'puzzles-1', so a new release doesn't download them again.
// Saved copy first, so the app opens at once with no signal or a weak one, and all files are always from the same release.
// A new release is stored in the background. The page looks for one when it opens, when you come back to it, and every half hour (index.html).
// It switches at once if nobody has touched the page, otherwise between two positions or on the way to another screen (freshen in app.js).
// 'no-cache' asks the server about every file but only downloads the ones that changed.
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/og\.png|\/_vercel\/|\/data\/more\/|\/sw\.js/.test(u.pathname))return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
