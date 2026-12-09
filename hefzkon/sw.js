/* سرویس‌ورکر باغ حفظ — کار آفلاین
   برای عوض‌کردن نسخهٔ برنامه، عدد VERSION را بالا ببرید. */
const VERSION = 'v37';
const SHELL = 'hifz-shell-' + VERSION;
const AUDIO = 'hifz-audio-v1';           // نام‌هایی که برنامه برای ذخیرهٔ صدا و تصویر آیه‌ها استفاده می‌کند
const IMG = 'hifz-img-v1';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'fonts/scheherazade-new-regular.woff2', 'audio/alef/again.mp3', 'audio/alef/alif-a.mp3', 'audio/alef/alif-aa.mp3', 'audio/alef/alif-an.mp3', 'audio/alef/alif-i.mp3', 'audio/alef/alif-ii.mp3', 'audio/alef/alif-in.mp3', 'audio/alef/alif-u.mp3', 'audio/alef/alif-un.mp3', 'audio/alef/alif-uu.mp3', 'audio/alef/alif.mp3', 'audio/alef/ayn-a.mp3', 'audio/alef/ayn-aa.mp3', 'audio/alef/ayn-an.mp3', 'audio/alef/ayn-i.mp3', 'audio/alef/ayn-ii.mp3', 'audio/alef/ayn-in.mp3', 'audio/alef/ayn-u.mp3', 'audio/alef/ayn-un.mp3', 'audio/alef/ayn-uu.mp3', 'audio/alef/ayn.mp3', 'audio/alef/ba-a.mp3', 'audio/alef/ba-aa.mp3', 'audio/alef/ba-an.mp3', 'audio/alef/ba-i.mp3', 'audio/alef/ba-ii.mp3', 'audio/alef/ba-in.mp3', 'audio/alef/ba-u.mp3', 'audio/alef/ba-un.mp3', 'audio/alef/ba-uu.mp3', 'audio/alef/ba.mp3', 'audio/alef/bell.mp3', 'audio/alef/dad-a.mp3', 'audio/alef/dad-aa.mp3', 'audio/alef/dad-an.mp3', 'audio/alef/dad-i.mp3', 'audio/alef/dad-ii.mp3', 'audio/alef/dad-in.mp3', 'audio/alef/dad-u.mp3', 'audio/alef/dad-un.mp3', 'audio/alef/dad-uu.mp3', 'audio/alef/dad.mp3', 'audio/alef/dal-a.mp3', 'audio/alef/dal-aa.mp3', 'audio/alef/dal-an.mp3', 'audio/alef/dal-i.mp3', 'audio/alef/dal-ii.mp3', 'audio/alef/dal-in.mp3', 'audio/alef/dal-u.mp3', 'audio/alef/dal-un.mp3', 'audio/alef/dal-uu.mp3', 'audio/alef/dal.mp3', 'audio/alef/dam.mp3', 'audio/alef/dhal-a.mp3', 'audio/alef/dhal-aa.mp3', 'audio/alef/dhal-an.mp3', 'audio/alef/dhal-i.mp3', 'audio/alef/dhal-ii.mp3', 'audio/alef/dhal-in.mp3', 'audio/alef/dhal-u.mp3', 'audio/alef/dhal-un.mp3', 'audio/alef/dhal-uu.mp3', 'audio/alef/dhal.mp3', 'audio/alef/fa-a.mp3', 'audio/alef/fa-aa.mp3', 'audio/alef/fa-an.mp3', 'audio/alef/fa-i.mp3', 'audio/alef/fa-ii.mp3', 'audio/alef/fa-in.mp3', 'audio/alef/fa-u.mp3', 'audio/alef/fa-un.mp3', 'audio/alef/fa-uu.mp3', 'audio/alef/fa.mp3', 'audio/alef/fat.mp3', 'audio/alef/ghayn-a.mp3', 'audio/alef/ghayn-aa.mp3', 'audio/alef/ghayn-an.mp3', 'audio/alef/ghayn-i.mp3', 'audio/alef/ghayn-ii.mp3', 'audio/alef/ghayn-in.mp3', 'audio/alef/ghayn-u.mp3', 'audio/alef/ghayn-un.mp3', 'audio/alef/ghayn-uu.mp3', 'audio/alef/ghayn.mp3', 'audio/alef/good.mp3', 'audio/alef/ha-a.mp3', 'audio/alef/ha-aa.mp3', 'audio/alef/ha-an.mp3', 'audio/alef/ha-i.mp3', 'audio/alef/ha-ii.mp3', 'audio/alef/ha-in.mp3', 'audio/alef/ha-u.mp3', 'audio/alef/ha-un.mp3', 'audio/alef/ha-uu.mp3', 'audio/alef/ha.mp3', 'audio/alef/ha_soft-a.mp3', 'audio/alef/ha_soft-aa.mp3', 'audio/alef/ha_soft-an.mp3', 'audio/alef/ha_soft-i.mp3', 'audio/alef/ha_soft-ii.mp3', 'audio/alef/ha_soft-in.mp3', 'audio/alef/ha_soft-u.mp3', 'audio/alef/ha_soft-un.mp3', 'audio/alef/ha_soft-uu.mp3', 'audio/alef/ha_soft.mp3', 'audio/alef/jim-a.mp3', 'audio/alef/jim-aa.mp3', 'audio/alef/jim-an.mp3', 'audio/alef/jim-i.mp3', 'audio/alef/jim-ii.mp3', 'audio/alef/jim-in.mp3', 'audio/alef/jim-u.mp3', 'audio/alef/jim-un.mp3', 'audio/alef/jim-uu.mp3', 'audio/alef/jim.mp3', 'audio/alef/kaf-a.mp3', 'audio/alef/kaf-aa.mp3', 'audio/alef/kaf-an.mp3', 'audio/alef/kaf-i.mp3', 'audio/alef/kaf-ii.mp3', 'audio/alef/kaf-in.mp3', 'audio/alef/kaf-u.mp3', 'audio/alef/kaf-un.mp3', 'audio/alef/kaf-uu.mp3', 'audio/alef/kaf.mp3', 'audio/alef/kas.mp3', 'audio/alef/kha-a.mp3', 'audio/alef/kha-aa.mp3', 'audio/alef/kha-an.mp3', 'audio/alef/kha-i.mp3', 'audio/alef/kha-ii.mp3', 'audio/alef/kha-in.mp3', 'audio/alef/kha-u.mp3', 'audio/alef/kha-un.mp3', 'audio/alef/kha-uu.mp3', 'audio/alef/kha.mp3', 'audio/alef/lam-a.mp3', 'audio/alef/lam-aa.mp3', 'audio/alef/lam-an.mp3', 'audio/alef/lam-i.mp3', 'audio/alef/lam-ii.mp3', 'audio/alef/lam-in.mp3', 'audio/alef/lam-u.mp3', 'audio/alef/lam-un.mp3', 'audio/alef/lam-uu.mp3', 'audio/alef/lam.mp3', 'audio/alef/mim-a.mp3', 'audio/alef/mim-aa.mp3', 'audio/alef/mim-an.mp3', 'audio/alef/mim-i.mp3', 'audio/alef/mim-ii.mp3', 'audio/alef/mim-in.mp3', 'audio/alef/mim-u.mp3', 'audio/alef/mim-un.mp3', 'audio/alef/mim-uu.mp3', 'audio/alef/mim.mp3', 'audio/alef/nun-a.mp3', 'audio/alef/nun-aa.mp3', 'audio/alef/nun-an.mp3', 'audio/alef/nun-i.mp3', 'audio/alef/nun-ii.mp3', 'audio/alef/nun-in.mp3', 'audio/alef/nun-u.mp3', 'audio/alef/nun-un.mp3', 'audio/alef/nun-uu.mp3', 'audio/alef/nun.mp3', 'audio/alef/q-above.mp3', 'audio/alef/q-below.mp3', 'audio/alef/q-dam.mp3', 'audio/alef/q-dot.mp3', 'audio/alef/q-dotdown.mp3', 'audio/alef/q-dotup.mp3', 'audio/alef/q-which.mp3', 'audio/alef/qaf-a.mp3', 'audio/alef/qaf-aa.mp3', 'audio/alef/qaf-an.mp3', 'audio/alef/qaf-i.mp3', 'audio/alef/qaf-ii.mp3', 'audio/alef/qaf-in.mp3', 'audio/alef/qaf-u.mp3', 'audio/alef/qaf-un.mp3', 'audio/alef/qaf-uu.mp3', 'audio/alef/qaf.mp3', 'audio/alef/ra-a.mp3', 'audio/alef/ra-aa.mp3', 'audio/alef/ra-an.mp3', 'audio/alef/ra-i.mp3', 'audio/alef/ra-ii.mp3', 'audio/alef/ra-in.mp3', 'audio/alef/ra-u.mp3', 'audio/alef/ra-un.mp3', 'audio/alef/ra-uu.mp3', 'audio/alef/ra.mp3', 'audio/alef/sad-a.mp3', 'audio/alef/sad-aa.mp3', 'audio/alef/sad-an.mp3', 'audio/alef/sad-i.mp3', 'audio/alef/sad-ii.mp3', 'audio/alef/sad-in.mp3', 'audio/alef/sad-u.mp3', 'audio/alef/sad-un.mp3', 'audio/alef/sad-uu.mp3', 'audio/alef/sad.mp3', 'audio/alef/shin-a.mp3', 'audio/alef/shin-aa.mp3', 'audio/alef/shin-an.mp3', 'audio/alef/shin-i.mp3', 'audio/alef/shin-ii.mp3', 'audio/alef/shin-in.mp3', 'audio/alef/shin-u.mp3', 'audio/alef/shin-un.mp3', 'audio/alef/shin-uu.mp3', 'audio/alef/shin.mp3', 'audio/alef/sin-a.mp3', 'audio/alef/sin-aa.mp3', 'audio/alef/sin-an.mp3', 'audio/alef/sin-i.mp3', 'audio/alef/sin-ii.mp3', 'audio/alef/sin-in.mp3', 'audio/alef/sin-u.mp3', 'audio/alef/sin-un.mp3', 'audio/alef/sin-uu.mp3', 'audio/alef/sin.mp3', 'audio/alef/ta-a.mp3', 'audio/alef/ta-aa.mp3', 'audio/alef/ta-an.mp3', 'audio/alef/ta-i.mp3', 'audio/alef/ta-ii.mp3', 'audio/alef/ta-in.mp3', 'audio/alef/ta-u.mp3', 'audio/alef/ta-un.mp3', 'audio/alef/ta-uu.mp3', 'audio/alef/ta.mp3', 'audio/alef/ta_heavy-a.mp3', 'audio/alef/ta_heavy-aa.mp3', 'audio/alef/ta_heavy-an.mp3', 'audio/alef/ta_heavy-i.mp3', 'audio/alef/ta_heavy-ii.mp3', 'audio/alef/ta_heavy-in.mp3', 'audio/alef/ta_heavy-u.mp3', 'audio/alef/ta_heavy-un.mp3', 'audio/alef/ta_heavy-uu.mp3', 'audio/alef/ta_heavy.mp3', 'audio/alef/tha-a.mp3', 'audio/alef/tha-aa.mp3', 'audio/alef/tha-an.mp3', 'audio/alef/tha-i.mp3', 'audio/alef/tha-ii.mp3', 'audio/alef/tha-in.mp3', 'audio/alef/tha-u.mp3', 'audio/alef/tha-un.mp3', 'audio/alef/tha-uu.mp3', 'audio/alef/tha.mp3', 'audio/alef/waw-a.mp3', 'audio/alef/waw-aa.mp3', 'audio/alef/waw-an.mp3', 'audio/alef/waw-i.mp3', 'audio/alef/waw-ii.mp3', 'audio/alef/waw-in.mp3', 'audio/alef/waw-u.mp3', 'audio/alef/waw-un.mp3', 'audio/alef/waw-uu.mp3', 'audio/alef/waw.mp3', 'audio/alef/welcome.mp3', 'audio/alef/ya-a.mp3', 'audio/alef/ya-aa.mp3', 'audio/alef/ya-an.mp3', 'audio/alef/ya-i.mp3', 'audio/alef/ya-ii.mp3', 'audio/alef/ya-in.mp3', 'audio/alef/ya-u.mp3', 'audio/alef/ya-un.mp3', 'audio/alef/ya-uu.mp3', 'audio/alef/ya.mp3', 'audio/alef/za-a.mp3', 'audio/alef/za-aa.mp3', 'audio/alef/za-an.mp3', 'audio/alef/za-i.mp3', 'audio/alef/za-ii.mp3', 'audio/alef/za-in.mp3', 'audio/alef/za-u.mp3', 'audio/alef/za-un.mp3', 'audio/alef/za-uu.mp3', 'audio/alef/za.mp3', 'audio/alef/zay-a.mp3', 'audio/alef/zay-aa.mp3', 'audio/alef/zay-an.mp3', 'audio/alef/zay-i.mp3', 'audio/alef/zay-ii.mp3', 'audio/alef/zay-in.mp3', 'audio/alef/zay-u.mp3', 'audio/alef/zay-un.mp3', 'audio/alef/zay-uu.mp3', 'audio/alef/zay.mp3'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hifz-shell-') && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

