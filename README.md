# GProyectArq · Sitio web

Nueva web de **GProyectArq SAC** (diseño de interiores, identidad corporativa y muebles a medida, Lima).
Mantiene la identidad actual: azul `#0072DD`, grafito `#191A1C`, blanco y tipografía **Montserrat**, con el logo e imágenes originales.

## Stack

- [Astro 7](https://astro.build) (salida estática, cero JS de framework en el navegador)
- [Tailwind CSS 4](https://tailwindcss.com)
- Node.js ≥ 20 solo para compilar

## Desarrollo

```bash
npm install
npm run dev         # http://localhost:4321
```

Logo, imágenes y video están versionados en `public/assets/`. `npm run assets` solo hace falta para recuperar un archivo borrado desde gproyectarq.com.

El contenido (servicios, proyectos, equipo, contacto, redes) se edita en `src/data/site.ts`.
Cada proyecto agregado ahí genera su página en `/proyectos/<slug>`.

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Inicio con video, servicios, proceso, proyectos destacados y formulario |
| `/nosotros` | Historia, trayectoria, equipo, valores y clientes |
| `/servicios` y `/servicios/<id>` | Servicios y detalle de cada uno (interiores, identidad, muebles) |
| `/proyectos` y `/proyectos/<slug>` | Portafolio con filtros y página de detalle por proyecto |
| `/fabrica` | Fábrica propia y proceso de producción |
| `/contacto` | Formulario, datos y mapa |
| `/brochure` | Brochure online, con opciones de ver y descargar el PDF |
| `/privacidad`, `/terminos`, `/404` | Páginas legales y de error |

Para cambiar el brochure: reemplaza `public/brochuregproyectarq.pdf`, regenera las imágenes (requiere [Poppler](https://poppler.freedesktop.org)) y actualiza `brochurePaginas` en `src/data/site.ts`:

```bash
rm public/img/brochure/*
pdftoppm -jpeg -jpegopt quality=72,optimize=y -scale-to-x 1600 -scale-to-y -1 public/brochuregproyectarq.pdf public/img/brochure/p
```

`public/.htaccess` redirige las URLs antiguas (`nosotros.html`, `proyectos.html`, etc.) a las nuevas.

## Publicar en Hostinger

**Opción A: estático (cualquier plan, recomendado)**
1. `npm run build`
2. Sube el contenido de `dist/` a `public_html` (Administrador de archivos o FTP).
   Las rutas `/assets/...` son las mismas de la web actual, así que las imágenes ya existentes en el servidor siguen funcionando.

**Opción B: app Node.js (planes Business / Cloud)**
1. En hPanel > Websites > Node.js, conecta este repositorio de GitHub.
2. Build command: `npm run build` · Start command: `npm start` (sirve `dist/` con `scripts/serve.mjs`).
3. Útil si más adelante se agrega un backend (formulario con envío de correo, CMS, etc.).

## Estructura

```
src/
  data/site.ts        # textos, proyectos, contacto
  layouts/Base.astro  # <head>, SEO, Open Graph, datos estructurados
  pages/index.astro   # landing
  styles/global.css   # tema de marca (Tailwind)
scripts/
  fetch-assets.mjs    # recupera assets faltantes desde gproyectarq.com
  serve.mjs           # servidor Node para Hostinger (opción B)
```
