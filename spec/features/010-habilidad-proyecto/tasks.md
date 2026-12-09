# 010 · Vínculo habilidad ↔ proyecto — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Crear `src/lib/skill-projects.ts` con `buildSkillIndex`.
- [x] Lanzar error por tecnologías sin habilidad y aviso por habilidades sin proyecto.
- [x] Añadir `id="proyecto-<slug>"` y `scroll-margin-top` a `ProjectCard.astro`.
- [x] Añadir estilo `:target` respetando `prefers-reduced-motion`.
- [x] Mostrar "Usado en" con enlaces en `Skills.astro`.
- [x] Conectar el índice en `index.astro`.
- [x] Unificar nombres de tecnologías en los proyectos y en `skills.json`. _(Ya coincidían desde la 005; el build lo exige.)_
- [x] Probar el error con una tecnología inexistente.
- [x] Probar navegación con teclado y en móvil.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Revisar el aviso del build: ¿hay habilidades importantes sin un proyecto que las respalde?
