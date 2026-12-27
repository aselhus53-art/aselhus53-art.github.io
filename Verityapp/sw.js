const CACHE = "verity-v6";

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
  let data = { title: "Verityapp", body: "New verification request", requestId: "", conversationId: "", callId: "", inviteJoinId: "", tag: "", missed: "" };
  try {
    if (event.data) data = { ...data, ...event.data.json() };
  } catch {
    // Keep the default text if the payload is not JSON.
  }
  const conversationId = data.conversationId || "";
  const requestId = data.requestId || "";
  const callId = data.callId || "";
  const inviteJoinId = data.inviteJoinId || "";
  const isCall = Boolean(callId);
  const isChat = Boolean(conversationId) && !isCall;
  const ua = self.navigator.userAgent || "";
  const ios = /iPad|iPhone|iPod/.test(ua) || (self.navigator.platform === "MacIntel" && self.navigator.maxTouchPoints > 1);
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      const visible = clients.filter((client) => client.visibilityState === "visible");
      for (const client of clients) {
        client.postMessage({
          type: isCall ? "incoming-call" : isChat ? "chat-message" : inviteJoinId ? "invite-join" : "verification-request",
          conversationId,
          requestId,
          callId,
          inviteJoinId,
        });
      }
      if (!ios && visible.length) return undefined;
      return self.registration.showNotification(data.title || "Verityapp", {
        body: data.body || (isCall ? (data.missed ? "Missed call" : "Incoming call") : isChat ? "New message" : "New verification request"),
        icon: scoped("/icon-192.png"),
        badge: scoped("/icon-192.png"),
        tag: data.tag || (isCall ? `call-${callId}` : isChat ? `chat-${conversationId}` : requestId ? `req-${requestId}` : "verity"),
        data: { requestId, conversationId, callId, inviteJoinId },
        renotify: true,
      });
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const conversationId = event.notification.data?.conversationId || "";
  const callId = event.notification.data?.callId || "";
  const home = scoped("/") || "/";
  const target = callId
    ? `${home}?call=${encodeURIComponent(callId)}`
    : conversationId
      ? `${home}?chat=${encodeURIComponent(conversationId)}`
      : home;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) {
          client.postMessage({
            type: callId ? "open-call" : conversationId ? "open-chat" : "open-home",
            conversationId,
            callId,
          });
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
      return undefined;
    }),
  );
});
