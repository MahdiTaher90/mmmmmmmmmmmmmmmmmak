self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('Service Worker activating.');
});

self.addEventListener('fetch', (event) => {
  // برای حالا فقط از cache استفاده نمی‌کنیم
  event.respondWith(fetch(event.request));
});
