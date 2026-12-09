# 009 · Formación y experiencia

**Estado:** propuesta

## Qué hace

Añade la sección **"Experiencia y formación"**: una línea de tiempo con mis estudios, cursos y experiencia laboral, ordenada de lo más reciente a lo más antiguo. Cada elemento muestra el tipo (trabajo, educación o curso), el título, la organización, las fechas y una descripción opcional.

## Por qué

La misión incluye en el cuerpo "la formación o experiencia que respalda" mis habilidades. Da credibilidad a lo que muestro y responde a una pregunta habitual de los reclutadores: dónde y cómo aprendí lo que sé.

## Criterios de aceptación

- [ ] La sección `#experiencia` tiene un `<h2>` "Experiencia y formación".
- [ ] Los datos se leen de la colección `experience` (`src/content/experience.json`) validada con Zod.
- [ ] Cada elemento muestra `type`, `title`, `organization`, el rango de fechas y `description` si existe.
- [ ] Un elemento sin `end` se muestra como "Actualidad".
- [ ] Los elementos se ordenan por fecha de inicio descendente.
- [ ] Las fechas se muestran en español (p. ej. "mar. 2024 – Actualidad") y usan `<time datetime>`.
- [ ] El tipo se distingue con texto, no solo con color o icono.
- [ ] La línea de tiempo se ve bien a 320px, 768px y 1440px.
- [ ] Un `type` inválido o una fecha mal formada hace fallar el build.

## Fuera de alcance

- Certificados descargables o insignias externas.
- CV en PDF (backlog).
- Filtrar la línea de tiempo por tipo.
