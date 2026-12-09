# 008 · Contenido desde datos

**Estado:** implementado ✅

## Qué hace

Formaliza todo el contenido del portafolio (perfil, habilidades, proyectos y, más adelante, experiencia) como **datos validados**. Para agregar o editar un proyecto o una habilidad basta con modificar un archivo en `src/content/`; si un dato está mal escrito o falta un campo obligatorio, el build falla con un mensaje claro en lugar de publicar la página rota. Incluye una guía corta de cómo añadir contenido.

## Por qué

Es el principio _Fácil de mantener_ de la misión: agregar un proyecto o habilidad nueva debe ser sencillo, sin rehacer la página. En la Fase 1 los datos se importan directamente y las reglas se comprueban a mano; esta feature las centraliza en esquemas para que el portafolio se pueda actualizar con confianza.

## Criterios de aceptación

- [x] Existe `src/content.config.ts` con esquemas Zod para `projects` y `skills`, y un esquema para `profile`, que reflejan el modelo de datos de `tech-stack.md`.
- [x] Los componentes obtienen los datos mediante la API de colecciones de Astro (`getCollection`) o funciones de `src/lib/` basadas en ella, no con imports sueltos de JSON.
- [x] Un campo obligatorio ausente o con tipo incorrecto hace fallar `npm run check`/`npm run build` indicando el archivo y el campo.
- [x] Una `category` de habilidad no válida hace fallar el build.
- [x] Un proyecto sin `demoUrl`, `repoUrl` ni `image`, o con `image` sin `imageAlt`, hace fallar el build.
- [x] Las URLs (`demoUrl`, `repoUrl`, `links[].url`) se validan como URLs y el correo como email.
- [x] La página renderizada es idéntica antes y después de la migración.
- [x] Existe una guía en `README.md` ("Cómo añadir contenido") con ejemplos de proyecto y habilidad.

## Fuera de alcance

- Panel de administración o CMS (prohibido por la misión).
- Contenido en Markdown con cuerpo largo (solo se necesitará si se hace la página de detalle por proyecto del backlog).
- Datos de experiencia (se añaden en la feature 009 sobre esta misma base).
