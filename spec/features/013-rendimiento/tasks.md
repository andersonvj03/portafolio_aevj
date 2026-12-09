# 013 · Rendimiento — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [ ] Medición inicial con Lighthouse (móvil, mediana de 3); anotar abajo.
- [ ] Revisar `<Image />`/`<Picture />` con AVIF/WebP, `widths` y `sizes`.
- [ ] Aplicar `loading="lazy"` a imágenes fuera del primer pantallazo.
- [ ] Definir dimensiones o `aspect-ratio` en todas las imágenes.
- [ ] Revisar `dist/`: sin scripts innecesarios, CSS minificado.
- [ ] (Si aplica) Autoalojar y precargar la fuente web.
- [ ] Reducir imágenes originales sobredimensionadas.
- [ ] Medición final: Rendimiento ≥ 90, LCP < 2,5 s, CLS < 0,1, peso < 500 KB.
- [ ] Ejecutar `npm run check` y `npm run build`.
- [ ] Validar contra los criterios de aceptación de `spec.md`.
- [ ] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mediciones

| Fecha | Rendimiento | LCP | CLS | Peso total |
| ----- | ----------- | --- | --- | ---------- |
|       |             |     |     |            |

## Mantenimiento (checklist recurrente)

- [ ] Tras añadir proyectos con capturas, repetir Lighthouse y anotar la medición.
