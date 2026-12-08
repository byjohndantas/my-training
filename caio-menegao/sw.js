/* My Training — Caio Menegão: service worker que deixa o app funcionar sem internet.
   • app (página, código, estilos): busca a versão nova na internet; se demorar mais de 3 s
     ou não houver conexão, abre a última versão guardada.
   • imagens e bibliotecas fixas: usa a cópia guardada e só baixa o que ainda não tem.
   • backup na nuvem, rádio e GitHub passam direto (o backup é reenviado quando a internet volta). */
const CACHE = 'my-training-offline-v1';
const SHELL = ['./', './index.html', './app.js', './app.css', './config.js', './manifest.webmanifest'];
const STATIC_HOSTS = ['www.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function networkFirst(req){
  return caches.open(CACHE).then(cache => new Promise(resolve => {
    let done = false;
    const fallback = () => cache.match(req, {ignoreSearch: true}).then(r => r || (req.mode === 'navigate' ? cache.match('./index.html', {ignoreSearch: true}) : null));
    const timer = setTimeout(() => fallback().then(r => { if (r && !done){ done = true; resolve(r); } }), 3000);
    fetch(req).then(res => {
      if (res && res.ok) cache.put(req, res.clone());
      clearTimeout(timer);
      if (!done){ done = true; resolve(res); }
    }).catch(() => {
      clearTimeout(timer);
      fallback().then(r => { if (!done){ done = true; resolve(r || Response.error()); } });
    });
  }));
}
function cacheFirst(req){
  return caches.open(CACHE).then(cache => cache.match(req).then(hit => hit || fetch(req).then(res => {
    if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
    return res;
  })));
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin){
    if (req.mode === 'navigate' || /\.(js|css|json|webmanifest|html)$/.test(url.pathname) || url.pathname.endsWith('/')) event.respondWith(networkFirst(req));
    else if (/\.(webp|png|jpe?g|gif|svg|mp3|m4a|wav)$/i.test(url.pathname)) event.respondWith(cacheFirst(req));
    return;
  }
  if (STATIC_HOSTS.includes(url.hostname)) event.respondWith(cacheFirst(req));
});

/* o app pede para guardar as fotos do plano de treino, para elas aparecerem offline */
self.addEventListener('message', event => {
  const d = event.data || {};
  if (d.type === 'warm' && Array.isArray(d.urls)){
    event.waitUntil(caches.open(CACHE).then(c => Promise.all(d.urls.map(u => c.match(u).then(h => h || c.add(u).catch(() => {}))))));
  }
});
