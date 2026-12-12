# Roadmap

_Orden y estado de las features. Es la vista de "qué hay hecho, qué toca ahora y qué viene". Cada entrada apunta a su carpeta en `features/`._

_Derivado de la [misión](mission.md): un portafolio con **encabezado**, **cuerpo** y **footer** que, en pocos minutos, muestre quién soy, qué sé hacer (con pruebas concretas) y cómo contactarme._

## Hecho ✅

_Features completadas, en orden de implementación._

1. **001 · Estructura base y layout responsive** — esqueleto de la página con las tres piezas (encabezado, cuerpo, footer), estilos base y comportamiento responsive en celular, tableta y computadora. → `features/001-estructura-base/`
2. **002 · Encabezado** — nombre destacado y rol/título profesional como primera impresión; establece la identidad del sitio. _(Claridad primero)_ → `features/002-encabezado/`
3. **003 · Presentación personal** — sección "Sobre mí" breve: quién soy, qué hago y qué busco. → `features/003-sobre-mi/`
4. **004 · Habilidades** — listado de habilidades agrupado por categoría (lenguajes, frameworks, herramientas), fácil de identificar de un vistazo. → `features/004-habilidades/`
5. **005 · Proyectos y trabajos** — tarjetas de proyecto con descripción breve, qué aporté, tecnologías usadas y enlaces (demo, repositorio, captura). _(Mostrar, no solo decir)_ → `features/005-proyectos/`
6. **006 · Footer de contacto** — correo y enlaces a GitHub, LinkedIn y otros perfiles, accesibles desde cualquier punto de la página. → `features/006-footer-contacto/`
7. **007 · Despliegue** — publicación del sitio en un hosting estático con URL pública: https://andersonvj03.github.io/portafolio_aevj/ → `features/007-despliegue/`
8. **008 · Contenido desde datos** — habilidades, proyectos y experiencia definidos en archivos de datos (p. ej. JSON/Markdown) para agregar o editar sin tocar el maquetado. _(Fácil de mantener)_ → `features/008-contenido-datos/`
9. **009 · Formación y experiencia** — línea de tiempo con estudios, cursos y experiencia laboral que respaldan las habilidades. → `features/009-formacion-experiencia/`
10. **015 · Paleta de colores** — tema oscuro con gris oscuro, gris claro y amarillo de acento, con contraste AA. → `features/015-paleta-colores/`
11. **010 · Vínculo habilidad ↔ proyecto** — cada habilidad importante enlaza a los proyectos que la demuestran. _(Mostrar, no solo decir)_ → `features/010-habilidad-proyecto/`
12. **011 · Navegación interna** — menú con enlaces a cada sección y desplazamiento suave; usable en móvil. → `features/011-navegacion/`
13. **012 · Accesibilidad** — HTML semántico, contraste adecuado, textos alternativos, navegación por teclado. _(Se ve bien en cualquier dispositivo)_ → `features/012-accesibilidad/`
14. **013 · Rendimiento** — imágenes optimizadas, carga diferida y verificación con Lighthouse. _(Simple y rápido)_ → `features/013-rendimiento/`
15. **014 · SEO y vista previa al compartir** — título, descripción, metaetiquetas Open Graph y favicon para que el enlace se vea bien en LinkedIn y redes. → `features/014-seo/`
16. **016 · Modo claro** — variante clara de la paleta según la preferencia del sistema, sin JavaScript. → `features/016-modo-claro/`
17. **017 · Enlace al CV en PDF** — botón para descargar el currículum desde el encabezado. → `features/017-enlace-cv/`
18. **018 · Logos de tecnologías** — logo de cada tecnología con su nombre en pequeño en Lenguajes, Frameworks y Herramientas. → `features/018-logos-tecnologias/`
19. **019 · Rediseño visual** — tipografía serif en titulares, titular propio, marco de líneas, píldoras, experiencia en tabla y cierre grande. → `features/019-rediseno-visual/`
20. **020 · Rediseño estilo Vault** — estética oscura con brillo azul, titulares anchos, captura destacada, celdas, filas de proyectos, pasos numerados y footer en columnas, con usevault.ai como referencia de estilo. → `features/020-rediseno-vault/`
21. **021 · Menú hamburguesa en móvil** — barra fija de una fila con el nombre y un botón «Menú» que despliega los enlaces, sin JavaScript. → `features/021-menu-movil/`

## Siguiente 🔜

_Lo próximo a abordar. Idealmente una sola feature "en curso" a la vez._

_Nada en curso. Lo siguiente sale del backlog o de nuevos proyectos para la sección de proyectos._

## Planificado 🗺️

_Orden previsto. Cada feature entrega valor visible por sí sola y respeta los principios de la misión._

### Fase 1 — Lo mínimo publicable (MVP)

_Objetivo: que un visitante sepa quién soy, qué sé hacer y cómo contactarme._

### Fase 2 — Credibilidad y mantenimiento

_Objetivo: respaldar lo que digo y que actualizar el portafolio sea sencillo._

### Fase 3 — Calidad y pulido

_Objetivo: que el sitio sea rápido, accesible y encontrable._

## Backlog / ideas 💡

_Sin comprometer ni ordenar del todo. Ideas que respetan la constitución._

- **Filtro de proyectos por tecnología** — encontrar rápido los proyectos relevantes para un puesto.
- **Página de detalle por proyecto** — caso de estudio con problema, solución, capturas y aprendizajes.
- **Versión en inglés** — ampliar el alcance a reclutadores internacionales.
- **Formulario de contacto sin backend** — usando un servicio externo, sin registro ni base de datos.

## Fuera de alcance 🚫

_Según la sección "Qué NO es" de la misión, no se incluirán:_ blog o publicaciones periódicas, tienda o cobros en línea, registro/login o panel de administración, comentarios o funciones sociales, ni un CV en PDF como vista principal.

> Cada feature nueva se crea como `features/NNN-nombre-feature/` con `spec.md`, `plan.md` y `tasks.md` antes de tocar código.
