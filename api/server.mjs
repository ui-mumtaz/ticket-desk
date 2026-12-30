// Serves the built app and the invented API: node api/server.mjs [--port=4200] [--dev]
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { answer, site } from './answers.mjs';

const port = Number(process.argv.find((a) => a.startsWith('--port='))?.slice(7) ?? 4200);
const root = join(import.meta.dirname, process.argv.includes('--dev') ? '../dist/dev/browser' : '../dist/ticket-desk/browser');
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8' };

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname.startsWith('/api/')) {
    let text = '';
    for await (const part of request) text += part;
    const [status, body, ms] = answer(request.method, url, request.headers, text, Number(process.env.TICKET_MS ?? 1500));
    return setTimeout(() => response.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(body)), ms);
  }
  if (site.released && url.pathname.includes('s8-stats') && extname(url.pathname)) return response.writeHead(404).end();
  let file = join(root, url.pathname);
  if (!existsSync(file) || !statSync(file).isFile()) {
    if (extname(file) || !(site.fallback || url.pathname === '/')) return response.writeHead(404, { 'Content-Type': 'text/html' }).end('<h1>404 Not Found</h1>');
    file = join(root, 'index.html');      // the fallback for the routes of Angular
    site.released = false;                // a new index.html belongs to the new version
  }
  response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'text/plain', 'Cache-Control': 'no-store' });
  createReadStream(file).pipe(response);
}).listen(port, 'localhost', () => console.log(`http://localhost:${port}`));
