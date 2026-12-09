# 014 · SEO y vista previa al compartir — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Añadir `description` opcional a `profileSchema` y a `profile.json`. _(Máx. 160 caracteres; probado que 161 rompe el build.)_
- [x] Crear `src/components/SEO.astro` (title, description, canonical, OG, Twitter, JSON-LD).
- [x] Construir URLs absolutas desde `Astro.site` respetando `base`. _(`buildSeo()` en `src/lib/seo.ts`.)_
- [x] Diseñar `public/og-image.png` (1200×630, < 300 KB). _(15 KB; generada con un script de Python fuera del proyecto, sin dependencias.)_
- [x] Crear `favicon.svg`, `favicon.png` y `apple-touch-icon.png`.
- [x] Crear `public/robots.txt`. _(En GitHub Pages de proyecto queda en `/portafolio_aevj/robots.txt` y los buscadores solo leen el de la raíz; sin él la indexación ya está permitida. Útil si se pasa a dominio propio.)_
- [x] Usar `<SEO />` en `BaseLayout.astro`.
- [x] Desplegar y validar con el Post Inspector de LinkedIn. _(Ejecutado por el autor: la tarjeta muestra la imagen, el título y la descripción. Marca «No author found» y «No publication date found», que no aplican a una página de perfil.)_
- [x] Validar Open Graph y JSON-LD con sus validadores. _(validator.schema.org: `Person` con 0 errores y 0 advertencias. opengraph.xyz: 0 errores, 11 correctas, 2 sugerencias: añadir llamada a la acción a la imagen y descripción de ~125 caracteres para redes.)_
- [x] Lighthouse SEO ≥ 90. _(PageSpeed móvil, ejecutado por el autor: Rendimiento 100, Accesibilidad 100, Prácticas recomendadas 100, SEO 100; LCP 0,9 s, CLS 0.)_
- [x] Actualizar `../../constitution/tech-stack.md` (archivos clave y modelo de datos).
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Si cambia mi rol o mi nombre profesional, actualizar la imagen OG y refrescar la caché en LinkedIn.
