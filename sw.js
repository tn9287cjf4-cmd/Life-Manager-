/* ==========================================================================
   LIFE MANAGER — Service Worker
   Strategy: Cache-First avec fallback réseau et offline page
   ========================================================================== */

const CACHE_VERSION = 'v9.1.0';
const CACHE_NAME = `life-manager-${CACHE_VERSION}`;

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './recipes.js',
  './manifest.webmanifest',
  './icon.svg',
];

// Installation : pré-cacher les assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Activation : nettoyer les anciens caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Stratégie de fetch : Cache-First, fallback réseau, fallback offline
self.addEventListener('fetch', (event) => {
  // Ignorer les requêtes non-GET
  if (event.request.method !== 'GET') return;
  
  // Ignorer les requêtes vers des domaines externes (fonts, etc.)
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) {
    // Pour les resources externes (Google Fonts), network-first avec cache
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }
  
  // Pour les assets locaux : Cache-First
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          // Mettre à jour en arrière-plan
          fetch(event.request).then((response) => {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, response));
          }).catch(() => {});
          return cachedResponse;
        }
        
        return fetch(event.request)
          .then((response) => {
            // Ne pas cacher les réponses non-valides
            if (!response || response.status !== 200 || response.type === 'error') {
              return response;
            }
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            return response;
          })
          .catch(() => {
            // Fallback offline : servir index.html pour la navigation
            if (event.request.mode === 'navigate') {
              return caches.match('./index.html');
            }
          });
      })
  );
});

// Message du client pour skip waiting
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
