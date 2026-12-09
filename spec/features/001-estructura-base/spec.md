# 001 · Estructura base y layout responsive

**Estado:** implementado ✅

## Qué hace

Crea el esqueleto del portafolio: una sola página con las tres piezas que define la misión — **encabezado**, **cuerpo** y **footer** — y los estilos base (colores, tipografía, espaciados) que todas las secciones posteriores reutilizan. El visitante ve una página limpia, legible y bien proporcionada en celular, tableta y computadora, aunque todavía sin contenido real.

## Por qué

Es la base sobre la que se montan todas las demás features. Fijar desde el inicio la estructura semántica, los tokens de diseño y el comportamiento responsive evita rehacer la página después (_Fácil de mantener_) y garantiza que cada sección nueva nazca ya cumpliendo _Se ve bien en cualquier dispositivo_.

## Criterios de aceptación

- [x] Existe un proyecto Astro con TypeScript `strict` que arranca con `npm run dev` y compila con `npm run build` sin errores.
- [x] `npm run check` y `npm run format` están configurados y funcionan.
- [x] La página tiene la estructura `<header>`, `<main>` (con `<section>` vacías con `id` para cada sección del cuerpo) y `<footer>`.
- [x] `BaseLayout.astro` define `<html lang="es">`, `<meta charset>`, `<meta name="viewport">` y `<title>`.
- [x] Los colores, tipografías y espaciados están definidos como variables CSS en `:root` en `src/styles/global.css`; ningún componente usa colores fijos.
- [x] El layout es mobile-first, de una columna, con breakpoints en `48rem` y `64rem` y ancho máximo de contenido ~`72rem`.
- [x] No hay scroll horizontal a 320px, 768px ni 1440px de ancho.
- [x] La página generada no incluye JavaScript en el cliente.
- [x] Existe la carpeta `src/content/` (vacía o con archivos de ejemplo) lista para las features siguientes.

## Fuera de alcance

- Contenido real de cada sección (features 002–006, 009).
- Menú de navegación (feature 011).
- Despliegue (feature 007).
- Metaetiquetas de SEO y Open Graph (feature 014).
- Modo claro/oscuro (backlog).
