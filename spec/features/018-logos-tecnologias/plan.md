# 018 · Logos de tecnologías — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Guardar en `src/assets/tech-icons.json` el título, el color de marca y el trazado SVG de cada logo (tomados de Simple Icons, CC0), referenciarlos desde `skills.json` con un campo `icon` y dibujarlos en línea en `Skills.astro`. El color de cada logo se decide en el build según su contraste con el fondo de la etiqueta en cada modo.

## Implementación

1. Descargar los SVG de Simple Icons 16.40.0 (una sola vez, fuera del proyecto), extraer solo el atributo `d` tras validar que contiene únicamente comandos de trazado, y escribir `src/assets/tech-icons.json` con `title`, `hex` y `path`.
2. `src/content.config.ts`: campo opcional `icon` (slug) en `skills`.
3. `src/lib/tech-icons.ts`: `getTechIcon(slug)` devuelve trazado y colores por modo; calcula el contraste del color de marca contra la superficie de cada modo y usa `currentColor` si es < 3:1.
4. `src/lib/skills.ts`: `getSkills()` rompe el build si un `icon` no existe.
5. `Skills.astro`: etiqueta con logo (SVG `aria-hidden`, color por variables `--logo-dark`/`--logo-light`) y nombre en texto pequeño; sin logo, igual que antes.
6. Token `--logo-size` en `global.css`.

## Decisiones

- **Sin la dependencia `simple-icons`** — CLAUDE.md pide preferir la opción sin dependencia; un JSON con los trazados usados basta. Añadir un logo nuevo = copiar su trazado y color desde simpleicons.org.
- **Solo el trazado, no el SVG descargado** — los archivos descargados se tratan como datos no confiables: se valida y copia únicamente el atributo `d`.
- **Logo + nombre** — elegido por el autor: algunos logos (Gemini, Apps Script, Astro, Claude) no son reconocibles para todo el mundo.
- **Contraste por modo** — WCAG 1.4.11 pide 3:1 para gráficos; colores como el amarillo de JavaScript (sobre fondo claro) o el negro de GitHub (sobre oscuro) no lo alcanzan y pasan al color del texto.
- **Marcas** — los trazados son CC0, pero los logos son marcas registradas; se usan solo para indicar tecnologías que manejo (uso nominativo habitual).

## Notas de implementación

- **Color ajustado en vez de gris:** con la regla inicial (gris si < 3:1), 7 de 15 logos quedaban grises en modo oscuro. `colorFor()` mezcla el color de marca con blanco (oscuro) o negro (claro) en pasos de 5% hasta alcanzar 3:1; 9 logos conservan su color exacto en modo oscuro y 13 en modo claro.
- **Rejilla de mosaicos:** los grupos con logos (`chips--tiles`) usan una rejilla de columnas iguales (`--logo-chip-min`), con las etiquetas sin logo como mosaicos de texto; la mezcla de tamaños anterior era difícil de escanear.
- `/verificar` marcó como colores fijos las superficies y los colores de ajuste escritos en `src/lib/tech-icons.ts` (el primer despliegue salió antes de corregirlo, sin efecto visible); se movieron a `_contraste` en `tech-icons.json`.
- Los datos están en `src/assets/tech-icons.json` (un único archivo con `title`, `hex` y `path`), en lugar de un SVG por logo más un archivo de colores.

## Ampliación: logos aportados por el autor

- Office 365 y ChatGPT (un color): trazados a `tech-icons.json` con `viewBox` propio; ChatGPT se guarda como lista de 5 trazados (unidos en uno se rellenaban los huecos del nudo) y se recorta al símbolo, sin la palabra «ChatGPT».
- Java, C# y SQL (varios colores): limpiados una vez con Python (lista blanca, `style` convertido a atributos, sin `<title>`/`<style>`); a Java se le quitó el fondo blanco y la palabra «Java», y a SQL la palabra «SQL». Se renderizan con `set:html` tras validarlos en el build (`parseMultiSvg()`).
- Sin ajuste de contraste en los de varios colores: no se puede sin desfigurarlos (p. ej. el blanco de C# va sobre morado); son decorativos, el nombre visible identifica la tecnología.
- Marcas: Oracle, Microsoft y OpenAI restringen el uso de sus logos (por eso no están en Simple Icons); el autor decidió usarlos para indicar tecnologías que maneja.

## Riesgos

- **Superficies duplicadas** — `src/lib/tech-icons.ts` necesita los valores de `--color-surface` de cada modo para calcular el contraste; se documenta que deben coincidir con `global.css`.
- **Sección más alta en móvil** — las etiquetas con logo son más grandes; se revisa a 320px.
