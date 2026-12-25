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
// A new release waits until this page has loaded (sw.js). If nobody has touched the page it starts again at once, otherwise between two positions (freshen in app.js)
if('serviceWorker' in navigator){(function(){
 var w=navigator.serviceWorker,had=!!w.controller,used=false,asked=false,reg,done=false;addEventListener('pointerdown',function(){used=true},{once:true});
 function again(){if(!done){done=true;location.reload()}}
 // asked: the app says this is a good moment. Otherwise only while nobody has touched the page
 function change(){if(asked||!used)again();else window.NEWER=1}
 function turn(){if(reg&&reg.waiting){reg.waiting.postMessage('go');setTimeout(change,4000)}else change()}
 window.SWITCH=function(){asked=true;turn()};
 // only a release that waits beside the one in use is new. On a first visit Safari reports its own first install here too, and the page must not start again for that
 function fresh(){if(!(reg.waiting&&reg.active))return;window.NEWER=1;if(document.readyState==='complete'){if(!used)turn()}else addEventListener('load',function(){if(!used)turn()})}
 w.addEventListener('controllerchange',function(){if(had)change();had=true});
 w.register('sw.js').then(function(r){reg=r;
  function look(){if(!document.hidden)r.update().catch(function(){})}
  function wait(n){if(n)n.addEventListener('statechange',function(){if(n.state==='installed')fresh()})}
  fresh();wait(r.installing);r.addEventListener('updatefound',function(){wait(r.installing)});
  document.addEventListener('visibilitychange',look);setInterval(look,18e5)}).catch(function(){});
})()}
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
