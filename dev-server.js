// Runs the whole site on your computer: `npm run dev`, then open http://localhost:3000
// Your host (Vercel) does not use this file.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { POST, GET as LEFT } from './api/ai.js';
import { GET } from './api/config.js';

const root = join(import.meta.dirname, 'public');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const headers = JSON.parse(await readFile(join(import.meta.dirname, 'vercel.json'), 'utf8')).headers[0].headers.filter((h) => h.key !== 'Strict-Transport-Security').map((h) => [h.key, h.value]);

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (path === '/api/ai' && req.method === 'POST') {
    const chunks = []; for await (const c of req) chunks.push(c);
    const r = await POST(new Request(`http://${req.headers.host}${path}`, { method: 'POST', headers: req.headers, body: Buffer.concat(chunks) }));
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(await r.text()); return;
  }
  if (path === '/api/ai') { const r = await LEFT(new Request(`http://${req.headers.host}${path}`, { headers: req.headers })); res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(await r.text()); return; }
  if (path === '/api/config') { const r = GET(); res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(await r.text()); return; }
  const file = normalize(join(root, path.endsWith('/') ? `${path}index.html` : path));
  try {
    if (!file.startsWith(root)) throw new Error('outside');
    const body = await readFile(file);
    res.writeHead(200, { ...Object.fromEntries(headers), 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' }); res.end(body);
  } catch { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('Not found'); }
}).listen(process.env.PORT || 3000, () => console.log(`APST is running at http://localhost:${process.env.PORT || 3000}`));
