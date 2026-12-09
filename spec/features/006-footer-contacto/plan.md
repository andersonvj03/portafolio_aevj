# 006 · Footer de contacto — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Añadir `email` y `links[]` a `profile.json` y completar `Footer.astro` con esos datos. Iconos como SVG en línea dentro del repositorio, sin librerías externas.

## Implementación

1. Añadir a `src/content/profile.json` los campos `email` y `links` (`{ label, url, icon }`).
2. Actualizar el tipo `Profile` en `src/types.ts`; `icon` como unión cerrada (`github` | `linkedin` | `email` | `web` | …).
3. Crear `src/components/Icon.astro` que devuelve el SVG en línea correspondiente a cada `icon` (con `aria-hidden="true"`).
4. Implementar `src/components/Footer.astro`: llamado a la acción, enlace `mailto:`, lista `<ul>` de enlaces con icono + texto, y `© {año} {nombre}`.
5. Estilos: enlaces con área táctil ≥ 44px, estados `:hover` y `:focus-visible` usando tokens.
6. Pasar `profile` a `Footer` desde `index.astro`.

## Decisiones

- **SVG en línea propios** — sin dependencias de iconos ni peticiones extra (_Simple y rápido_); se descartan librerías como Font Awesome.
- **Icono + texto visible** — más claro y accesible que solo iconos.
- **`mailto:` en lugar de formulario** — no requiere backend, en línea con los límites duros; el formulario queda en el backlog.
- **Datos personales solo en `profile.json`** — lo exige un límite duro del tech stack.

## Riesgos

- **Spam por correo visible** — riesgo aceptado por simplicidad; si llega a ser un problema, se evaluará ofuscación ligera.
- **Logos de marcas** — usar versiones simples y respetar sus guías de marca.
