const C = "marvel-v2";
self.addEventListener("install", (e) => e.waitUntil(caches.open(C).then((cache) => cache.addAll(["/", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png"])).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("marvel-") && key !== C).map((key) => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const sameOrigin = u.origin === self.location.origin;
  const media = u.hostname === "image.tmdb.org" || u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com";
  if (!sameOrigin && !media) return; // Never cache Firebase/account traffic.
  if (sameOrigin && (u.pathname.startsWith("/api/") || u.pathname.startsWith("/_server"))) return;
  const net = async () => {
    const res = await fetch(r);
    if (res.ok || (media && res.type === "opaque")) {
      const copy = res.clone();
      e.waitUntil(caches.open(C).then((cache) => cache.put(r, copy)));
    }
    return res;
  };
  if (r.mode === "navigate") e.respondWith(net().catch(async () => (await caches.match(r)) || (await caches.match("/")) || new Response("Offline", { status: 503 })));
  else e.respondWith(caches.match(r).then((cached) => cached || net()));
});
