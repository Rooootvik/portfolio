import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve(process.argv[2] === 'dist' ? 'dist' : 'site');
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml' };
const port = Number(process.env.PORT || 3000);
createServer(async (req,res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (path === '/portfolio' || path === '/portfolio/') path = '/';
    else if (path.startsWith('/portfolio/')) path = path.slice('/portfolio'.length);
    const target = resolve(root, '.' + (path === '/' ? '/index.html' : path));
    if (!target.startsWith(root + sep)) throw new Error('Invalid path');
    const type = mime[extname(target)];
    if (!type) throw new Error('Unknown type');
    const data = await readFile(target);
    res.writeHead(200, {'Content-Type':type, 'X-Content-Type-Options':'nosniff'});
    res.end(data);
  } catch { res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}); res.end('Not found'); }
}).listen(port,'127.0.0.1',() => console.log(`Portfolio: http://localhost:${port}/portfolio/`));
