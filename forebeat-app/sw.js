const C='forebeat-pwa-v4',O='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.19.2/dist/';
const FILES=['./','./index.html','./manifest.json','./models/forebeat_cnn.onnx','./models/forebeat_bilstm.onnx','./models/forebeat_xgb.onnx',O+'ort.wasm.min.js',O+'ort-wasm-simd-threaded.mjs',O+'ort-wasm-simd-threaded.wasm'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r)))});
