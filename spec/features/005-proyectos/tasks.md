# 005 · Proyectos y trabajos — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Añadir el tipo `Project` en `src/types.ts`.
- [x] Crear `src/content/projects/` con un JSON por proyecto real. _(Repositorios públicos; los proyectos del CV se añadirán cuando haya capturas o enlaces.)_
- [ ] Añadir capturas en `src/assets/projects/`. _(Pendiente: aún no hay capturas; los proyectos se respaldan con `repoUrl`. Probado con una imagen temporal ya eliminada.)_
- [x] Crear `src/lib/projects.ts` con `getProjects()` (carga, ordenación y comprobaciones).
- [x] Crear `src/components/ProjectCard.astro`.
- [x] Crear `src/components/Projects.astro` con rejilla responsive.
- [x] Montar `Projects` en `index.astro`.
- [x] Probar un proyecto sin imagen, uno sin demo y uno sin repositorio.
- [x] Probar que un proyecto sin ninguna prueba rompe el build con un mensaje claro.
- [x] Verificar `target="_blank"` y `rel="noopener noreferrer"` en los enlaces.
- [x] Comprobar a 320px, 768px y 1440px.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Al terminar un proyecto nuevo, crear su JSON y su captura.
- [ ] Revisar que los enlaces de demo y repositorio siguen funcionando.
- [ ] Reordenar `featured`/`order` para que lo más relevante aparezca primero.
