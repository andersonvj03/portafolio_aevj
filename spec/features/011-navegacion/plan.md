# 011 · Navegación interna — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Una barra de navegación `position: sticky` con anclas a los `id` de las secciones, desplazamiento suave con CSS (`scroll-behavior`) y `scroll-margin-top` en las secciones. En móvil los enlaces caben en una o dos filas compactas, sin menú hamburguesa ni JavaScript.

## Implementación

1. Definir la lista de secciones (`{ id, label }`) en `src/lib/sections.ts` para reutilizarla en el menú y en `index.astro`.
2. Añadir `id="contacto"` al `<footer>`.
3. Crear `src/components/Nav.astro`: `<nav aria-label="Principal">` con `<ul>` de enlaces a `#<id>`; el nombre a la izquierda como enlace a `#top` en pantallas ≥ `48rem`.
4. Integrar `Nav` en la parte superior de la página (barra sticky independiente del encabezado de presentación de la feature 002).
5. En `global.css`: `html { scroll-behavior: smooth }` dentro de `@media (prefers-reduced-motion: no-preference)`, y `section[id], footer[id] { scroll-margin-top: <alto del nav> }` mediante un token `--nav-height`.
6. Estilos móviles: tipografía compacta, `flex-wrap` o scroll horizontal solo dentro del `<nav>`, área táctil ≥ 44px; fondo con `--color-bg` para que el contenido no se lea por detrás.

## Decisiones

- **Sin menú hamburguesa** — con 5 enlaces cortos caben en móvil; evita JavaScript y un paso extra para el usuario (*Simple y rápido*). Se descarta el menú desplegable.
- **Desplazamiento suave con CSS** — sin librerías ni scripts.
- **Lista de secciones centralizada** — añadir una sección nueva solo requiere tocar un lugar (*Fácil de mantener*).

## Riesgos

- **El nav fijo tapa contenido** — se mitiga con `scroll-margin-top` y un `--nav-height` compartido.
- **No caben los enlaces en pantallas muy estrechas** — permitir scroll horizontal solo dentro del `<nav>` como último recurso.
