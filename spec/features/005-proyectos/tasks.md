# 005 · Proyectos y trabajos — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Añadir el tipo `Project` en `src/types.ts`.
- [ ] Crear `src/content/projects/` con un JSON por proyecto real.
- [ ] Añadir capturas en `src/assets/projects/`.
- [ ] Crear `src/lib/projects.ts` con `getProjects()` (carga, ordenación y comprobaciones).
- [ ] Crear `src/components/ProjectCard.astro`.
- [ ] Crear `src/components/Projects.astro` con rejilla responsive.
- [ ] Montar `Projects` en `index.astro`.
- [ ] Probar un proyecto sin imagen, uno sin demo y uno sin repositorio.
- [ ] Probar que un proyecto sin ninguna prueba rompe el build con un mensaje claro.
- [ ] Verificar `target="_blank"` y `rel="noopener noreferrer"` en los enlaces.
- [ ] Comprobar a 320px, 768px y 1440px.
- [ ] Ejecutar `npm run check` y `npm run build`.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Al terminar un proyecto nuevo, crear su JSON y su captura.
- [ ] Revisar que los enlaces de demo y repositorio siguen funcionando.
- [ ] Reordenar `featured`/`order` para que lo más relevante aparezca primero.
