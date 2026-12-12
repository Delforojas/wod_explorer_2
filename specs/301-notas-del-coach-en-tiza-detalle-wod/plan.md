# Plan 301

## Enfoque técnico

1. `WodDetail.tsx`: quitar el `<p>` del título dentro de `<section className="wod-detail-notes">`.
2. `wod-detail.css`: añadir `.wod-detail-notes-text` al selector del filtro de tiza y al de la tipografía de tiza; reescribir `.wod-detail-notes` y `.wod-detail-notes-text` (color, tamaño móvil, peso, interlineado, `margin-top`); eliminar `.wod-detail-notes-eyebrow`; en el bloque `@media (min-width: 900px)` existente, subir a 30 px el texto y a 20 px el margen. Actualizar el comentario de cabecera que decía que solo repeticiones y ejercicios van en tiza.
3. `WodDetail.test.tsx`: en «coach notes», sustituir la comprobación del título por su ausencia y por la existencia de `section[aria-label="Notas del coach"]`; mantener texto con saltos de línea, orden antes de «Registrar resultado» y ausencia sin notas.

## Componentes afectados

Solo el detalle de WOD del frontend. Sin cambios de lógica, de API ni de copia.

## Verificación

- `cd frontend && npm run lint && npm run test && npm run build`.
- `git diff --check` y `git status` (sin archivos nuevos fuera de `specs/` y `.workflow/`).
- Comprobación visual en local con el WOD id 71 (manual, fuera del alcance de los tests).
