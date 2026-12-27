const CACHE = "verity-v4";

function scopeBase() {
  const scope = self.registration.scope;
  const url = new URL(scope);
  return url.pathname.endsWith("/") ? url.pathname.slice(0, -1) : url.pathname;
}

function scoped(path) {
  const base = scopeBase();
  if (!path.startsWith("/")) return `${base}/${path}`;
  if (base && path.startsWith(base)) return path;
  return `${base}${path}`;
}

self.addEventListener("install", (event) => {
  const shell = [scoped("/"), scoped("/manifest.webmanifest"), scoped("/icon.svg"), scoped("/icon-192.png"), scoped("/icon-512.png"), scoped("/config.js")];
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(shell)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.pathname.includes("/api/")) return;
  if (url.origin !== self.location.origin) return;
  if (request.headers.get("x-access-token") || request.headers.get("authorization")) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        const cacheControl = response.headers.get("cache-control") || "";
        if (response.ok && !cacheControl.includes("no-store")) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
        }
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached || caches.match(scoped("/")))),
  );
});

self.addEventListener("push", (event) => {
  let data = { title: "Verityapp", body: "New verification request", requestId: "" };
  try {
    if (event.data) data = { ...data, ...event.data.json() };
  } catch {
    // Keep the default text if the payload is not JSON.
  }
  event.waitUntil(
    self.registration.showNotification(data.title || "Verityapp", {
      body: data.body || "New verification request",
      icon: scoped("/icon-192.png"),
      badge: scoped("/icon-192.png"),
      tag: data.requestId ? `req-${data.requestId}` : "verity",
      data: { requestId: data.requestId || "" },
      renotify: true,
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const home = scoped("/") || "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(home);
      return undefined;
    }),
  );
});
