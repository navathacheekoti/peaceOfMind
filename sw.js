// sw.js
const CACHE_NAME = 'peace-of-mind-v1';
const PRECACHE_RESOURCES = [
  '/', // This caches your index.html
  '/v8.html', // Explicitly cache the main page
  // Add any other local assets you may use (CSS files, images, etc.)
  // '/styles.css',
  // '/icon-192.png',
];

// 1. Install event: Cache the necessary files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Caching files for offline use');
      return cache.addAll(PRECACHE_RESOURCES);
    })
  );
});

// 2. Activate event: Clean up old caches if you update the cache name
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
});

// 3. Fetch event: Serve cached files, fallback to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Return the cached version if it exists
      if (cachedResponse) {
        return cachedResponse;
      }
      // If not in cache, fetch from the network
      return fetch(event.request);
    })
  );
});