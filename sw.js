/* Service Worker ساده برای MehdiNeox
   وقتی فایل‌های سایت رو عوض کردی، عدد نسخه رو بالا ببر (v1 -> v2) */
const CACHE = "mehdineox-v3";
const CORE = [
  "./",
  "index.html",
  "style.css",
  "script.js",
  "manifest.webmanifest",
  "fonts/font-rooyin.woff",
  "images/avatar.webp",
  "images/background.webp",
  "images/background-light.webp",
  "images/favicon.png",
  "images/logo-wide.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.allSettled(CORE.map((url) => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  // صفحه‌ی اصلی: اول شبکه (همیشه آخرین نسخه)، اگه نبود کش
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
    );
    return;
  }

  // بقیه‌ی فایل‌ها: از کش بده و پشت‌صحنه تازه‌ش کن
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
