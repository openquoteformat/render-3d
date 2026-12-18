// Tiny static file server for the demo: `node scripts/serve.js [port]`.
// Serves the repository root so that demo/, src/, vendor/ and examples/ resolve, and (read only) the sibling reader at
// /tools/reader/ and /spec/examples/, which the simulator's import map reaches as ../../tools/reader: open http://127.0.0.1:8123/simulator/index.html
// Alternative: `node scripts/serve.js 8123 ..` (the workspace root) then open /render-3d/simulator/index.html
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Optional second argument: another root (the simulator needs the workspace root, `..`, to reach ../tools and ../spec).
const root = process.argv[3] ? resolve(process.argv[3]) : fileURLToPath(new URL('..', import.meta.url));
// With the default root, /tools/reader/ (the reader) and /spec/examples/ (the tariffs of the demo configurator) are served from the
// sibling folders of the workspace layout, read only; with an explicit root nothing is added.
const mounts = process.argv[3] ? [] : [{ prefix: '/tools/reader/', dir: resolve(root, '../tools/reader') }, { prefix: '/spec/examples/', dir: resolve(root, '../spec/examples') }];
const port = Number(process.argv[2] || 8123);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.gltf': 'model/gltf+json', '.glb': 'model/gltf-binary' };

http.createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  try {
    const m = mounts.find((x) => path.startsWith(x.prefix));
    const file = m ? join(m.dir, path.slice(m.prefix.length)) : join(root, path.endsWith('/') ? path + 'index.html' : path);
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(path)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404).end('not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/ (root ${root})`));
