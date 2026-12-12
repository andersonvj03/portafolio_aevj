# Portafolio personal

Sitio web estático de una sola página que muestra quién soy, mis habilidades, mis proyectos y cómo contactarme.

**Sitio publicado:** https://andersonvj03.github.io/portafolio_aevj/

## Stack

- [Astro](https://astro.build) con TypeScript estricto, HTML semántico y CSS propio.
- Sin JavaScript en el cliente.
- Contenido en archivos JSON dentro de `src/content/`.
- Publicación en GitHub Pages con GitHub Actions.

## Requisitos

- Node 24 LTS (Astro exige Node ≥ 22.23.4).

## Comandos

| Comando           | Qué hace                                                  |
| ----------------- | --------------------------------------------------------- |
| `npm ci`          | Instala las dependencias exactas del `package-lock.json`. |
| `npm run dev`     | Entorno local en `http://localhost:4321/portafolio_aevj/` |
| `npm run check`   | Revisa tipos y contenido.                                 |
| `npm run format`  | Formatea el código con Prettier.                          |
| `npm run build`   | Compila el sitio estático en `dist/`.                     |
| `npm run preview` | Sirve localmente el build de producción.                  |

## Cómo añadir contenido

Todo el contenido vive en `src/content/`; no hace falta tocar componentes. Los esquemas de `src/content.config.ts` validan cada archivo: si falta un campo o tiene un valor inválido, `npm run build` falla indicando el archivo y el campo (p. ej. `projects → imc-web … repoUrl: debe ser una URL completa…`).

### Un proyecto nuevo

Crea `src/content/projects/<slug>.json`; el nombre del archivo debe coincidir con `slug`:

```json
{
  "title": "Organizador de tareas",
  "slug": "organizador-de-tareas",
  "summary": "Qué es, en una o dos líneas.",
  "contribution": "Qué hice yo en el proyecto.",
  "technologies": ["HTML", "CSS", "JavaScript"],
  "repoUrl": "https://github.com/usuario/repositorio",
  "demoUrl": "https://usuario.github.io/demo/",
  "featured": false,
  "order": 5
}
```

- Necesita al menos una prueba: `demoUrl`, `repoUrl` o `image`.
- Cada tecnología debe escribirse **exactamente** como un `name` de `skills.json`.
- `featured: true` lo muestra primero y, si tiene `image`, también bajo el encabezado como captura destacada; después se ordena por `order` (sin repetir).
- Para una captura, guárdala en `src/assets/projects/` y añade la ruta relativa al JSON y su texto alternativo:

  ```json
  "image": "../../assets/projects/organizador-de-tareas.png",
  "imageAlt": "Formulario del organizador con tres tareas registradas"
  ```

### Una habilidad nueva

Añade un objeto a `src/content/skills.json`; se muestran en el orden del archivo:

```json
{ "id": "react", "name": "React", "category": "framework", "level": "basico" }
```

- `id`: slug único en minúsculas con guiones.
- `category`: `lenguaje`, `framework`, `herramienta` u `otro` (se muestra como «Análisis y metodologías»).
- `level` (opcional): `basico`, `intermedio` o `avanzado`.
- `icon` (opcional): slug del logo en `src/assets/tech-icons.json`. Para un logo nuevo, copia de [simpleicons.org](https://simpleicons.org) su trazado SVG (`path`), su color (`hex`) y su nombre (`title`) a ese archivo con el slug como clave. Si el logo tiene varios colores, guarda el SVG en `src/assets/tech-icons/<slug>.svg` (solo `svg`, `g`, `path` y formas básicas, sin `style` ni scripts: el build lo comprueba).

### Experiencia y formación

Añade un objeto a `src/content/experience.json`; se ordenan solos por fecha de inicio, de lo más reciente a lo más antiguo:

```json
{
  "id": "empresa-puesto",
  "type": "trabajo",
  "title": "Analista de Sistemas",
  "organization": "Empresa S.A.",
  "start": "2027-01",
  "description": "Qué hice, en una o dos frases."
}
```

- `type`: `trabajo`, `educacion` o `curso`.
- `start` y `end`: `YYYY-MM` (o `YYYY` si solo sabes el año). Sin `end` se muestra «Actualidad».

### El perfil

`src/content/profile.json` contiene nombre, rol, frase, titular (`headline`: se muestra como frase grande en mayúsculas tras la captura destacada y la parte entre `*asteriscos*` se resalta en azul), disponibilidad (`availability`), presentación (`summary`, un párrafo por elemento), correo y perfiles (`links`, con URL `https://` e icono `github`, `linkedin`, `email` o `web`). Para añadir una foto, guárdala en `src/assets/` y añade `"photo": "foto.webp"` y `"photoAlt": "…"` (se muestra recortada en círculo en la tarjeta de perfiles de «Sobre mí»).

El botón «Descargar CV» sale de `"cvUrl": "cv/anderson-velasquez-cv.pdf"`: para actualizar el CV, reemplaza `public/cv/anderson-velasquez-cv.pdf` con el mismo nombre.

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: `npm ci`, `npm run check` y `npm run build`, y publica `dist/` en GitHub Pages. Si alguno de esos pasos falla, no se publica nada. También se puede lanzar a mano desde la pestaña **Actions**.

## Documentación

La especificación del proyecto está en [`spec/`](spec/): misión, roadmap, tech stack y una carpeta por feature.
