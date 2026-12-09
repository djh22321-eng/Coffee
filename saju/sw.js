/* =========================================================
   명운사주 PWA — 최소 서비스 워커
   · 설치(홈 화면 추가) 조건 충족용. 캐시를 쌓지 않고
     항상 네트워크의 최신 화면을 그대로 불러옵니다(POST·외부 요청 통과).
   ========================================================= */
self.addEventListener('install', () => {
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(fetch(req).catch(() => caches.match(req)));
});
