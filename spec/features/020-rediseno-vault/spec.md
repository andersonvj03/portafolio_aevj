# 020 · Rediseño estilo Vault

**Estado:** implementado ✅

## Qué hace

Cambia la estética del portafolio tomando como referencia el estilo visual de usevault.ai: fondo casi negro azulado, brillo azul eléctrico, titulares anchos en negrita (a veces en mayúsculas), botones en píldora blanca con flecha, rejilla de líneas finas con cruces y paneles punteados con tarjetas brillantes. El contenido se adapta a esa estructura: hero con arco de luz, captura del proyecto destacado, titular como frase grande, habilidades en celdas, proyectos en filas con su captura, experiencia como pasos numerados y un cierre grande con footer en columnas.

## Por qué

El autor quiere una presentación con aspecto de producto moderno, más llamativa ante reclutadores y clientes, manteniendo la claridad, la accesibilidad y el rendimiento (_Claridad primero_, _Mostrar, no solo decir_).

## Criterios de aceptación

- [x] Titulares con Archivo Expanded (700) y texto con Outfit, ambas OFL, autoalojadas en `woff2` con `font-display: swap`; se elimina Instrument Serif.
- [x] Paleta nueva en tokens: oscura por defecto (fondo `#03020b`, azul de brillo) y variante clara según el sistema; contraste AA en ambos modos.
- [x] Hero centrado con arco de luz hecho con CSS, disponibilidad como etiqueta, nombre (único `<h1>`), rol, frase y botones «Descargar CV» (píldora con flecha) y «Hablemos».
- [x] Bajo el hero, la captura del proyecto destacado en un marco brillante que enlaza a su tarjeta; si no hay proyecto destacado con imagen, no se muestra.
- [x] El titular de `profile.json` se muestra como frase grande en mayúsculas con la parte resaltada en otro color.
- [x] «Sobre mí» en dos columnas: texto y un panel punteado con una tarjeta de perfiles (enlaces de `profile.json`).
- [x] Habilidades en celdas por categoría con una mini tarjeta de filas (logo, nombre, nivel y «Usado en»).
- [x] Proyectos en filas: índice de títulos enlazados, texto a la izquierda y captura en un panel punteado a la derecha; se mantiene el resaltado `:target`.
- [x] Experiencia y formación como pasos numerados, manteniendo `<ol>` y `<time>`.
- [x] Cierre «¿Hablamos?» grande en mayúsculas y footer en columnas (nombre, correo y perfiles; secciones; perfiles) con el copyright.
- [x] Sin JavaScript en el cliente ni dependencias de npm; animaciones solo dentro de `prefers-reduced-motion: no-preference`.
- [x] axe sin infracciones en ambos modos; correcto a 320px, 768px y 1440px; la captura del proyecto «Portafolio personal» muestra el diseño nuevo.

## Fuera de alcance

- Copiar la marca, el logo, las ilustraciones, los textos o el código de usevault.ai.
- Pestañas interactivas, carruseles o animaciones al hacer scroll (requieren JavaScript).
- Cambios de contenido (textos, proyectos, habilidades).
