// 249Shoes: cleanup worker. It keeps no cache and never intercepts requests,
// so the store always loads fresh from the network (and the old cached copy is deleted).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.clients.claim();
    for (const c of await self.clients.matchAll({ type: 'window' })) { try { await c.navigate(c.url); } catch (_) {} }
  })());
});
