# 017 · Enlace al CV en PDF — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Copiar el PDF a `public/cv/`, referenciarlo con `cvUrl` en el perfil y mostrar un enlace de descarga con estilo de botón en `Header.astro`. La ruta se valida y el tamaño se calcula en el build. Sin JavaScript ni dependencias.

## Implementación

1. Copiar el CV a `public/cv/anderson-velasquez-cv.pdf` (nombre en `kebab-case`; no coincide con la regla `/*CV*.pdf` del `.gitignore`, que solo excluye el original de la raíz).
2. `src/content.config.ts`: `cvUrl` pasa a aceptar una URL `https://` o una ruta relativa a `public/` terminada en `.pdf`.
3. `src/lib/cv.ts`: `getCvLink(cvUrl)` comprueba con `node:fs` que el archivo exista en `public/` (si es ruta), calcula su tamaño y devuelve `href` (con la base del sitio) y el texto visible.
4. `Header.astro`: enlace con `download`, fondo `--color-highlight` y texto `--color-on-accent`, `min-height: var(--tap-min)`.
5. Pruebas: sin `cvUrl`, con ruta inexistente (debe romper el build), modo claro y oscuro, 320/768/1440px, axe.
6. Documentar la excepción de datos personales en `tech-stack.md` (límites duros) y `CLAUDE.md`.

## Decisiones

- **Publicar el CV tal cual** — decisión explícita del autor, aunque incluye teléfono y correo; se registra como excepción al límite «no escribir datos personales fuera de `profile.json`».
- **En el encabezado** — es la primera pantalla y la acción más buscada por un reclutador después del nombre y el rol.
- **Tamaño calculado en el build** — el texto siempre coincide con el archivo real.

## Notas de implementación

- `cvUrl` se valida con un `.refine()` (no con `union`) para que el mensaje de error sea claro.
- `astro check` no conoce `node:fs` sin `@types/node`; en vez de añadir la dependencia, `src/node-build.d.ts` declara solo `existsSync`, `statSync`, `join` y `process.cwd`.
- El botón usa `--color-highlight` (feature 016), amarillo en ambos modos.

## Riesgos

- **Datos personales públicos** — el teléfono queda accesible para cualquiera (y para bots); el autor puede sustituir el PDF por una versión sin teléfono en cualquier momento.
- **CV desactualizado** — mantenimiento: reemplazar el archivo al actualizar el CV.
