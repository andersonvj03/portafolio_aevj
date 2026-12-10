# 019 · Rediseño visual — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Rediseño con CSS y pequeños cambios de marcado, sin JavaScript ni dependencias. Referencias: bradleyziffer.com (titular serif con frase resaltada, píldoras, tabla de experiencia, mucho aire) y danielsun.space (marco de líneas finas con marcas en las esquinas, haz de luz, indicador de disponibilidad, cierre grande). Se toman ideas, no diseño: el sitio sigue siendo oscuro por defecto con el amarillo propio.

## Implementación

1. Fuente: Instrument Serif (OFL) normal y cursiva en `src/assets/fonts/` (Vite las procesa con la `base`), con su `OFL.txt`; `@font-face` con `font-display: swap`.
2. `global.css`: tokens de tipografía (`--font-display`, tamaños fluidos), `--radius-pill`, `--color-frame`, `--color-success` (punto de disponibilidad) en ambos modos; pila sans del sistema empezando por Arial/Liberation; clases `.pill` y `.pill--primary`; marco de líneas en `.section > .container` desde `64rem`; títulos `<h2>` en serif; animación de entrada.
3. Contenido: `headline` (con la frase resaltada entre `*asteriscos*`) y `availability` en `profile.json` y en el esquema; `src/lib/headline.ts` separa el titular en segmentos (sin HTML en el JSON).
4. `Header.astro`: disponibilidad, nombre, titular, rol, frase y botones; haz de luz con un degradado CSS.
5. `Nav.astro`: «Contacto» como píldora.
6. `ProjectCard.astro`: título en serif y tecnologías en píldora.
7. `Experience.astro`: tabla en ≥ `48rem` (rejilla de 3 columnas con líneas finas), apilada en móvil.
8. `Footer.astro`: «¿Hablamos?» grande, disponibilidad y correo destacado.

## Decisiones

- **Una familia serif autoalojada** — el tech-stack permite una fuente web en `woff2`; se interpreta como una familia con sus dos estilos (normal y cursiva, 43 KB en total).
- **Nombre como `<h1>`** — se mantiene la convención; el titular es un `<p>` destacado.
- **Frase resaltada con `*…*`** — evita HTML en el contenido.
- **Sin animaciones al hacer scroll** — requerirían JavaScript; una sola entrada al cargar.

## Notas de implementación

- **Haz de luz al 10 %:** con 16 % el texto secundario bajaba a 4,08:1 en el centro del haz (modo oscuro); al 10 % el peor caso es 4,73:1.
- **Marco de líneas:** desde `64rem`, `.section` pierde su `padding-block` (pasa al `.container`) para que las líneas verticales cubran toda la sección; encabezado y footer replican el marco.
- **Experiencia:** la línea de tiempo con marcadores se sustituye por filas de tabla; se elimina `--marker-size`.
- **Pila sans:** empieza por las fuentes de Apple/Windows/Android y `Arial`/`Liberation Sans`, con `system-ui` al final, porque en el Linux del autor `system-ui` se mostraba como una fuente monoespaciada.
- La animación de entrada (`.rise-in`, escalonada con `--rise-step`) solo se aplica al encabezado.

## Riesgos

- **Texto sobre el haz de luz** — el degradado es tenue; se mide el contraste real.
- **Marco de líneas en móvil** — se limita a ≥ `64rem` para no estrechar el contenido.
