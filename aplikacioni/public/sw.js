const cacheName = "rideshare-public-v2";
const publicList = "/api/udhetimet";
const offlinePage = "/offline.html";
const icons = ["/icons/favicon.png", "/icons/icon-192.png", "/icons/icon-512.png"];
const publicAssets = [offlinePage, ...icons];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    const assets = publicAssets.map((path) => new Request(path, {
      credentials: "omit",
      cache: "reload",
      redirect: "error",
    }));
    await cache.addAll(assets);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith("rideshare-public-") && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function cached(path) {
  try {
    const cache = await caches.open(cacheName);
    return await cache.match(path);
  } catch {
    return undefined;
  }
}

async function updatePublicList() {
  try {
    const response = await fetch(publicList, {
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(12_000),
    });
    if (!response.ok || response.headers.get("X-RideShare-Source") !== "server") {
      throw new Error("Public list unavailable");
    }

    const { trips } = await response.json();
    const snapshot = Response.json({
      trips: trips.map(({ id, nisja, destinacioni, ora, vende, vendtakimi }) => ({
        id, nisja, destinacioni, ora, vende, vendtakimi,
      })),
    }, {
      headers: {
        "Cache-Control": "no-store",
        "X-RideShare-Source": "server",
        "X-RideShare-Saved-At": response.headers.get("X-RideShare-Saved-At") ?? new Date().toISOString(),
      },
    });

    try {
      const cache = await caches.open(cacheName);
      await cache.put(publicList, snapshot.clone());
    } catch {
      // The network copy remains usable when the browser refuses storage.
    }
    return snapshot;
  } catch {
    const saved = await cached(publicList);
    if (saved) {
      const headers = new Headers(saved.headers);
      headers.set("X-RideShare-Source", "cache");
      return new Response(saved.body, { headers });
    }

    return Response.json({ error: "Ende nuk ka listë të ruajtur." }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
}

let listRead;

function readPublicList() {
  // Tabs opened at the same time can share one fetch and one cache write.
  listRead ??= updatePublicList().finally(() => { listRead = undefined; });
  return listRead.then((response) => response.clone());
}

async function navigateToPublicList(request) {
  try {
    const response = await fetch(request);
    if (response.status < 500) return response;
  } catch {
    // A network error falls back to the standalone reader.
  }

  return (await cached(offlinePage)) ?? new Response("Hap RideShare me internet për të ruajtur listën.", {
    status: 503,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || request.headers.has("Authorization")) {
    return;
  }

  if (url.pathname === publicList && !url.search) {
    event.respondWith(readPublicList());
  } else if (request.mode === "navigate" && (url.pathname === "/" || url.pathname === offlinePage)) {
    event.respondWith(navigateToPublicList(request));
  } else if (icons.includes(url.pathname) && !url.search) {
    event.respondWith(cached(url.pathname).then((response) => response ?? fetch(request, { credentials: "omit" })));
  }
});
