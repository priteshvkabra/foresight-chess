// Sets the number of the next release everywhere: node tests/release.mjs 45
// Every page asks for its files under the number of its release (app.js?v=45). Safari keeps code files in memory by name, also after a reload.
// On 25 December 2026 that gave an iPhone the new style.css with the old app.js. A new name is the only thing that rules it out
import {readFileSync as rd,writeFileSync as wr,readdirSync} from 'node:fs';
const R=new URL('..',import.meta.url),n=+process.argv[2],at=f=>new URL(f,R);if(!(n>43))throw Error('Which release? For example: node tests/release.mjs 45');
const set=(f,...l)=>{let s=rd(at(f),'utf8');for(const[a,b]of l)s=s.replace(a,b);wr(at(f),s)};
for(const f of readdirSync(R).filter(f=>f.endsWith('.js')&&f!=='sw.js'))set(f,[/(from\s*'\.\/[\w-]+\.js)(\?v=\d+)?'/g,`$1?v=${n}'`]);
set('app.js',[/const VER=\d+/,`const VER=${n}`]);set('style.css',[/--rel:\d+/,`--rel:${n}`]);set('sw.js',[/const V='foresight-\d+'/,`const V='foresight-${n}'`]);
set('index.html',[/((?:src|href)="[\w-]+\.(?:js|css))(\?v=\d+)?"/g,`$1?v=${n}"`]);
console.log('Release',n);
