# 002 · Encabezado — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Crear `src/content/profile.json` con `name`, `role`, `tagline`. _(Valores provisionales: sustituir por los definitivos.)_
- [x] Crear `src/types.ts` con el tipo `Profile`.
- [x] Pasar los datos del perfil desde `index.astro` a `Header.astro`.
- [x] Implementar `Header.astro` con `<h1>` (nombre), rol y frase opcional.
- [x] Aplicar estilos con tokens y `clamp()` para el nombre.
- [x] Usar el nombre como `<title>` de la página.
- [x] Probar sin `tagline` en el JSON.
- [x] Comprobar a 320px, 375px, 768px y 1440px (sin desbordes, visible sin scroll).
- [x] Verificar contraste AA con DevTools.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Actualizar `role` y `tagline` en `profile.json` cuando cambie mi enfoque profesional.
