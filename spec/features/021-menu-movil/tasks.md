# 021 · Menú hamburguesa en móvil — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Añadir «Menú» a `navLabels` en `sections.ts`.
- [x] `Nav.astro`: barra móvil con nombre y `<details>`, lista en línea desde `48rem`.
- [x] Ajustar `--nav-height` en `global.css`.
- [x] Comprobar teclado, axe en ambos modos y 320/375/768/1440px. _(Tab llega al botón, Intro/Espacio abren y cierran, Tab recorre los enlaces del panel; axe: 0 infracciones en ambos modos con el menú abierto y cerrado; barra de 90px → 53px en móvil; sin desbordamiento a 320px; 61px y sin botón desde 48rem.)_
- [x] Actualizar `tech-stack.md`.
- [x] Ejecutar `npm run check`, `npm run build` y `/verificar`. _(0 FAIL; WARN justificados: `30em` de la media query del menú y animaciones dentro de `prefers-reduced-motion`.)_
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.
