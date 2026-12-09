# 007 · Despliegue — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Configurar `site` y `base` en `astro.config.mjs`.
- [x] Revisar rutas internas para que respeten `BASE_URL`.
- [x] Crear `.github/workflows/deploy.yml` (build con `check` + deploy a Pages).
- [ ] Activar GitHub Pages con origen "GitHub Actions" en el repositorio.
- [x] Revisar `profile.json` y el contenido antes de hacerlo público.
- [ ] Hacer push a `main` y comprobar que el workflow termina en verde.
- [ ] Abrir la URL pública y revisar la consola: sin 404.
- [ ] Probar que un `check` fallido no publica.
- [x] Documentar la URL y los comandos en `README.md`.
- [x] Actualizar _Despliegue_ en `../../constitution/tech-stack.md` con la URL.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Tras cada push a `main`, confirmar que el workflow terminó en verde.
- [ ] Actualizar la versión de las acciones de GitHub cuando haya avisos de deprecación.
