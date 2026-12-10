# 016 · Modo claro — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Añadir el bloque `prefers-color-scheme: light` con los tokens claros y `color-scheme: light`.
- [x] Medir el contraste de todo el texto en modo claro. _(6 combinaciones en la página: mínimo 5,94:1, acento sobre el fondo.)_
- [x] Comprobar foco con teclado y «Saltar al contenido» en modo claro. _(«Saltar al contenido» quedaba con texto oscuro sobre ámbar: se creó `--color-highlight`, amarillo en ambos modos.)_
- [x] Comprobar ambos modos a 320px, 768px y 1440px.
- [x] Pasar axe en modo claro. _(0 infracciones; 3 «incompletos» de contraste en las fechas junto al marcador, falso positivo ya conocido: 6,46:1.)_
- [x] Actualizar _Estilo visual_ en `tech-stack.md` y el backlog del roadmap.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Al añadir un color nuevo, definirlo en ambos modos y comprobar su contraste.
