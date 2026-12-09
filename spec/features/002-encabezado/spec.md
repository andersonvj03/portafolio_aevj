# 002 · Encabezado

**Estado:** implementado ✅

## Qué hace

Muestra en la parte superior de la página mi **nombre** de forma destacada junto con mi **rol o título profesional** (p. ej. "Desarrollador web") y, opcionalmente, una frase corta que resuma lo que hago. Es lo primero que ve el visitante y establece la identidad del sitio.

## Por qué

La misión define el encabezado como la primera pieza del producto y el principio _Claridad primero_ exige que el nombre sea visible de un vistazo. Un reclutador debe saber en segundos de quién es el portafolio y a qué se dedica.

## Criterios de aceptación

- [x] El nombre se muestra como el único `<h1>` de la página.
- [x] El rol profesional aparece justo debajo del nombre.
- [x] Nombre y rol se leen de `src/content/profile.json`; el componente no contiene texto fijo.
- [x] El encabezado es visible sin hacer scroll en celular (375×667), tableta y computadora.
- [x] El texto del nombre escala de forma fluida y nunca se desborda ni se corta a 320px.
- [x] El contraste del texto cumple WCAG AA.
- [x] Si falta la frase opcional, el encabezado se ve correcto sin dejar huecos.

## Fuera de alcance

- Menú de navegación (feature 011).
- Foto o avatar (puede añadirse en "Sobre mí", feature 003).
- Botón de descarga del CV (backlog).
- Animaciones de entrada.
