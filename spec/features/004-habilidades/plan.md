# 004 · Habilidades — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Crear `skills.json` con el modelo de `tech-stack.md`, agrupar las habilidades por categoría en el build y renderizarlas como listas de etiquetas ("chips") con Flexbox. Sin JavaScript en el cliente.

## Implementación

1. Crear `src/content/skills.json`: array de `{ name, category, level? }`.
2. Añadir el tipo `Skill` y el tipo unión `SkillCategory` en `src/types.ts`.
3. Crear en `src/lib/skills.ts` una función `groupByCategory(skills)` que devuelva los grupos en un orden fijo (lenguaje → framework → herramienta → otro) y omita los vacíos.
4. Definir en el mismo archivo las etiquetas visibles de cada categoría ("Lenguajes", "Frameworks", "Herramientas", "Otras") y de cada nivel.
5. Crear `src/components/Skills.astro`: `<section id="habilidades">`, `<h2>`, y por grupo un `<h3>` + `<ul>` de chips.
6. Estilos: chips con `--color-surface`, `--radius` y `flex-wrap: wrap`; grupos en una columna en móvil y en rejilla en ≥ `64rem`.
7. Montar `Skills` en `index.astro`.

## Decisiones

- **Categorías cerradas** — un conjunto fijo evita grupos duplicados por errores de escritura; Zod lo hará obligatorio en la feature 008.
- **Nivel en texto, no en barras** — las barras de porcentaje son subjetivas y poco accesibles; se descartan.
- **Agrupación en build** — la lógica vive en `src/lib/` para poder reutilizarla en la feature 010.

## Riesgos

- **Lista demasiado larga** — diluye lo importante; se recomienda listar solo habilidades que pueda respaldar.
- **Nombres inconsistentes** (p. ej. "JS" vs "JavaScript") — afectarán al vínculo con proyectos (feature 010); usar siempre el nombre oficial.
