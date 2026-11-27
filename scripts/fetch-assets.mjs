// Descarga las imágenes, logo y video de la web actual a public/assets
// manteniendo las mismas rutas, para que el sitio nuevo use la identidad original.
// Uso: npm run assets
import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const BASE = 'https://gproyectarq.com/';
const files = [
  'assets/images/LOGO GPROYECT 1.png',
  'assets/images/LOGO ICO.ico',
  'assets/images/fabrica-de-muebles.jpeg',
  'assets/images/nosotros - gproyectarq.jpeg',
  ...[1, 2, 3, 4, 5, 7, 8, 9].map((n) => `assets/images/Proyectos/proyecto ${n}.${[4, 5, 8].includes(n) ? 'jpeg' : n === 7 ? 'JPG' : 'jpg'}`),
  ...Array.from({ length: 22 }, (_, i) => `assets/images/clientes/cliente ${i + 1}.png`),
  'brochuregproyectarq.pdf',
];
if (process.argv.includes('--video')) files.push('assets/videos/video.mp4');

let ok = 0;
for (const f of files) {
  const out = join('public', f);
  try { await access(out); ok++; continue; } catch {}
  const res = await fetch(BASE + encodeURI(f));
  if (!res.ok) { console.warn(`✗ ${f} (${res.status})`); continue; }
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${f}`);
  ok++;
}
console.log(`\n${ok}/${files.length} archivos en public/`);
