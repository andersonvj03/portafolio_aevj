# 009 · Formación y experiencia — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Crear `src/content/experience.json` con mi formación y experiencia.
- [ ] Añadir la colección `experience` con su esquema en `src/content.config.ts`.
- [ ] Crear `src/lib/experience.ts` (`getExperience`, `formatRange`, etiquetas de tipo).
- [ ] Crear `src/components/Experience.astro` con `<ol>` y `<time datetime>`.
- [ ] Aplicar estilos de línea de tiempo responsive.
- [ ] Montar `Experience` en `index.astro`.
- [ ] Probar un elemento sin `end` ("Actualidad") y uno sin `description`.
- [ ] Probar que un `type` o fecha inválidos rompen el build.
- [ ] Comprobar a 320px, 768px y 1440px.
- [ ] Actualizar _Modelo de datos_ en `../../constitution/tech-stack.md` si cambió algún campo.
- [ ] Ejecutar `npm run check` y `npm run build`.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Añadir cada nuevo trabajo, curso o titulación y cerrar con `end` los que terminen.
