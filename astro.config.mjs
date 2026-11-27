// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Salida estática: `npm run build` genera /dist, listo para subir a public_html en Hostinger.
export default defineConfig({
  site: 'https://gproyectarq.com',
  output: 'static',
  vite: { plugins: [tailwindcss()] },
});
