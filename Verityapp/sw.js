const CACHE = "verity-v37-1.8.18";
const URGENT_VIBRATE = [500, 120, 500, 120, 500, 120, 900];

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

function closeTagged(tag) {
  if (!tag) return Promise.resolve();
  return self.registration.getNotifications({ tag }).then((notes) => {
    for (const note of notes) note.close();
  });
}

self.addEventListener("install", (event) => {
  const shell = [scoped("/"), scoped("/manifest.webmanifest"), scoped("/icon-brand.svg"), scoped("/icon-192.png?brand=20261228"), scoped("/icon-512.png?brand=20261228"), scoped("/config.js")];
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(shell.map((path) => cache.add(path)));
    // Precache the exact JS/CSS named by the new shell while this update
    // installs in the background, so the next open needs no network wait
    // for the interface itself. Lazy agent/settings chunks are not named
    // by the shell and stay out of first load.
    try {
      const shellResponse = await cache.match(scoped("/"));
      const html = shellResponse ? await shellResponse.clone().text() : "";
      const assets = [...html.matchAll(/(?:src|href)="([^"]+\/_next\/static\/[^"]+\.(?:js|css))"/g)].map((m) => m[1]);
      // Also precache lazy chat/agent/settings/call chunks named only by
      // the build manifest, so opening chats never depends on a file the
      // phone cannot reach after an update.
      try {
        const manifest = await fetch(scoped("/precache.json"), { cache: "no-store" }).then((r) => (r.ok ? r.json() : []));
        if (Array.isArray(manifest)) assets.push(...manifest.map((path) => scoped(path)));
      } catch { /* shell assets above still cached */ }
      await Promise.allSettled([...new Set(assets)].map((path) => cache.add(path)));
    } catch {
      // Shell alone still opens instantly; missing assets fetch on demand.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()),
  );
});

async function putIfOk(cache, key, response) {
  const cacheControl = response.headers.get("cache-control") || "";
  if (response.ok && !cacheControl.includes("no-store")) {
    await cache.put(key, response.clone()).catch(() => undefined);
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.pathname.includes("/api/")) return;
  if (url.origin !== self.location.origin) return;
  if (request.headers.get("x-access-token") || request.headers.get("authorization")) return;

  const isNavigation = request.mode === "navigate" || url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
  const isStatic = url.pathname.includes("/_next/static/");
  const shellKey = scoped("/");
  // Query strings can carry invite/chat/call identifiers. They are never
  // used as cache keys; every navigation reuses the one app shell.
  const cacheKey = isNavigation ? shellKey : request;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(cacheKey, { ignoreSearch: isNavigation });
    if (cached) {
      // Instant interface from this device. Hashed static assets never
      // change; the shell/config/manifest/icons refresh behind the open
      // interface and are ready for the next open, with no blank wait and
      // no forced reload.
      if (!isStatic) {
        event.waitUntil(
          fetch(request, { cache: "no-store" })
            .then((response) => putIfOk(cache, cacheKey, response))
            .catch(() => undefined),
        );
      }
      return cached;
    }
    try {
      let response = await fetch(request, isNavigation ? { cache: "no-store" } : undefined);
      if (!response.ok && isStatic) {
        // A stale shell can name a chunk the server no longer serves at
        // that exact URL; retry once bypassing every cache layer.
        response = await fetch(request.url, { cache: "reload" });
      }
      return await putIfOk(cache, cacheKey, response);
    } catch {
      return (await cache.match(shellKey)) || Response.error();
    }
  })());
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "close-alert") {
    event.waitUntil(
      Promise.all([
        data.requestId ? closeTagged(`req-${data.requestId}`) : Promise.resolve(),
        data.callId ? closeTagged(`call-${data.callId}`) : Promise.resolve(),
        data.tag ? closeTagged(data.tag) : Promise.resolve(),
      ]),
    );
  }
});

self.addEventListener("push", (event) => {
  let data = { title: "Verityapp", body: "New verification request", requestId: "", conversationId: "", callId: "", inviteJoinId: "", tag: "", missed: "", kind: "", urgent: "" };
  try {
    if (event.data) data = { ...data, ...event.data.json() };
  } catch {
    // Keep the default text if the payload is not JSON.
  }
  const conversationId = data.conversationId || "";
  const requestId = data.requestId || "";
  const callId = data.callId || "";
  const inviteJoinId = data.inviteJoinId || "";
  const isCall = Boolean(callId) && !data.missed;
  const isChat = Boolean(conversationId) && !isCall && !data.missed;
  const urgent = data.urgent === "1" || data.kind === "request" || data.kind === "call" || data.kind === "test" || Boolean(requestId) || isCall;
  const ua = self.navigator.userAgent || "";
  const ios = /iPad|iPhone|iPod/.test(ua) || (self.navigator.platform === "MacIntel" && self.navigator.maxTouchPoints > 1);
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      const visible = clients.filter((client) => client.visibilityState === "visible");
      for (const client of clients) {
        client.postMessage({
          type: isCall ? "incoming-call" : isChat ? "chat-message" : inviteJoinId ? "invite-join" : data.kind === "test" ? "test-alert" : "verification-request",
          conversationId,
          requestId,
          callId,
          inviteJoinId,
        });
      }
      if (!ios && visible.length && !urgent) return undefined;
      const tag = data.tag || (isCall ? `call-${callId}` : isChat ? `chat-${conversationId}` : requestId ? `req-${requestId}` : "verity");
      return self.registration.showNotification(data.title || "Verityapp", {
        body: data.body || (isCall ? (data.missed ? "Missed call" : "Incoming call") : isChat ? "New message" : "New verification request"),
        icon: scoped("/icon-192.png?brand=20261228"),
        badge: scoped("/icon-192.png?brand=20261228"),
        tag,
        data: { requestId, conversationId, callId, inviteJoinId },
        renotify: true,
        requireInteraction: urgent,
        silent: false,
        vibrate: urgent ? URGENT_VIBRATE : undefined,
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
