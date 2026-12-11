# Plan 297

## Enfoque técnico

1. `WodDetail.tsx`: `formatWodForCopy` (pura) con helpers compartidos (`formatProgressionRule`, `formatTimeExtension`, `getSecondaryData`); `handleCopyWod`; botón y avisos; esquema por grupos con `aria-label`.
2. `wod-detail.css`: `.wod-detail-scheme` sin `overflow-wrap: anywhere`, `clamp(28px, 10vw, 44px)` y `white-space: nowrap` en sus `<span>`.
3. `WodDetail.test.tsx`: tests de copiado actualizados, casos de Annie, Cindy, peso en Fran y estructura del esquema.

## Componentes afectados

`WodDetail.tsx`, `wod-detail.css`, `WodDetail.test.tsx`.

## Verificación

`npm run lint`, `npm run test`, `npm run build` (el build detectó un error de tipos que los tests no ven; corregido), `git diff --check`; manual a 390 px.

## Trazabilidad

Issue #297 -> `spec.md` -> `plan.md` -> `tasks.md` -> verificaciones.
