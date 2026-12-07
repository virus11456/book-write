'use strict';
// Each release installs a complete matching set of pages, templates and attribution before activation.
const prefix = 'xuanmo-static-';
const release = prefix + '8fe2780e6794';
const files = [
  "app.js",
  "assets/cloud.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon-maskable.png",
  "assets/paper.jpg",
  "assets/seal.svg",
  "assets/touch-180.png",
  "assets/water.png",
  "assets/wing.png",
  "brush.js",
  "collection.js",
  "index.html",
  "manifest.webmanifest",
  "pwa.js",
  "references/bird-more/tiansheng-seal.jpg",
  "references/bird-more/wangzi-wu-rubbing.jpg",
  "references/bird-more/zhezhiyushi.svg",
  "references/biwen-trace.png",
  "references/biywen-1810.jpg",
  "references/chiling-trace.png",
  "references/dao/center.svg",
  "references/dao/east.svg",
  "references/dao/north.svg",
  "references/dao/south.svg",
  "references/dao/sq-12-page.jpg",
  "references/dao/sq-12.png",
  "references/dao/sq-16-page.jpg",
  "references/dao/sq-16.png",
  "references/dao/sq-21-page.jpg",
  "references/dao/sq-21.png",
  "references/dao/sq-7-page.jpg",
  "references/dao/sq-7.png",
  "references/dao/west.svg",
  "references/dao/zy-12-page.jpg",
  "references/dao/zy-12.png",
  "references/dao/zy-24-left.png",
  "references/dao/zy-24-page.jpg",
  "references/dao/zy-24-right.png",
  "references/dao/zy-7-page.jpg",
  "references/dao/zy-7.png",
  "references/dao/zy-9-page.jpg",
  "references/dao/zy-9.png",
  "references/goujian.svg",
  "references/guihe-rubbing.png",
  "references/red-symbol-1810.jpg",
  "sources.html",
  "style.css"
];
const base = self.registration.scope;
const paths = new Set(files.map(path => new URL(path,base).pathname));
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(release);
    await cache.addAll(files.map(path => new Request(new URL(path,base),{cache:'reload'})));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key!==release) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const path = url.pathname === new URL(base).pathname ? new URL('index.html',base).pathname : url.pathname;
  if (!paths.has(path) || url.search) return;
  event.respondWith((async () => {
    const cache = await caches.open(release);
    return await cache.match(new URL(path,base)) || fetch(event.request);
  })());
});
