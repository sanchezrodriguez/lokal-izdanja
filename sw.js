// Offline: every file the app loads is kept. Online, the network comes first, so an update (of the
// site or of a venue's server) shows straight away; the kept copy is for when there is no network.
// The .wasm files are named by their content, so a kept one is never out of date: those come first
// from the cache.
const CACHE = "lokal";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
	const request = event.request;
	const url = new URL(request.url);
	if (request.method !== "GET" || url.origin !== location.origin) return;
	// On a venue's server: its live state and answers are never kept, only the app's own files.
	if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/preuzimanje")) return;
	event.respondWith(
		caches.open(CACHE).then(async (cache) => {
			const cached = await cache.match(request);
			if (cached && url.pathname.endsWith(".wasm")) return cached;
			try {
				const response = await fetch(request);
				if (response.ok) cache.put(request, response.clone());
				return response;
			} catch (error) {
				if (cached) return cached;
				throw error;
			}
		}),
	);
});
