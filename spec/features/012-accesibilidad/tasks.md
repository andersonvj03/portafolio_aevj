# 012 · Accesibilidad — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Auditoría inicial con Lighthouse y axe DevTools; anotar hallazgos abajo. _(axe-core 4.14.1; Lighthouse pendiente, ver abajo.)_
- [x] Añadir enlace "Saltar al contenido" y `id="contenido"` en `<main>`.
- [x] Corregir la jerarquía de encabezados. _(Ya era correcta: sin cambios.)_
- [x] Añadir estilo `:focus-visible` común. _(Existía desde la 001.)_
- [x] Revisar y ajustar contraste de los tokens de color. _(Hecho en la 015: mínimo 5,18:1.)_
- [x] Añadir `.sr-only` y aviso de "pestaña nueva" en enlaces externos. _(Se reutiliza `.visually-hidden`; el aviso lo pone `ExternalLink.astro`.)_
- [x] Revisar `alt` de imágenes y `aria-hidden` de iconos decorativos. _(No hay imágenes aún: `alt` obligatorio por esquema; iconos con `aria-hidden`.)_
- [x] Envolver animaciones en `prefers-reduced-motion: no-preference`.
- [x] Prueba manual con teclado.
- [ ] Prueba manual con lector de pantalla (NVDA u Orca). _(Revisado el árbol de accesibilidad del navegador; falta la prueba real con Orca, a cargo del autor.)_
- [x] Prueba con zoom al 200%.
- [x] Auditoría final: Lighthouse Accesibilidad ≥ 90 y axe sin errores. _(Lighthouse en PageSpeed Insights, ejecutado por el autor: Accesibilidad 100 en móvil y escritorio; axe: 0 infracciones.)_
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Hallazgos de la auditoría

- **axe-core 4.14.1 (WCAG 2.0–2.2 A/AA + buenas prácticas), auditoría inicial:** 0 infracciones, 32 comprobaciones superadas. 3 «incompletos» de contraste en las fechas de la línea de tiempo: axe no puede calcular el fondo junto al marcador `::before`; el par real (`#A9ABB0` sobre `#2B2D31`) es 6,0:1. Falso positivo.
- **Revisión manual inicial:** faltaban el enlace «Saltar al contenido» y el aviso de «pestaña nueva» en enlaces externos. Encabezados, foco, iconos, contraste, color y `prefers-reduced-motion` ya cumplían.
- **Texto ampliado al 200% en 375×667:** la página se desbordaba a 418px (la rejilla de la línea de tiempo crecía con palabras largas) y el menú sticky ocupaba el 59% del alto. Corregido con `minmax(0, 1fr)` + `overflow-wrap: anywhere` y menú sticky solo con `min-height: 30em` (en `em`, sigue al tamaño de texto del navegador; en apaisado o con texto grande el menú queda arriba).
- **Auditoría final axe:** 0 infracciones, 34 comprobaciones superadas.
- **Teclado:** 27 elementos enfocables en orden visual, sin `tabindex` positivos; «Saltar al contenido» es el primero y lleva el foco a `<main>`.
- **Zoom 200% (ventana equivalente 640×512):** sin desbordes ni texto recortado; menú al 8,8% del alto.
- **Lighthouse (PageSpeed Insights, móvil y escritorio, ejecutado por el autor):** Rendimiento 100, Accesibilidad 100, Prácticas recomendadas 100, SEO 90 (el SEO se trata en la feature 014).
- **Limitación:** el texto ampliado se probó cambiando `font-size` de `<html>`; la condición del menú en `em` responde al tamaño de texto configurado en el navegador, que no se puede simular así.

## Mantenimiento (checklist recurrente)

- [ ] Al añadir un componente o sección nueva, probarlo con teclado y pasar axe DevTools.
- [ ] Al añadir imágenes, escribir su `alt`.
