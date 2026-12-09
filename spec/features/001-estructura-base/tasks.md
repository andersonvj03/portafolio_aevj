# 001 · Estructura base y layout responsive — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Inicializar proyecto Astro (plantilla mínima, TypeScript `strict`).
- [x] Añadir scripts `dev`, `check`, `format`, `build`, `preview` en `package.json`.
- [x] Instalar y configurar `@astrojs/check`, `typescript`, `prettier`, `prettier-plugin-astro`.
- [x] Crear `.gitignore` (`node_modules/`, `dist/`, `.astro/`, `.env*`).
- [x] Crear `src/styles/global.css` con reset, tokens en `:root`, tipografía base y `.container`.
- [x] Crear `src/layouts/BaseLayout.astro` (`lang="es"`, charset, viewport, título, `<slot />`).
- [x] Crear `src/components/Header.astro` y `src/components/Footer.astro` vacíos.
- [x] Crear `src/pages/index.astro` con `<header>`, `<main>` + secciones con `id`, `<footer>`.
- [x] Crear `src/content/` y `src/assets/`.
- [x] Comprobar en DevTools a 320px, 768px y 1440px: sin scroll horizontal.
- [x] Verificar que `dist/` no contiene `<script>` de cliente.
- [x] Ejecutar `npm run check` y `npm run build` sin errores.
- [x] Completar las secciones _Archivos / módulos clave_ y _Comandos_ de `tech-stack.md` si algo cambió.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.
