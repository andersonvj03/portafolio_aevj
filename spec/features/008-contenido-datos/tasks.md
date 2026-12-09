# 008 · Contenido desde datos — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Generar un build de referencia (`dist/` actual) para comparar después.
- [ ] Crear `src/content.config.ts` con las colecciones `projects` y `skills`.
- [ ] Definir y exportar `profileSchema`.
- [ ] Añadir `id` a cada habilidad en `skills.json`.
- [ ] Ajustar las rutas de imágenes de proyectos para el helper `image()`.
- [ ] Crear `src/lib/profile.ts` con validación del perfil.
- [ ] Migrar `src/lib/projects.ts` y `src/lib/skills.ts` a `getCollection()`.
- [ ] Sustituir tipos manuales por tipos inferidos; limpiar `src/types.ts`.
- [ ] Probar errores: campo faltante, categoría inválida, URL inválida, proyecto sin prueba, imagen sin `alt`.
- [ ] Comparar `dist/` antes/después: sin diferencias visibles.
- [ ] Escribir "Cómo añadir contenido" en `README.md`.
- [ ] Actualizar `../../constitution/tech-stack.md` si cambió el modelo de datos.
- [ ] Ejecutar `npm run check` y `npm run build`.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Al añadir un campo nuevo al contenido, añadirlo primero al esquema y luego a `tech-stack.md`.
