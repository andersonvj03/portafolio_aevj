# 021 · Menú hamburguesa en móvil — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Solo HTML y CSS en `Nav.astro`. Un `<details>` con `<summary>` hace de botón «Menú» en móvil; la lista de enlaces se renderiza dos veces (dentro del `<details>` para móvil y en línea para tableta y computadora) y cada versión se oculta con `display: none` fuera de su rango, así nunca se leen dos veces.

## Implementación

1. `sections.ts`: texto «Menú» en `navLabels`.
2. `Nav.astro`: nombre visible también en móvil; `<details class="menu">` con `<summary>` (icono de tres líneas con CSS que pasa a ✕ con `[open]`) y el panel bajo la barra; lista en línea solo desde `48rem`.
3. `global.css`: `--nav-height` de una fila también en móvil.

## Decisiones

- **`<details>` en lugar de JavaScript** — CLAUDE.md prohíbe JavaScript en el cliente si se resuelve con HTML/CSS. Contrapartida aceptada por el autor: el panel no se cierra solo al tocar un enlace.
- **Lista duplicada** — un `<details>` cerrado no deja mostrar su contenido con CSS en todos los navegadores, así que la versión de escritorio es una lista aparte.
- **Nombre en la barra móvil** — llena la fila y sirve para volver arriba; entre `48rem` y `64rem` sigue oculto porque no cabe con los enlaces (feature 020).

## Riesgos

- **Panel abierto tras saltar** — queda sobre el contenido hasta cerrarlo; se limita su alto y se deja el botón visible.
