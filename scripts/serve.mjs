// Servidor Node mínimo para Hostinger (opción "Node.js app"): sirve /dist.
// Si subes el sitio como estático a public_html no necesitas este archivo.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const root = join(process.cwd(), 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.woff2': 'font/woff2' };

createServer(async (req, res) => {
  let p;
  // URL mal formada (`/%`, `//`) lanza excepción y, sin capturar, tumba el proceso.
  try { p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, ''); }
  catch { return res.writeHead(400).end('Solicitud no válida'); }
  let file = join(root, p);
  try { if ((await stat(file)).isDirectory()) file = join(file, 'index.html'); } catch { file = join(root, '404.html'); }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': file.endsWith('.html') ? 'no-cache' : 'public, max-age=31536000' });
    res.end(body);
  } catch { res.writeHead(404).end('No encontrado'); }
}).listen(process.env.PORT || 3000, () => console.log('GProyectArq en puerto', process.env.PORT || 3000));
