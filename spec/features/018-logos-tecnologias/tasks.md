# 018 · Logos de tecnologías — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Descargar los logos de Simple Icons y crear `src/assets/tech-icons.json` (solo trazados validados).
- [x] Añadir el campo `icon` al esquema de `skills` y a `skills.json`.
- [x] Crear `src/lib/tech-icons.ts` (logo y color por modo según contraste).
- [x] Validar en `getSkills()` que cada `icon` exista.
- [x] Mostrar logo + nombre en `Skills.astro`.
- [x] Probar un `icon` inexistente. _(`"pyton"` rompe el build: `skills.json → "python" → icon: "pyton" no existe…`.)_
- [x] Comprobar contraste de cada logo en ambos modos, 320/768/1440px y axe. _(Los 15 logos ≥ 3:1 en ambos modos; axe sin infracciones; sin desbordes.)_
- [x] Actualizar `tech-stack.md`, `README.md` y la nota de la spec 004.
- [x] Ejecutar `npm run check` y `npm run build`.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Ampliación (logos aportados por el autor)

- [x] Limpiar los SVG de Java, C# y SQL y validarlos en el build con lista blanca.
- [x] Pasar Office 365 y ChatGPT a `tech-icons.json` (con `viewBox` y varios trazados).
- [x] Probar SVG con `<script>`, `onload`, `style`, `<image>` y slug duplicado: los cinco rompen el build.
- [x] Revisar ambos modos, 320/768/1440px y axe (0 infracciones).

## Mantenimiento (checklist recurrente)

- [ ] Al añadir una tecnología con logo en Simple Icons, copiar su trazado y color a `tech-icons.json` y poner su slug en `icon`.
