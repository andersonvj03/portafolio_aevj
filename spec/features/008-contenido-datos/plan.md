# 008 · Contenido desde datos — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Migrar los imports directos de JSON a **Content Collections** de Astro con esquemas **Zod**, manteniendo el formato de los archivos casi intacto. Las comprobaciones manuales de la Fase 1 (p. ej. en `getProjects()`) pasan a los esquemas, y los tipos TypeScript se infieren de ellos en lugar de mantenerse a mano.

## Implementación

1. Crear `src/content.config.ts`:
   - `projects`: `glob({ pattern: '*.json', base: './src/content/projects' })` con esquema Zod; `image` con el helper `image()` de Astro; `.refine()` para exigir `demoUrl || repoUrl || image` e `imageAlt` cuando hay `image`.
   - `skills`: `file('src/content/skills.json')` con esquema `{ id, name, category: z.enum([...]), level?: z.enum([...]) }`.
   - `profileSchema` exportado: `name`, `role`, `tagline?`, `summary: string[]`, `photo?`, `photoAlt?`, `email: z.string().email()`, `links: { label, url: z.string().url(), icon: z.enum([...]) }[]`, `cvUrl?`.
2. Añadir un `id` (slug) a cada entrada de `skills.json`, requerido por el loader `file()`.
3. Mover las imágenes de proyectos a rutas relativas al JSON (o referenciarlas por ruta relativa) para que `image()` las resuelva.
4. Crear `src/lib/profile.ts` que importa `profile.json` y lo valida con `profileSchema.parse()` (un único objeto no necesita colección).
5. Reescribir `src/lib/projects.ts` y `src/lib/skills.ts` para usar `getCollection()`, conservando la ordenación y la agrupación; eliminar las comprobaciones manuales ya cubiertas por Zod.
6. Sustituir los tipos manuales de `src/types.ts` por tipos inferidos (`CollectionEntry<'projects'>`, `z.infer<typeof profileSchema>`); borrar lo que quede sin uso.
7. Comparar el HTML de `dist/` antes y después (diff) para confirmar que no cambia el resultado.
8. Escribir la guía "Cómo añadir contenido" en `README.md`.
9. Actualizar _Modelo de datos_ y _Archivos / módulos clave_ en `tech-stack.md` si algún campo cambió.

## Decisiones

- **Content Collections + Zod** — es lo que fija el tech stack; viene incluido en Astro, sin dependencias nuevas.
- **Perfil fuera de colecciones** — es un único objeto; validarlo con un esquema directamente es más simple que forzar una colección de una entrada.
- **Tipos inferidos de los esquemas** — una sola fuente de verdad; se descarta mantener tipos manuales en paralelo.
- **Errores en el build, no en el navegador** — un dato inválido nunca llega a publicarse (límite duro del tech stack).

## Notas de implementación

- `getCollection()` devuelve las entradas ordenadas por `id`; para mostrar las habilidades en el orden del archivo, el loader `file()` usa un parser que añade `position`.
- El loader `glob()` usa el campo `slug` como `id`, así que la comprobación «`slug` = nombre del archivo» se hace en `src/lib/projects.ts` con `filePath`.
- `npm run check` valida las colecciones; el perfil (no es colección) y las comprobaciones entre colecciones fallan en `npm run build`, que también corre en el workflow antes de publicar.

## Riesgos

- **Cambios en la API de colecciones entre versiones de Astro** — fijar la versión en `package.json` y consultar la documentación de la versión instalada.
- **Romper la página en la migración** — se mitiga con el diff de `dist/` antes/después.
- **Mensajes de error de Zod poco claros** — añadir mensajes personalizados en los `.refine()`.
