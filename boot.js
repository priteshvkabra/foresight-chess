// Runs before the app. It is a file of its own so that the page needs no script written inside it, and the browser can refuse any (vercel.json).
window.LIVE=true; // the public site, not the copy inside Claude
if(location.search==='?keep'){
 // On the page an iPhone adds to the Home Screen, the address carries the progress, so the manifest must not replace it
 document.querySelector('link[rel=manifest]').remove();
 try{if(navigator.standalone&&(JSON.parse(localStorage.getItem('kyun-v1')||'{}').set||{}).level)history.replaceState(null,'','/')}catch(e){}
}
// If the app itself does not arrive, say so. An empty page tells nobody anything
(function(){
 var OLD=!(window.CSS&&CSS.supports&&CSS.supports('height','1cqh')),shown=false;
 function say(){
  var a=document.getElementById('app'),s=document.getElementById('set');if(shown||!a||a.firstElementChild||s&&!s.hidden)return;shown=true; // Settings has a layer of its own
  a.innerHTML='<section class="home deep"><div class="stack tight"><h1>'+(OLD?'This browser is too old':'Foresight Chess did not load')+'</h1><p class="soft">'+(OLD?'Update your phone or your browser, then open Foresight Chess again.':'Check your connection, then try again.')+'</p></div><button class="cta" id="again">Try again</button></section>';
  document.getElementById('again').onclick=function(){location.reload()};
 }
 addEventListener('error',function(e){var t=e.target;if(t&&/_vercel/.test(t.src))return; // an ad blocker may stop the visitor count, the app is fine
  if(t&&t.tagName==='SCRIPT'||!t||t===window)setTimeout(say,0)},true);
 addEventListener('load',function(){setTimeout(say,15000)});
})();
// The saved copy for offline, and new versions
if('serviceWorker' in navigator){const w=navigator.serviceWorker;let had=w.controller;let used=0;addEventListener('pointerdown',()=>used=1,{once:true});w.register('sw.js').then(r=>{const look=()=>{if(!document.hidden)r.update().catch(()=>{})};document.addEventListener('visibilitychange',look);setInterval(look,18e5)}).catch(()=>{});w.addEventListener('controllerchange',()=>{if(!had){had=1;return}window.NEWER=1;if(!used)location.reload()})}
// Visitor count (Vercel Web Analytics, free plan). Only on the public address, and only the names below, each once per visit.
// Never the real address: after the # a private link holds someone's progress. 'beforeSend' cuts it off, whatever the script does
if(location.hostname==='foresight-chess.vercel.app')addEventListener('load',function(){
 var N={try:'first-puzzle',puzzles:'puzzles',lessons:'learn',games:'games',progress:'progress',stockfish:'play-stockfish',pick:'fix-a-game',paste:'fix-a-game',matches:'championship-matches',deep:'openings',warm:'warm-up',mistakes:'your-mistakes'},seen={};
 window.va=function(){(window.vaq=window.vaq||[]).push(arguments)};
 va('beforeSend',function(e){var u=new URL(e.url);e.url=u.origin+u.pathname;return e});
 function count(p){if(!seen[p]){seen[p]=1;va('pageview',{path:'/'+p})}}
 function look(){var h=location.hash.slice(1);if(Object.prototype.hasOwnProperty.call(N,h))count(N[h])}
 count('');look();addEventListener('hashchange',look);
 var s=document.createElement('script');s.src='/_vercel/insights/script.js';s.defer=true;s.dataset.disableAutoTrack='1';document.head.appendChild(s);
});
