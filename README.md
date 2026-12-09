# Portafolio personal

Sitio web estático de una sola página que muestra quién soy, mis habilidades, mis proyectos y cómo contactarme.

**Sitio publicado:** https://andersonvj03.github.io/portafolio_aevj/

## Stack

- [Astro](https://astro.build) con TypeScript estricto, HTML semántico y CSS propio.
- Sin JavaScript en el cliente.
- Contenido en archivos JSON dentro de `src/content/`.
- Publicación en GitHub Pages con GitHub Actions.

## Requisitos

- Node 24 LTS (Astro exige Node ≥ 22.23.4).

## Comandos

| Comando           | Qué hace                                                  |
| ----------------- | --------------------------------------------------------- |
| `npm ci`          | Instala las dependencias exactas del `package-lock.json`. |
| `npm run dev`     | Entorno local en `http://localhost:4321/portafolio_aevj/` |
| `npm run check`   | Revisa tipos y contenido.                                 |
| `npm run format`  | Formatea el código con Prettier.                          |
| `npm run build`   | Compila el sitio estático en `dist/`.                     |
| `npm run preview` | Sirve localmente el build de producción.                  |

## Editar el contenido

Todo el contenido vive en `src/content/`; no hace falta tocar componentes:

- `profile.json` — nombre, rol, presentación, correo y perfiles.
- `skills.json` — habilidades por categoría.
- `projects/<slug>.json` — un archivo por proyecto (capturas en `src/assets/projects/`).

Un dato inválido rompe el build con un mensaje que indica el archivo y el campo.

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: `npm ci`, `npm run check` y `npm run build`, y publica `dist/` en GitHub Pages. Si alguno de esos pasos falla, no se publica nada. También se puede lanzar a mano desde la pestaña **Actions**.

## Documentación

La especificación del proyecto está en [`spec/`](spec/): misión, roadmap, tech stack y una carpeta por feature.
