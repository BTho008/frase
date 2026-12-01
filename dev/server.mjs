// Kjører grensesnittet i nettleser under utvikling: node dev/server.mjs
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import path from 'node:path'; import { aapne } from '../src/db.mjs';
const rot = path.join(import.meta.dirname, '..', 'src'), db = aapne(path.join(rot, '..', 'resources', 'ordbok.db'));
const MIME = { '.html': 'text/html', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
http.createServer(async (q, r) => {
  const u = new URL(q.url, 'http://x');
  try {
    if (u.pathname.startsWith('/api/')) { const f = db[u.pathname.slice(5)]; r.setHeader('content-type', 'application/json'); return r.end(JSON.stringify(f(...JSON.parse(u.searchParams.get('a') || '[]')) ?? null)); }
    if (u.pathname === '/') { r.writeHead(302, { location: '/ui/index.html' }); return r.end(); }
    const f = path.join(rot, path.normalize(u.pathname)); if (!f.startsWith(rot)) throw 0;
    r.setHeader('content-type', (MIME[path.extname(f)] || 'text/plain') + '; charset=utf-8'); r.setHeader('cache-control', 'no-store'); r.end(await readFile(f));
  } catch (e) { r.writeHead(404); r.end(String(e)); }
}).listen(4173, '127.0.0.1');
