/* Lưu app để mở nhanh; truyện đã xem (ảnh + giọng) nghe lại được khi mất mạng.
   Sửa file → tăng ?v= trong index.html và đổi BAN dưới đây. */
const BAN = 'truyen-dem-khuya-v17';
const CORE = ['./', 'index.html', 'style.css?v=17', 'app.js?v=17', 'du-lieu.js?v=17', 'manifest.webmanifest', 'anh/logo.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(BAN).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('truyen-dem-khuya-') && k !== BAN).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const url = new URL(r.url);
  const same = url.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !font) return;
  const range = r.headers.get('range');
  if (range) { e.respondWith(khucTieng(r, url, range)); return; }
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(BAN).then(c => c.put('./', cp)); return res; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok && res.status === 200 || res.type === 'opaque') { const cp = res.clone(); caches.open(BAN).then(c => c.put(r, cp)); }
    return res;
  })));
});
/* Tiếng: iPhone xin từng khúc (Range) → giữ bản đầy đủ trong máy rồi cắt ra trả 206. */
async function khucTieng(r, url, range) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!m || !m[1] || url.origin !== location.origin) return fetch(r);
  const kho = await caches.open(BAN);
  let res = await kho.match(url.href);
  if (!res) {
    res = await fetch(url.href);
    if (res.status !== 200) return res;
    kho.put(url.href, res.clone()).catch(() => {});
  }
  const buf = await res.arrayBuffer(), n = buf.byteLength, a = +m[1], b = m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${n}` } });
  return new Response(buf.slice(a, b + 1), { status: 206, headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${b}/${n}`, 'Content-Length': String(b - a + 1) } });
}
