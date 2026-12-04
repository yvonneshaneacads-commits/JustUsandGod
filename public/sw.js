// Service worker for Our Little Universe.
// Keeps a single cache for the app shell and its built assets so the app can
// open like an installed app even with a flaky connection.
const CACHE = "our-universe-v1";

// The scope is the base the app is served from ("/" on Enter or "/repo/" on
// GitHub Pages), so every cached URL is derived from it.
const scopeUrl = new URL(self.registration.scope);
const indexUrl = new URL("./", self.registration.scope).href;

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Backend calls, fonts, images and the music player stay untouched.
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // Network first so a new build always shows up; fall back to the shell.
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok) {
            const cache = await caches.open(CACHE);
            await cache.put(indexUrl, response.clone());
          }
          return response;
        } catch {
          const cache = await caches.open(CACHE);
          const cached = await cache.match(indexUrl);
          return cached ?? Response.error();
        }
      })(),
    );
    return;
  }

  // Hashed build assets never change, so serve them from the cache once seen.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    })(),
  );
});
