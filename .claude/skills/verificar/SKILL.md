---
name: verificar
description: Verifica una feature del portafolio contra su spec.md y las reglas de tech-stack.md. Ejecuta comprobaciones automáticas fijas y relaciona cada criterio de aceptación con su evidencia. Úsala al terminar las tareas de una feature y antes de cerrarla. Solo lee, no modifica archivos.
argument-hint: "[NNN] (opcional; por defecto, la feature en curso)"
---

# /verificar

Comprueba si una feature cumple su `spec.md` y las reglas del proyecto. **No modifiques ningún archivo**: ni código, ni `spec.md`, ni `tasks.md`, ni el roadmap. Solo informa.

## 1. Identifica la feature

- Si se pasó un número (`$ARGUMENTS`), usa `spec/features/<ese número>-*/`.
- Si no, usa la feature cuyo `spec.md` tenga `**Estado:** en curso`. Si no hay ninguna, usa la primera de la sección "Siguiente" de `spec/constitution/roadmap.md`.
- Si no puedes determinarla, pregunta cuál es y detente.

## 2. Lee, en este orden

1. `spec/features/<feature>/spec.md`: criterios de aceptación y "Fuera de alcance".
2. `spec/features/<feature>/tasks.md`: tareas marcadas y sin marcar.
3. `spec/features/<feature>/plan.md`: decisiones que expliquen excepciones (dependencias, JavaScript permitido…).
4. La sección "Límites duros" de `spec/constitution/tech-stack.md` solo si un resultado la necesita.

## 3. Ejecuta las comprobaciones automáticas

Ejecuta exactamente, desde la raíz del proyecto:

```bash
bash .claude/skills/verificar/checks.sh
```

No sustituyas este script por comprobaciones propias ni lo modifiques. Si falla al ejecutarse (no por un FAIL, sino por un error del propio script), muéstralo y detente.

Interpreta cada línea así:

- `[FAIL]`: incumple una regla. Es un bloqueo.
- `[WARN]`: posible incumplimiento. Revisa la evidencia y decide con el `plan.md` y la spec: si está justificado, dilo citando dónde; si no, trátalo como FAIL.
- `[SKIP]`: no aplica todavía (p. ej. no hay `package.json` antes de la feature 001).

## 4. Evalúa cada criterio de aceptación

Para **cada** criterio de `spec.md`, en el mismo orden y con su texto literal, asigna uno de estos veredictos:

- ✅ **Cumple**: con evidencia concreta: `archivo:línea`, o la línea del script o del comando que lo prueba.
- ❌ **No cumple**: qué falta y dónde.
- 👁 **Manual**: no se puede comprobar leyendo código o ejecutando comandos (revisión visual a 320/768/1440px, Lighthouse, contraste percibido, navegación por teclado). Indica exactamente qué debe mirar la persona.

No marques ✅ sin evidencia. Si dudas, usa 👁 y explica por qué.

Además, compara `tasks.md` con la realidad: tareas marcadas `[x]` que no se cumplen y tareas cumplidas que siguen sin marcar.

Revisa también que no se haya implementado nada de "Fuera de alcance".

## 5. Informa con este formato exacto

```markdown
## Verificación · <NNN · nombre de la feature>

**Resultado:** <✅ Lista para cerrar | ❌ No lista: N bloqueos | 👁 Pendiente de revisión manual>

### Comprobaciones automáticas

<Copia literal de las líneas [FAIL] y [WARN] con su evidencia, y la línea de resumen. Si no hay ninguna, escribe "Todas pasan (N PASS, N SKIP)".>

### Criterios de aceptación

| #   | Criterio        | Veredicto   | Evidencia                              |
| --- | --------------- | ----------- | -------------------------------------- |
| 1   | <texto literal> | ✅ / ❌ / 👁 | <archivo:línea, comando o qué revisar> |

### tasks.md

- Marcadas pero no cumplidas: <lista o "ninguna">
- Cumplidas pero sin marcar: <lista o "ninguna">

### Fuera de alcance

<"Respetado" o lo que se haya implementado de más, con archivo:línea.>

### Revisión manual pendiente

<Lista numerada de comprobaciones 👁 con instrucciones concretas, o "ninguna".>
```

El resultado es ✅ solo si no hay ningún ❌, ningún FAIL y ningún WARN sin justificar. Si hay 👁 pendientes y nada más, el resultado es 👁.

Termina el informe ahí. No propongas arreglos salvo que te los pidan, y no marques casillas: eso se hace al implementar o al cerrar la feature.
