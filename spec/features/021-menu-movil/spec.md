# 021 · Menú hamburguesa en móvil

**Estado:** implementado ✅

## Qué hace

En pantallas de menos de `48rem`, el menú fijo pasa de dos filas de enlaces (unos 90px) a una sola barra con el nombre y un botón «Menú» que despliega los enlaces. En tableta y computadora el menú no cambia.

## Por qué

En el celular el menú fijo ocupaba demasiado alto de pantalla y restaba espacio al contenido (_Claridad primero_).

## Criterios de aceptación

- [x] Por debajo de `48rem`, la barra fija ocupa una sola fila: nombre (enlace al inicio) y botón «Menú» con icono de hamburguesa.
- [x] El botón despliega y recoge la lista de secciones con `<details>`/`<summary>`, sin JavaScript; el icono cambia a una ✕ cuando está abierto.
- [x] Se puede abrir, recorrer y cerrar con el teclado; el botón y los enlaces tienen al menos 44px de alto.
- [x] Desde `48rem` el menú se ve como antes (enlaces en línea y «Contacto» en píldora) y el botón no aparece.
- [x] `--nav-height` refleja la nueva altura para que el menú no tape los títulos al saltar a una sección.
- [x] axe sin infracciones en ambos modos; correcto a 320px, 375px, 768px y 1440px.

## Fuera de alcance

- Cerrar el panel automáticamente al tocar un enlace (requiere JavaScript; se cierra con el mismo botón).
- Animaciones del panel.
