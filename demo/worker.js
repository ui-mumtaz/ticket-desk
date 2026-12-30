// Only for the online demo: GitHub Pages has no server, so this service worker answers /api/.
// tools/build-demo.mjs puts api/answers.mjs in front of this file.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('message', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const { request } = event, url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return event.respondWith(fromApi(request, url));
  if (request.mode === 'navigate') {
    site.released = false;                // a new index.html belongs to the new version
    return event.respondWith(fetch(self.registration.scope));   // the fallback for the routes of Angular
  }
  if (site.released && url.pathname.includes('s8-stats')) event.respondWith(new Response('', { status: 404 }));
});

async function fromApi(request, url) {
  const [status, body, ms] = answer(request.method, url, Object.fromEntries(request.headers), await request.text());
  await new Promise((done) => setTimeout(done, ms));
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}
