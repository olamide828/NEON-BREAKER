const CACHE_NAME = "neon-breaker-shell-v10";
const APP_SHELL = [
  "./index.html",
  "./styles.css?v=10",
  "./game.js?v=10",
  "./manifest.webmanifest?v=10",
  "./icon.svg",
  "./icon-192.svg",
  "./icon-512.svg",
  "./apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      // One missing optional icon should not prevent the game shell installing.
      for (const asset of APP_SHELL) {
        try {
          await cache.add(asset);
        } catch (error) {
          if (asset === "./index.html") throw error;
          console.warn(
            "Neon Breaker: optional offline asset was skipped",
            asset,
          );
        }
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith("neon-breaker-shell-") && key !== CACHE_NAME,
            )
            .map((key) => caches.delete(key)),
        );
      } catch (error) {
        console.warn(
          "Neon Breaker: old offline caches could not be cleared",
          error,
        );
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  // Leave scripts, images, manifests, and other static assets to the browser/CDN.
  // Only navigations need an offline fallback; this avoids Safari Cache API
  // filesystem errors for ordinary resource requests.
  if (url.origin !== self.location.origin || event.request.mode !== "navigate")
    return;

  event.respondWith(
    (async () => {
      let response;
      try {
        response = await fetch(event.request);
      } catch (error) {
        console.warn(
          "Neon Breaker: navigation fetch failed; trying offline shell",
          error,
        );
      }
      if (response) {
        if (response.ok) {
          try {
            const cache = await caches.open(CACHE_NAME);
            await cache.put("./index.html", response.clone());
          } catch (error) {
            // A cache write failure must never fail a successful page load.
            console.warn(
              "Neon Breaker: could not refresh offline shell",
              error,
            );
          }
        }
        return response;
      }

      try {
        const cache = await caches.open(CACHE_NAME);
        const offlinePage = await cache.match("./index.html");
        if (offlinePage) return offlinePage;
      } catch (error) {
        console.warn("Neon Breaker: offline shell is unavailable", error);
      }

      return new Response(
        "Neon Breaker could not connect. Check your connection and reload.",
        {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        },
      );
    })(),
  );
});
