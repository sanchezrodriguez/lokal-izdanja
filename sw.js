// Offline: every file the app loads is kept, and served from the cache first. A fresh copy is
// fetched behind it, so a new version shows on the next visit.
const CACHE = "lokal";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
	const request = event.request;
	if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
	event.respondWith(
		caches.open(CACHE).then(async (cache) => {
			const cached = await cache.match(request);
			const fresh = fetch(request)
				.then((response) => {
					if (response.ok) cache.put(request, response.clone());
					return response;
				})
				.catch(() => cached);
			return cached || fresh;
		}),
	);
});
