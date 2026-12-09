# 003 · Presentación personal — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Ampliar `profile.json` con el resumen y una foto opcional, y crear `About.astro` que reciba esos datos por props. Foto con `<Image />` de Astro para que se optimice en el build.

## Implementación

1. Añadir a `src/content/profile.json` el campo `summary` como lista de párrafos (`string[]`) y `photo?` + `photoAlt?`.
2. Actualizar el tipo `Profile` en `src/types.ts`.
3. Si hay foto, guardarla en `src/assets/profile.(jpg|webp)`.
4. Crear `src/components/About.astro`: `<section id="sobre-mi">` con `<h2>`, un `<p>` por párrafo y la foto opcional con `<Image />`.
5. Layout: una columna en móvil; en ≥ `48rem`, foto y texto lado a lado. `max-width: 70ch` para el texto.
6. Montar `About` en `src/pages/index.astro` sustituyendo la sección vacía.

## Decisiones

- **`summary` como array de párrafos** — evita meter HTML en el JSON y permite varios párrafos; se descarta Markdown aquí para no añadir complejidad antes de la feature 008.
- **Foto opcional** — no todo el mundo quiere mostrar foto; la sección debe funcionar sin ella.
- **`<Image />` de Astro** — formatos modernos y tamaños adecuados sin dependencias extra.

## Riesgos

- **Texto demasiado largo** — contradice _Claridad primero_; se limita a 2–4 párrafos cortos y se revisa antes de publicar.
- **Foto pesada** — se mitiga con `<Image />` y un ancho máximo definido.
