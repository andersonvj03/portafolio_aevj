# 009 · Formación y experiencia — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Añadir la colección `experience` sobre la base de la feature 008 y renderizarla como una lista ordenada con estilo de línea de tiempo hecho solo con CSS. Fechas formateadas en el build con `Intl.DateTimeFormat`, sin librerías.

## Implementación

1. Crear `src/content/experience.json`: array de `{ id, type, title, organization, start, end?, description? }` con fechas en formato `YYYY-MM`.
2. Añadir la colección `experience` en `src/content.config.ts` con `file()` y esquema Zod: `type: z.enum(['educacion', 'trabajo', 'curso'])`, `start`/`end` validados con regex `^\d{4}-(0[1-9]|1[0-2])$`.
3. Crear `src/lib/experience.ts` con `getExperience()` (ordena por `start` desc) y `formatRange(start, end)` usando `Intl.DateTimeFormat('es', { month: 'short', year: 'numeric' })`.
4. Definir las etiquetas visibles de cada tipo ("Trabajo", "Educación", "Curso").
5. Crear `src/components/Experience.astro`: `<section id="experiencia">`, `<h2>`, `<ol>` con un `<li>` por elemento (`<h3>` título, organización, `<time>` para fechas, etiqueta de tipo y descripción).
6. Estilos: línea vertical con `border-left` y marcador por elemento con `::before`; en ≥ `64rem`, fechas en una columna a la izquierda.
7. Montar `Experience` en `index.astro`.

## Decisiones

- **Una sola lista para trabajo y formación** — más simple y cuenta una historia cronológica; se descartan dos secciones separadas.
- **Fechas `YYYY-MM`** — basta con mes y año, y se ordenan como texto sin parseo complejo.
- **`Intl.DateTimeFormat`** — nativo, sin dependencias (límite duro).
- **`<ol>`** — el orden cronológico es significativo.

## Notas de implementación

- Las fechas admiten `YYYY-MM` o, cuando solo se conoce el año (formación del CV), `YYYY`; se ordenan como texto y se muestran como «mar 2024» o «2021».
- Un `.refine()` impide que `end` sea anterior a `start`.
- `Intl.DateTimeFormat("es")` con el ICU actual abrevia sin punto («mar 2024», «sept 2026»).

## Riesgos

- **Sección demasiado larga** — incluir solo lo relevante para el perfil profesional.
- **Formato de fecha inconsistente** — lo impide la validación con regex.
