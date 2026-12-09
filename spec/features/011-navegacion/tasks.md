# 011 · Navegación interna — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Crear `src/lib/sections.ts` con la lista de secciones. _(Existía desde la 003; se añadieron `contact`, `navLabel` y `navItems`.)_
- [x] Añadir `id="contacto"` al footer.
- [x] Crear `src/components/Nav.astro` con `<nav aria-label="Principal">`.
- [x] Integrar `Nav` en la página como barra sticky.
- [x] Añadir `scroll-behavior` (respetando `prefers-reduced-motion`) y `scroll-margin-top` con `--nav-height`.
- [x] Ajustar estilos móviles (≥ 44px de área táctil, sin desbordar la página).
- [x] Probar cada enlace: el título de la sección queda visible.
- [x] Probar con JavaScript desactivado. _(El sitio no tiene ningún `<script>`: el menú son anclas HTML y el scroll suave es CSS.)_
- [x] Probar navegación con teclado.
- [x] Comprobar a 320px, 768px y 1440px.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Al añadir una sección nueva, registrarla en `src/lib/sections.ts`.
