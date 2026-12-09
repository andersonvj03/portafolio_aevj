# 011 · Navegación interna — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Crear `src/lib/sections.ts` con la lista de secciones.
- [ ] Añadir `id="contacto"` al footer.
- [ ] Crear `src/components/Nav.astro` con `<nav aria-label="Principal">`.
- [ ] Integrar `Nav` en la página como barra sticky.
- [ ] Añadir `scroll-behavior` (respetando `prefers-reduced-motion`) y `scroll-margin-top` con `--nav-height`.
- [ ] Ajustar estilos móviles (≥ 44px de área táctil, sin desbordar la página).
- [ ] Probar cada enlace: el título de la sección queda visible.
- [ ] Probar con JavaScript desactivado.
- [ ] Probar navegación con teclado.
- [ ] Comprobar a 320px, 768px y 1440px.
- [ ] Ejecutar `npm run check` y `npm run build`.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Al añadir una sección nueva, registrarla en `src/lib/sections.ts`.
