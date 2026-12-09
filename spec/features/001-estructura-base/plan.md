# 001 · Estructura base y layout responsive — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Inicializar un proyecto Astro mínimo (plantilla vacía) con TypeScript estricto y crear el layout base con HTML semántico y CSS propio basado en tokens. Todo es estático y sin JavaScript en el cliente, en línea con *Simple y rápido* y con el tech stack.

## Implementación

1. Inicializar el proyecto con `npm create astro@latest` (plantilla *minimal*, TypeScript *strict*) en la raíz del repositorio — `package.json`, `astro.config.mjs`, `tsconfig.json`.
2. Añadir los scripts `dev`, `check`, `format`, `build` y `preview` en `package.json`; instalar `@astrojs/check`, `typescript`, `prettier` y `prettier-plugin-astro` como dependencias de desarrollo — `.prettierrc`.
3. Crear `src/styles/global.css` con: reset mínimo, tokens en `:root` (`--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-accent`, `--font-sans`, `--font-size-*`, `--space-*`, `--radius`, `--content-max`) y estilos base de tipografía (tamaño base 16px, `system-ui`).
4. Crear `src/layouts/BaseLayout.astro` con `<html lang="es">`, `<head>` (charset, viewport, título por prop) e import de `global.css`; un `<slot />` en el `<body>`.
5. Crear los componentes vacíos `src/components/Header.astro` y `src/components/Footer.astro`, y una utilidad de contenedor (`.container` en `global.css`) con `max-width: var(--content-max)` y padding lateral.
6. Crear `src/pages/index.astro` que usa `BaseLayout` y compone `Header`, `<main>` con `<section id="sobre-mi">`, `id="habilidades"`, `id="proyectos"`, `id="experiencia"` y `Footer`.
7. Definir los breakpoints (`48rem`, `64rem`) en `global.css` y comprobar el comportamiento a 320, 768 y 1440px.
8. Crear `src/content/` y `src/assets/` con un `.gitkeep`; añadir `.gitignore` (`node_modules/`, `dist/`, `.astro/`, `.env*`).

## Decisiones

- **Astro con plantilla mínima** — genera HTML estático sin JS por defecto; se descarta HTML puro porque más adelante se necesita cargar contenido desde datos (feature 008) y optimizar imágenes (feature 013).
- **CSS propio con custom properties** — sin frameworks CSS, como fija el tech stack; los tokens dejan preparado el modo claro/oscuro del backlog.
- **Mobile-first** — se escribe primero el estilo de celular y se amplía con `min-width`, que es lo más simple para una página de una columna.
- **IDs de sección en español** (`sobre-mi`, `proyectos`…) — son visibles en la URL al navegar con anclas, por lo que siguen el idioma del contenido.

## Riesgos

- **Elegir tokens prematuros** — los colores definitivos pueden cambiar; se mitiga centralizándolos en `:root` para cambiarlos en un solo lugar.
- **Dependencias innecesarias** — la plantilla de Astro puede proponer integraciones; se instalan solo las listadas aquí.
