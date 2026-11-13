const C = "marvel-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.hostname.includes("googleapis.com") && !u.hostname.startsWith("fonts")) return; // Firebase traffic
  const net = fetch(r).then((res) => {
    if (res.ok && (u.origin === location.origin || u.hostname.includes("tmdb") || u.hostname.startsWith("fonts"))) {
      const copy = res.clone(); caches.open(C).then((c) => c.put(r, copy));
    }
    return res;
  });
  // Pages: network first; everything else: cache first.
  if (r.mode === "navigate") e.respondWith(net.catch(() => caches.match(r).then((m) => m || caches.match("/"))));
  else e.respondWith(caches.match(r).then((m) => m || net));
});
