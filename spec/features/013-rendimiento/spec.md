# 013 · Rendimiento

**Estado:** implementado ✅

## Qué hace

Optimiza la velocidad de carga del portafolio para que se vea rápido incluso en un celular con conexión lenta: imágenes ligeras y adaptadas a cada pantalla, carga diferida de lo que no se ve al principio y sin recursos innecesarios.

## Por qué

_Simple y rápido_ es un principio de la misión. Un reclutador puede abrir el enlace desde el celular entre otras tareas; si tarda en cargar, se pierde la primera impresión.

## Criterios de aceptación

- [x] Lighthouse (móvil) Rendimiento ≥ 90 en la URL publicada.
- [x] Largest Contentful Paint (LCP) < 2,5 s y Cumulative Layout Shift (CLS) < 0,1 en el perfil móvil de Lighthouse.
- [x] Todas las imágenes se sirven en formato moderno (WebP/AVIF), con `width`/`height` y `srcset` adecuados.
- [x] Las imágenes fuera de la primera pantalla usan `loading="lazy"`; la del primer pantallazo (si existe) no.
- [x] El peso total transferido de la página en la primera carga es < 500 KB.
- [x] No hay JavaScript en el cliente salvo el que esté justificado en un `plan.md`.
- [x] Las fuentes son del sistema o, si hay fuente web, es una sola, autoalojada en `woff2` con `font-display: swap`.

## Fuera de alcance

- CDN o hosting distinto de GitHub Pages.
- Service workers u otras funciones de aplicación web progresiva (PWA).
- Optimización de rendimiento del servidor (no hay servidor).
