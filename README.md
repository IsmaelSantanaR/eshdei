# Eshdei

Sitio web de la escuela Eshdei ([ismaelsantanar.github.io/eshdei](https://ismaelsantanar.github.io/eshdei/)), construido con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).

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

1. El build escribe en `docs/` con `base: '/eshdei'` (sitio de proyecto).
2. En el repositorio: **Settings → Pages → Source: Deploy from a branch** → rama `master`, carpeta `/docs`.
3. URL pública: [https://ismaelsantanar.github.io/eshdei/](https://ismaelsantanar.github.io/eshdei/).
4. **Sin `CNAME`**: si existe `public/CNAME` o dominio personalizado en Settings → Pages, GitHub redirige `github.io` a ese dominio. Para ver solo la liga de GitHub, no debe haber `CNAME` ni custom domain.
5. Tras cada cambio: `npm run build`, commit de `docs/` y push a `master`.

### Volver a un dominio propio (p. ej. eshdei.edu.mx)

1. Crear `public/CNAME` con una línea: `eshdei.edu.mx`.
2. En `astro.config.mjs`: `site: 'https://eshdei.edu.mx'` y quitar o poner `base: '/'`.
3. Actualizar `src/data/site.ts` (`url`) y `public/robots.txt`.
4. `npm run build`, commit, push, y configurar el dominio en **Settings → Pages**.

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
- [ ] Registrar el sitio en [Google Search Console](https://search.google.com/search-console) (sitemap: `https://ismaelsantanar.github.io/eshdei/sitemap-index.xml`) y, si aplica, Analytics.
- [ ] Asegurar Node 20+ en todos los entornos donde se compile el proyecto.
