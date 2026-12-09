# 013 · Rendimiento — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Medir primero (Lighthouse en la URL publicada y en `npm run preview`) y corregir solo lo que los datos señalen. La mayor ganancia esperada está en las imágenes, que se optimizan con las herramientas que ya trae Astro (`<Image />`/`<Picture />`), sin dependencias nuevas.

## Implementación

1. Medir con Lighthouse (móvil) y anotar puntuación, LCP, CLS y peso total en `tasks.md`.
2. Revisar que todas las imágenes (`About`, `ProjectCard`) usen `<Image />` o `<Picture />` con `formats={['avif', 'webp']}`, `widths` y `sizes` acordes al layout.
3. Asegurar `loading="lazy"` y `decoding="async"` en capturas de proyectos; `loading="eager"` y `fetchpriority="high"` solo en la imagen del primer pantallazo si la hay.
4. Comprobar que `width`/`height` (o `aspect-ratio`) están definidos para evitar saltos de layout.
5. Revisar `dist/`: eliminar CSS sin uso, confirmar que no hay `<script>` innecesarios y que el CSS está minificado.
6. Si se usa una fuente web: autoalojarla en `public/fonts/`, un solo peso/estilo si es posible, `font-display: swap` y `<link rel="preload">`.
7. Reducir las imágenes originales demasiado grandes en `src/assets/` (p. ej. máximo 2000 px de ancho).
8. Volver a medir y repetir hasta cumplir los criterios.

## Decisiones

- **Medir antes de optimizar** — evita complejidad innecesaria (_Simple y rápido_).
- **Optimización de imágenes de Astro** — incluida en el framework; se descartan servicios externos de imágenes.
- **Presupuesto de 500 KB** — límite concreto y verificable para un sitio de una página con varias capturas.

## Notas de implementación

- `<Picture formats={["avif", "webp"]}>` en `About` y `ProjectCard`; el respaldo usa el formato original.
- La foto usa `priority` de Astro (`loading="eager"`, `decoding="sync"`, `fetchpriority="high"`).
- `cardImageWidths` y `cardImageSizes` viven en `src/lib/projects.ts`, junto a la descripción de la rejilla que reflejan.
- `warnIfOversized()` (en `src/lib/assets.ts`) avisa si un original supera 2000px; se aplica a la foto y a las capturas.

## Riesgos

- **Muchos proyectos con capturas** aumentan el peso — la carga diferida mantiene ligera la primera carga.
- **Variabilidad de Lighthouse entre ejecuciones** — tomar la mediana de 3 mediciones.
