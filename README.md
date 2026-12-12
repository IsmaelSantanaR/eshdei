# Eshdei

Sitio web de la escuela Eshdei ([eshdei.edu.mx](https://eshdei.edu.mx)), construido con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).

Migrado desde Angular 5 a un sitio estático con diseño inspirado en temas tipo kindergarten (Gaowa), conservando textos e imágenes originales donde fue posible.

## Requisitos

- **Node.js 20 LTS o superior** (mínimo: 18.20.8+; Node 18.19 no es compatible con Astro 5).

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # desarrollo en http://localhost:4321
npm run build    # compila el sitio en docs/ (GitHub Pages)
npm run preview  # previsualiza la versión compilada
```

## Publicación (GitHub Pages)

1. El build escribe en `docs/`.
2. En el repositorio de GitHub: **Settings → Pages → Source: Deploy from a branch** → rama `master`, carpeta `/docs`.
3. El dominio personalizado está en `public/CNAME` → `eshdei.edu.mx` (se copia a `docs/` al compilar).
4. Tras cada cambio de contenido: `npm run build`, commit de `docs/` y push a `master`.

## Estructura

- `src/pages/` — páginas (Inicio, Modelo Educativo, Instalaciones, Club, Egresados, Promociones, Contacto, Blog).
- `src/data/site.ts` — teléfonos, correo, dirección, redes y SEO.
- `src/content/blog/` — entradas del blog en Markdown (`draft: true` para ocultarlas).
- `src/assets/images/` — imágenes del sitio (Astro las optimiza al compilar).
- `public/` — estáticos (logo, favicon, `CNAME`, `robots.txt`, `.nojekyll`).
- `docs/` — salida publicada en GitHub Pages.

## Pendientes

- [ ] Sustituir textos placeholder (`Lorem ipsum`, `Info ...`) en Instalaciones y Club por copy real.
- [ ] Añadir formulario de contacto y/o botón de WhatsApp.
- [ ] Embebido de Google Maps en la página de Contacto (hoy solo hay enlace).
- [ ] Confirmar que la promoción de inscripción (`$5,900` / Regular `$6,900`) sigue vigente.
- [ ] Registrar el sitio en [Google Search Console](https://search.google.com/search-console) (sitemap: `https://eshdei.edu.mx/sitemap-index.xml`) y, si aplica, Analytics.
- [ ] Asegurar Node 20+ en todos los entornos donde se compile el proyecto.
