# 011 · Navegación interna

**Estado:** implementado ✅

## Qué hace

Añade un menú en la parte superior con enlaces a cada sección (Sobre mí, Habilidades, Proyectos, Experiencia, Contacto). El menú permanece visible al hacer scroll y, al pulsar un enlace, la página se desplaza suavemente hasta la sección. En celular el menú sigue siendo cómodo de usar.

## Por qué

Con todas las secciones del cuerpo ya construidas, la página es larga. La navegación permite al visitante ir directo a lo que le interesa (p. ej. un reclutador que solo quiere ver proyectos) y tener el contacto siempre a un toque, como pide la misión.

## Criterios de aceptación

- [x] Existe un `<nav aria-label="Principal">` con un enlace por sección del cuerpo y uno a Contacto (`#contacto`, en el footer).
- [x] El menú permanece visible al hacer scroll (fijo/sticky) sin tapar el título de la sección destino.
- [x] El desplazamiento es suave, salvo con `prefers-reduced-motion`, donde es inmediato.
- [x] Los enlaces funcionan sin JavaScript.
- [x] En 320px todos los enlaces son accesibles sin menú oculto ni scroll horizontal de la página, con área táctil ≥ 44px.
- [x] Los enlaces son navegables con teclado y tienen foco visible.
- [x] El menú no ocupa más de ~15% del alto de la pantalla en móvil.

## Fuera de alcance

- Resaltar automáticamente la sección activa al hacer scroll (requeriría JavaScript; se puede valorar después).
- Botón "volver arriba".
- Páginas adicionales.
