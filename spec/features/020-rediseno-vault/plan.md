# 020 · Rediseño estilo Vault — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Rediseño con CSS y cambios de marcado en los componentes, sin JavaScript ni dependencias. Referencia: usevault.ai (estilo, no marca). Se mantiene el modelo de datos; solo se añaden textos de interfaz en `src/lib/`.

## Implementación

1. Fuentes: Archivo (instancia de ancho 125 % y peso 700, 14,5 KB) y Outfit variable (32 KB), OFL, en `src/assets/fonts/` con sus licencias. Se eliminan los archivos de Instrument Serif.
2. `global.css`: paleta nueva (oscura y clara), `--color-glow`, `--color-line`, fuentes, tamaños; píldora primaria blanca con círculo y flecha; utilidad `.dotted` (panel punteado) y `.glow-card` (tarjeta con borde azul); marco de líneas con cruces.
3. `Nav.astro`: fondo translúcido, nombre en la fuente ancha.
4. `Header.astro`: hero centrado con arco de luz (pseudoelemento con borde y sombra azul), etiqueta de disponibilidad y botones.
5. `Showcase.astro` (nuevo): captura del proyecto destacado en marco brillante, enlazada a su tarjeta.
6. `About.astro`: frase grande con el titular (se mueve desde `Header`), dos columnas con el texto y la tarjeta de perfiles.
7. `Skills.astro`: rejilla de celdas por categoría con filas (logo, nombre, nivel, «Usado en»).
8. `Projects.astro` y `ProjectCard.astro`: índice de títulos y filas texto + captura en panel punteado.
9. `Experience.astro`: pasos numerados con contador CSS y línea vertical.
10. `Footer.astro`: cierre grande en mayúsculas y columnas.

## Decisiones

- **Archivo en vez de Clash Display** — Clash Display (la fuente de la referencia) no es OFL; Archivo a 125 % de ancho es la alternativa libre más cercana. Se sirve una sola instancia estática para no cargar 90 KB de la variable.
- **El titular pasa a «Sobre mí»** — la referencia usa una frase enorme tras el hero; el `<h1>` sigue siendo el nombre.
- **Filas fijas en lugar de pestañas** — las pestañas necesitarían JavaScript; el índice de proyectos son enlaces a anclas.
- **Modo claro se mantiene** — misma estructura con colores claros, porque respeta la preferencia del visitante (feature 016).
- **Flecha de las píldoras con CSS** — `content: "→" / ""` para que los lectores de pantalla no la lean.

## Notas de implementación

- **Fuentes:** la instancia de Archivo se pidió a la API de Google Fonts (`wdth 125, wght 700`, subconjunto latino, 14,5 KB) en lugar de la variable completa de 90 KB. Total de fuentes: 47 KB (antes 43 KB).
- **Arco del encabezado:** un círculo de `max(160%, --arc-min)` del que solo se ve el borde superior, con halo exterior y brillo interior al 16 %; el horizonte es un degradado radial al 22 %. El texto secundario mantiene más de 6:1 sobre el brillo.
- **Forma tras la frase grande:** un cuadrado redondeado girado 45° con borde y brillo azul; el bloque usa `overflow: clip` con `overflow-clip-margin` para no recortar las marcas «+» del marco.
- **Menú en tableta:** el nombre solo aparece desde `64rem`; a `48rem` no cabía en la misma fila que los enlaces.
- **Verde en modo claro:** `#15803d` daba 4,27:1 sobre la pastilla de nivel; se cambió a `#166534` (5,9:1).
- **Logos:** `superficieOscura` de `tech-icons.json` pasa a `#0c0b1c` para que el ajuste a 3:1 se calcule con la nueva superficie.

## Riesgos

- **Texto sobre el brillo azul** — se mide el contraste real en el hero y en el cierre.
- **Captura recursiva** — la captura del portafolio se rehace al terminar para mostrar el diseño nuevo.
