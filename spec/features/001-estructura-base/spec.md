# 001 · Estructura base y layout responsive

**Estado:** propuesta

## Qué hace

Crea el esqueleto del portafolio: una sola página con las tres piezas que define la misión — **encabezado**, **cuerpo** y **footer** — y los estilos base (colores, tipografía, espaciados) que todas las secciones posteriores reutilizan. El visitante ve una página limpia, legible y bien proporcionada en celular, tableta y computadora, aunque todavía sin contenido real.

## Por qué

Es la base sobre la que se montan todas las demás features. Fijar desde el inicio la estructura semántica, los tokens de diseño y el comportamiento responsive evita rehacer la página después (*Fácil de mantener*) y garantiza que cada sección nueva nazca ya cumpliendo *Se ve bien en cualquier dispositivo*.

## Criterios de aceptación

- [ ] Existe un proyecto Astro con TypeScript `strict` que arranca con `npm run dev` y compila con `npm run build` sin errores.
- [ ] `npm run check` y `npm run format` están configurados y funcionan.
- [ ] La página tiene la estructura `<header>`, `<main>` (con `<section>` vacías con `id` para cada sección del cuerpo) y `<footer>`.
- [ ] `BaseLayout.astro` define `<html lang="es">`, `<meta charset>`, `<meta name="viewport">` y `<title>`.
- [ ] Los colores, tipografías y espaciados están definidos como variables CSS en `:root` en `src/styles/global.css`; ningún componente usa colores fijos.
- [ ] El layout es mobile-first, de una columna, con breakpoints en `48rem` y `64rem` y ancho máximo de contenido ~`72rem`.
- [ ] No hay scroll horizontal a 320px, 768px ni 1440px de ancho.
- [ ] La página generada no incluye JavaScript en el cliente.
- [ ] Existe la carpeta `src/content/` (vacía o con archivos de ejemplo) lista para las features siguientes.

## Fuera de alcance

- Contenido real de cada sección (features 002–006, 009).
- Menú de navegación (feature 011).
- Despliegue (feature 007).
- Metaetiquetas de SEO y Open Graph (feature 014).
- Modo claro/oscuro (backlog).
