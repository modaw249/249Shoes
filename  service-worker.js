// 249Shoes: this worker removes itself and clears every old cache.
// The store needs no service worker, so it always loads fresh from the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) { try { await c.navigate(c.url); } catch (_) {} }
  })());
});
