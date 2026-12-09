# 015 · Paleta de colores — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Sustituir los valores de los tokens de color en `:root` por la paleta elegida, derivar los tonos intermedios que faltan (superficie, texto secundario, bordes) y comprobar el contraste de cada combinación en uso. Sin tocar componentes: todos leen los tokens.

## Implementación

1. `src/styles/global.css`: `--color-bg: #2B2D31`, `--color-text: #D9DADC`, `--color-accent: #FFC93C`.
2. Tonos derivados en el mismo archivo: `--color-surface: #35373C` (tarjetas, encabezado y footer), `--color-text-muted: #A9ABB0`, `--color-border: #45474D` y `--color-on-accent: #2B2D31` (texto sobre amarillo).
3. Añadir `color-scheme: dark` en `:root` para los controles nativos.
4. Calcular el contraste de cada par texto/fondo en uso y revisar todas las secciones a 320, 768 y 1440px.
5. Actualizar _Estilo visual_ en `tech-stack.md` y el backlog del roadmap.

## Decisiones

- **Tema oscuro** — el amarillo solo alcanza AA sobre fondo oscuro (8,98:1 sobre `#2B2D31`); sobre gris claro (1,10:1) o blanco (1,54:1) no se lee, así que un tema claro con esta paleta no cumpliría la constitución.
- **Solo colores** — la paleta viene de una referencia visual externa; se adoptan los colores, no su diseño ni maquetación.
- **Tonos derivados propios** — la paleta tiene tres colores; superficie, texto secundario y bordes se derivan del gris oscuro para mantener jerarquía sin salir de la familia.

## Riesgos

- **Texto secundario con poco contraste** — se elige `#A9ABB0` (6,0:1 sobre el fondo y 5,2:1 sobre la superficie).
- **Amarillo excesivo** — se reserva para acentos (enlaces, rol, marcadores, foco); el cuerpo de texto sigue en gris claro.
