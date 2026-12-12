# Spec 301 - Notas del coach en tiza en el detalle de WOD

## Objetivo

Que las notas del coach del detalle (#300) se lean como una línea más de la pizarra: mismo estilo de tiza que los ejercicios y sin el título «NOTAS DEL COACH».

## Alcance (solo estos archivos; ninguno nuevo)

`frontend/src/components/wodDetail/WodDetail.tsx`, `frontend/src/styles/wod-detail.css` y `frontend/src/components/wodDetail/WodDetail.test.tsx`. Fuera de alcance: la condición `coachNotes`, `formatWodForCopy`, Crear y Editar WOD, el backend y cualquier otro archivo. Solo cambian el marcado y los estilos del bloque de notas.

## Comportamiento esperado

- Se elimina `<p className="wod-detail-notes-eyebrow">NOTAS DEL COACH</p>`; se mantienen `<section className="wod-detail-notes" aria-label="Notas del coach">` y `<p className="wod-detail-notes-text">`.
- Se elimina `.wod-detail-notes-eyebrow` del CSS.
- `.wod-detail-notes`: sin `border-top`, sin `padding-top` y sin separador; `margin-top` de 16 px en móvil y 20 px en escritorio.
- `.wod-detail-notes-text`: se añade a los selectores existentes del filtro `url("#wod-chalk")` y de la tipografía de tiza (Caveat, mayúsculas, `letter-spacing: .02em`); color `#c9c9c2`; `font-weight: 600`; `line-height: 1.15`; 24 px en móvil y 30 px en escritorio (≥ 900 px, el mismo punto de corte que el resto del detalle); se mantienen `white-space: pre-line` y `overflow-wrap: anywhere`; se eliminan `font-family: var(--font-sans)` y los 15 px.
- Sin notas (`null`, `undefined`, `""`, `"   "`) no se renderiza nada, como ahora.

## Criterios de aceptación

- [x] No se ha creado ningún archivo; solo se modifican los de la tabla (más `specs/` y `.workflow/`).
- [x] El título «NOTAS DEL COACH» ya no se ve.
- [ ] (pendiente de comprobación visual en local) Las notas se ven con la misma tiza que los ejercicios (Caveat, mayúsculas, #C9C9C2 y filtro de tiza), un tamaño por debajo, sin separador y respetando los saltos de línea.
- [x] Los WODs sin notas se ven exactamente igual que ahora.
- [x] «Copiar WOD», Crear WOD, Editar WOD y el backend no cambian.
- [x] `npm run lint`, `npm run test` y `npm run build` pasan en `frontend/`.

## Decisiones

- «Escritorio» usa el corte `min-width: 900px` ya existente en `wod-detail.css`.
- El aspecto visual real (tiza, tamaños, WOD id 71) requiere ver la app en local; los tests comprueban marcado, no estilos.
