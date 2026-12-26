/* The app has moved: remove the old saved copy, always use the network */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ipair-app-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
