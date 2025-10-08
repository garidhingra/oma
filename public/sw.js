// Install event: cache important files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("oma-cache-v1").then((cache) => {
      return cache.addAll(["/", "/manifest.json"]);
    })
  );
});

// Fetch event: try cache first, then network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
