# 007 · Despliegue

**Estado:** implementado ✅

## Qué hace

Publica el portafolio en **GitHub Pages** con una URL pública. Cada vez que se hace push a `main`, el sitio se compila y se actualiza automáticamente.

## Por qué

Cierra la Fase 1 (MVP): sin URL pública, ni reclutadores ni clientes pueden ver el portafolio. Automatizar el despliegue cumple _Fácil de mantener_: actualizar el sitio es solo hacer push.

## Criterios de aceptación

- [x] Existe `.github/workflows/deploy.yml` que ejecuta `npm ci`, `npm run check` y `npm run build` y publica `dist/` en GitHub Pages.
- [x] El workflow se ejecuta en cada push a `main` y también manualmente.
- [x] Si `check` o `build` fallan, no se publica nada.
- [x] El sitio es accesible desde una URL pública por HTTPS.
- [x] Todos los recursos (CSS, imágenes, favicon) cargan correctamente en la URL publicada (sin errores 404).
- [x] La URL pública está documentada en el `README.md` y en `tech-stack.md`.

## Fuera de alcance

- Dominio propio (puede añadirse después sin cambiar el flujo).
- Entornos de previsualización por rama.
- Analíticas (prohibidas si requieren banner de cookies).
