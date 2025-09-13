/* global workbox */
// Import Workbox from CDN
importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.5.4/workbox-sw.js')

// Force new SW to take control on SKIP_WAITING message
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting()
})

workbox.core.setCacheNameDetails({prefix: 'habit-tracker'})

workbox.precaching.precacheAndRoute([
  {url: '/', revision: null},
  {url: '/index.html', revision: null},
  {url: '/manifest.webmanifest', revision: null},
  {url: '/icons/icon-192.png', revision: null},
  {url: '/icons/icon-512.png', revision: null},
], {ignoreURLParametersMatching: [/./]})

// App shell routing for SPA
workbox.routing.registerNavigationRoute('/index.html')

// Cache static assets
workbox.routing.registerRoute(
  ({request}) => ['style','script','worker'].includes(request.destination),
  new workbox.strategies.StaleWhileRevalidate({
    cacheName: 'static-assets',
  })
)

// Images: CacheFirst with expiration
workbox.routing.registerRoute(
  ({request}) => request.destination === 'image',
  new workbox.strategies.CacheFirst({
    cacheName: 'images',
    plugins: [ new workbox.expiration.ExpirationPlugin({maxEntries: 60, maxAgeSeconds: 30*24*3600}) ]
  })
)

// Fallback offline page (index.html already handled)
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

// Notification click
self.addEventListener('notificationclick', function(event) {
  event.notification.close()
  event.waitUntil(clients.openWindow('/'))
})
