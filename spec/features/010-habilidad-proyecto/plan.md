# 010 · Vínculo habilidad ↔ proyecto — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Calcular en el build un índice `habilidad → proyectos` a partir de `projects[].technologies`, validar que cada tecnología exista como habilidad y pasar el índice a `Skills.astro`. Navegación con anclas nativas y resaltado con `:target`, sin JavaScript.

## Implementación

1. Crear `src/lib/skill-projects.ts` con `buildSkillIndex(skills, projects)` que devuelve `Map<skillName, { title, slug }[]>`.
2. En la misma función, lanzar un error si una tecnología de un proyecto no existe en `skills` (mensaje: proyecto + tecnología), y emitir un `console.warn` con las habilidades sin proyectos.
3. Añadir `id="proyecto-<slug>"` al `<article>` de `ProjectCard.astro` y `scroll-margin-top` para que no quede oculto bajo el encabezado fijo (feature 011).
4. Estilo `:target` en `ProjectCard` (borde o fondo de acento con transición, desactivada con `prefers-reduced-motion`).
5. Ampliar `Skills.astro`: cada habilidad con proyectos se muestra como chip con una lista compacta "Usado en: Proyecto A, Proyecto B" (enlaces).
6. Llamar a `buildSkillIndex` en `index.astro` y pasar el índice a `Skills`.

## Decisiones

- **Relación derivada, no duplicada** — lo exige el modelo de datos del tech stack; una sola fuente de verdad.
- **Error si la tecnología no existe, aviso si la habilidad no tiene proyecto** — lo primero es un error de datos; lo segundo puede ser legítimo (p. ej. una herramienta sin proyecto público).
- **Anclas + `:target`** — sin JavaScript, funciona en cualquier navegador; se descartan pop-ups o tooltips interactivos.

## Notas de implementación

- La comprobación «tecnología existente en `skills.json`» se trasladó de `projects.ts` a `buildSkillIndex()`, que es quien cruza ambas colecciones.
- Los enlaces «Usado en» son en línea (no `inline-block`) para que la coma no se separe del nombre del proyecto; el interlineado (`--line-height-loose`) les da altura táctil.
- La transición del resaltado `:target` está dentro de `@media (prefers-reduced-motion: no-preference)`; el aviso de `/verificar` sobre animaciones queda justificado por eso.
- Con los proyectos actuales, 22 habilidades no tienen proyecto (aviso en el build); se reducirá al añadir los proyectos del CV.

## Riesgos

- **Sección de habilidades recargada** — mostrar los enlaces de forma compacta y con tipografía secundaria.
- **Diferencias de escritura** ("Javascript" vs "JavaScript") — el error del build las detecta; se puede añadir comparación sin distinguir mayúsculas si resulta molesto.
