# 001 · Estructura base y layout responsive — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Inicializar proyecto Astro (plantilla mínima, TypeScript `strict`).
- [ ] Añadir scripts `dev`, `check`, `format`, `build`, `preview` en `package.json`.
- [ ] Instalar y configurar `@astrojs/check`, `typescript`, `prettier`, `prettier-plugin-astro`.
- [ ] Crear `.gitignore` (`node_modules/`, `dist/`, `.astro/`, `.env*`).
- [ ] Crear `src/styles/global.css` con reset, tokens en `:root`, tipografía base y `.container`.
- [ ] Crear `src/layouts/BaseLayout.astro` (`lang="es"`, charset, viewport, título, `<slot />`).
- [ ] Crear `src/components/Header.astro` y `src/components/Footer.astro` vacíos.
- [ ] Crear `src/pages/index.astro` con `<header>`, `<main>` + secciones con `id`, `<footer>`.
- [ ] Crear `src/content/` y `src/assets/`.
- [ ] Comprobar en DevTools a 320px, 768px y 1440px: sin scroll horizontal.
- [ ] Verificar que `dist/` no contiene `<script>` de cliente.
- [ ] Ejecutar `npm run check` y `npm run build` sin errores.
- [ ] Completar las secciones *Archivos / módulos clave* y *Comandos* de `tech-stack.md` si algo cambió.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.
