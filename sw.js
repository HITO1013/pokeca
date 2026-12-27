// 電波があれば最新、なければ前回の画面を出す
const C='pokeca-yomi-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // 文字を読む道具（大きいファイル）は一度取ったら手元のものを使う
  if(new URL(e.request.url).pathname.includes('/ocr/')){e.respondWith(caches.open('pokeca-ocr-1').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(f=>{if(f.ok)c.put(e.request,f.clone());return f}))));return}
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request)).then(r=>r||Response.error())));
});
