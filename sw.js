/* My Training — safe service worker
   No precache/fetch interception: let Safari load the app and assets normally. */
const CACHE='my-training-v71-safe-no-intercept';

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});
