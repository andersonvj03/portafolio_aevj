# 005 · Proyectos y trabajos

**Estado:** propuesta

## Qué hace

Añade la sección **"Proyectos"** con una tarjeta por cada trabajo o proyecto realizado. Cada tarjeta muestra: título, una descripción breve de qué es, qué aporté yo, las tecnologías usadas, una captura opcional y enlaces a la demo y/o al repositorio. Los proyectos destacados aparecen primero.

## Por qué

Es la prueba concreta de lo que sé hacer y el núcleo del principio _Mostrar, no solo decir_. Reclutadores y clientes quieren ver trabajo real antes de contactar.

## Criterios de aceptación

- [ ] La sección `#proyectos` tiene un `<h2>` "Proyectos".
- [ ] Cada proyecto se define en su propio archivo en `src/content/projects/`; añadir uno nuevo no requiere tocar componentes.
- [ ] Cada tarjeta muestra `title`, `summary`, `contribution` y la lista de `technologies`.
- [ ] Se muestran los enlaces disponibles ("Ver demo", "Ver código"); los que no existen no se muestran.
- [ ] Todo proyecto tiene al menos `demoUrl`, `repoUrl` o `image`.
- [ ] Si hay imagen, tiene `imageAlt`, está optimizada y mantiene su proporción.
- [ ] Los proyectos se ordenan: primero `featured`, luego por `order` ascendente.
- [ ] Los enlaces externos abren en pestaña nueva con `rel="noopener noreferrer"`.
- [ ] Las tarjetas se muestran en 1 columna en móvil, 2 en tableta y 2–3 en computadora, sin desbordes.

## Fuera de alcance

- Filtro de proyectos por tecnología (backlog).
- Página de detalle por proyecto (backlog).
- Enlaces desde habilidades a proyectos (feature 010).
- Validación con esquema Zod (feature 008).
