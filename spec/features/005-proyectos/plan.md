# 005 · Proyectos y trabajos — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Un archivo JSON por proyecto en `src/content/projects/`, cargados en el build con `import.meta.glob`, ordenados y renderizados con un componente de tarjeta reutilizable. Imágenes en `src/assets/projects/` optimizadas con `<Image />`.

## Implementación

1. Crear `src/content/projects/<slug>.json` por proyecto con los campos del modelo: `title`, `slug`, `summary`, `contribution`, `technologies[]`, `image?`, `imageAlt?`, `demoUrl?`, `repoUrl?`, `featured`, `order`.
2. Añadir el tipo `Project` en `src/types.ts`.
3. Crear `src/lib/projects.ts` con `getProjects()`: carga los JSON con `import.meta.glob`, resuelve la imagen desde `src/assets/projects/` y ordena (`featured` primero, luego `order`).
4. Añadir en `getProjects()` una comprobación que lance un error en el build si un proyecto no tiene ni `demoUrl`, ni `repoUrl`, ni `image`, o si tiene `image` sin `imageAlt`.
5. Crear `src/components/ProjectCard.astro`: `<article>` con imagen opcional, `<h3>`, resumen, "Mi aporte", lista de tecnologías (`<ul>`) y enlaces.
6. Crear `src/components/Projects.astro`: `<section id="proyectos">`, `<h2>` y rejilla CSS Grid de `ProjectCard` (`repeat(auto-fill, minmax(18rem, 1fr))`).
7. Montar `Projects` en `index.astro`.

## Decisiones

- **Un archivo por proyecto** — lo fija el tech stack; añadir un proyecto = añadir un archivo, cumpliendo *Fácil de mantener*.
- **`import.meta.glob` ahora, Content Collections después** — la feature 008 migrará a colecciones con Zod sin cambiar el formato de los archivos.
- **Error en el build si falta prueba** — hace cumplir *Mostrar, no solo decir* en lugar de confiar en la memoria.
- **`contribution` separado de `summary`** — la misión pide explicar "qué aporté", especialmente en proyectos de equipo.

## Riesgos

- **Enlaces rotos (demos caídas)** — revisar enlaces periódicamente (ver mantenimiento).
- **Capturas pesadas** — se mitiga con `<Image />` y `sizes` adecuados; se refuerza en la feature 013.
- **Demasiados proyectos** — priorizar calidad con `featured` y `order`.
