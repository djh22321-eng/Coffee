/* ══════════════════════════════════════════════════════════════
   라노마켓(llanomarket.com) 서비스워커 · 2026-12-14
   · 홈 화면에 '라노마켓' 단독 아이콘(크롬 표시 없는 앱)으로 깔리기 위한 최소 껍데기.
   · 상품·주문·결제(API) 응답은 절대 캐시하지 않습니다.
   ══════════════════════════════════════════════════════════════ */
const VERSION = 'llano-market-v1';
const CORE = [
  '/',
  '/index.html',
  '/manifest.webmanifest?v=1',
  '/icon-192.png?v=1',
  '/icon-512.png?v=1'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(VERSION).then((c) =>
      Promise.all(CORE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => null)))
    )
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;         /* llano-api 등 바깥은 그대로 */
  if (/^\/(shop|api)\b/.test(url.pathname)) return;         /* 주문·상품 API 는 캐시 금지 */

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const c = await caches.open(VERSION);
        if (url.pathname === '/' || url.pathname === '/index.html') c.put('/index.html', fresh.clone()).catch(() => {});
        return fresh;
      } catch (err) {
        const c = await caches.open(VERSION);
        return (await c.match('/index.html')) || (await c.match('/')) || Response.error();
      }
    })());
    return;
  }

  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(req);
    if (hit) {
      fetch(req).then((r) => { if (r && r.ok) c.put(req, r.clone()).catch(() => {}); }).catch(() => {});
      return hit;
    }
    try {
      const r = await fetch(req);
      if (r && r.ok) c.put(req, r.clone()).catch(() => {});
      return r;
    } catch (err) {
      return Response.error();
    }
  })());
});
