# 018 · Logos de tecnologías

**Estado:** implementado ✅

## Qué hace

En los grupos «Lenguajes», «Frameworks» y «Herramientas» de la sección Habilidades, cada tecnología muestra su logo con el nombre en texto pequeño debajo, para que la sección sea más visual y se reconozca de un vistazo. El grupo «Análisis y metodologías» se sigue mostrando como texto. Java, C#, SQL, Office 365 y ChatGPT (sin logo en Simple Icons) usan logos aportados por el autor.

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

## Ampliación: logos aportados por el autor

- [x] Java, C#, SQL, Office 365 y ChatGPT muestran el logo aportado por el autor (SVG en `src/assets/tech-icons/`).
- [x] Los logos de un color (Office 365, ChatGPT) van a `tech-icons.json` con `viewBox` propio y ajuste de contraste por modo; los de varios colores (Java, C#, SQL) conservan sus colores, son decorativos y se insertan en línea.
- [x] El build valida cada SVG de varios colores con una lista blanca de elementos y atributos y falla ante scripts, eventos, `style`, enlaces o elementos no permitidos, o ante un slug duplicado.

## Fuera de alcance

- Logos en las tecnologías de las tarjetas de proyecto.
