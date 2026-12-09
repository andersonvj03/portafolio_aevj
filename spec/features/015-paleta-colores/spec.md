# 015 · Paleta de colores

**Estado:** implementado ✅

## Qué hace

Cambia los colores provisionales del sitio por una paleta definitiva en **tema oscuro**: fondo gris oscuro (`#2B2D31`), texto gris claro (`#D9DADC`) y amarillo (`#FFC93C`) como color de acento en enlaces, rol, marcadores y foco. La estructura, la tipografía y el contenido no cambian.

## Por qué

Da al portafolio una identidad visual propia y reconocible, elegida por el autor. Como todos los componentes usan los tokens de `:root` (feature 001), el cambio se concentra en un solo archivo, lo que demuestra el principio _Fácil de mantener_.

## Criterios de aceptación

- [x] Los tokens de color de `:root` en `src/styles/global.css` usan la paleta: `--color-bg` `#2B2D31`, `--color-text` `#D9DADC` y `--color-accent` `#FFC93C`, más tonos derivados para superficie, texto secundario y bordes.
- [x] Ningún componente define colores fijos; todo sale de los tokens.
- [x] Todo el texto cumple contraste WCAG AA (≥ 4.5:1) sobre el fondo en el que aparece, incluido el texto secundario sobre las superficies.
- [x] El foco con teclado (`:focus-visible`) es visible sobre el fondo y sobre las superficies.
- [x] Los controles del navegador (barras de desplazamiento, etc.) se muestran en modo oscuro (`color-scheme: dark`).
- [x] Todas las secciones se ven correctamente a 320px, 768px y 1440px.

## Fuera de alcance

- Alternar entre modo claro y oscuro (backlog: «Añadir modo claro»).
- Cambios de tipografía, maquetación o contenido.
- Favicon e imagen Open Graph con los nuevos colores (feature 014).
