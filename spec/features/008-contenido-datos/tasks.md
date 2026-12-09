# 008 · Contenido desde datos — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Generar un build de referencia (`dist/` actual) para comparar después.
- [x] Crear `src/content.config.ts` con las colecciones `projects` y `skills`.
- [x] Definir y exportar `profileSchema`.
- [x] Añadir `id` a cada habilidad en `skills.json`. _(Ya existía desde la feature 004.)_
- [x] Ajustar las rutas de imágenes de proyectos para el helper `image()`. _(Ruta relativa al JSON: `../../assets/projects/…`; aún no hay capturas reales.)_
- [x] Crear `src/lib/profile.ts` con validación del perfil.
- [x] Migrar `src/lib/projects.ts` y `src/lib/skills.ts` a `getCollection()`.
- [x] Sustituir tipos manuales por tipos inferidos; limpiar `src/types.ts`.
- [x] Probar errores: campo faltante, categoría inválida, URL inválida, proyecto sin prueba, imagen sin `alt`.
- [x] Comparar `dist/` antes/después: sin diferencias visibles. _(`index.html` y la CSS idénticos byte a byte.)_
- [x] Escribir "Cómo añadir contenido" en `README.md`.
- [x] Actualizar `../../constitution/tech-stack.md` si cambió el modelo de datos.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Al añadir un campo nuevo al contenido, añadirlo primero al esquema y luego a `tech-stack.md`.
