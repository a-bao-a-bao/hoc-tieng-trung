const V='2026.12.25-24',SHELL='hsk3-shell-'+V,CDN='hsk3-cdn',PIC='hsk3-pic';
const FILES=['./','./index.html','./lib/pdf.min.js','./lib/pdf.worker.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./font/XRXV3I6Li01BKofINeaB.woff2','./font/XRXV3I6Li01BKofIO-aBXso.woff2','./font/XRXV3I6Li01BKofIOuaBXso.woff2','./font/wXKrE3kTposypRyd51bcANwr.woff2','./font/wXKrE3kTposypRyd51fcANwr.woff2','./font/wXKrE3kTposypRyd51jcAA.woff2'];
const PICS=Array.from({length:163},(_,i)=>'./pic/p'+String(i).padStart(3,'0')+'.jpg');
PICS.push('./pic/fe96.webp','./pic/corgi.png','./pic/corgi-dau.png',...[1,2,3,'3b',4,5,6,7].map(i=>'./pic/doc-'+i+'.webp'),...[1,2,3,4].flatMap(i=>['./pic/kai-'+i+'.woff2','./pic/kbk-'+i+'.woff2']),...['011','073','076','080','083','091','116','135','138','143','150'].map(i=>'./pic/b'+i+'.jpg'));
const LIBS=['https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(SHELL);await c.addAll(FILES);const d=await caches.open(CDN);await Promise.all(LIBS.map(u=>fetch(u).then(r=>r.ok&&d.put(u,r)).catch(()=>{})));self.skipWaiting();caches.open(PIC).then(p=>Promise.all(PICS.map(u=>p.match(u).then(m=>m||fetch(u).then(r=>r.ok&&p.put(u,r)).catch(()=>{}))))).catch(()=>{})})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==SHELL&&k!==CDN&&k!==PIC)await caches.delete(k);await self.clients.claim()})())});
const ok=r=>r&&(r.ok||r.type==='opaque');
const netFirst=async r=>{const c=await caches.open(SHELL);try{const res=await Promise.race([fetch(r),new Promise((_,j)=>setTimeout(j,3500))]);if(res&&res.ok)c.put('./index.html',res.clone());return res}catch(e){return(await c.match('./index.html'))||(await c.match('./'))||Response.error()}};
const swr=async(r,name)=>{const c=await caches.open(name),m=await c.match(r);const f=fetch(r).then(res=>{if(ok(res))c.put(r,res.clone());return res}).catch(()=>null);return m||(await f)||Response.error()};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){const p=u.pathname;if(r.mode==='navigate'||p.endsWith('/')||p.endsWith('/index.html')){e.respondWith(netFirst(r));return}e.respondWith(swr(r,p.includes('/pic/')?PIC:SHELL));return}
 if(/(^|\.)(jsdelivr\.net|unpkg\.com|gstatic\.com|googleapis\.com)$/.test(u.hostname))e.respondWith(swr(r,CDN))});
