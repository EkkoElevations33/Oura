/**
 * EkkoElevations33 Service Worker
 * Provides offline functionality, caching, and performance optimization
 * Version: 1.0.0
 */

// Cache names with versioning for easy updates
const CACHE_NAMES = {
  static: 'static-cache-v1',
  images: 'images-cache-v1', 
  fonts: 'fonts-cache-v1',
  pages: 'pages-cache-v1',
  api: 'api-cache-v1'
};

// Assets to cache immediately during installation
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/offline.html', // Fallback page for when offline
  '/manifest.json',
  '/favicon.ico',
  '/assets/logo.svg'
];

// Cache expiration settings (in seconds)
const EXPIRATION_TIMES = {
  images: 7 * 24 * 60 * 60, // 7 days
  fonts: 30 * 24 * 60 * 60, // 30 days
  pages: 1 * 24 * 60 * 60,  // 1 day
  api: 5 * 60               // 5 minutes
};

// Install event - cache core assets
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing');
  
  event.waitUntil(
    caches.open(CACHE_NAMES.static)
      .then(cache => {
        console.log('[Service Worker] Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('[Service Worker] Installation complete');
        return self.skipWaiting();
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating');
  
  const currentCaches = Object.values(CACHE_NAMES);
  
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (!currentCaches.includes(cacheName)) {
              console.log('[Service Worker] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('[Service Worker] Activation complete');
        return self.clients.claim();
      })
  );
});

// Helper to determine which cache to use based on request URL
const getCacheNameForRequest = (request) => {
  const url = new URL(request.url);
  
  if (request.destination === 'image' || url.pathname.match(/\.(jpe?g|png|gif|svg|webp)$/i)) {
    return CACHE_NAMES.images;
  }
  
  if (request.destination === 'font' || url.pathname.match(/\.(woff2?|ttf|otf|eot)$/i)) {
    return CACHE_NAMES.fonts;
  }
  
  if (request.destination === 'document' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    return CACHE_NAMES.pages;
  }
  
  if (url.pathname.startsWith('/api/')) {
    return CACHE_NAMES.api;
  }
  
  return CACHE_NAMES.static;
};

// Helper to determine if a response is fresh enough to use
const isCacheFresh = (cachedResponse, cacheName) => {
  if (!cachedResponse) return false;
  
  // Get the timestamp from the cache response
  const dateHeader = cachedResponse.headers.get('date');
  if (!dateHeader) return true; // No date, assume it's fresh
  
  const cachedTime = new Date(dateHeader).getTime();
  const now = Date.now();
  const ageInSeconds = (now - cachedTime) / 1000;
  
  // Check against our expiration settings
  const expirationTime = EXPIRATION_TIMES[
    Object.keys(CACHE_NAMES).find(key => CACHE_NAMES[key] === cacheName)
  ] || 0;
  
  return ageInSeconds < expirationTime;
};

// Helper to handle fetch response
const handleFetchResponse = async (request, response, cacheName) => {
  // Clone the response to store in cache
  const responseToCache = response.clone();
  
  // Open the appropriate cache and store the new response
  const cache = await caches.open(cacheName);
  await cache.put(request, responseToCache);
  
  return response;
};

// Fetch event - intercept network requests
self.addEventListener('fetch', (event) => {
  const request = event.request;
  
  // Skip cross-origin requests
  if (!request.url.startsWith(self.location.origin)) {
    return;
  }
  
  // Skip analytics requests
  if (request.url.includes('/analytics') || request.url.includes('/collect')) {
    return;
  }
  
  // Choose the right cache
  const cacheName = getCacheNameForRequest(request);
  
  // Different strategies based on request type
  
  // For API requests: Network first with cache fallback
  if (request.url.includes('/api/')) {
    event.respondWith(
      fetch(request)
        .then(response => handleFetchResponse(request, response, cacheName))
        .catch(async () => {
          console.log('[Service Worker] Falling back to cache for API:', request.url);
          const cachedResponse = await caches.match(request);
          
          if (cachedResponse && isCacheFresh(cachedResponse, cacheName)) {
            return cachedResponse;
          }
          
          // If no cache or cache too old, return a generic error response
          return new Response(
            JSON.stringify({ error: 'Network error, please try again' }),
            { 
              status: 503,
              headers: { 'Content-Type': 'application/json' }
            }
          );
        })
    );
    return;
  }
  
  // For page navigations: Cache first with network fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match(request)
        .then(cachedResponse => {
          // Return cached response if fresh
          if (cachedResponse && isCacheFresh(cachedResponse, cacheName)) {
            return cachedResponse;
          }
          
          // Otherwise fetch from network
          return fetch(request)
            .then(response => handleFetchResponse(request, response, cacheName))
            .catch(() => {
              // If offline and no cache, serve the offline page
              return caches.match('/offline.html');
            });
        })
    );
    return;
  }
  
  // For static assets (images, fonts, etc): Cache first, network fallback
  event.respondWith(
    caches.match(request)
      .then(cachedResponse => {
        // Return cached response if available and fresh
        if (cachedResponse && isCacheFresh(cachedResponse, cacheName)) {
          return cachedResponse;
        }
        
        // Otherwise try to fetch from network
        return fetch(request)
          .then(response => handleFetchResponse(request, response, cacheName))
          .catch(() => {
            // If offline and can't fetch, return a placeholder for images
            if (request.destination === 'image') {
              return caches.match('/assets/image-placeholder.svg');
            }
            
            // For other assets, just fail
            return new Response('Resource not available offline', { 
              status: 503,
              headers: { 'Content-Type': 'text/plain' }
            });
          });
      })
  );
});

// Background sync for deferred operations (like form submissions)
self.addEventListener('sync', (event) => {
  if (event.tag === 'newsletter-signup') {
    event.waitUntil(processQueuedSignups());
  }
});

// Process queued newsletter signups when back online
const processQueuedSignups = async () => {
  try {
    const db = await openDatabase();
    const tx = db.transaction('outbox', 'readwrite');
    const store = tx.objectStore('outbox');
    
    // Get all stored submissions
    const signups = await store.getAll();
    
    // Process each signup
    for (const signup of signups) {
      try {
        const response = await fetch('/api/newsletter', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(signup.data)
        });
        
        if (response.ok) {
          // If successful, remove from outbox
          await store.delete(signup.id);
        }
      } catch (err) {
        console.error('Failed to process queued signup:', err);
      }
    }
  } catch (err) {
    console.error('Error processing background sync:', err);
  }
};

// Helper to open IndexedDB
const openDatabase = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('ekko-elevations-offline', 1);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('outbox')) {
        db.createObjectStore('outbox', { keyPath: 'id' });
      }
    };
    
    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });
};

// Push notification event handler
self.addEventListener('push', (event) => {
  if (!event.data) return;
  
  try {
    const data = event.data.json();
    
    const options = {
      body: data.message || 'New notification from EkkoElevations',
      icon: '/assets/notification-icon.png',
      badge: '/assets/notification-badge.png',
      data: {
        url: data.url || '/'
      }
    };
    
    event.waitUntil(
      self.registration.showNotification('EkkoElevations', options)
    );
  } catch (err) {
    console.error('Push notification error:', err);
  }
});

// Notification click event handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  // Try to open the URL from notification data
  if (event.notification.data && event.notification.data.url) {
    event.waitUntil(
      clients.openWindow(event.notification.data.url)
    );
  }
});