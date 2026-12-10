# 019 · Rediseño visual — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Descargar Instrument Serif (normal y cursiva, `woff2`) y su licencia OFL.
- [x] Tokens, tipografía, píldoras y marco de líneas en `global.css`.
- [x] `headline` y `availability` en esquema, `profile.json` y `src/lib/headline.ts`.
- [x] Rediseñar `Header.astro` (disponibilidad, titular, botones, haz de luz).
- [x] Ajustar `Nav.astro`, `ProjectCard.astro`, `Experience.astro` y `Footer.astro`.
- [x] Animación de entrada solo con CSS y `prefers-reduced-motion`.
- [x] Comprobar contraste en ambos modos, 320/768/1440px y axe. _(axe: 0 infracciones en ambos modos. El haz de luz bajó del 16 % al 10 %: con 16 % el texto secundario quedaba en 4,08:1 en su centro; con 10 %, 4,73:1 en oscuro y 6,1:1 en claro. Los «incompletos» de axe se deben a los degradados y a las cruces del marco, que axe no puede medir.)_
- [x] Actualizar `tech-stack.md` (estilo visual, modelo de datos, archivos).
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Medición tras el rediseño

- Lighthouse (PageSpeed Insights, móvil, ejecutado por el autor el 2026-12-10): Rendimiento 100, Accesibilidad 100, Prácticas recomendadas 100, SEO 100. La fuente web (43 KB) no afectó al rendimiento.
