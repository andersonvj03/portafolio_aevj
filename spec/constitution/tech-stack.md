# Tech stack y convenciones

_Cómo está construido el proyecto y las reglas que todo el código debe respetar. Es la referencia técnica que ningún plan de feature debería contradecir._

_Derivado de la [misión](mission.md) y del [roadmap](roadmap.md): un sitio de una sola página, estático, rápido, responsive y fácil de actualizar editando datos. Sin backend, sin base de datos y sin usuarios._

## Tecnologías

- **Lenguaje:** TypeScript (modo `strict`) para la lógica y los datos; HTML semántico y CSS.
- **Framework / runtime:** [Astro](https://astro.build) como generador de sitio estático (Node 24 LTS solo para desarrollo y build; Astro exige Node ≥ 22.23.4 y solo versiones pares). Astro genera HTML sin JavaScript en el cliente por defecto, lo que cumple _Simple y rápido_. JavaScript en el navegador solo donde aporte algo y no se pueda resolver con HTML/CSS (el menú móvil usa `<details>`, feature 021).
- **Estilos:** CSS propio con variables (custom properties) y CSS scoped de los componentes de Astro. Sin frameworks CSS.
- **Contenido:** Content Collections de Astro con archivos JSON/Markdown en `src/content/`, validados con esquemas Zod (feature 008).
- **Base de datos:** no aplica. Todo el contenido vive en archivos del repositorio.
- **Tests:** no hay suite de tests unitarios. Se valida con:
  - `astro check` (tipos y esquemas de contenido).
  - Revisión manual en celular, tableta y computadora (DevTools).
  - Lighthouse: objetivo ≥ 90 en Rendimiento, Accesibilidad, Buenas prácticas y SEO (features 012–014).
- **Despliegue:** sitio estático (`dist/`) publicado en GitHub Pages mediante GitHub Actions al hacer push a `main` (feature 007). URL pública: https://andersonvj03.github.io/portafolio_aevj/ (`site` + `base: "/portafolio_aevj"` en `astro.config.mjs`). El workflow ejecuta `npm ci`, `npm run check` y `npm run build`; el job `deploy` depende de `build`, así que un fallo no publica nada.

## Archivos / módulos clave

- `src/pages/index.astro` — única página; compone encabezado, cuerpo y footer.
- `src/layouts/BaseLayout.astro` — `<html>`, `<head>` (metaetiquetas, SEO, Open Graph, favicon) y estilos globales.
- `src/components/` — una pieza por sección: `Header.astro`, `About.astro`, `Skills.astro`, `Projects.astro`, `ProjectCard.astro`, `Experience.astro`, `Footer.astro`, `Nav.astro` (menú fijo: en móvil, barra de una fila con el nombre y un botón «Menú» con `<details>` que despliega los enlaces; desde `48rem`, enlaces en línea; feature 021), `Showcase.astro` (captura del proyecto destacado bajo el encabezado, feature 020); y auxiliares `Icon.astro` (SVG en línea), `ExternalLink.astro` (enlace externo con `target`, `rel` y aviso de pestaña nueva) y `SEO.astro` (metaetiquetas).
- `src/lib/` — lógica de build sin UI: carga, orden y agrupación de datos (`profile.ts`, `skills.ts`, `projects.ts`, `experience.ts`, `skill-projects.ts`, `sections.ts`). Ya existen `profile.ts` (`getProfile()` valida `profile.json` con `profileSchema` y muestra cada error como `archivo → campo: motivo`; textos del footer; `linkHandle()` muestra una URL de perfil sin `https://`), `skills.ts` (`getSkills()` con `getCollection` en el orden del archivo y `name` únicos; `groupByCategory()`; etiquetas de categoría y nivel), `projects.ts` (`getProjects()` con `getCollection`: comprueba lo que Zod no puede —`slug` = nombre del archivo y `order` único— y ordena destacados primero; `getShowcaseProject()` elige el primer destacado con captura; textos de las tarjetas), `experience.ts` (`getExperience()` ordena por `start` descendente; `formatDate()` con `Intl.DateTimeFormat("es")`; etiquetas de tipo), `skill-projects.ts` (`buildSkillIndex()` deriva habilidad → proyectos de `technologies`, rompe el build si una tecnología no existe en `skills.json` y avisa de las habilidades sin proyecto; `projectAnchor()` da el ancla `proyecto-<slug>`), `a11y.ts` (textos de accesibilidad: «Saltar al contenido», aviso de pestaña nueva; `mainContentId`), `seo.ts` (`buildSeo()`: título, descripción con respaldo en `summary`, canonical, URLs absolutas desde `site` + `base` y JSON-LD `Person`; rutas de los archivos de `public/`; `versioned()` añade `?v=<hash del contenido>` al favicon, al icono de Apple y a la imagen al compartir para que navegadores y LinkedIn no usen copias en caché al cambiarlas), `headline.ts` (`parseHeadline()`: separa el titular en segmentos normales y resaltados), `cv.ts` (`getCvLink()`: resuelve `cvUrl`, comprueba que el PDF exista en `public/` y calcula su tamaño para el texto del botón), `tech-icons.ts` (`getTechIcon()`: logos de un color con su color por modo, ajustado hasta 3:1 con la superficie, o logos SVG de varios colores validados con lista blanca), `sections.ts` (única lista de secciones: `id`, título `<h2>` y `navLabel` opcional; `navItems` para el menú) y `assets.ts` (`loadAsset()`, usado para la foto de perfil, que no es una colección; `warnIfOversized()` avisa de originales de más de 2000px).
- `src/content/` — datos editables: `profile.json`, `skills.json`, `projects/` (un archivo por proyecto), `experience.json`.
- `src/content.config.ts` — esquemas Zod (Zod 4 incluido en Astro, mensajes en español): colecciones `experience` (loader `file`, fechas validadas con regex y `end ≥ start`), `skills` (loader `file`, con un parser que añade `position` para conservar el orden del archivo) y `projects` (loader `glob`, `image()` y `.refine()` para pruebas e `imageAlt`), y `profileSchema` exportado. Los tipos se infieren de estos esquemas; ya no hay `src/types.ts`.
- `src/styles/global.css` — tokens de diseño (colores, tipografía, espaciados, `--gutter`, `--section-gap`, `--border-width`, tamaños fluidos con `clamp()` (`--font-size-hero`, `--font-size-statement`, `--font-size-display`, `--font-size-section`), `--measure` para la longitud de línea, `--tap-min` (44px de área táctil), `--icon-size`, `--arrow-size`, `--step-size`, `--dot-gap`, `--cross-size`, `--arc-min`, `--shape-size`, `--card-max`, `--index-min`, `--nav-height` del menú sticky, `--line-height-loose`), `@font-face`, reset, estilos base y utilidades `.container`, `.section`, `.framed`, `.eyebrow`, `.pill`, `.badge`, `.status`, `.dotted`, `.glow-card`, `.rise-in` y `.visually-hidden`. Es el único archivo con valores fijos; los breakpoints se escriben literales porque los media queries no admiten variables.
- `public/` — archivos servidos tal cual: `og-image.png` (1200×630), `favicon.svg`, `favicon.png`, `apple-touch-icon.png` y `robots.txt` (feature 014); `cv/anderson-velasquez-cv.pdf` (feature 017).
- `src/assets/tech-icons.json` — logos de un color (feature 018): título, color de marca, trazado(s) y `viewBox` opcional; de Simple Icons 16.40.0 (CC0) más Office 365 y ChatGPT aportados por el autor.
- `src/assets/tech-icons/*.svg` — logos de varios colores (Java, C#, SQL), validados en el build con una lista blanca de elementos y atributos.
- `src/assets/` — imágenes optimizadas por Astro en el build: la foto de perfil opcional en la raíz (ahora no se usa) y las capturas en `src/assets/projects/` (el campo `image` de un proyecto es la ruta relativa al JSON: `../../assets/projects/<archivo>`, resuelta por `image()`).
- `.gitignore` — además de los generados y `.env*`, excluye el CV personal (`/*CV*.pdf`), que contiene teléfono y correo.
- `.github/workflows/deploy.yml` — build (`npm ci` → `check` → `build`) y despliegue a GitHub Pages con acciones oficiales; se dispara con push a `main` o a mano.
- `README.md` — URL pública, comandos y cómo editar el contenido.
- `src/node-build.d.ts` — tipos mínimos de `node:fs`, `node:path` y `process` usados por `src/lib/cv.ts`, para no añadir `@types/node` (feature 017).
- Configuración: `astro.config.mjs` (sin integraciones), `tsconfig.json` (extiende `astro/tsconfigs/strict`), `.prettierrc` (plugin `prettier-plugin-astro`) y `.prettierignore`.

## Comandos

- `npm run dev` — arranca el entorno local en `http://localhost:4321/portafolio_aevj/` (la ruta incluye la `base`).
- `npm run check` — ejecuta `astro check` (tipos y validación del contenido).
- `npm run format` — formatea todo el repositorio con Prettier (`prettier --write .`); `.prettierignore` excluye `package-lock.json`, los generados y la plantilla de features.
- `npm run build` — compila el sitio estático en `dist/`.
- `npm run preview` — sirve localmente el build de producción.

## Modelo de datos / dominio

_Todo el contenido del portafolio sale de estos datos; agregar un proyecto o una habilidad = agregar o editar un archivo, sin tocar componentes._

- `profile` — `name`, `role` (título profesional), `tagline?`, `headline?` (titular; la frase entre `*asteriscos*` se resalta), `availability?` (p. ej. «Disponible para nuevas oportunidades»), `summary` (sobre mí, `string[]` de párrafos), `photo?` + `photoAlt?`, `description?` (meta descripción, máx. 160 caracteres validados; si falta, se usa el primer párrafo de `summary` recortado), `location?`, `email`, `links[]` (`label`, `url` con `https://`, `icon`: `github` | `linkedin` | `email` | `web`), `cvUrl?` (ruta dentro de `public/` terminada en `.pdf` o URL `https://`; si es ruta, el archivo debe existir). Alimenta encabezado, "Sobre mí", footer y SEO.
- `skills[]` — `id` (slug), `name`, `icon?` (slug de un logo en `src/assets/tech-icons.json`, feature 018), `category` (`lenguaje` | `framework` | `herramienta` | `otro`), `level?` (`basico` | `intermedio` | `avanzado`). El grupo `otro` se titula «Análisis y metodologías». Se muestran agrupadas por categoría.
- `projects/*` — un archivo `<slug>.json` por proyecto (el `slug` debe coincidir con el nombre del archivo): `title`, `slug`, `summary` (qué es, 1–2 líneas), `contribution` (qué aporté), `technologies[]`, `image?` + `imageAlt` (obligatorio si hay imagen), `demoUrl?`, `repoUrl?`, `featured` (bool; el primer destacado con imagen se muestra además bajo el encabezado), `order` (número).
  - Regla: todo proyecto debe tener al menos uno de `demoUrl`, `repoUrl` o `image` (_Mostrar, no solo decir_).
- `experience[]` — `id`, `type` (`educacion` | `trabajo` | `curso`), `title`, `organization`, `start`, `end?` (vacío = actualidad), `description?`. Fechas en formato `YYYY-MM`, o `YYYY` si solo se conoce el año; `end` no puede ser anterior a `start`. Se ordena por fecha de inicio descendente.
- Vínculo habilidad ↔ proyecto (feature 010): se deriva de `projects[].technologies`, cuyos valores deben coincidir exactamente con un `skills[].name`. No se duplica la relación en dos sitios.

## Convenciones

- **Idioma:** contenido visible en español; código (variables, funciones, componentes, archivos) en inglés.
- **Nombres:** componentes en `PascalCase.astro`; variables y funciones en `camelCase`; archivos de contenido y carpetas en `kebab-case`.
- **Componentes:** un componente por sección, recibe datos por props y no contiene texto de contenido fijo (todo viene de `src/content/`).
- **Validación:** todo dato de contenido pasa por un esquema Zod; un dato inválido rompe el build en lugar de publicarse roto.
- **HTML semántico:** `<header>`, `<main>`, `<section>` con `id` por sección (anclas del menú), `<footer>`; un solo `<h1>` (el nombre).
- **Enlaces externos:** siempre con `ExternalLink.astro` (`target="_blank"`, `rel="noopener noreferrer"` y texto oculto «(se abre en una pestaña nueva)»).
- **Formato:** Prettier con su plugin para Astro; se ejecuta antes de cada commit.
- **Features:** cada cambio sigue el flujo `features/NNN-nombre/` (`spec.md` → `plan.md` → `tasks.md` → código).

## Estilo visual

- **Tokens:** colores, tipografía y espaciados definidos como variables CSS en `:root` (`--color-bg`, `--color-text`, `--color-accent`, `--space-*`, `--font-*`). Ningún color fijo dentro de los componentes.
- **Paleta (feature 020, sustituye a la de la 015):** tema oscuro con `color-scheme: dark`. Fondo `#03020B`, superficie `#0C0B1C` (tarjetas), texto `#F5F5FA`, texto secundario `#A6A5B8`, acento azul claro `#8E9AFF` (enlaces, parte resaltada del titular, foco), bordes `#2A2944`, líneas del marco `#17162B`, brillo azul decorativo `--color-glow` `#2E43FF`, verde `--color-success` `#4ADE80` y `--color-highlight` blanco con `--color-on-accent` `#03020B` para los botones principales.
- **Modo claro (features 016 y 020):** con `prefers-color-scheme: light` (sin JavaScript) se redefinen los tokens: fondo `#F7F7FB`, superficie `#FFFFFF`, texto `#0B0A1A`, texto secundario `#4C4B60`, acento `#2A3BD8`, bordes `#D6D6E4`, líneas `#E4E4EE`, brillo `#4B5CFF`, verde `#166534`, `--color-highlight` `#0B0A1A` con `--color-on-accent` blanco y `color-scheme: light`.
- **Contraste:** mínimo WCAG AA (4.5:1 en texto normal).
- **Tipografía (feature 020, sustituye a Instrument Serif de la 019):** titulares (`<h1>`, `<h2>`, frase grande, títulos de proyecto y de experiencia, nombre del menú y del footer) en **Archivo Expanded**: una sola instancia de Archivo a 125 % de ancho y peso 700 (14,5 KB); texto en **Outfit** variable (32 KB). Ambas OFL, autoalojadas en `src/assets/fonts/` en `woff2` con `font-display: swap` y sus licencias `OFL-*.txt`. Tamaño base 17px.
- **Rediseño (feature 020, referencia de estilo: usevault.ai):** hero centrado con un arco de luz azul hecho con CSS, captura del proyecto destacado en un marco brillante (`Showcase.astro`), titular como frase grande en mayúsculas, «Sobre mí» con un panel punteado (`.dotted`) y una tarjeta brillante (`.glow-card`), habilidades en celdas por categoría, proyectos en filas con índice de anclas, experiencia en pasos numerados y footer con cierre grande y columnas. Se mantienen de la 019 el marco de líneas con cruces desde `64rem` (`.section` y `.framed`), las píldoras (la principal con un círculo y una flecha decorativa), la etiqueta de disponibilidad (`.badge.status`) y la única animación de entrada (`.rise-in`) dentro de `prefers-reduced-motion: no-preference`.
- **Layout:** mobile-first, de una columna; se amplía con breakpoints en `48rem` (tableta) y `64rem` (computadora). Ancho máximo de contenido ~`76rem`. Grid/Flexbox para celdas y filas.
- **Movimiento:** animaciones discretas, desactivadas con `prefers-reduced-motion`.
- **Imágenes:** con `<Picture formats={["avif", "webp"]}>` de Astro (feature 013): la foto opcional con densidades 1x/1,5x/2x; la captura destacada con `widths`/`sizes` a todo el ancho y carga normal; las capturas de las filas con `widths`/`sizes` según su columna y `loading="lazy"`. Originales de 2000px de ancho como máximo.

## Límites duros

- Sin backend, base de datos, registro, login, panel de administración, comentarios ni pagos (ver _Qué NO es_ en la misión).
- No añadir dependencias de npm sin justificarlo en el `plan.md` de la feature; preferir siempre la opción sin dependencia.
- No añadir frameworks de UI en el cliente (React, Vue, etc.) ni frameworks CSS salvo decisión explícita registrada aquí.
- No usar trackers ni analíticas de terceros que requieran banner de cookies.
- No subir secretos ni archivos `.env*` al repositorio.
- No escribir datos personales (correo, teléfono) fuera de `src/content/profile.json`. **Excepción autorizada por el autor (feature 017):** el CV en `public/cv/anderson-velasquez-cv.pdf` incluye teléfono y correo y se publica tal cual. El original de la raíz sigue excluido por `.gitignore`.
- El build (`npm run check` y `npm run build`) debe pasar antes de hacer merge a `main`.
