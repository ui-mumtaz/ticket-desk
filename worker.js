// The invented API. The Node server and the online demo (service worker) use the same answers.
const titles = ['Printer is offline', 'Cannot log in', 'Wrong invoice', 'Mail does not arrive', 'New laptop'];
const rows = (from, n) => Array.from({ length: n }, (_, i) => ({ id: from + i, title: titles[(from + i) % 5], hours: 1, status: 'open' }));
let busy = 0, token = 'demo', refreshes = 0, draft = {};
const site = { released: false, fallback: true };

const api = {
  'GET /api/config': () => [200, { company: 'Ticket Desk Ltd.' }, 300],
  'GET /api/search': (q) => { const t = q.get('q') ?? ''; return t === 'crash' ? [400, {}, 60] : [200, [`Results for "${t}"`], t.length < 4 ? 1500 : 200]; }, // short words are slow
  'GET /api/busy': () => (++busy % 3 ? [429, {}, 60] : [200, 'The third try worked', 60]),
  'GET /api/agents': () => [200, ['Ann', 'Bob'], 200],
  'GET /api/email-exists': (q) => [200, q.get('email').startsWith('ann'), 700],
  'GET /api/form': () => [200, [
    { key: 'device', label: 'Which device?', type: 'text', required: true },
    { key: 'floor', label: 'Which floor?', type: 'number' },
    { key: 'priority', label: 'How important?', type: 'select', options: ['low', 'high'], required: true },
    { key: 'extra', label: 'Extra', type: 'html' }], 60],
  'GET /api/secure/echo': (_, h) => [200, { id: h['x-correlation-id'] }, 120],
  'GET /api/secure/ticket': (_, h) => (h.authorization === `Bearer ${token}` ? [200, { title: 'Printer is offline' }, 100] : [401, {}, 60]),
  'POST /api/auth/refresh': () => { refreshes++; token = `token-${refreshes}-${Date.now()}`; return [200, { token }, 250]; }, // a new token ends the old one
  'POST /api/auth/reset': () => { refreshes = 0; token = 'nobody'; return [200, {}, 10]; },
  'GET /api/auth/count': () => [200, refreshes, 10],
  'POST /api/tickets/1/close': () => [409, {}, 80],
  'GET /api/down': () => [503, {}, 80],
  'GET /api/rows': (q) => (q.has('page') ? [200, rows((q.get('page') - 1) * q.get('size') + 1, Number(q.get('size'))), 40] : [200, rows(1, 50000), 40]),
  'PUT /api/draft': (_, __, body) => { draft = body; return [200, {}, 40]; },
  'GET /api/draft': () => [200, draft, 60],
  'POST /api/release': () => { site.released = true; return [200, {}, 30]; },
  'POST /api/fallback': (q) => { site.fallback = q.get('on') === '1'; return [200, {}, 10]; },
};

/** Gives [status, body, milliseconds to wait]. The delays are artificial. */
function answer(method, url, headers, text, ticketDelay = 1500) {
  const one = /^\/api\/tickets\/(\d+)$/.exec(url.pathname);
  if (one) return one[1] === '99' ? [404, {}, 300] : [200, { id: Number(one[1]), title: titles[(one[1] - 1) % 5], hours: 2, status: 'open' }, ticketDelay];
  return api[`${method} ${url.pathname}`]?.(url.searchParams, headers, text ? JSON.parse(text) : {}) ?? [404, {}, 0];
}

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
