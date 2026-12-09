# 014 · SEO y vista previa al compartir

**Estado:** implementado ✅

## Qué hace

Hace que el portafolio aparezca correctamente en buscadores al buscar mi nombre y que, al compartir el enlace en LinkedIn, WhatsApp u otras redes, se muestre una tarjeta de vista previa con mi nombre, mi rol, una descripción y una imagen. También añade el favicon del sitio.

## Por qué

El enlace del portafolio se compartirá sobre todo en LinkedIn, en mensajes a reclutadores y en el CV. Una vista previa clara y profesional refuerza la primera impresión (_Claridad primero_) y aumenta la probabilidad de que lo abran.

## Criterios de aceptación

- [x] La página tiene `<title>` ("Nombre — Rol") y `<meta name="description">` generados desde `profile.json`.
- [x] Hay `<link rel="canonical">` con la URL pública.
- [x] Existen las etiquetas Open Graph (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `og:locale="es_ES"`) y Twitter Card (`summary_large_image`).
- [x] La imagen de vista previa mide 1200×630 px, pesa < 300 KB y se sirve con URL absoluta.
- [x] Hay favicon en SVG con alternativa PNG y `apple-touch-icon`.
- [x] Existe `robots.txt` que permite la indexación.
- [x] Hay datos estructurados JSON-LD de tipo `Person` con nombre, rol, URL y perfiles (`sameAs`).
- [x] La vista previa se ve correctamente en el inspector de publicaciones de LinkedIn y en un validador de Open Graph.
- [x] Lighthouse SEO ≥ 90.

## Fuera de alcance

- Posicionamiento por palabras clave más allá del nombre y el rol.
- Blog o contenido periódico para SEO (prohibido por la misión).
- Analíticas de tráfico.
- Sitemap XML (con una sola página no aporta valor; se reconsiderará si se añaden páginas de detalle del backlog).
