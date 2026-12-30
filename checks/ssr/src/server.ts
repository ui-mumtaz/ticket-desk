import { AngularNodeAppEngine, createNodeRequestHandler, isMainModule, writeResponseToNodeResponse } from '@angular/ssr/node';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, IncomingMessage, ServerResponse } from 'node:http';
import { extname, join } from 'node:path';
const engine = new AngularNodeAppEngine(), files = join(import.meta.dirname, '../browser');
async function handle(q: IncomingMessage, r: ServerResponse) {
  if (process.env['PORT']) q.headers.host = 'localhost:' + process.env['PORT'];
  const f = join(files, new URL(q.url!, 'http://localhost').pathname);
  if (extname(f) && existsSync(f) && statSync(f).isFile()) { r.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : 'text/html'); r.end(readFileSync(f)); return; }
  const answer = await engine.handle(q);
  if (answer) await writeResponseToNodeResponse(answer, r); else { r.statusCode = 404; r.end(); }
}
if (isMainModule(import.meta.url)) createServer(handle).listen(Number(process.env['PORT'] ?? 5231));
export const reqHandler = createNodeRequestHandler(handle as never);
