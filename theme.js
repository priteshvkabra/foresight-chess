// Light, dark or follow the system. Runs before first paint.
(()=>{const r=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)');let pick='system';
try{pick=JSON.parse(localStorage.getItem('kyun-v1')||'{}').set?.theme?.v||'system'}catch{}
const paint=()=>{const v=pick==='system'?(r.dataset.theme||(m.matches?'dark':'light')):pick;if(r.dataset.mode!==v)r.dataset.mode=v;document.querySelector('meta[name=theme-color]')?.setAttribute('content',v==='dark'?'#000000':'#ffffff')};
window.setTheme=v=>{pick=v||'system';paint()};m.addEventListener('change',paint);new MutationObserver(paint).observe(r,{attributes:true,attributeFilter:['data-theme']});paint()})();
