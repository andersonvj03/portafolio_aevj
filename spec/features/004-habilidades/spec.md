# 004 · Habilidades

**Estado:** implementado ✅

## Qué hace

Añade la sección **"Habilidades"**, donde el visitante ve de un vistazo las tecnologías y herramientas que manejo, **agrupadas por categoría**: lenguajes, frameworks, herramientas y otras.

## Por qué

Es una de las primeras cosas que busca un reclutador. El principio _Claridad primero_ pide que las habilidades sean fáciles de identificar, y agruparlas permite escanearlas rápido en lugar de leer una lista larga.

## Criterios de aceptación

- [x] La sección `#habilidades` tiene un `<h2>` "Habilidades".
- [x] Las habilidades se leen de `src/content/skills.json`; el componente no contiene texto fijo.
- [x] Se muestran agrupadas por `category` (`lenguaje`, `framework`, `herramienta`, `otro`), cada grupo con su título.
- [x] Una categoría sin habilidades no se muestra.
- [x] Si una habilidad tiene `level`, se muestra como texto (p. ej. "Intermedio"), no solo con color o barras.
- [x] Cada grupo se marca como lista (`<ul>`) para lectores de pantalla.
- [x] Las etiquetas se reacomodan sin desbordar a 320px, 768px y 1440px.

## Fuera de alcance

- Enlazar cada habilidad con los proyectos que la demuestran (feature 010).
- Iconos o logos por tecnología. _(Añadidos después en la feature 018.)_
- Barras de porcentaje o gráficos de nivel.
