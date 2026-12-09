# 007 · Despliegue — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Configurar `site` y `base` en `astro.config.mjs`.
- [ ] Revisar rutas internas para que respeten `BASE_URL`.
- [ ] Crear `.github/workflows/deploy.yml` (build con `check` + deploy a Pages).
- [ ] Activar GitHub Pages con origen "GitHub Actions" en el repositorio.
- [ ] Revisar `profile.json` y el contenido antes de hacerlo público.
- [ ] Hacer push a `main` y comprobar que el workflow termina en verde.
- [ ] Abrir la URL pública y revisar la consola: sin 404.
- [ ] Probar que un `check` fallido no publica.
- [ ] Documentar la URL y los comandos en `README.md`.
- [ ] Actualizar _Despliegue_ en `../../constitution/tech-stack.md` con la URL.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Tras cada push a `main`, confirmar que el workflow terminó en verde.
- [ ] Actualizar la versión de las acciones de GitHub cuando haya avisos de deprecación.
