# 012 · Accesibilidad — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Auditoría inicial con Lighthouse y axe DevTools; anotar hallazgos abajo.
- [ ] Añadir enlace "Saltar al contenido" y `id="contenido"` en `<main>`.
- [ ] Corregir la jerarquía de encabezados.
- [ ] Añadir estilo `:focus-visible` común.
- [ ] Revisar y ajustar contraste de los tokens de color.
- [ ] Añadir `.sr-only` y aviso de "pestaña nueva" en enlaces externos.
- [ ] Revisar `alt` de imágenes y `aria-hidden` de iconos decorativos.
- [ ] Envolver animaciones en `prefers-reduced-motion: no-preference`.
- [ ] Prueba manual con teclado.
- [ ] Prueba manual con lector de pantalla (NVDA u Orca).
- [ ] Prueba con zoom al 200%.
- [ ] Auditoría final: Lighthouse Accesibilidad ≥ 90 y axe sin errores.
- [ ] Ejecutar `npm run check` y `npm run build`.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Hallazgos de la auditoría

- _(Completar durante la auditoría.)_

## Mantenimiento (checklist recurrente)

- [ ] Al añadir un componente o sección nueva, probarlo con teclado y pasar axe DevTools.
- [ ] Al añadir imágenes, escribir su `alt`.
