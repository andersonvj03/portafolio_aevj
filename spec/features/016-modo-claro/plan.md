# 016 · Modo claro — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Añadir en `global.css` un bloque `@media (prefers-color-scheme: light)` que redefine los tokens de color de `:root`. Los componentes ya usan solo tokens (features 001 y 015), así que no se tocan. Sin JavaScript.

## Implementación

1. `src/styles/global.css`: bloque `@media (prefers-color-scheme: light) { :root { … } }` con `color-scheme: light` y los tokens: `--color-bg: #F2F2F3`, `--color-surface: #FFFFFF`, `--color-text: #2B2D31`, `--color-text-muted: #55575C`, `--color-accent: #7A5600`, `--color-border: #C9CACD`.
2. Medir el contraste de todo el texto visible con el modo claro emulado en el navegador.
3. Revisar foco, línea de tiempo, etiquetas, tarjetas y enlace «Saltar al contenido» en 320, 768 y 1440px; pasar axe.
4. Actualizar _Estilo visual_ en `tech-stack.md` y el backlog del roadmap.

## Decisiones

- **Según la preferencia del sistema, sin botón** — elegido por el autor; cumple «sin JavaScript si se puede resolver con HTML/CSS».
- **Oscuro por defecto** — es la identidad del sitio (feature 015); el claro solo se activa si el visitante lo pide.
- **Acento ámbar oscuro `#7A5600`** — el amarillo `#FFC93C` no alcanza AA sobre fondos claros (1,5:1); el ámbar mantiene la familia de color con 5,9:1 sobre el fondo y 6,7:1 sobre la superficie. El amarillo sigue disponible como fondo (con `--color-on-accent`, 9:1).

## Notas de implementación

- `--color-highlight` (nuevo): fondo destacado que se mantiene amarillo en ambos modos, con `--color-on-accent` encima (9:1). Lo usa «Saltar al contenido», que antes usaba `--color-accent` y en modo claro quedaba ilegible.
- axe ejecutado con el foco en «Saltar al contenido» marca `target-size` porque el enlace tapa temporalmente el primer enlace del menú; sin foco, 0 infracciones.

## Riesgos

- **Algún color fijo olvidado** — `/verificar` comprueba que no haya colores fuera de `global.css`.
- **Bordes poco visibles** — son decorativos (no identifican controles), por lo que no necesitan 3:1.
