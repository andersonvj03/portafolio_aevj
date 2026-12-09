# 010 · Vínculo habilidad ↔ proyecto

**Estado:** implementado ✅

## Qué hace

Conecta las habilidades con los proyectos que las demuestran. Junto a cada habilidad se indica en qué proyectos se usó, con enlaces que llevan directamente a la tarjeta de ese proyecto en la misma página. A la inversa, cada tecnología de una tarjeta de proyecto corresponde a una habilidad listada.

## Por qué

Es la aplicación directa de _Mostrar, no solo decir_: cada habilidad importante debe respaldarse con un trabajo concreto. Permite a un reclutador que busca una tecnología concreta ver al instante dónde la he aplicado.

## Criterios de aceptación

- [x] Cada habilidad usada en algún proyecto muestra los proyectos relacionados como enlaces a `#proyecto-<slug>`.
- [x] Al seguir un enlace, la página se desplaza a la tarjeta del proyecto y esta se resalta visualmente (`:target`).
- [x] La relación se deriva de `projects[].technologies`; no se escribe en dos sitios.
- [x] Si una tecnología de un proyecto no coincide exactamente con ninguna habilidad, el build falla indicando el proyecto y la tecnología.
- [x] Las habilidades sin proyectos se muestran normalmente, sin enlaces, y el build lista en consola cuáles son (aviso, no error).
- [x] Los enlaces tienen texto descriptivo (nombre del proyecto) y son accesibles con teclado.
- [x] La sección de habilidades sigue siendo fácil de escanear en móvil.

## Fuera de alcance

- Filtro interactivo de proyectos por tecnología (backlog).
- Páginas de detalle por habilidad o proyecto (backlog).
