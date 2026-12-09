# 006 · Footer de contacto

**Estado:** implementado ✅

## Qué hace

Completa el **footer** con la información de contacto: mi correo y enlaces a mis perfiles (GitHub, LinkedIn y otros). Incluye un breve llamado a la acción ("¿Hablamos?") y el aviso de copyright con el año actual.

## Por qué

La misión define el footer como la pieza que hace fácil contactarme. Sin un contacto claro, el portafolio no cumple su objetivo: que el visitante sepa cómo llegar a mí después de ver mi trabajo.

## Criterios de aceptación

- [x] El `<footer>` muestra el correo como enlace `mailto:`.
- [x] Se muestra un enlace por cada elemento de `links` en `profile.json` (GitHub, LinkedIn, etc.).
- [x] Correo y enlaces se leen de `src/content/profile.json`; el componente no contiene datos personales fijos.
- [x] Cada enlace tiene texto visible o `aria-label` descriptivo (no solo un icono).
- [x] Los enlaces externos abren en pestaña nueva con `rel="noopener noreferrer"`.
- [x] El año del copyright se calcula en el build.
- [x] Los enlaces tienen un área táctil cómoda (≥ 44×44px) en móvil.
- [x] Se ve correctamente a 320px, 768px y 1440px.

## Fuera de alcance

- Formulario de contacto (backlog).
- Enlace al CV en PDF (backlog).
- Menú de navegación o botón "volver arriba" (feature 011).
