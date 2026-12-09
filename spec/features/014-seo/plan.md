# 014 · SEO y vista previa al compartir — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Centralizar todas las metaetiquetas en un componente `SEO.astro` usado por `BaseLayout`, alimentado por `profile.json` y por la configuración `site` de Astro para construir URLs absolutas. Los recursos estáticos (favicon, imagen OG, `robots.txt`) van en `public/`. Sin dependencias nuevas.

## Implementación

1. Añadir a `profileSchema` (feature 008) el campo opcional `description` para la meta descripción (máx. ~160 caracteres); si falta, usar el primer párrafo de `summary` recortado.
2. Crear `src/components/SEO.astro` que genera: `<title>`, `meta description`, `canonical`, Open Graph, Twitter Card y el JSON-LD `Person` (`name`, `jobTitle`, `url`, `sameAs` desde `links`).
3. Construir URLs absolutas con `new URL(path, Astro.site)` respetando `base`.
4. Diseñar la imagen de vista previa (1200×630, nombre + rol con los colores del sitio) y guardarla como `public/og-image.png` (< 300 KB).
5. Crear `public/favicon.svg`, `public/favicon.png` (32×32) y `public/apple-touch-icon.png` (180×180) y enlazarlos en `SEO.astro`.
6. Crear `public/robots.txt` (`User-agent: *` / `Allow: /`).
7. Sustituir el `<head>` parcial de `BaseLayout.astro` por `<SEO />`.
8. Desplegar y validar con el Post Inspector de LinkedIn, un validador de Open Graph y la prueba de resultados enriquecidos de Google.

## Decisiones

- **Componente `SEO.astro` propio** — pocas etiquetas, sin necesidad de librerías; se descarta `astro-seo` para no añadir dependencias.
- **Imagen OG estática** — se descarta generarla dinámicamente en el build (requeriría dependencias); basta con una imagen hecha a mano.
- **Sin sitemap** — una sola página; se evita la integración `@astrojs/sitemap` hasta que haya más páginas.
- **JSON-LD `Person`** — ayuda a que los buscadores asocien el sitio con mi nombre y mis perfiles.

## Notas de implementación

- `og:type` es `profile` (página personal); `og:locale` `es_ES`.
- La imagen OG, los favicons PNG y el `apple-touch-icon` se generaron con un script de Python (Pillow) en el directorio temporal, no en el proyecto; el `favicon.svg` es un SVG escrito a mano con el mismo diseño (iniciales «AV» en amarillo sobre gris oscuro).
- `robots.txt` no es efectivo en un sitio de proyecto de GitHub Pages (solo cuenta el de la raíz del dominio); se incluye para un futuro dominio propio.
- El `<title>` sale ahora de `SEO.astro` («Nombre — Rol»); `BaseLayout` recibe el perfil completo en lugar de `title`.

## Riesgos

- **Caché de vistas previas en LinkedIn** — tras cambiar la imagen, forzar la actualización con el Post Inspector.
- **URLs relativas en `og:image`** — no funcionan en redes sociales; se construyen siempre absolutas desde `site`.
- **Descripción duplicada o muy larga** — se limita y se valida su longitud en el esquema.
