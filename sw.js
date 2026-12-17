/* Service worker: lưu sẵn toàn bộ app để chạy offline khi đã cài lên điện thoại.
   Khi sửa nội dung app: nên tăng số phiên bản ở VERSION và ?v= trong index.html (cả danh sách FILES bên dưới). */
const VERSION = 'englishkids-2.3';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './css/style.css?v=2.3', './js/data.js?v=2.3', './js/stories.js?v=2.3', './js/speech.js?v=2.3', './js/rewards.js?v=2.3', './js/tabs.js?v=2.3', './js/body.js?v=2.3', './js/app.js?v=2.3', './js/songs.js?v=2.3', './js/native.js?v=2.3',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-512-maskable.png', './icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Ưu tiên mạng (luôn lấy bản mới nhất khi có internet), mất mạng thì dùng bản đã lưu */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html')))
  );
});