/* مرورگرها (به‌ویژه Safari) برای فایل صوتی درخواست Range می‌فرستند؛ از روی نسخهٔ ذخیره‌شده پاسخ می‌دهیم */
async function rangeFrom(req, res) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m || !res || res.status !== 200) return res;
  const buf = await res.arrayBuffer(), size = buf.byteLength;
  let start = m[1] ? +m[1] : 0, end = m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (!m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; }
  if (start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: { 'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(end - start + 1), 'Content-Range': `bytes ${start}-${end}/${size}`, 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;

  /* تصویر آیهٔ EveryAyah: اگر ذخیره شده بود از حافظه، وگرنه از اینترنت */
  if (url.hostname === 'everyayah.com' && /\/images_png\//.test(url.pathname)) {
    e.respondWith(caches.match(req.url).then(r => r || fetch(req)));
    return;
  }
  if (url.origin !== location.origin) return;

  if (/\/(audio|images)\//.test(url.pathname)) {
    e.respondWith((async () => {
      const hit = await caches.match(url.pathname.endsWith('.json') ? req : new Request(req.url), { ignoreSearch: true });
      if (hit) return req.headers.has('range') ? rangeFrom(req, hit) : hit;
      return fetch(req);
    })());
    return;
  }

  if (req.mode === 'navigate') {            // نسخهٔ ذخیره‌شده را فوری می‌دهد و در پس‌زمینه تازه می‌کند (دفعهٔ بعد نسخهٔ نو می‌آید)
    e.respondWith(caches.match('index.html').then(r => {
      const net = fetch(req).then(res => { if (res.ok) caches.open(SHELL).then(c => c.put('index.html', res.clone())); return res; }).catch(() => null);
      if (r) { e.waitUntil(net); return r; }
      return net.then(res => res || Response.error());
    }));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req, copy)); }
    return res;
  })));
});
