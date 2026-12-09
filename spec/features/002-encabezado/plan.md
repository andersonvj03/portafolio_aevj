# 002 · Encabezado — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Crear el archivo de datos del perfil y hacer que `Header.astro` lo reciba por props desde `index.astro`. Estilos solo con los tokens de `global.css` y tipografía fluida con `clamp()`.

## Implementación

1. Crear `src/content/profile.json` con `name`, `role` y `tagline?` (el resto de campos del modelo — `summary`, `email`, `links` — se añaden en sus features).
2. Definir el tipo `Profile` en `src/types.ts` según el modelo de datos de `tech-stack.md`.
3. En `src/pages/index.astro`, importar `profile.json` y pasar `name`, `role` y `tagline` a `Header`.
4. Implementar `src/components/Header.astro`: `<header>` con `.container`, `<h1>` para el nombre, `<p>` para el rol y `<p>` opcional para la frase.
5. Estilos scoped: `font-size: clamp(...)` para el nombre usando tokens, color de acento para el rol, espaciado vertical generoso.
6. Pasar el `name` también como `<title>` en `BaseLayout`.

## Decisiones

- **Datos en JSON importado directamente** — en esta fase basta con un `import`; la validación con Content Collections y Zod llega en la feature 008 sin cambiar el formato del archivo.
- **`<h1>` = nombre** — lo pide la convención de un solo `<h1>` y refuerza el SEO del nombre (feature 014).
- **Tipografía fluida con `clamp()`** — evita media queries extra y desbordes en pantallas estrechas.

## Riesgos

- **Nombres largos que desbordan en móvil** — `clamp()` con mínimo moderado y `overflow-wrap: anywhere`.
- **Encabezado demasiado alto que oculta el contenido** — limitar a ~60–70% del alto de la pantalla en móvil.
