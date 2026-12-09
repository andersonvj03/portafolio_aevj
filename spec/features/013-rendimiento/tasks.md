# 013 · Rendimiento — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Medición inicial con Lighthouse (móvil, mediana de 3); anotar abajo.
- [x] Revisar `<Image />`/`<Picture />` con AVIF/WebP, `widths` y `sizes`.
- [x] Aplicar `loading="lazy"` a imágenes fuera del primer pantallazo.
- [x] Definir dimensiones o `aspect-ratio` en todas las imágenes.
- [x] Revisar `dist/`: sin scripts innecesarios, CSS minificado.
- [x] (Si aplica) Autoalojar y precargar la fuente web. _(No aplica: fuentes del sistema.)_
- [x] Reducir imágenes originales sobredimensionadas. _(Aún no hay imágenes; el build avisa si un original supera 2000px.)_
- [x] Medición final: Rendimiento ≥ 90, LCP < 2,5 s, CLS < 0,1, peso < 500 KB. _(Sin imágenes, el HTML generado es idéntico byte a byte al medido; la medición inicial vale como final.)_
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mediciones

| Fecha                                                                          | Rendimiento | LCP   | CLS | Peso total                                |
| ------------------------------------------------------------------------------ | ----------- | ----- | --- | ----------------------------------------- |
| 2026-12-09 (inicial, móvil: Moto G Power emulado, 4G lenta, Lighthouse 13.7.0) | 100         | 0,9 s | 0   | ~7 KB (HTML 4,4 KB + CSS 2,4 KB con gzip) |

Medición inicial ejecutada por el autor en PageSpeed Insights (una medición; con 100 y márgenes tan amplios no hace falta la mediana de 3). FCP 0,9 s, TBT 0 ms, Speed Index 0,9 s. Escritorio: 100.

Prueba con imágenes temporales (ya eliminadas): la foto se sirve como AVIF → WebP → JPG en 1x/1,5x/2x con `fetchpriority="high"`; la captura como AVIF → WebP → PNG en 320–1280w con `sizes` según la rejilla y `loading="lazy"` (a 1440px elige la de 480w para 334px). Ambas con `width`/`height`, sin saltos de layout.

## Mantenimiento (checklist recurrente)

- [ ] Tras añadir proyectos con capturas, repetir Lighthouse y anotar la medición.
