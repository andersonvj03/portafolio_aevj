# 010 · Vínculo habilidad ↔ proyecto — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Crear `src/lib/skill-projects.ts` con `buildSkillIndex`.
- [ ] Lanzar error por tecnologías sin habilidad y aviso por habilidades sin proyecto.
- [ ] Añadir `id="proyecto-<slug>"` y `scroll-margin-top` a `ProjectCard.astro`.
- [ ] Añadir estilo `:target` respetando `prefers-reduced-motion`.
- [ ] Mostrar "Usado en" con enlaces en `Skills.astro`.
- [ ] Conectar el índice en `index.astro`.
- [ ] Unificar nombres de tecnologías en los proyectos y en `skills.json`.
- [ ] Probar el error con una tecnología inexistente.
- [ ] Probar navegación con teclado y en móvil.
- [ ] Ejecutar `npm run check` y `npm run build`.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Revisar el aviso del build: ¿hay habilidades importantes sin un proyecto que las respalde?
