# 017 · Enlace al CV en PDF — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Copiar el CV a `public/cv/anderson-velasquez-cv.pdf`.
- [x] Ampliar `cvUrl` en el esquema (ruta de `public/` o URL `https://`).
- [x] Crear `src/lib/cv.ts` con validación de existencia y tamaño. _(Usa `node:fs`; sus tipos se declaran en `src/node-build.d.ts` para no añadir `@types/node`.)_
- [x] Añadir el botón «Descargar CV» en `Header.astro`.
- [x] Probar sin `cvUrl` y con una ruta inexistente. _(Sin `cvUrl` no hay botón; ruta inexistente y URL `http://` rompen el build con mensaje claro.)_
- [x] Comprobar modo oscuro y claro, foco y axe. _(Botón amarillo con texto oscuro, 9:1 en ambos modos; axe sin infracciones.)_
- [x] Comprobar a 320px, 768px y 1440px.
- [x] Registrar la excepción de datos personales en `tech-stack.md` y `CLAUDE.md`.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Al actualizar el CV, reemplazar `public/cv/anderson-velasquez-cv.pdf` (mismo nombre).
