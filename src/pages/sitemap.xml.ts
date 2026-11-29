// Sitemap generado en el build con todas las páginas públicas.
import type { APIRoute } from 'astro';
import { servicios, proyectos } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const rutas = [
    '/', '/nosotros', '/servicios', '/proyectos', '/fabrica', '/contacto', '/brochure', '/privacidad', '/terminos',
    ...servicios.map((s) => `/servicios/${s.id}`),
    ...proyectos.map((p) => `/proyectos/${p.slug}`),
  ];
  const urls = rutas.map((r) => `<url><loc>${new URL(r, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
