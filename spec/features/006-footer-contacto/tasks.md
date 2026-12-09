# 006 · Footer de contacto — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Añadir `email` y `links` a `profile.json`.
- [x] Actualizar el tipo `Profile` en `src/types.ts`.
- [x] Crear `src/components/Icon.astro` con los SVG necesarios.
- [x] Implementar `Footer.astro` (llamado a la acción, `mailto:`, enlaces, copyright).
- [x] Aplicar estilos con área táctil ≥ 44px y `:focus-visible`.
- [x] Pasar `profile` a `Footer` desde `index.astro`.
- [x] Verificar que todos los enlaces funcionan y abren en pestaña nueva. _(GitHub comprobado; la URL de LinkedIn sale del CV y requiere sesión para comprobarla: confirmar manualmente.)_
- [x] Verificar que no hay datos personales fuera de `profile.json`.
- [x] Comprobar a 320px, 768px y 1440px.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Actualizar enlaces si cambia algún perfil o correo.
