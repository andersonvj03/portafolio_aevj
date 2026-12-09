# 004 · Habilidades

**Estado:** propuesta

## Qué hace

Añade la sección **"Habilidades"**, donde el visitante ve de un vistazo las tecnologías y herramientas que manejo, **agrupadas por categoría**: lenguajes, frameworks, herramientas y otras.

## Por qué

Es una de las primeras cosas que busca un reclutador. El principio *Claridad primero* pide que las habilidades sean fáciles de identificar, y agruparlas permite escanearlas rápido en lugar de leer una lista larga.

## Criterios de aceptación

- [ ] La sección `#habilidades` tiene un `<h2>` "Habilidades".
- [ ] Las habilidades se leen de `src/content/skills.json`; el componente no contiene texto fijo.
- [ ] Se muestran agrupadas por `category` (`lenguaje`, `framework`, `herramienta`, `otro`), cada grupo con su título.
- [ ] Una categoría sin habilidades no se muestra.
- [ ] Si una habilidad tiene `level`, se muestra como texto (p. ej. "Intermedio"), no solo con color o barras.
- [ ] Cada grupo se marca como lista (`<ul>`) para lectores de pantalla.
- [ ] Las etiquetas se reacomodan sin desbordar a 320px, 768px y 1440px.

## Fuera de alcance

- Enlazar cada habilidad con los proyectos que la demuestran (feature 010).
- Iconos o logos por tecnología.
- Barras de porcentaje o gráficos de nivel.
