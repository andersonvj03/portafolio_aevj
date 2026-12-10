# 017 · Enlace al CV en PDF

**Estado:** implementado ✅

## Qué hace

Añade en el encabezado un botón «Descargar CV» que descarga el currículum en PDF, como complemento (no reemplazo) del portafolio. El texto indica el formato y el tamaño del archivo.

## Por qué

Muchos reclutadores necesitan el CV en PDF para adjuntarlo a un proceso de selección. Tenerlo a un clic desde la primera pantalla evita pedirlo por correo.

## Criterios de aceptación

- [x] El PDF se publica en `public/cv/` y su ruta se lee de `cvUrl` en `src/content/profile.json`; el componente no contiene la ruta fija.
- [x] `cvUrl` admite una ruta dentro de `public/` o una URL `https://`; si es una ruta y el archivo no existe, el build falla indicando archivo y campo.
- [x] El encabezado muestra un enlace con aspecto de botón, con texto visible que indica formato y tamaño (p. ej. «Descargar CV (PDF, 55 KB)»), atributo `download` y área táctil ≥ 44px.
- [x] Si no hay `cvUrl`, el botón no aparece y el encabezado se ve correcto.
- [x] Contraste AA y foco visible en modo oscuro y claro.
- [x] Se ve correctamente a 320px, 768px y 1440px.
- [x] La publicación del teléfono y el correo dentro del PDF queda registrada como excepción autorizada por el autor en `tech-stack.md` y `CLAUDE.md`.

## Fuera de alcance

- Generar el PDF desde los datos del sitio.
- Varias versiones o idiomas del CV.
