const CACHE_NAME = "olio-v1";

const STATIC_ASSETS = [
"/diary-app/",
"/diary-app/index.html",
"/diary-app/manifest.json",
"/diary-app/icon-192.png",
"/diary-app/icon-512.png"
];

self.addEventListener("install", event => {
self.skipWaiting();
event.waitUntil(
caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
);
});

self.addEventListener("activate", event => {
event.waitUntil(
caches.keys().then(keys =>
Promise.all(
keys.filter(key => key !== CACHE_NAME)
.map(key => caches.delete(key))
)
)
);
self.clients.claim();
});

self.addEventListener("fetch", event => {
if (event.request.method !== "GET") return;

event.respondWith(
caches.match(event.request).then(res => res || fetch(event.request))
);
});