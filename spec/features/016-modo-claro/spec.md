# 016 · Modo claro

**Estado:** implementado ✅

## Qué hace

Si el dispositivo del visitante está configurado en modo claro, el portafolio se muestra con una variante clara de la paleta: fondo gris muy claro, texto gris oscuro y un acento ámbar oscuro. Si está en modo oscuro o no indica preferencia, se mantiene el tema oscuro de la feature 015.

## Por qué

Respeta la preferencia de cada visitante y mejora la lectura con mucha luz ambiental (p. ej. un reclutador revisando el enlace en el celular al aire libre). Estaba en el backlog como «Añadir modo claro».

## Criterios de aceptación

- [x] Con `prefers-color-scheme: light` el sitio usa la paleta clara; en cualquier otro caso, la oscura.
- [x] El cambio se hace solo redefiniendo los tokens de color en `:root` de `src/styles/global.css`; ningún componente cambia.
- [x] Todo el texto cumple contraste WCAG AA (≥ 4,5:1) en el modo claro, incluido el texto secundario sobre superficies y los enlaces.
- [x] El foco con teclado es visible en el modo claro.
- [x] `color-scheme` coincide con el tema activo (controles del navegador claros u oscuros).
- [x] No se añade JavaScript.
- [x] Ambos modos se ven correctamente a 320px, 768px y 1440px y axe no muestra infracciones.

## Fuera de alcance

- Botón para alternar manualmente el tema (requeriría JavaScript).
- Versiones claras de la imagen Open Graph o del favicon.
