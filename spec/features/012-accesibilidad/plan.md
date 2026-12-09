# 012 · Accesibilidad — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Auditoría completa con herramientas automáticas (Lighthouse, axe DevTools) más pruebas manuales (teclado, lector de pantalla, zoom), seguida de correcciones en los componentes y en `global.css`. No se añaden dependencias al proyecto: las herramientas se usan desde el navegador.

## Implementación

1. Ejecutar Lighthouse y axe DevTools sobre `npm run preview` y anotar los problemas en la sección de hallazgos de `tasks.md`.
2. Añadir el enlace "Saltar al contenido" en `BaseLayout.astro` (oculto hasta recibir foco) y `id="contenido"` + `tabindex="-1"` en `<main>`.
3. Revisar la jerarquía de encabezados en `Header`, `About`, `Skills`, `Projects`, `ProjectCard`, `Experience`, `Footer`.
4. Definir en `global.css` un estilo `:focus-visible` común (contorno con `--color-accent`, contraste ≥ 3:1).
5. Revisar los tokens de color con un comprobador de contraste y ajustar `global.css` si hace falta.
6. Añadir a los enlaces externos un texto oculto visualmente "(se abre en una pestaña nueva)" con una clase `.sr-only`.
7. Revisar `alt` de foto de perfil, capturas e iconos (`aria-hidden="true"` en los SVG decorativos).
8. Agrupar todas las animaciones y transiciones bajo `@media (prefers-reduced-motion: no-preference)`.
9. Probar con teclado (Tab, Shift+Tab, Enter), con un lector de pantalla (NVDA u Orca) y con zoom al 200%.
10. Repetir Lighthouse y axe hasta cumplir los criterios.

## Decisiones

- **WCAG 2.2 AA como objetivo** — estándar profesional habitual y alcanzable para un sitio estático.
- **Herramientas desde el navegador** — se descarta añadir `axe-core` u otras dependencias al proyecto por ahora (límite duro: no añadir dependencias sin justificar).
- **Clase `.sr-only` global** — una sola utilidad reutilizable para textos solo para lectores de pantalla.

## Notas de implementación

- Sin Chrome local, axe-core se cargó desde cdnjs (versión fija 4.14.1) en el navegador integrado sobre `npm run preview`; no se añade al proyecto.
- `ExternalLink.astro` centraliza `target="_blank"`, `rel="noopener noreferrer"` y el texto oculto «(se abre en una pestaña nueva)»; reenvía `class` y el atributo de ámbito, así que los estilos del componente padre siguen aplicando.
- Se reutiliza `.visually-hidden` (feature 005) en lugar de crear `.sr-only`.
- El menú solo es sticky con `@media (min-height: 30em)`: con texto ampliado o en apaisado deja de ocupar media pantalla. Es un punto de corte de media query (no admite variables CSS, como `48rem`/`64rem`): el aviso de tamaño fijo de `/verificar` queda justificado.

## Riesgos

- **Las herramientas automáticas no detectan todo** — por eso se incluyen pruebas manuales con teclado y lector de pantalla.
- **Ajustar colores cambia la estética** — los cambios se hacen solo en los tokens y se revisa el resultado completo.
