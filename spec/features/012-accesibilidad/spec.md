# 012 · Accesibilidad

**Estado:** implementado ✅

## Qué hace

Revisa y corrige todo el portafolio para que cualquier persona pueda usarlo: con teclado, con lector de pantalla, con baja visión o con preferencias de movimiento reducido. El objetivo es cumplir WCAG 2.2 nivel AA en toda la página.

## Por qué

El principio _Se ve bien en cualquier dispositivo_ de la misión incluye que el sitio sea accesible. Además, un portafolio accesible demuestra buenas prácticas profesionales a quien lo evalúa.

## Criterios de aceptación

- [x] Hay un enlace "Saltar al contenido" visible al recibir foco, que lleva a `<main>`.
- [x] La jerarquía de encabezados es correcta: un `<h1>`, `<h2>` por sección y `<h3>` dentro, sin saltos.
- [x] Toda la página se puede recorrer y usar solo con teclado, en un orden lógico, con foco siempre visible.
- [x] Todas las imágenes informativas tienen `alt` descriptivo; las decorativas tienen `alt=""` o `aria-hidden`.
- [x] El contraste de texto y de elementos interactivos cumple AA (4.5:1 texto normal, 3:1 texto grande y componentes).
- [x] Ninguna información se transmite solo por color.
- [x] Los enlaces que abren en pestaña nueva lo indican (texto oculto o icono con etiqueta).
- [x] Las animaciones y el desplazamiento suave se desactivan con `prefers-reduced-motion`.
- [x] La página es usable con zoom al 200% y con texto ampliado sin pérdida de contenido.
- [x] Lighthouse Accesibilidad ≥ 90 (objetivo: 100) y axe DevTools sin errores.

## Fuera de alcance

- Cumplimiento AAA.
- Traducción a otros idiomas (backlog).
- Modo claro/oscuro (backlog), aunque los tokens deben facilitarlo.
