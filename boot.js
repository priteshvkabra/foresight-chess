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
 addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='SCRIPT'||!t||t===window)setTimeout(say,0)},true);
 addEventListener('load',function(){setTimeout(say,15000)});
})();
// The saved copy for offline, and new versions
if('serviceWorker' in navigator){const w=navigator.serviceWorker;let had=w.controller;let used=0;addEventListener('pointerdown',()=>used=1,{once:true});w.register('sw.js').then(r=>{const look=()=>{if(!document.hidden)r.update().catch(()=>{})};document.addEventListener('visibilitychange',look);setInterval(look,18e5)}).catch(()=>{});w.addEventListener('controllerchange',()=>{if(!had){had=1;return}window.NEWER=1;if(!used)location.reload()})}
