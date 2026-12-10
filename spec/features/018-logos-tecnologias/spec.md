# 018 · Logos de tecnologías

**Estado:** implementado ✅

## Qué hace

En los grupos «Lenguajes», «Frameworks» y «Herramientas» de la sección Habilidades, cada tecnología muestra su logo con el nombre en texto pequeño debajo, para que la sección sea más visual y se reconozca de un vistazo. Las tecnologías sin logo disponible (Java, C#, SQL, Office 365, ChatGPT) y el grupo «Análisis y metodologías» se siguen mostrando como texto.

## Por qué

La sección era solo texto. Los logos ayudan a escanearla rápido (_Claridad primero_) y le dan más vida, sin perder el nombre, que es lo que identifica la tecnología para quien no reconoce el logo.

## Criterios de aceptación

- [x] Cada habilidad puede indicar un logo con el campo opcional `icon` (slug) en `src/content/skills.json`; si el logo no existe, el build falla indicando archivo y campo.
- [x] Las etiquetas con logo muestran el logo y, debajo, el nombre visible en texto pequeño; las que no tienen logo se ven como antes.
- [x] Los logos son SVG en línea, sin peticiones extra, sin JavaScript y sin dependencias nuevas.
- [x] Cada logo usa su color de marca si contrasta ≥ 3:1 con el fondo de la etiqueta en ese modo (oscuro o claro); si no, el mismo tono aclarado u oscurecido lo justo para llegar a 3:1.
- [x] Los logos son decorativos para lectores de pantalla (el nombre visible ya identifica la tecnología); no se lee dos veces.
- [x] El «Usado en» de la feature 010 se mantiene.
- [x] Se ve correctamente a 320px, 768px y 1440px en ambos modos, y axe no muestra infracciones.

## Fuera de alcance

- Logos en las tecnologías de las tarjetas de proyecto.
- Logos aproximados para tecnologías sin logo oficial en Simple Icons.
