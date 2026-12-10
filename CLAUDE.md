# Portafolio personal

Sitio web estático de una sola página que muestra quién soy, mis habilidades y mis proyectos, y cómo contactarme. Está dirigido a reclutadores, empresas, posibles clientes y la comunidad de desarrollo.

## Stack

- Lenguaje: TypeScript estricto, HTML semántico y CSS propio (variables CSS, sin frameworks CSS).
- Framework / runtime: Astro (generador de sitio estático) con Node 24 LTS (Astro exige ≥ 22.23.4 y solo versiones pares) solo para desarrollo y build. Sin JavaScript en el cliente por defecto.
- Contenido: archivos JSON en `src/content/`, validados con Content Collections y esquemas Zod (`src/content.config.ts`).
- Base de datos: no hay. Todo el contenido vive en el repositorio.
- Tests: no hay suite de tests. Se valida con `npm run check`, revisión manual a 320px / 768px / 1440px y Lighthouse (objetivo ≥ 90 en cada categoría).
- Despliegue: GitHub Pages mediante GitHub Actions al hacer push a `main`.

## Comandos

- `npm run dev` — arranca el entorno local en `http://localhost:4321/portafolio_aevj/`
- `npm run check` — revisa tipos y valida el contenido (debe pasar antes de cada commit)
- `npm run format` — formatea con Prettier (antes de cada commit)
- `npm run build` — compila el sitio estático en `dist/` (debe pasar antes de hacer merge a `main`)
- `npm run preview` — sirve localmente el build de producción

## Estructura del proyecto

- `spec/constitution/` — misión, roadmap y tech stack: la fuente de verdad del proyecto.
- `spec/features/NNN-nombre/` — una carpeta por feature con `spec.md`, `plan.md` y `tasks.md`.
- `spec/features/NNN-nombre-feature/` — plantilla para crear features nuevas (no se modifica).
- `.claude/skills/` — skills del proyecto: `verificar` (comando `/verificar`) y `frontend-design`.
- `src/pages/index.astro` — la única página; compone encabezado, cuerpo y footer.
- `src/layouts/` — `BaseLayout.astro` con `<html>`, `<head>` y estilos globales.
- `src/components/` — un componente por sección (`Header`, `About`, `Skills`, `Projects`, `ProjectCard`, `Experience`, `Footer`, `Nav`) más los auxiliares `Icon` y `SEO`.
- `src/lib/` — lógica que corre en el build: carga, orden, agrupación y validación de datos.
- `src/content/` — contenido editable: `profile.json`, `skills.json`, `projects/` (un JSON por proyecto) y `experience.json`.
- `src/content.config.ts` — esquemas Zod del contenido; los tipos se infieren de ellos (no hay tipos manuales).
- `src/styles/global.css` — tokens de diseño, reset y estilos base.
- `src/assets/` — imágenes optimizadas por Astro. `public/` — favicon, imagen Open Graph, `robots.txt` y el CV en `public/cv/`.

## Convenciones

- Contenido visible en español; código, nombres de archivo y variables en inglés. Los `id` de sección van en español (`sobre-mi`, `proyectos`…).
- Componentes en `PascalCase.astro`; variables y funciones en `camelCase`; archivos de contenido y carpetas en `kebab-case`.
- Los componentes reciben los datos por props y no contienen texto de contenido fijo: todo sale de `src/content/`.
- Un dato inválido debe romper el build con un mensaje claro (archivo + campo), nunca publicarse roto.
- Todo proyecto necesita al menos `demoUrl`, `repoUrl` o `image`; toda imagen necesita su `alt`.
- Las tecnologías de un proyecto deben coincidir exactamente con un `name` de `skills.json`.
- Estilos solo con los tokens de `:root`; diseño mobile-first con breakpoints en `48rem` y `64rem`; contraste WCAG AA.
- HTML semántico con un solo `<h1>` (el nombre). Enlaces externos con `target="_blank"` y `rel="noopener noreferrer"`.
- Animaciones y desplazamiento suave solo dentro de `prefers-reduced-motion: no-preference`.
- Imágenes con `<Image />` o `<Picture />` de Astro y `loading="lazy"` fuera de la primera pantalla.

## No hagas

- No añadas backend, base de datos, login, panel de administración, comentarios, pagos ni blog (ver _Qué NO es_ en la misión).
- No instales dependencias de npm sin avisar y justificarlo en el `plan.md` de la feature; prefiere siempre la opción sin dependencia.
- No añadas frameworks de UI en el cliente (React, Vue…) ni frameworks CSS (Tailwind, Bootstrap…).
- No añadas JavaScript en el cliente si se puede resolver con HTML/CSS.
- No uses trackers ni analíticas que requieran banner de cookies.
- No escribas datos personales (correo, teléfono) fuera de `src/content/profile.json`. Única excepción, autorizada por el autor (feature 017): el CV publicado en `public/cv/`, que incluye teléfono y correo.
- No subas archivos `.env*` ni secretos al repositorio.
- No uses colores ni tamaños fijos en los componentes; usa los tokens.
- No uses `any` en TypeScript sin justificarlo.
- No modifiques `spec/features/NNN-nombre-feature/`: es la plantilla.
- No implementes funcionalidades que no estén en la `spec.md` de la feature en curso; lo demás va al backlog del roadmap.

## Flujo de trabajo

- Trabaja feature por feature en el orden de `spec/constitution/roadmap.md`, con una sola feature en curso a la vez.
- Antes de escribir código, lee la `spec.md`, el `plan.md` y el `tasks.md` de la feature. Si no existen, créalos primero a partir de la plantilla.
- Antes de una tarea no trivial, propón un plan y espera mi OK.
- Marca `[x]` en `tasks.md` y en los criterios de aceptación de `spec.md` a medida que se cumplan.
- Al terminar una feature: ejecuta `/verificar` (incluye `npm run check` y `npm run build`) y resuelve sus bloqueos; después cambia el estado en su `spec.md` a "implementado ✅", muévela a "Hecho" en el roadmap y actualiza `tech-stack.md` si cambiaron archivos, comandos o el modelo de datos.
- Una tarea a la vez; al terminar, dime qué cambiaste para que lo revise.
- Si no estás seguro al 80%, pregunta. No inventes.

## Documentación

- [`spec/constitution/mission.md`](spec/constitution/mission.md) — qué construimos, para quién, principios y qué NO es.
- [`spec/constitution/roadmap.md`](spec/constitution/roadmap.md) — orden y estado de las features.
- [`spec/constitution/tech-stack.md`](spec/constitution/tech-stack.md) — stack, modelo de datos, convenciones, estilo visual y límites duros (gana en caso de conflicto con este archivo).
- [`spec/features/`](spec/features/) — especificación, plan y tareas de cada feature.
- [Documentación de Astro](https://docs.astro.build) — consulta la versión instalada antes de usar APIs de contenido o imágenes.
- Context7 (MCP, configurado en `.mcp.json`) — úsalo para consultar la documentación de Astro, Zod y TypeScript antes de usar sus APIs, indicando la versión instalada en `package.json`.
