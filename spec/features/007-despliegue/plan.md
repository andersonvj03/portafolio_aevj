# 007 · Despliegue — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Usar la acción oficial de Astro para GitHub Pages (`withastro/action`) en un workflow de GitHub Actions, con `site` y `base` configurados en `astro.config.mjs` según el nombre del repositorio.

## Implementación

1. Configurar `site` en `astro.config.mjs` (`https://<usuario>.github.io`) y `base` (`/<repo>`), salvo que el repositorio sea `<usuario>.github.io`, en cuyo caso `base` no se usa.
2. Revisar que todas las rutas internas usen `import.meta.env.BASE_URL` o imports de Astro (no rutas absolutas fijas) — `BaseLayout.astro`, componentes con enlaces a `public/`.
3. Crear `.github/workflows/deploy.yml` con dos jobs:
   - `build`: checkout, `withastro/action` (Node 24), que instala, compila y sube el artefacto; añadir un paso previo `npm run check`.
   - `deploy`: `actions/deploy-pages` con permisos `pages: write` e `id-token: write`.
4. Disparadores: `push` a `main` y `workflow_dispatch`.
5. En la configuración del repositorio en GitHub: _Settings → Pages → Source: GitHub Actions_.
6. Hacer push, revisar la ejecución y abrir la URL publicada.
7. Crear/actualizar `README.md` con la URL y los comandos; actualizar la sección _Despliegue_ de `tech-stack.md`.

## Decisiones

- **GitHub Pages** — gratuito, integrado con el repositorio y suficiente para un sitio estático; lo fija el tech stack. Se descartan Netlify/Vercel para no añadir otra cuenta.
- ~~**`withastro/action`**~~ → **workflow paso a paso con acciones oficiales de GitHub** (`checkout`, `setup-node`, `upload-pages-artifact`, `deploy-pages`) — _cambio durante la implementación_: `withastro/action@v6` instala con `npm install` y la última versión de npm, mientras que la spec exige `npm ci` y `npm run check` antes del build. Escribirlo a mano son pocas líneas y respeta exactamente el `package-lock.json`.
- **`check` antes de publicar** — un contenido inválido nunca llega a producción.

## Riesgos

- **`base` mal configurado** → CSS e imágenes con 404; se mitiga probando con `npm run preview` y revisando la consola en la URL publicada.
- **Permisos del workflow** — sin `pages: write` el despliegue falla; se declaran explícitamente.
- **Datos personales públicos** — todo lo que está en el repositorio será público; revisar `profile.json` antes del primer despliegue.
