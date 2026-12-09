# 003 · Presentación personal

**Estado:** implementado ✅

## Qué hace

Añade la sección **"Sobre mí"** al cuerpo de la página: un texto breve (2–4 párrafos cortos como máximo) que cuenta quién soy, qué hago, qué me interesa y qué tipo de oportunidades busco. Opcionalmente incluye una foto.

## Por qué

La misión dice que el cuerpo empieza con la presentación personal. Da contexto humano a las habilidades y proyectos, y ayuda a reclutadores y clientes a saber si encajo con lo que buscan.

## Criterios de aceptación

- [x] La sección `#sobre-mi` tiene un `<h2>` "Sobre mí" y el texto de presentación.
- [x] El texto se lee de `summary` en `src/content/profile.json`; el componente no contiene texto fijo.
- [x] El texto admite varios párrafos.
- [x] Si hay foto, tiene `alt` descriptivo, está optimizada y no deforma el layout; si no hay foto, la sección se ve bien sin ella.
- [x] La línea de texto no supera ~70 caracteres de ancho en pantallas grandes (legibilidad).
- [x] Se ve correctamente a 320px, 768px y 1440px.

## Fuera de alcance

- Formación y experiencia detallada (feature 009).
- Enlace al CV en PDF (backlog).
- Datos de contacto (feature 006).
