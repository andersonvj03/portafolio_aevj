# 009 · Formación y experiencia

**Estado:** implementado ✅

## Qué hace

Añade la sección **"Experiencia y formación"**: una línea de tiempo con mis estudios, cursos y experiencia laboral, ordenada de lo más reciente a lo más antiguo. Cada elemento muestra el tipo (trabajo, educación o curso), el título, la organización, las fechas y una descripción opcional.

## Por qué

La misión incluye en el cuerpo "la formación o experiencia que respalda" mis habilidades. Da credibilidad a lo que muestro y responde a una pregunta habitual de los reclutadores: dónde y cómo aprendí lo que sé.

## Criterios de aceptación

- [x] La sección `#experiencia` tiene un `<h2>` "Experiencia y formación".
- [x] Los datos se leen de la colección `experience` (`src/content/experience.json`) validada con Zod.
- [x] Cada elemento muestra `type`, `title`, `organization`, el rango de fechas y `description` si existe.
- [x] Un elemento sin `end` se muestra como "Actualidad".
- [x] Los elementos se ordenan por fecha de inicio descendente.
- [x] Las fechas se muestran en español (p. ej. "mar. 2024 – Actualidad") y usan `<time datetime>`.
- [x] El tipo se distingue con texto, no solo con color o icono.
- [x] La línea de tiempo se ve bien a 320px, 768px y 1440px.
- [x] Un `type` inválido o una fecha mal formada hace fallar el build.

## Fuera de alcance

- Certificados descargables o insignias externas.
- CV en PDF (backlog).
- Filtrar la línea de tiempo por tipo.
