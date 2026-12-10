# 019 · Rediseño visual

**Estado:** implementado ✅

## Qué hace

Renueva el aspecto del portafolio para que se vea más profesional y llamativo, tomando ideas (no el diseño) de dos portafolios de referencia: titulares con tipografía serif editorial, un titular propio con una frase resaltada, indicador de disponibilidad, botones en píldora, un marco de líneas finas que estructura la página, un haz de luz sutil en el encabezado, la experiencia como tabla limpia, tarjetas de proyecto más amplias y un cierre de contacto grande. El contenido, la paleta (oscura y clara), los logos y la accesibilidad se mantienen.

## Por qué

El sitio cumplía sus objetivos funcionales pero se veía plano. Una presentación más cuidada refuerza la primera impresión (_Claridad primero_) ante reclutadores y clientes.

## Criterios de aceptación

- [x] Los títulos usan una sola fuente web serif autoalojada en `woff2` (Instrument Serif, OFL, normal y cursiva) con `font-display: swap`; el texto usa una pila sans del sistema.
- [x] El encabezado muestra el indicador de disponibilidad, el nombre (único `<h1>`), un titular con una frase resaltada, el rol y los botones «Descargar CV» y «Hablemos»; titular y disponibilidad salen de `profile.json`.
- [x] Un marco de líneas finas estructura la página en pantallas ≥ `64rem`, sin afectar al móvil.
- [x] La experiencia se muestra como tabla (cargo, organización, fechas) en pantallas ≥ `48rem` y apilada en móvil, manteniendo `<ol>` y `<time>`.
- [x] El footer muestra un «¿Hablamos?» grande, la disponibilidad y el correo destacado.
- [x] Solo hay una animación de entrada al cargar, con CSS y dentro de `prefers-reduced-motion: no-preference`.
- [x] No se añade JavaScript en el cliente ni dependencias de npm.
- [x] Contraste AA en modo oscuro y claro; axe sin infracciones; correcto a 320px, 768px y 1440px.

## Fuera de alcance

- Copiar el diseño, textos o recursos de los sitios de referencia.
- Animaciones al hacer scroll (requieren JavaScript).
- Cambios de contenido más allá del titular y la disponibilidad.
